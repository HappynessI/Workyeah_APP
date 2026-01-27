# WorkYeah Web

基于 AI 驱动的智能协作工作平台，帮助团队高效管理项目、任务和工作流。

## 技术栈

### 前端
- **Next.js 16** - React 全栈框架
- **React 19** - UI 框架
- **TypeScript** - 类型安全
- **Tailwind CSS 4** - 样式框架
- **shadcn/ui** - UI 组件库
- **Zod** - 数据验证
- **React Flow** - 工作流可视化

### 后端
- **tRPC** - 端到端类型安全 API
- **Prisma 5** - 数据库 ORM
- **SQLite** - 轻量级数据库
- **bcryptjs** - 密码加密

## 快速开始

### 环境要求
- Node.js 18+
- npm 或 pnpm

### 安装依赖

```bash
npm install --legacy-peer-deps
```

### 数据库初始化

```bash
# 生成 Prisma Client
npx prisma generate

# 推送数据库架构
npx prisma db push

# 填充种子数据
npm run db:seed
```

### 启动开发服务器

```bash
npm run dev
```

访问 http://localhost:3000

## 测试账号

| 角色 | 邮箱 | 密码 | 说明 |
|------|------|------|------|
| 管理员 | admin@workyeah.com | 1 | 超级管理员，手机号 `1` + 验证码 `1` 也可登录 |
| 用户1 | goodnight@workyeah.com | 123456 | 古德奈特，全栈架构师 |
| 用户2 | xiaodao@workyeah.com | 123456 | 萧祷，UI/UX 设计师 |
| 用户3 | ymqx@workyeah.com | 123456 | 一墨乾行，后端工程师 |

## 项目结构

```
workyeah_web/
├── app/                    # Next.js App Router 页面
│   ├── api/               # API 路由
│   │   └── trpc/          # tRPC API 端点
│   ├── workspace/         # 工作台页面
│   ├── marketplace/       # 招募大厅
│   ├── calendar/          # 日历页面
│   ├── my-workflows/      # 我的工作流
│   ├── admin/             # 管理后台
│   ├── login/             # 登录页
│   └── register/          # 注册页
├── components/            # React 组件
│   ├── ui/               # 基础 UI 组件 (shadcn)
│   ├── left-sidebar.tsx  # 左侧导航栏
│   ├── chat-column.tsx   # 聊天面板
│   ├── work-panel.tsx    # 工作面板
│   └── ...
├── lib/                   # 工具库
│   ├── db.ts             # Prisma 客户端
│   ├── trpc.ts           # tRPC 客户端配置
│   └── initial-projects.ts # 初始项目数据
├── server/               # 后端代码
│   ├── trpc.ts          # tRPC 服务端配置
│   ├── context.ts       # 请求上下文
│   └── routers/         # API 路由
│       ├── index.ts     # 路由聚合
│       ├── user.ts      # 用户相关
│       ├── project.ts   # 项目相关
│       ├── workflow.ts  # 工作流相关
│       ├── team.ts      # 团队相关
│       └── recruitment.ts # 招募相关
├── prisma/
│   ├── schema.prisma    # 数据库模型
│   ├── seed.ts          # 种子数据
│   └── dev.db           # SQLite 数据库文件
└── public/              # 静态资源
```

## 核心功能

### 🏠 工作台
- 项目管理与切换
- 任务树视图
- AI 助手对话
- 工作流可视化编辑

### 📋 任务管理
- 任务详情查看
- 子任务清单
- 进度追踪
- 附件管理

### 🔄 工作流
- 可视化工作流编辑器
- 节点拖拽与连接
- 工作流保存与加载
- 团队协作分配

### 👥 团队协作
- 团队创建与管理
- 成员邀请
- 角色权限控制

### 🎯 招募大厅
- 发布招募信息
- 搜索与筛选
- 收藏功能

### 📅 日历
- 任务截止日期
- 日程管理

## API 路由

tRPC API 提供以下路由：

- `user` - 用户认证、个人信息管理
- `project` - 项目 CRUD、成员管理
- `workflow` - 工作流节点和边管理
- `team` - 团队管理
- `recruitment` - 招募信息管理

## 数据库命令

```bash
# 查看数据库
npx prisma studio

# 重置数据库
npx prisma db push --force-reset
npm run db:seed

# 生成迁移
npx prisma migrate dev --name <migration_name>
```

## 构建部署

```bash
# 构建生产版本
npm run build

# 启动生产服务
npm run start
```

## 开发说明

### 添加新的 API 路由

1. 在 `server/routers/` 下创建新路由文件
2. 在 `server/routers/index.ts` 中注册路由
3. 前端通过 `trpc.xxx.useQuery()` 或 `trpc.xxx.useMutation()` 调用

### 数据库模型修改

1. 修改 `prisma/schema.prisma`
2. 运行 `npx prisma db push`
3. 运行 `npx prisma generate`

## License

MIT

