import { z } from "zod";
import { router, publicProcedure, protectedProcedure } from "../trpc";
import { hashPassword, verifyPassword, generateToken } from "@/lib/auth";
import { TRPCError } from "@trpc/server";

export const userRouter = router({
  register: publicProcedure
    .input(
      z.object({
        email: z.string().email("请输入有效的邮箱"),
        phone: z.string().optional(),
        password: z.string().min(6, "密码至少6位"),
        name: z.string().min(1, "请输入姓名"),
        username: z.string().min(2, "用户名至少2个字符"),
      })
    )
    .mutation(async ({ ctx, input }) => {
      const existingUser = await ctx.prisma.user.findFirst({
        where: {
          OR: [{ email: input.email }, { username: input.username }],
        },
      });

      if (existingUser) {
        throw new TRPCError({
          code: "CONFLICT",
          message: existingUser.email === input.email ? "邮箱已被注册" : "用户名已被使用",
        });
      }

      const user = await ctx.prisma.user.create({
        data: {
          email: input.email,
          phone: input.phone,
          password: hashPassword(input.password),
          name: input.name,
          username: input.username,
        },
        select: {
          id: true,
          email: true,
          name: true,
          username: true,
          role: true,
        },
      });

      const token = generateToken({
        id: user.id,
        email: user.email,
        role: user.role,
      });

      return { user, token };
    }),

  login: publicProcedure
    .input(
      z.object({
        email: z.string().optional(),
        phone: z.string().optional(),
        password: z.string().min(1, "请输入密码"),
      })
    )
    .mutation(async ({ ctx, input }) => {
      const user = await ctx.prisma.user.findFirst({
        where: {
          OR: [
            input.email ? { email: input.email } : {},
            input.phone ? { phone: input.phone } : {},
          ].filter((o) => Object.keys(o).length > 0),
        },
      });

      if (!user) {
        throw new TRPCError({
          code: "NOT_FOUND",
          message: "用户不存在",
        });
      }

      if (user.status === "DISABLED") {
        throw new TRPCError({
          code: "FORBIDDEN",
          message: "账号已被禁用",
        });
      }

      if (!verifyPassword(input.password, user.password)) {
        throw new TRPCError({
          code: "UNAUTHORIZED",
          message: "密码错误",
        });
      }

      await ctx.prisma.user.update({
        where: { id: user.id },
        data: { lastActiveAt: new Date() },
      });

      const token = generateToken({
        id: user.id,
        email: user.email,
        role: user.role,
      });

      return {
        user: {
          id: user.id,
          email: user.email,
          name: user.name,
          username: user.username,
          avatar: user.avatar,
          role: user.role,
          subscription: user.subscription,
        },
        token,
      };
    }),

  me: protectedProcedure.query(async ({ ctx }) => {
    const user = await ctx.prisma.user.findUnique({
      where: { id: ctx.user.id },
      select: {
        id: true,
        email: true,
        phone: true,
        name: true,
        username: true,
        avatar: true,
        bio: true,
        company: true,
        location: true,
        website: true,
        aiPersona: true,
        role: true,
        subscription: true,
        createdAt: true,
        lastActiveAt: true,
      },
    });

    if (!user) {
      throw new TRPCError({
        code: "NOT_FOUND",
        message: "用户不存在",
      });
    }

    return user;
  }),

  updateProfile: protectedProcedure
    .input(
      z.object({
        name: z.string().optional(),
        username: z.string().optional(),
        avatar: z.string().optional(),
        bio: z.string().optional(),
        company: z.string().optional(),
        location: z.string().optional(),
        website: z.string().optional(),
        aiPersona: z.string().optional(),
      })
    )
    .mutation(async ({ ctx, input }) => {
      if (input.username) {
        const existing = await ctx.prisma.user.findFirst({
          where: {
            username: input.username,
            NOT: { id: ctx.user.id },
          },
        });
        if (existing) {
          throw new TRPCError({
            code: "CONFLICT",
            message: "用户名已被使用",
          });
        }
      }

      const user = await ctx.prisma.user.update({
        where: { id: ctx.user.id },
        data: input,
        select: {
          id: true,
          email: true,
          name: true,
          username: true,
          avatar: true,
          bio: true,
          company: true,
          location: true,
          website: true,
          aiPersona: true,
        },
      });

      return user;
    }),

  getAISettings: protectedProcedure.query(async ({ ctx }) => {
    let settings = await ctx.prisma.aISettings.findUnique({
      where: { userId: ctx.user.id },
    });

    if (!settings) {
      settings = await ctx.prisma.aISettings.create({
        data: { userId: ctx.user.id },
      });
    }

    return settings;
  }),

  updateAISettings: protectedProcedure
    .input(
      z.object({
        model: z.string().optional(),
        temperature: z.number().min(0).max(1).optional(),
        docFormat: z.string().optional(),
        systemInstructions: z.string().optional(),
        googleSearch: z.boolean().optional(),
        codeExecution: z.boolean().optional(),
        functionCalling: z.boolean().optional(),
      })
    )
    .mutation(async ({ ctx, input }) => {
      const settings = await ctx.prisma.aISettings.upsert({
        where: { userId: ctx.user.id },
        create: { userId: ctx.user.id, ...input },
        update: input,
      });

      return settings;
    }),

  getAbilityScores: protectedProcedure.query(async ({ ctx }) => {
    const scores = await ctx.prisma.abilityScore.findMany({
      where: { userId: ctx.user.id },
    });

    return scores;
  }),

  updateAbilityScores: protectedProcedure
    .input(
      z.array(
        z.object({
          category: z.string(),
          score: z.number().min(0).max(100),
        })
      )
    )
    .mutation(async ({ ctx, input }) => {
      const results = await Promise.all(
        input.map((item) =>
          ctx.prisma.abilityScore.upsert({
            where: {
              userId_category: {
                userId: ctx.user.id,
                category: item.category,
              },
            },
            create: {
              userId: ctx.user.id,
              category: item.category,
              score: item.score,
            },
            update: { score: item.score },
          })
        )
      );

      return results;
    }),
});

