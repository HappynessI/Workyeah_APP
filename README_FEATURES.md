# WorkYeah 功能文档 (Vue 3 版本)

## 项目概述

WorkYeah Vue 3 版本是基于 uni-app 框架的跨平台团队协作应用，采用 Vue 3 Composition API 进行重构，提供更优的代码组织方式和类型支持。应用涵盖项目管理、任务协作、AI 辅助、社区交流等核心功能模块。

---

## 技术架构

| 模块 | 技术方案 |
|------|----------|
| 前端框架 | Vue 3 + uni-app |
| 状态管理 | Composition API (ref, reactive) |
| 组合式函数 | composables 目录 |
| 后端服务 | Supabase |
| 认证系统 | Supabase Auth |
| 数据库 | Supabase PostgreSQL |
| 实时通信 | Supabase Realtime |

### 支持平台

- Android / iOS 原生应用
- 微信小程序
- 支付宝小程序
- 百度小程序
- 字节跳动小程序

---

## 与 Vue 2 版本的差异

| 特性 | Vue 2 版本 | Vue 3 版本 |
|------|-----------|-----------|
| 组件定义 | Options API | Composition API (script setup) |
| 响应式数据 | data() 函数 | ref() / reactive() |
| 生命周期 | mounted/created | onMounted / onUnmounted |
| 逻辑复用 | mixins | composables |
| 应用创建 | new Vue() | createSSRApp() |
| 导航方式 | switchTab | navigateTo (部分页面) |

---

## 功能模块

### 1. 用户系统

| 页面 | 路径 | 功能描述 |
|------|------|----------|
| 启动页 | /pages/splash/splash | 应用启动引导页 |
| 登录 | /pages/login/login | 邮箱密码登录 |
| 注册 | /pages/register/register | 新用户注册 |

**认证流程**
1. 用户输入邮箱密码
2. 调用 Supabase Auth signInWithPassword
3. 存储登录状态至本地 Storage
4. 跳转至首页

---

### 2. 首页工作台

采用 Composition API 重构的响应式首页，包含以下 Tab:

| Tab | 功能描述 |
|-----|----------|
| 协作 | 项目列表展示，支持未读消息提示 |
| 任务 | 个人任务列表，关联项目与截止日期 |
| 社区 | 模板/项目/招募三大社区板块入口 |
| 我的 | 个人中心入口 |

**组件状态管理**
```javascript
const activeTab = ref('collaboration')
const projects = ref([])
const tasks = ref([])
const showChatWindow = ref(false)
```

---

### 3. 项目管理

| 页面 | 路径 | 功能描述 |
|------|------|----------|
| 项目详情 | /pages/project-detail/project-detail | 项目信息与成员管理 |
| 项目工作台 | /pages/project-workspace/project-workspace | 协作主界面 |
| 任务树 | /pages/task-tree/task-tree | 任务层级可视化 |
| 任务详情 | /pages/task-detail/task-detail | 任务编辑与状态管理 |
| 产出分析 | /pages/progress-analysis/progress-analysis | 团队效能分析 |
| 资产管理 | /pages/assets/assets | 项目文件管理 |

---

### 4. 日程管理

| 页面 | 路径 | 功能描述 |
|------|------|----------|
| 日历 | /pages/calendar/calendar | 可视化日历视图 |
| 日程 | /pages/schedule/schedule | 日程事项列表 |

---

### 5. 社区功能

| 页面 | 路径 | 功能描述 |
|------|------|----------|
| 工作流集市 | /pages/marketplace/marketplace | 模板市场（支持下拉刷新） |
| 项目展示 | /pages/projects-showcase/projects-showcase | 社区项目浏览 |
| 项目详情 | /pages/project-showcase-detail/project-showcase-detail | 展示项目详情 |
| 招募中心 | /pages/recruitment/recruitment | 合作招募平台 |

---

### 6. AI 智能助手

**核心功能**
- 小耶 Copilot: 上下文感知的智能对话
- 智能体架构图: 中枢与子智能体的关系可视化
- 个性化任务引导: 基于用户画像生成执行方案
- 快捷指令: 预置常用操作

**智能体数据结构**
```javascript
const agentNodes = ref([
  {
    id: 'gdnt',
    name: '古德奈特',
    role: '队长',
    persona: '专家型',
    tone: '专业、高效、目标导向',
    expertise: ['项目管理', '需求分析', '团队协调'],
    workPattern: '注重规划和执行，善于分配任务和把控进度'
  }
  // ...
])
```

