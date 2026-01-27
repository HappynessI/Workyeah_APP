import { z } from "zod";
import { router, protectedProcedure } from "../trpc";
import { TRPCError } from "@trpc/server";

export const projectRouter = router({
  list: protectedProcedure
    .input(
      z.object({
        status: z.enum(["IN_PROGRESS", "COMPLETED", "ARCHIVED"]).optional(),
        limit: z.number().min(1).max(100).default(20),
        cursor: z.string().optional(),
      }).optional()
    )
    .query(async ({ ctx, input }) => {
      const projects = await ctx.prisma.project.findMany({
        where: {
          OR: [
            { ownerId: ctx.user.id },
            { members: { some: { userId: ctx.user.id } } },
          ],
          ...(input?.status && { status: input.status }),
        },
        include: {
          owner: {
            select: { id: true, name: true, avatar: true },
          },
          members: {
            include: {
              user: { select: { id: true, name: true, avatar: true } },
            },
          },
          workflow: {
            include: {
              nodes: true,
              edges: true,
            },
          },
          team: {
            select: { id: true, name: true },
          },
        },
        orderBy: { lastModified: "desc" },
        take: input?.limit || 20,
        ...(input?.cursor && { cursor: { id: input.cursor }, skip: 1 }),
      });

      return projects;
    }),

  getById: protectedProcedure
    .input(z.object({ id: z.string() }))
    .query(async ({ ctx, input }) => {
      const project = await ctx.prisma.project.findUnique({
        where: { id: input.id },
        include: {
          owner: { select: { id: true, name: true, avatar: true, username: true } },
          members: {
            include: {
              user: { select: { id: true, name: true, avatar: true, username: true } },
            },
          },
          workflow: {
            include: {
              nodes: true,
              edges: true,
            },
          },
          team: true,
        },
      });

      if (!project) {
        throw new TRPCError({ code: "NOT_FOUND", message: "项目不存在" });
      }

      const hasAccess =
        project.ownerId === ctx.user.id ||
        project.members.some((m) => m.userId === ctx.user.id);

      if (!hasAccess) {
        throw new TRPCError({ code: "FORBIDDEN", message: "无权访问此项目" });
      }

      return project;
    }),

  create: protectedProcedure
    .input(
      z.object({
        name: z.string().min(1, "请输入项目名称"),
        description: z.string().optional(),
        type: z.enum(["IT_DEVELOPMENT", "HUMANITIES_REPORT", "BUSINESS_ANALYSIS", "OTHER"]),
        teamId: z.string().optional(),
      })
    )
    .mutation(async ({ ctx, input }) => {
      const project = await ctx.prisma.project.create({
        data: {
          name: input.name,
          description: input.description,
          type: input.type,
          ownerId: ctx.user.id,
          teamId: input.teamId,
          members: {
            create: {
              userId: ctx.user.id,
              role: "LEADER",
            },
          },
          workflow: {
            create: {},
          },
        },
        include: {
          workflow: true,
          members: true,
        },
      });

      return project;
    }),

  update: protectedProcedure
    .input(
      z.object({
        id: z.string(),
        name: z.string().optional(),
        description: z.string().optional(),
        type: z.enum(["IT_DEVELOPMENT", "HUMANITIES_REPORT", "BUSINESS_ANALYSIS", "OTHER"]).optional(),
        status: z.enum(["IN_PROGRESS", "COMPLETED", "ARCHIVED"]).optional(),
      })
    )
    .mutation(async ({ ctx, input }) => {
      const project = await ctx.prisma.project.findUnique({
        where: { id: input.id },
        include: { members: true },
      });

      if (!project) {
        throw new TRPCError({ code: "NOT_FOUND", message: "项目不存在" });
      }

      const isLeader =
        project.ownerId === ctx.user.id ||
        project.members.some((m) => m.userId === ctx.user.id && m.role === "LEADER");

      if (!isLeader) {
        throw new TRPCError({ code: "FORBIDDEN", message: "只有项目负责人可以修改项目" });
      }

      const { id, ...updateData } = input;

      const updated = await ctx.prisma.project.update({
        where: { id },
        data: {
          ...updateData,
          lastModified: new Date(),
        },
      });

      return updated;
    }),

  delete: protectedProcedure
    .input(z.object({ id: z.string() }))
    .mutation(async ({ ctx, input }) => {
      const project = await ctx.prisma.project.findUnique({
        where: { id: input.id },
      });

      if (!project) {
        throw new TRPCError({ code: "NOT_FOUND", message: "项目不存在" });
      }

      if (project.ownerId !== ctx.user.id) {
        throw new TRPCError({ code: "FORBIDDEN", message: "只有项目创建者可以删除项目" });
      }

      await ctx.prisma.project.delete({ where: { id: input.id } });

      return { success: true };
    }),

  addMember: protectedProcedure
    .input(
      z.object({
        projectId: z.string(),
        userId: z.string(),
        role: z.enum(["LEADER", "MEMBER"]).default("MEMBER"),
      })
    )
    .mutation(async ({ ctx, input }) => {
      const project = await ctx.prisma.project.findUnique({
        where: { id: input.projectId },
        include: { members: true },
      });

      if (!project) {
        throw new TRPCError({ code: "NOT_FOUND", message: "项目不存在" });
      }

      const isLeader =
        project.ownerId === ctx.user.id ||
        project.members.some((m) => m.userId === ctx.user.id && m.role === "LEADER");

      if (!isLeader) {
        throw new TRPCError({ code: "FORBIDDEN", message: "只有项目负责人可以添加成员" });
      }

      const member = await ctx.prisma.projectMember.create({
        data: {
          projectId: input.projectId,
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
        projectId: z.string(),
        userId: z.string(),
      })
    )
    .mutation(async ({ ctx, input }) => {
      const project = await ctx.prisma.project.findUnique({
        where: { id: input.projectId },
        include: { members: true },
      });

      if (!project) {
        throw new TRPCError({ code: "NOT_FOUND", message: "项目不存在" });
      }

      if (project.ownerId === input.userId) {
        throw new TRPCError({ code: "BAD_REQUEST", message: "不能移除项目创建者" });
      }

      const isLeader =
        project.ownerId === ctx.user.id ||
        project.members.some((m) => m.userId === ctx.user.id && m.role === "LEADER");

      if (!isLeader && ctx.user.id !== input.userId) {
        throw new TRPCError({ code: "FORBIDDEN", message: "无权移除成员" });
      }

      await ctx.prisma.projectMember.delete({
        where: {
          projectId_userId: {
            projectId: input.projectId,
            userId: input.userId,
          },
        },
      });

      return { success: true };
    }),
});

