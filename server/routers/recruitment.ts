import { z } from "zod";
import { router, publicProcedure, protectedProcedure } from "../trpc";
import { TRPCError } from "@trpc/server";

export const recruitmentRouter = router({
  list: publicProcedure
    .input(
      z.object({
        category: z.string().optional(),
        type: z.enum(["FULL_TIME", "PART_TIME", "REMOTE", "INTERNSHIP"]).optional(),
        search: z.string().optional(),
        limit: z.number().min(1).max(100).default(20),
        cursor: z.string().optional(),
      }).optional()
    )
    .query(async ({ ctx, input }) => {
      const recruitments = await ctx.prisma.recruitment.findMany({
        where: {
          status: "ACTIVE",
          ...(input?.category && { category: input.category }),
          ...(input?.type && { type: input.type }),
          ...(input?.search && {
            OR: [
              { title: { contains: input.search } },
              { description: { contains: input.search } },
              { projectName: { contains: input.search } },
            ],
          }),
        },
        include: {
          author: {
            select: { id: true, name: true, avatar: true, username: true },
          },
          _count: {
            select: { comments: true, favorites: true },
          },
        },
        orderBy: { createdAt: "desc" },
        take: input?.limit || 20,
        ...(input?.cursor && { cursor: { id: input.cursor }, skip: 1 }),
      });

      return recruitments.map((r) => ({
        ...r,
        tags: r.tags.split(","),
        postedDate: getRelativeTime(r.createdAt),
      }));
    }),

  getById: publicProcedure
    .input(z.object({ id: z.string() }))
    .query(async ({ ctx, input }) => {
      const recruitment = await ctx.prisma.recruitment.findUnique({
        where: { id: input.id },
        include: {
          author: {
            select: { id: true, name: true, avatar: true, username: true },
          },
          comments: {
            include: {
              author: { select: { id: true, name: true, avatar: true } },
              replies: {
                include: {
                  author: { select: { id: true, name: true, avatar: true } },
                },
              },
            },
            where: { parentId: null },
            orderBy: { createdAt: "desc" },
          },
          _count: {
            select: { favorites: true },
          },
        },
      });

      if (!recruitment) {
        throw new TRPCError({ code: "NOT_FOUND", message: "招募信息不存在" });
      }

      return {
        ...recruitment,
        tags: recruitment.tags.split(","),
        postedDate: getRelativeTime(recruitment.createdAt),
      };
    }),

  create: protectedProcedure
    .input(
      z.object({
        title: z.string().min(1, "请输入标题"),
        projectName: z.string().min(1, "请输入项目名称"),
        description: z.string().min(1, "请输入描述"),
        detailedDescription: z.string().optional(),
        category: z.string(),
        tags: z.array(z.string()),
        location: z.string(),
        salary: z.string(),
        type: z.enum(["FULL_TIME", "PART_TIME", "REMOTE", "INTERNSHIP"]),
      })
    )
    .mutation(async ({ ctx, input }) => {
      const recruitment = await ctx.prisma.recruitment.create({
        data: {
          title: input.title,
          projectName: input.projectName,
          description: input.description,
          detailedDescription: input.detailedDescription,
          category: input.category,
          tags: input.tags.join(","),
          location: input.location,
          salary: input.salary,
          type: input.type,
          authorId: ctx.user.id,
        },
      });

      return recruitment;
    }),

  update: protectedProcedure
    .input(
      z.object({
        id: z.string(),
        title: z.string().optional(),
        projectName: z.string().optional(),
        description: z.string().optional(),
        detailedDescription: z.string().optional(),
        category: z.string().optional(),
        tags: z.array(z.string()).optional(),
        location: z.string().optional(),
        salary: z.string().optional(),
        type: z.enum(["FULL_TIME", "PART_TIME", "REMOTE", "INTERNSHIP"]).optional(),
        status: z.enum(["ACTIVE", "CLOSED", "EXPIRED"]).optional(),
      })
    )
    .mutation(async ({ ctx, input }) => {
      const recruitment = await ctx.prisma.recruitment.findUnique({
        where: { id: input.id },
      });

      if (!recruitment) {
        throw new TRPCError({ code: "NOT_FOUND", message: "招募信息不存在" });
      }

      if (recruitment.authorId !== ctx.user.id) {
        throw new TRPCError({ code: "FORBIDDEN", message: "无权修改此招募信息" });
      }

      const { id, tags, ...rest } = input;

      const updated = await ctx.prisma.recruitment.update({
        where: { id },
        data: {
          ...rest,
          ...(tags && { tags: tags.join(",") }),
        },
      });

      return updated;
    }),

  delete: protectedProcedure
    .input(z.object({ id: z.string() }))
    .mutation(async ({ ctx, input }) => {
      const recruitment = await ctx.prisma.recruitment.findUnique({
        where: { id: input.id },
      });

      if (!recruitment) {
        throw new TRPCError({ code: "NOT_FOUND", message: "招募信息不存在" });
      }

      if (recruitment.authorId !== ctx.user.id) {
        throw new TRPCError({ code: "FORBIDDEN", message: "无权删除此招募信息" });
      }

      await ctx.prisma.recruitment.delete({ where: { id: input.id } });

      return { success: true };
    }),

  addComment: protectedProcedure
    .input(
      z.object({
        recruitmentId: z.string(),
        content: z.string().min(1, "请输入评论内容"),
        parentId: z.string().optional(),
      })
    )
    .mutation(async ({ ctx, input }) => {
      const comment = await ctx.prisma.comment.create({
        data: {
          content: input.content,
          authorId: ctx.user.id,
          recruitmentId: input.recruitmentId,
          parentId: input.parentId,
        },
        include: {
          author: { select: { id: true, name: true, avatar: true } },
        },
      });

      return comment;
    }),

  toggleFavorite: protectedProcedure
    .input(z.object({ recruitmentId: z.string() }))
    .mutation(async ({ ctx, input }) => {
      const existing = await ctx.prisma.favorite.findUnique({
        where: {
          userId_recruitmentId: {
            userId: ctx.user.id,
            recruitmentId: input.recruitmentId,
          },
        },
      });

      if (existing) {
        await ctx.prisma.favorite.delete({
          where: { id: existing.id },
        });
        return { favorited: false };
      }

      await ctx.prisma.favorite.create({
        data: {
          userId: ctx.user.id,
          recruitmentId: input.recruitmentId,
        },
      });

      return { favorited: true };
    }),

  getFavorites: protectedProcedure.query(async ({ ctx }) => {
    const favorites = await ctx.prisma.favorite.findMany({
      where: { userId: ctx.user.id },
      include: {
        recruitment: {
          include: {
            author: { select: { id: true, name: true, avatar: true } },
          },
        },
      },
    });

    return favorites
      .filter((f) => f.recruitment)
      .map((f) => ({
        ...f.recruitment!,
        tags: f.recruitment!.tags.split(","),
        postedDate: getRelativeTime(f.recruitment!.createdAt),
      }));
  }),

  applyToJob: protectedProcedure
    .input(z.object({ recruitmentId: z.string() }))
    .mutation(async ({ ctx, input }) => {
      await ctx.prisma.recruitment.update({
        where: { id: input.recruitmentId },
        data: { applicants: { increment: 1 } },
      });

      return { success: true };
    }),
});

function getRelativeTime(date: Date): string {
  const now = new Date();
  const diff = now.getTime() - date.getTime();
  const minutes = Math.floor(diff / 60000);
  const hours = Math.floor(diff / 3600000);
  const days = Math.floor(diff / 86400000);
  const weeks = Math.floor(diff / 604800000);

  if (minutes < 1) return "刚刚";
  if (minutes < 60) return `${minutes}分钟前`;
  if (hours < 24) return `${hours}小时前`;
  if (days < 7) return `${days}天前`;
  if (weeks < 4) return `${weeks}周前`;
  return date.toLocaleDateString("zh-CN");
}