---

### 7. 个人中心

| 页面 | 路径 | 功能描述 |
|------|------|----------|
| 个人主页 | /pages/profile/profile | 用户信息与功能入口 |
| 我的仓库 | /pages/profile/repositories | 仓库管理 |
| 我的收藏 | /pages/profile/favorites | 收藏内容 |
| AI 设置 | /pages/profile/ai-settings | AI 能力配置 |
| 订阅计划 | /pages/profile/subscription | 会员订阅 |
| 系统设置 | /pages/profile/settings | 应用设置 |

---

## Composables 组合式函数

### useData

位置: `/composables/useData.js`

提供统一的数据加载接口:

```javascript
import { useData } from '@/composables/useData.js'

const {
  isLoading,           // 加载状态
  loadError,           // 错误信息
  loadProjects,        // 加载项目列表
  loadTasks,           // 加载任务列表
  loadCommunityItems,  // 加载社区内容
  loadFavorites,       // 加载收藏
  loadAgentNodes,      // 加载智能体配置
  getUsers,            // 获取用户列表
  getUserByName,       // 按名称查找用户
  isBackendEnabled     // 后端服务状态
} = useData()
```

---

## 数据服务层

### API 封装 (utils/api.js)

```javascript
// 认证
initApi()
login(email, password)
logout()

// 数据查询
getMyProjects()
getProject(projectId)
getTasks(projectId)
getMessages(projectId)
getMyFavorites()
getCommunityItems(type)
getSubscriptionPlans()
getAiAgents()

// 实时订阅
subscribeToMessages(projectId, callback)
unsubscribe(channel)
```

### Supabase 客户端 (utils/supabase.js)

- 自动 Token 刷新
- 会话持久化 (uni.getStorageSync)
- PostgreSQL 实时变更订阅

---

## 目录结构

```
workyeah_vue3/
├── composables/             # 组合式函数
│   └── useData.js          # 数据加载 composable
├── pages/                   # 页面文件
│   ├── splash/             # 启动页
│   ├── login/              # 登录
│   ├── register/           # 注册
│   ├── index/              # 首页 (Composition API)
│   ├── project-detail/     # 项目详情
│   ├── project-workspace/  # 项目工作台
│   ├── task-tree/          # 任务树
│   ├── task-detail/        # 任务详情
│   ├── calendar/           # 日历
│   ├── schedule/           # 日程
│   ├── marketplace/        # 工作流集市
│   ├── projects-showcase/  # 项目展示
│   ├── recruitment/        # 招募中心
│   ├── ai-chat/            # AI 对话
│   ├── progress-analysis/  # 产出分析
│   ├── assets/             # 资产管理
│   └── profile/            # 个人中心
├── components/              # 公共组件
│   └── left-sidebar/       # 侧边栏组件
├── utils/                   # 工具函数
│   ├── api.js              # API 统一封装
│   ├── supabase.js         # Supabase 客户端配置
│   └── dataService.js      # 数据服务抽象层
├── config/                  # 配置文件
├── static/                  # 静态资源 (PNG 图标)
├── uniCloud-aliyun/        # 阿里云 uniCloud 配置
├── uni_modules/            # uni-app 插件模块
├── pages.json              # 页面路由配置
├── manifest.json           # 应用配置
├── main.js                 # 应用入口 (createSSRApp)
├── App.vue                 # 根组件
└── uni.scss                # 全局样式变量
```

---

## 页面路由配置

TabBar 配置（简化版，仅首页入口）:

```json
{
  "tabBar": {
    "custom": true,
    "color": "#94a3b8",
    "selectedColor": "#336df4",
    "list": [
      {
        "pagePath": "pages/index/index",
        "text": "首页"
      }
    ]
  }
}
```

---

## 开发规范

### 组件编写

```vue
<script setup>
import { ref, onMounted, onUnmounted } from 'vue'

// 响应式状态
const data = ref(null)

// 生命周期
onMounted(() => {
  // 初始化逻辑
})

// 方法
function handleClick() {
  // 处理逻辑
}
</script>
```

### 样式规范

- 使用 SCSS 预处理器
- Scoped 样式隔离
- CSS 变量定义状态栏高度等系统值
- 响应式布局适配多端

---

## 版本信息

- 应用版本: 1.0.0
- Vue 版本: 3.x
- uni-app 编译器版本: 3

