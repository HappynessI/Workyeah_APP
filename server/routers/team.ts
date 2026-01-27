import { z } from "zod";
import { router, protectedProcedure } from "../trpc";
import { TRPCError } from "@trpc/server";

export const teamRouter = router({
  list: protectedProcedure.query(async ({ ctx }) => {
    const teams = await ctx.prisma.team.findMany({
      where: {
        OR: [
          { ownerId: ctx.user.id },
          { members: { some: { userId: ctx.user.id } } },
        ],
      },
      include: {
        owner: { select: { id: true, name: true, avatar: true } },
        members: {
          include: {
            user: { select: { id: true, name: true, avatar: true } },
          },
        },
        projects: {
          select: { id: true, name: true, status: true },
        },
      },
      orderBy: { createdAt: "desc" },
    });

    return teams;
  }),

  getById: protectedProcedure
    .input(z.object({ id: z.string() }))
    .query(async ({ ctx, input }) => {
      const team = await ctx.prisma.team.findUnique({
        where: { id: input.id },
        include: {
          owner: { select: { id: true, name: true, avatar: true, email: true } },
          members: {
            include: {
              user: { select: { id: true, name: true, avatar: true, email: true } },
            },
          },
          projects: {
            include: {
              owner: { select: { id: true, name: true, avatar: true } },
            },
          },
        },
      });

      if (!team) {
        throw new TRPCError({ code: "NOT_FOUND", message: "团队不存在" });
      }

      const isMember =
        team.ownerId === ctx.user.id ||
        team.members.some((m) => m.userId === ctx.user.id);

      if (!isMember) {
        throw new TRPCError({ code: "FORBIDDEN", message: "无权查看此团队" });
      }

      return team;
    }),

  create: protectedProcedure
    .input(
      z.object({
        name: z.string().min(1, "请输入团队名称"),
        description: z.string().optional(),
      })
    )
    .mutation(async ({ ctx, input }) => {
      const team = await ctx.prisma.team.create({
        data: {
          name: input.name,
          description: input.description,
          ownerId: ctx.user.id,
          members: {
            create: {
              userId: ctx.user.id,
              role: "OWNER",
            },
          },
        },
        include: {
          members: true,
        },
      });

      return team;
    }),

  update: protectedProcedure
    .input(
      z.object({
        id: z.string(),
        name: z.string().optional(),
        description: z.string().optional(),
      })
    )
    .mutation(async ({ ctx, input }) => {
      const team = await ctx.prisma.team.findUnique({
        where: { id: input.id },
        include: { members: true },
      });

      if (!team) {
        throw new TRPCError({ code: "NOT_FOUND", message: "团队不存在" });
      }

      const isAdmin =
        team.ownerId === ctx.user.id ||
        team.members.some(
          (m) => m.userId === ctx.user.id && (m.role === "OWNER" || m.role === "ADMIN")
        );

      if (!isAdmin) {
        throw new TRPCError({ code: "FORBIDDEN", message: "无权修改此团队" });
      }

      const { id, ...updateData } = input;

      const updated = await ctx.prisma.team.update({
        where: { id },
        data: updateData,
      });

      return updated;
    }),

  delete: protectedProcedure
    .input(z.object({ id: z.string() }))
    .mutation(async ({ ctx, input }) => {
      const team = await ctx.prisma.team.findUnique({
        where: { id: input.id },
      });

      if (!team) {
        throw new TRPCError({ code: "NOT_FOUND", message: "团队不存在" });
      }

      if (team.ownerId !== ctx.user.id) {
        throw new TRPCError({ code: "FORBIDDEN", message: "只有团队创建者可以删除团队" });
      }

      await ctx.prisma.team.delete({ where: { id: input.id } });

      return { success: true };
    }),

  addMember: protectedProcedure
    .input(
      z.object({
        teamId: z.string(),
        userId: z.string(),
        role: z.enum(["ADMIN", "MEMBER"]).default("MEMBER"),
      })
    )
    .mutation(async ({ ctx, input }) => {
      const team = await ctx.prisma.team.findUnique({
        where: { id: input.teamId },
        include: { members: true },
      });

      if (!team) {
        throw new TRPCError({ code: "NOT_FOUND", message: "团队不存在" });
      }

      const isAdmin =
        team.ownerId === ctx.user.id ||
        team.members.some(
          (m) => m.userId === ctx.user.id && (m.role === "OWNER" || m.role === "ADMIN")
        );

      if (!isAdmin) {
        throw new TRPCError({ code: "FORBIDDEN", message: "无权添加成员" });
      }

      if (team.members.length >= team.memberQuota) {
        throw new TRPCError({ code: "BAD_REQUEST", message: "团队成员已达上限" });
      }

      const member = await ctx.prisma.teamMember.create({
        data: {
          teamId: input.teamId,
          userId: input.userId,
          role: input.role,
        },
        include: {
          user: { select: { id: true, name: true, avatar: true } },
        },
      });

      return member;
    }),

  removeMember: protectedProcedure
    .input(
      z.object({
        teamId: z.string(),
        userId: z.string(),
      })
    )
    .mutation(async ({ ctx, input }) => {
      const team = await ctx.prisma.team.findUnique({
        where: { id: input.teamId },
        include: { members: true },
      });

      if (!team) {
        throw new TRPCError({ code: "NOT_FOUND", message: "团队不存在" });
      }

      if (team.ownerId === input.userId) {
        throw new TRPCError({ code: "BAD_REQUEST", message: "不能移除团队创建者" });
      }

      const isAdmin =
        team.ownerId === ctx.user.id ||
        team.members.some(
          (m) => m.userId === ctx.user.id && (m.role === "OWNER" || m.role === "ADMIN")
        );

      if (!isAdmin && ctx.user.id !== input.userId) {
        throw new TRPCError({ code: "FORBIDDEN", message: "无权移除成员" });
      }

      await ctx.prisma.teamMember.delete({
        where: {
          teamId_userId: {
            teamId: input.teamId,
            userId: input.userId,
          },
        },
      });

      return { success: true };
    }),

  updateMemberRole: protectedProcedure
    .input(
      z.object({
        teamId: z.string(),
        userId: z.string(),
        role: z.enum(["ADMIN", "MEMBER"]),
      })
    )
    .mutation(async ({ ctx, input }) => {
      const team = await ctx.prisma.team.findUnique({
        where: { id: input.teamId },
        include: { members: true },
      });

      if (!team) {
        throw new TRPCError({ code: "NOT_FOUND", message: "团队不存在" });
      }

      if (team.ownerId !== ctx.user.id) {
        throw new TRPCError({ code: "FORBIDDEN", message: "只有团队创建者可以更改成员角色" });
      }

      const member = await ctx.prisma.teamMember.update({
        where: {
          teamId_userId: {
            teamId: input.teamId,
            userId: input.userId,
          },
        },
        data: { role: input.role },
        include: {
          user: { select: { id: true, name: true, avatar: true } },
        },
      });

      return member;
    }),
});

