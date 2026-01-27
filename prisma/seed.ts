import { prisma } from "../lib/db";
import bcrypt from "bcryptjs";

async function main() {
  console.log("🌱 开始填充种子数据...");

  const adminUser = await prisma.user.upsert({
    where: { email: "admin@workyeah.com" },
    update: {},
    create: {
      email: "admin@workyeah.com",
      phone: "1",
      password: bcrypt.hashSync("1", 10),
      name: "Fine",
      username: "fine_admin",
      avatar: "/Fine.jpg",
      bio: "WorkYeah 超级管理员",
      company: "WorkYeah",
      location: "北京，中国",
      role: "SUPER_ADMIN",
      subscription: "PREMIUM",
    },
  });
  console.log("✅ 创建管理员用户:", adminUser.name);

  const user1 = await prisma.user.upsert({
    where: { email: "goodnight@workyeah.com" },
    update: {},
    create: {
      email: "goodnight@workyeah.com",
      phone: "13800138001",
      password: bcrypt.hashSync("123456", 10),
      name: "古德奈特",
      username: "wangyihan_dev",
      avatar: "/gdnt.jpg",
      bio: "用AI构建智能系统 · 开源爱好者 · WorkYeah重度用户",
      company: "清华大学",
      location: "北京，中国",
      website: "wangyihan.dev",
      aiPersona: "全栈架构师",
      subscription: "PRO_PLUS",
    },
  });

  const user2 = await prisma.user.upsert({
    where: { email: "xiaodao@workyeah.com" },
    update: {},
    create: {
      email: "xiaodao@workyeah.com",
      phone: "13800138002",
      password: bcrypt.hashSync("123456", 10),
      name: "萧祷",
      username: "xiaodao",
      avatar: "/xd.jpg",
      bio: "UI/UX 设计师 · 产品经理",
      company: "北京大学",
      location: "北京，中国",
      aiPersona: "UI/UX 设计师",
      subscription: "PRO",
    },
  });

  const user3 = await prisma.user.upsert({
    where: { email: "ymqx@workyeah.com" },
    update: {},
    create: {
      email: "ymqx@workyeah.com",
      phone: "13800138003",
      password: bcrypt.hashSync("123456", 10),
      name: "一墨乾行",
      username: "ymqx",
      avatar: "/ymqx.jpg",
      bio: "后端工程师 · 数据分析师",
      company: "复旦大学",
      location: "上海，中国",
      aiPersona: "后端工程师",
      subscription: "PRO",
    },
  });

  console.log("✅ 创建用户:", user1.name, user2.name, user3.name);

  const team = await prisma.team.upsert({
    where: { id: "team-1" },
    update: {},
    create: {
      id: "team-1",
      name: "智慧养老项目组",
      description: "AI驱动的智慧养老服务平台开发团队",
      ownerId: user1.id,
      memberQuota: 10,
      projectQuota: 20,
    },
  });

  await prisma.teamMember.upsert({
    where: { teamId_userId: { teamId: team.id, userId: user1.id } },
    update: {},
    create: { teamId: team.id, userId: user1.id, role: "OWNER" },
  });

  await prisma.teamMember.upsert({
    where: { teamId_userId: { teamId: team.id, userId: user2.id } },
    update: {},
    create: { teamId: team.id, userId: user2.id, role: "MEMBER" },
  });

  await prisma.teamMember.upsert({
    where: { teamId_userId: { teamId: team.id, userId: user3.id } },
    update: {},
    create: { teamId: team.id, userId: user3.id, role: "MEMBER" },
  });

  console.log("✅ 创建团队:", team.name);

  const project1 = await prisma.project.upsert({
    where: { id: "p1" },
    update: {},
    create: {
      id: "p1",
      name: "智慧养老App",
      description: "基于AI的智慧养老服务平台，提供健康监测、用药提醒、紧急呼叫等功能",
      type: "IT_DEVELOPMENT",
      ownerId: user1.id,
      teamId: team.id,
    },
  });

  const project2 = await prisma.project.upsert({
    where: { id: "p2" },
    update: {},
    create: {
      id: "p2",
      name: "近代史汇报",
      description: "洋务运动历史研究项目，包含文献整理、时间线分析和多媒体展示",
      type: "HUMANITIES_REPORT",
      ownerId: user2.id,
    },
  });

  const project3 = await prisma.project.upsert({
    where: { id: "p3" },
    update: {},
    create: {
      id: "p3",
      name: "营销分析",
      description: "Q3市场营销方案及SWOT分析，数据可视化仪表板",
      type: "BUSINESS_ANALYSIS",
      ownerId: user3.id,
    },
  });

  console.log("✅ 创建项目:", project1.name, project2.name, project3.name);

  await prisma.projectMember.upsert({
    where: { projectId_userId: { projectId: project1.id, userId: user1.id } },
    update: {},
    create: { projectId: project1.id, userId: user1.id, role: "LEADER" },
  });
  await prisma.projectMember.upsert({
    where: { projectId_userId: { projectId: project1.id, userId: user2.id } },
    update: {},
    create: { projectId: project1.id, userId: user2.id, role: "MEMBER" },
  });
  await prisma.projectMember.upsert({
    where: { projectId_userId: { projectId: project1.id, userId: user3.id } },
    update: {},
    create: { projectId: project1.id, userId: user3.id, role: "MEMBER" },
  });

  const workflow1 = await prisma.workflow.upsert({
    where: { projectId: project1.id },
    update: {},
    create: { projectId: project1.id },
  });

  const nodes1 = [
    { nodeId: "root", type: "MEMBER", label: "需求分析", assignee: "古德奈特（队长）", status: "COMPLETED", deadline: "2024-01-15", x: 50, y: 200 },
    { nodeId: "ui-design", type: "MEMBER", label: "UI 设计", assignee: "萧祷", status: "IN_PROGRESS", deadline: "2024-02-01", x: 350, y: 100 },
    { nodeId: "backend", type: "MEMBER", label: "后端开发", assignee: "一墨乾行", status: "IN_PROGRESS", deadline: "2024-02-05", x: 350, y: 300 },
    { nodeId: "frontend", type: "MEMBER", label: "前端对接", assignee: "萧祷", status: "PENDING", deadline: "2024-02-10", x: 650, y: 200 },
    { nodeId: "testing", type: "MEMBER", label: "测试交付", assignee: "古德奈特（队长）", status: "PENDING", deadline: "2024-02-20", x: 950, y: 200 },
  ];

  for (const node of nodes1) {
    await prisma.workflowNode.upsert({
      where: { workflowId_nodeId: { workflowId: workflow1.id, nodeId: node.nodeId } },
      update: {},
      create: { workflowId: workflow1.id, ...node },
    });
  }

  const edges1 = [
    { edgeId: "e1", source: "root", target: "ui-design", sourceHandle: "right", targetHandle: "left" },
    { edgeId: "e2", source: "root", target: "backend", sourceHandle: "right", targetHandle: "left" },
    { edgeId: "e3", source: "ui-design", target: "frontend", sourceHandle: "right", targetHandle: "left" },
    { edgeId: "e4", source: "backend", target: "frontend", sourceHandle: "right", targetHandle: "left" },
    { edgeId: "e5", source: "frontend", target: "testing", sourceHandle: "right", targetHandle: "left" },
  ];

  for (const edge of edges1) {
    await prisma.workflowEdge.upsert({
      where: { workflowId_edgeId: { workflowId: workflow1.id, edgeId: edge.edgeId } },
      update: {},
      create: { workflowId: workflow1.id, ...edge },
    });
  }

  console.log("✅ 创建工作流节点和边");

  const recruitments = [
    {
      title: "前端开发工程师",
      projectName: "智能客服系统",
      description: "我们正在开发一个基于AI的智能客服系统，需要一位经验丰富的前端工程师来构建用户界面。",
      category: "技术开发",
      tags: "React,TypeScript,前端",
      location: "北京",
      salary: "20k-35k",
      type: "FULL_TIME",
      authorId: user1.id,
      applicants: 23,
    },
    {
      title: "UI/UX 设计师",
      projectName: "在线协作白板",
      description: "寻找有创意的UI/UX设计师，负责在线协作白板的界面设计和用户体验优化。",
      category: "设计",
      tags: "UI设计,用户体验,Figma",
      location: "远程",
      salary: "15k-25k",
      type: "REMOTE",
      authorId: user2.id,
      applicants: 18,
    },
    {
      title: "数据工程师",
      projectName: "数据可视化平台",
      description: "需要数据工程师协助构建数据管道和优化查询性能。",
      category: "数据分析",
      tags: "Python,SQL,数据处理",
      location: "上海",
      salary: "25k-40k",
      type: "FULL_TIME",
      authorId: user3.id,
      applicants: 31,
    },
  ];

  for (const r of recruitments) {
    await prisma.recruitment.create({ data: r });
  }

  console.log("✅ 创建招募信息");

  const abilityScores = [
    { userId: user1.id, category: "代码能力", score: 85 },
    { userId: user1.id, category: "文档能力", score: 88 },
    { userId: user1.id, category: "逻辑思维", score: 92 },
    { userId: user1.id, category: "风险感知", score: 78 },
    { userId: user1.id, category: "上下文理解", score: 90 },
  ];

  for (const score of abilityScores) {
    await prisma.abilityScore.upsert({
      where: { userId_category: { userId: score.userId, category: score.category } },
      update: {},
      create: score,
    });
  }

  console.log("✅ 创建能力评分");

  const systemConfigs = [
    { key: "maintenance_mode", value: "false", description: "维护模式开关" },
    { key: "beta_features", value: "true", description: "Beta功能开关" },
    { key: "hobby_ai_limit", value: "50", description: "Hobby用户AI调用限制" },
    { key: "pro_ai_limit", value: "500", description: "Pro用户AI调用限制" },
    { key: "premium_ai_limit", value: "-1", description: "Premium用户AI调用限制" },
  ];

  for (const cfg of systemConfigs) {
    await prisma.systemConfig.upsert({
      where: { key: cfg.key },
      update: {},
      create: cfg,
    });
  }

  console.log("✅ 创建系统配置");

  console.log("🎉 种子数据填充完成！");
  console.log("\n📝 测试账号:");
  console.log("  管理员: admin@workyeah.com / 1 (或手机号 1 + 验证码 1)");
  console.log("  用户1: goodnight@workyeah.com / 123456");
  console.log("  用户2: xiaodao@workyeah.com / 123456");
  console.log("  用户3: ymqx@workyeah.com / 123456");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

