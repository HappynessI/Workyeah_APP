import { z } from "zod";
import { router, protectedProcedure } from "../trpc";
import { TRPCError } from "@trpc/server";

const nodeSchema = z.object({
  id: z.string(),
  type: z.enum(["member", "ai", "checkpoint"]),
  label: z.string(),
  assignee: z.string().optional(),
  status: z.string().optional(),
  deadline: z.string().optional(),
  x: z.number(),
  y: z.number(),
});

const edgeSchema = z.object({
  id: z.string(),
  source: z.string(),
  target: z.string(),
  sourceHandle: z.string().optional(),
  targetHandle: z.string().optional(),
});

export const workflowRouter = router({
  getByProjectId: protectedProcedure
    .input(z.object({ projectId: z.string() }))
    .query(async ({ ctx, input }) => {
      const workflow = await ctx.prisma.workflow.findUnique({
        where: { projectId: input.projectId },
        include: {
          nodes: true,
          edges: true,
        },
      });

      if (!workflow) {
        throw new TRPCError({ code: "NOT_FOUND", message: "工作流不存在" });
      }

      return {
        nodes: workflow.nodes.map((n) => ({
          id: n.nodeId,
          type: n.type.toLowerCase() as "member" | "ai" | "checkpoint",
          label: n.label,
          assignee: n.assignee,
          status: n.status,
          deadline: n.deadline,
          x: n.x,
          y: n.y,
        })),
        edges: workflow.edges.map((e) => ({
          id: e.edgeId,
          source: e.source,
          target: e.target,
          sourceHandle: e.sourceHandle,
          targetHandle: e.targetHandle,
        })),
      };
    }),

  update: protectedProcedure
    .input(
      z.object({
        projectId: z.string(),
        nodes: z.array(nodeSchema),
        edges: z.array(edgeSchema),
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

      const hasAccess =
        project.ownerId === ctx.user.id ||
        project.members.some((m) => m.userId === ctx.user.id);

      if (!hasAccess) {
        throw new TRPCError({ code: "FORBIDDEN", message: "无权修改此工作流" });
      }

      let workflow = await ctx.prisma.workflow.findUnique({
        where: { projectId: input.projectId },
      });

      if (!workflow) {
        workflow = await ctx.prisma.workflow.create({
          data: { projectId: input.projectId },
        });
      }

      await ctx.prisma.workflowNode.deleteMany({
        where: { workflowId: workflow.id },
      });
      await ctx.prisma.workflowEdge.deleteMany({
        where: { workflowId: workflow.id },
      });

      await ctx.prisma.workflowNode.createMany({
        data: input.nodes.map((n) => ({
          workflowId: workflow.id,
          nodeId: n.id,
          type: n.type.toUpperCase() as "MEMBER" | "AI" | "CHECKPOINT",
          label: n.label,
          assignee: n.assignee,
          status: n.status
            ? (n.status === "已完成"
                ? "COMPLETED"
                : n.status === "进行中"
                ? "IN_PROGRESS"
                : "PENDING") as "PENDING" | "IN_PROGRESS" | "COMPLETED"
            : null,
          deadline: n.deadline,
          x: n.x,
          y: n.y,
        })),
      });

      await ctx.prisma.workflowEdge.createMany({
        data: input.edges.map((e) => ({
          workflowId: workflow.id,
          edgeId: e.id,
          source: e.source,
          target: e.target,
          sourceHandle: e.sourceHandle,
          targetHandle: e.targetHandle,
        })),
      });

      await ctx.prisma.project.update({
        where: { id: input.projectId },
        data: { lastModified: new Date() },
      });

      return { success: true };
    }),

  saveWorkflow: protectedProcedure
    .input(
      z.object({
        name: z.string(),
        projectId: z.string(),
        workflowData: z.object({
          nodes: z.array(nodeSchema),
          edges: z.array(edgeSchema),
        }),
      })
    )
    .mutation(async ({ ctx, input }) => {
      const saved = await ctx.prisma.savedWorkflow.create({
        data: {
          name: input.name,
          userId: ctx.user.id,
          projectId: input.projectId,
          workflowData: JSON.stringify(input.workflowData),
        },
      });

      return saved;
    }),

  getSavedWorkflows: protectedProcedure.query(async ({ ctx }) => {
    const workflows = await ctx.prisma.savedWorkflow.findMany({
      where: { userId: ctx.user.id },
      include: {
        project: {
          select: { name: true },
        },
      },
      orderBy: { createdAt: "desc" },
    });

    return workflows.map((w) => ({
      id: w.id,
      name: w.name,
      projectName: w.project.name,
      workflow: JSON.parse(w.workflowData),
      timestamp: w.createdAt.toLocaleString("zh-CN", {
        month: "2-digit",
        day: "2-digit",
        hour: "2-digit",
        minute: "2-digit",
      }),
    }));
  }),

  deleteSavedWorkflow: protectedProcedure
    .input(z.object({ id: z.string() }))
    .mutation(async ({ ctx, input }) => {
      const workflow = await ctx.prisma.savedWorkflow.findUnique({
        where: { id: input.id },
      });

      if (!workflow) {
        throw new TRPCError({ code: "NOT_FOUND", message: "工作流不存在" });
      }

      if (workflow.userId !== ctx.user.id) {
        throw new TRPCError({ code: "FORBIDDEN", message: "无权删除此工作流" });
      }

      await ctx.prisma.savedWorkflow.delete({ where: { id: input.id } });

      return { success: true };
    }),

  updateSavedWorkflow: protectedProcedure
    .input(
      z.object({
        id: z.string(),
        workflowData: z.object({
          nodes: z.array(nodeSchema),
          edges: z.array(edgeSchema),
        }),
      })
    )
    .mutation(async ({ ctx, input }) => {
      const workflow = await ctx.prisma.savedWorkflow.findUnique({
        where: { id: input.id },
      });

      if (!workflow) {
        throw new TRPCError({ code: "NOT_FOUND", message: "工作流不存在" });
      }

      if (workflow.userId !== ctx.user.id) {
        throw new TRPCError({ code: "FORBIDDEN", message: "无权修改此工作流" });
      }

      const updated = await ctx.prisma.savedWorkflow.update({
        where: { id: input.id },
        data: {
          workflowData: JSON.stringify(input.workflowData),
        },
      });

      return updated;
    }),
});

