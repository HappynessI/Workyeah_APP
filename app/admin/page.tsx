"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { 
  Users, Building2, FolderKanban, ShieldCheck, Bot, CreditCard, 
  Settings, BarChart3, FileText, Search, Plus, MoreHorizontal,
  ChevronDown, Bell, LogOut, Home, Check, X, Edit2, Trash2,
  Eye, Ban, UserPlus, Download, Upload, Filter, RefreshCw,
  AlertTriangle, MessageSquare, Flag, Zap, Gift, Globe,
  Database, Activity, Lock, Clock, TrendingUp, DollarSign,
  UserCheck, Shield, Sparkles, ToggleLeft, ToggleRight
} from "lucide-react"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog"

const mockUsers = [
  { id: 1, name: "古德奈特", email: "goodnight@example.com", avatar: "/gdnt.jpg", role: "普通用户", status: "活跃", joinDate: "2024-01-15", lastActive: "2小时前", projects: 12 },
  { id: 2, name: "萧祷", email: "xiaodao@example.com", avatar: "/xd.jpg", role: "项目管理员", status: "活跃", joinDate: "2024-02-20", lastActive: "30分钟前", projects: 8 },
  { id: 3, name: "一墨乾行", email: "ymqx@example.com", avatar: "/ymqx.jpg", role: "普通用户", status: "活跃", joinDate: "2024-03-10", lastActive: "1天前", projects: 5 },
  { id: 4, name: "中国总统", email: "president@example.com", avatar: "/zt.jpg", role: "普通用户", status: "禁用", joinDate: "2024-04-05", lastActive: "7天前", projects: 2 },
  { id: 5, name: "Johnny", email: "johnny@example.com", avatar: "/john.jpg", role: "普通用户", status: "活跃", joinDate: "2024-05-12", lastActive: "3小时前", projects: 6 },
]

const mockTeams = [
  { id: 1, name: "智慧养老项目组", members: 5, projects: 3, quota: { members: 10, projects: 20 }, leader: "古德奈特", createdAt: "2024-01-20" },
  { id: 2, name: "AI 助手研发团队", members: 8, projects: 5, quota: { members: 15, projects: 30 }, leader: "萧祷", createdAt: "2024-02-15" },
  { id: 3, name: "移动端开发组", members: 4, projects: 2, quota: { members: 8, projects: 15 }, leader: "一墨乾行", createdAt: "2024-03-01" },
]

const mockProjects = [
  { id: 1, name: "智慧养老APP", team: "智慧养老项目组", status: "进行中", tasks: 24, completion: 65, createdAt: "2024-01-25", leader: "古德奈特" },
  { id: 2, name: "小耶 AI 助手", team: "AI 助手研发团队", status: "进行中", tasks: 18, completion: 45, createdAt: "2024-02-20", leader: "萧祷" },
  { id: 3, name: "WorkYeah Web端", team: "移动端开发组", status: "已完成", tasks: 30, completion: 100, createdAt: "2024-03-05", leader: "一墨乾行" },
  { id: 4, name: "数据分析平台", team: "AI 助手研发团队", status: "已归档", tasks: 15, completion: 80, createdAt: "2024-01-10", leader: "萧祷" },
]

const mockReports = [
  { id: 1, type: "项目展示", content: "智慧养老APP展示", reporter: "匿名用户", reason: "内容不实", status: "待处理", createdAt: "2024-06-15" },
  { id: 2, type: "招募信息", content: "招募前端开发", reporter: "李四", reason: "联系方式无效", status: "已处理", createdAt: "2024-06-14" },
  { id: 3, type: "用户评论", content: "项目评论区", reporter: "张三", reason: "言语不当", status: "待处理", createdAt: "2024-06-13" },
]

const mockOrders = [
  { id: "ORD001", user: "古德奈特", plan: "Pro+", amount: 98, status: "已支付", payMethod: "微信支付", createdAt: "2024-06-10" },
  { id: "ORD002", user: "萧祷", plan: "Pro", amount: 22, status: "已支付", payMethod: "支付宝", createdAt: "2024-06-08" },
  { id: "ORD003", user: "一墨乾行", plan: "Premium", amount: 486, status: "待支付", payMethod: "-", createdAt: "2024-06-15" },
  { id: "ORD004", user: "张三", plan: "Pro", amount: 22, status: "已退款", payMethod: "微信支付", createdAt: "2024-06-01" },
]

const mockLogs = [
  { id: 1, user: "Fine", action: "禁用用户", target: "张三", ip: "192.168.1.100", time: "2024-06-15 14:30:25" },
  { id: 2, user: "Fine", action: "删除项目", target: "测试项目", ip: "192.168.1.100", time: "2024-06-15 13:20:10" },
  { id: 3, user: "Fine", action: "发布公告", target: "系统维护通知", ip: "192.168.1.100", time: "2024-06-14 18:45:00" },
  { id: 4, user: "Fine", action: "修改配额", target: "AI 助手研发团队", ip: "192.168.1.100", time: "2024-06-14 10:15:30" },
]

const statsData = {
  totalUsers: 1258,
  activeUsers: 892,
  totalProjects: 456,
  totalTeams: 78,
  monthlyRevenue: 28600,
  aiCalls: 125800,
  dau: 456,
  mau: 1024,
}

const mockNotifications = [
  { id: 1, type: "alert", title: "系统安全警告", content: "检测到异常登录尝试，IP: 192.168.1.105", time: "5分钟前", read: false },
  { id: 2, type: "user", title: "新用户注册", content: "用户 张明 完成注册并通过审核", time: "15分钟前", read: false },
  { id: 3, type: "report", title: "举报待处理", content: "收到新的内容举报，请及时处理", time: "30分钟前", read: false },
  { id: 4, type: "payment", title: "订阅付款成功", content: "用户 古德奈特 升级至 Pro+ 套餐", time: "1小时前", read: true },
  { id: 5, type: "system", title: "系统更新完成", content: "v2.1.0 版本已成功部署", time: "2小时前", read: true },
  { id: 6, type: "ai", title: "AI 配额预警", content: "本月 AI 调用量已达 80%", time: "3小时前", read: true },
]

export default function AdminDashboard() {
  const router = useRouter()
  const [activeModule, setActiveModule] = useState("overview")
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedUser, setSelectedUser] = useState<typeof mockUsers[0] | null>(null)
  const [isUserModalOpen, setIsUserModalOpen] = useState(false)
  const [users, setUsers] = useState(mockUsers)
  const [teams, setTeams] = useState(mockTeams)
  const [projects, setProjects] = useState(mockProjects)
  const [maintenanceMode, setMaintenanceMode] = useState(false)
  const [betaFeatures, setBetaFeatures] = useState(true)
  const [showNotifications, setShowNotifications] = useState(false)
  const [notifications, setNotifications] = useState(mockNotifications)

  const unreadCount = notifications.filter(n => !n.read).length

  const markAsRead = (id: number) => {
    setNotifications(notifications.map(n => n.id === id ? { ...n, read: true } : n))
  }

  const markAllAsRead = () => {
    setNotifications(notifications.map(n => ({ ...n, read: true })))
  }

  const getNotificationIcon = (type: string) => {
    switch (type) {
      case "alert": return <AlertTriangle className="h-4 w-4 text-red-500" />
      case "user": return <UserPlus className="h-4 w-4 text-blue-500" />
      case "report": return <Flag className="h-4 w-4 text-orange-500" />
      case "payment": return <CreditCard className="h-4 w-4 text-green-500" />
      case "system": return <Settings className="h-4 w-4 text-purple-500" />
      case "ai": return <Bot className="h-4 w-4 text-indigo-500" />
      default: return <Bell className="h-4 w-4 text-slate-500" />
    }
  }

  useEffect(() => {
    const isAdmin = localStorage.getItem("isAdmin")
    if (isAdmin !== "true") {
      router.push("/login")
    }
  }, [router])

  const handleLogout = () => {
    localStorage.removeItem("isLoggedIn")
    localStorage.removeItem("userName")
    localStorage.removeItem("isAdmin")
    router.push("/login")
  }

  const toggleUserStatus = (userId: number) => {
    setUsers(users.map(u => 
      u.id === userId ? { ...u, status: u.status === "活跃" ? "禁用" : "活跃" } : u
    ))
  }

  const sidebarItems = [
    { id: "overview", label: "数据概览", icon: Home },
    { id: "users", label: "用户管理", icon: Users },
    { id: "teams", label: "团队管理", icon: Building2 },
    { id: "projects", label: "项目管理", icon: FolderKanban },
    { id: "content", label: "内容审核", icon: ShieldCheck },
    { id: "ai", label: "AI 配置", icon: Bot },
    { id: "billing", label: "订阅计费", icon: CreditCard },
    { id: "system", label: "系统配置", icon: Settings },
    { id: "stats", label: "数据统计", icon: BarChart3 },
    { id: "logs", label: "日志安全", icon: FileText },
  ]

  return (
    <div className="min-h-screen bg-slate-100 flex">
      {/* Sidebar */}
      <div className="w-64 bg-slate-900 text-white flex flex-col h-screen sticky top-0">
        <div className="p-4 border-b border-slate-700">
          <div className="flex items-center gap-3">
            <img src="/littleyeah.png" alt="WorkYeah" className="h-10 w-10 rounded-lg" />
            <div>
              <h1 className="font-bold text-lg">WorkYeah</h1>
              <p className="text-xs text-slate-400">管理后台</p>
            </div>
          </div>
        </div>

        <nav className="flex-1 p-3 space-y-1">
          {sidebarItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveModule(item.id)}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-colors ${
                activeModule === item.id 
                  ? "bg-[#4895ff] text-white" 
                  : "text-slate-300 hover:bg-slate-800"
              }`}
            >
              <item.icon className="h-5 w-5" />
              {item.label}
            </button>
          ))}
        </nav>

        <div className="p-4 border-t border-slate-700">
          <div className="flex items-center gap-3">
            <img src="/Fine.jpg" alt="Fine" className="h-10 w-10 rounded-full object-cover" />
            <div className="flex-1 min-w-0">
              <p className="font-medium text-sm truncate">Fine</p>
              <p className="text-xs text-slate-400">超级管理员</p>
            </div>
            <button onClick={handleLogout} className="p-2 hover:bg-slate-800 rounded-lg">
              <LogOut className="h-4 w-4 text-slate-400" />
            </button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        {/* Header */}
        <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-6">
          <div className="flex items-center gap-4">
            <h2 className="text-xl font-semibold text-slate-900">
              {sidebarItems.find(i => i.id === activeModule)?.label}
            </h2>
          </div>
          <div className="flex items-center gap-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
              <Input
                placeholder="搜索..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-9 w-64 h-9 bg-slate-50 border-slate-200"
              />
            </div>
            <div className="relative">
              <button 
                onClick={() => setShowNotifications(!showNotifications)}
                className="relative p-2 hover:bg-slate-100 rounded-lg"
              >
                <Bell className="h-5 w-5 text-slate-600" />
                {unreadCount > 0 && (
                  <span className="absolute top-1 right-1 h-4 w-4 bg-red-500 rounded-full flex items-center justify-center">
                    <span className="text-[10px] text-white font-medium">{unreadCount}</span>
                  </span>
                )}
              </button>

              {showNotifications && (
                <div className="absolute right-0 top-12 w-96 bg-white rounded-xl shadow-2xl border border-slate-200 z-50 overflow-hidden">
                  <div className="p-4 border-b border-slate-100 flex items-center justify-between">
                    <div>
                      <h3 className="font-semibold text-slate-900">通知中心</h3>
                      <p className="text-xs text-slate-500">{unreadCount} 条未读消息</p>
                    </div>
                    {unreadCount > 0 && (
                      <button 
                        onClick={markAllAsRead}
                        className="text-xs text-[#4895ff] hover:underline"
                      >
                        全部标为已读
                      </button>
                    )}
                  </div>
                  <div className="max-h-96 overflow-y-auto">
                    {notifications.map((notification) => (
                      <div 
                        key={notification.id}
                        onClick={() => markAsRead(notification.id)}
                        className={`p-4 border-b border-slate-50 hover:bg-slate-50 cursor-pointer transition-colors ${!notification.read ? 'bg-blue-50/50' : ''}`}
                      >
                        <div className="flex items-start gap-3">
                          <div className={`mt-0.5 p-2 rounded-lg ${!notification.read ? 'bg-white shadow-sm' : 'bg-slate-100'}`}>
                            {getNotificationIcon(notification.type)}
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-2">
                              <p className={`text-sm ${!notification.read ? 'font-semibold text-slate-900' : 'font-medium text-slate-700'}`}>
                                {notification.title}
                              </p>
                              {!notification.read && (
                                <span className="h-2 w-2 bg-[#4895ff] rounded-full"></span>
                              )}
                            </div>
                            <p className="text-xs text-slate-500 mt-0.5 line-clamp-1">{notification.content}</p>
                            <p className="text-xs text-slate-400 mt-1">{notification.time}</p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                  <div className="p-3 border-t border-slate-100 bg-slate-50">
                    <button className="w-full text-center text-sm text-[#4895ff] hover:underline">
                      查看全部通知
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </header>

        {/* Content Area */}
        <main className="flex-1 p-6 overflow-auto">
          {/* Overview Module */}
          {activeModule === "overview" && (
            <div className="space-y-6">
              <div className="grid grid-cols-4 gap-4">
                <Card className="bg-white border-2 border-[#4895ff]">
                  <CardContent className="p-5">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-slate-500 text-sm">总用户数</p>
                        <p className="text-3xl font-bold mt-1 text-slate-900">{statsData.totalUsers.toLocaleString()}</p>
                        <p className="text-slate-400 text-xs mt-1">活跃: {statsData.activeUsers}</p>
                      </div>
                      <Users className="h-12 w-12 text-[#4895ff]" />
                    </div>
                  </CardContent>
                </Card>
                <Card className="bg-white border-2 border-[#4895ff]">
                  <CardContent className="p-5">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-slate-500 text-sm">项目总数</p>
                        <p className="text-3xl font-bold mt-1 text-slate-900">{statsData.totalProjects}</p>
                        <p className="text-slate-400 text-xs mt-1">团队: {statsData.totalTeams}</p>
                      </div>
                      <FolderKanban className="h-12 w-12 text-[#4895ff]" />
                    </div>
                  </CardContent>
                </Card>
                <Card className="bg-white border-2 border-[#4895ff]">
                  <CardContent className="p-5">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-slate-500 text-sm">AI 调用量</p>
                        <p className="text-3xl font-bold mt-1 text-slate-900">{(statsData.aiCalls / 1000).toFixed(1)}K</p>
                        <p className="text-slate-400 text-xs mt-1">本月</p>
                      </div>
                      <Bot className="h-12 w-12 text-[#4895ff]" />
                    </div>
                  </CardContent>
                </Card>
                <Card className="bg-white border-2 border-[#4895ff]">
                  <CardContent className="p-5">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-slate-500 text-sm">月收入</p>
                        <p className="text-3xl font-bold mt-1 text-slate-900">¥{statsData.monthlyRevenue.toLocaleString()}</p>
                        <p className="text-slate-400 text-xs mt-1">+12.5%</p>
                      </div>
                      <DollarSign className="h-12 w-12 text-[#4895ff]" />
                    </div>
                  </CardContent>
                </Card>
              </div>

              <div className="grid grid-cols-3 gap-6">
                <Card className="col-span-2">
                  <CardHeader className="pb-2">
                    <CardTitle className="text-base flex items-center justify-between">
                      最近用户活动
                      <Button variant="ghost" size="sm" className="text-[#4895ff]">查看全部</Button>
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      {users.slice(0, 5).map((user) => (
                        <div key={user.id} className="flex items-center justify-between py-2 border-b border-slate-100 last:border-0">
                          <div className="flex items-center gap-3">
                            {user.avatar ? (
                              <img src={user.avatar} alt={user.name} className="h-9 w-9 rounded-full object-cover" />
                            ) : (
                              <div className="h-9 w-9 rounded-full bg-slate-200 flex items-center justify-center text-sm font-medium text-slate-600">
                                {user.name[0]}
                              </div>
                            )}
                            <div>
                              <p className="font-medium text-sm text-slate-900">{user.name}</p>
                              <p className="text-xs text-slate-500">{user.email}</p>
                            </div>
                          </div>
                          <div className="text-right">
                            <Badge variant={user.status === "活跃" ? "default" : "secondary"} className={user.status === "活跃" ? "bg-green-100 text-green-700" : "bg-slate-100 text-slate-600"}>
                              {user.status}
                            </Badge>
                            <p className="text-xs text-slate-400 mt-1">{user.lastActive}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader className="pb-2">
                    <CardTitle className="text-base">待处理事项</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      <div className="flex items-center gap-3 p-3 bg-red-50 rounded-lg">
                        <Flag className="h-5 w-5 text-red-500" />
                        <div className="flex-1">
                          <p className="text-sm font-medium text-slate-900">举报待处理</p>
                          <p className="text-xs text-slate-500">3 条新举报</p>
                        </div>
                        <ChevronDown className="h-4 w-4 text-slate-400 rotate-[-90deg]" />
                      </div>
                      <div className="flex items-center gap-3 p-3 bg-yellow-50 rounded-lg">
                        <AlertTriangle className="h-5 w-5 text-yellow-500" />
                        <div className="flex-1">
                          <p className="text-sm font-medium text-slate-900">内容审核</p>
                          <p className="text-xs text-slate-500">5 条待审核</p>
                        </div>
                        <ChevronDown className="h-4 w-4 text-slate-400 rotate-[-90deg]" />
                      </div>
                      <div className="flex items-center gap-3 p-3 bg-blue-50 rounded-lg">
                        <CreditCard className="h-5 w-5 text-blue-500" />
                        <div className="flex-1">
                          <p className="text-sm font-medium text-slate-900">退款申请</p>
                          <p className="text-xs text-slate-500">2 条待处理</p>
                        </div>
                        <ChevronDown className="h-4 w-4 text-slate-400 rotate-[-90deg]" />
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          )}

          {/* Users Module */}
          {activeModule === "users" && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <Button variant="outline" size="sm" className="gap-2">
                    <Filter className="h-4 w-4" />
                    筛选
                  </Button>
                  <Button variant="outline" size="sm" className="gap-2">
                    <Download className="h-4 w-4" />
                    导出
                  </Button>
                </div>
                <div className="flex items-center gap-3">
                  <Button variant="outline" size="sm" className="gap-2">
                    <Upload className="h-4 w-4" />
                    批量导入
                  </Button>
                  <Button size="sm" className="gap-2 bg-[#4895ff] hover:bg-[#3a7fd9]">
                    <UserPlus className="h-4 w-4" />
                    邀请用户
                  </Button>
                </div>
              </div>

              <Card>
                <CardContent className="p-0">
                  <table className="w-full">
                    <thead className="bg-slate-50 border-b border-slate-200">
                      <tr>
                        <th className="text-left px-4 py-3 text-sm font-medium text-slate-600">用户</th>
                        <th className="text-left px-4 py-3 text-sm font-medium text-slate-600">角色</th>
                        <th className="text-left px-4 py-3 text-sm font-medium text-slate-600">状态</th>
                        <th className="text-left px-4 py-3 text-sm font-medium text-slate-600">项目数</th>
                        <th className="text-left px-4 py-3 text-sm font-medium text-slate-600">最后活跃</th>
                        <th className="text-left px-4 py-3 text-sm font-medium text-slate-600">加入时间</th>
                        <th className="text-right px-4 py-3 text-sm font-medium text-slate-600">操作</th>
                      </tr>
                    </thead>
                    <tbody>
                      {users.map((user) => (
                        <tr key={user.id} className="border-b border-slate-100 hover:bg-slate-50">
                          <td className="px-4 py-3">
                            <div className="flex items-center gap-3">
                              {user.avatar ? (
                                <img src={user.avatar} alt={user.name} className="h-9 w-9 rounded-full object-cover" />
                              ) : (
                                <div className="h-9 w-9 rounded-full bg-slate-200 flex items-center justify-center text-sm font-medium text-slate-600">
                                  {user.name[0]}
                                </div>
                              )}
                              <div>
                                <p className="font-medium text-sm text-slate-900">{user.name}</p>
                                <p className="text-xs text-slate-500">{user.email}</p>
                              </div>
                            </div>
                          </td>
                          <td className="px-4 py-3">
                            <Badge variant="outline" className="text-xs">{user.role}</Badge>
                          </td>
                          <td className="px-4 py-3">
                            <Badge className={user.status === "活跃" ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"}>
                              {user.status}
                            </Badge>
                          </td>
                          <td className="px-4 py-3 text-sm text-slate-600">{user.projects}</td>
                          <td className="px-4 py-3 text-sm text-slate-600">{user.lastActive}</td>
                          <td className="px-4 py-3 text-sm text-slate-600">{user.joinDate}</td>
                          <td className="px-4 py-3 text-right">
                            <DropdownMenu>
                              <DropdownMenuTrigger asChild>
                                <Button variant="ghost" size="sm">
                                  <MoreHorizontal className="h-4 w-4" />
                                </Button>
                              </DropdownMenuTrigger>
                              <DropdownMenuContent align="end">
                                <DropdownMenuItem onClick={() => { setSelectedUser(user); setIsUserModalOpen(true); }}>
                                  <Eye className="h-4 w-4 mr-2" />
                                  查看详情
                                </DropdownMenuItem>
                                <DropdownMenuItem>
                                  <Edit2 className="h-4 w-4 mr-2" />
                                  编辑
                                </DropdownMenuItem>
                                <DropdownMenuSeparator />
                                <DropdownMenuItem onClick={() => toggleUserStatus(user.id)}>
                                  <Ban className="h-4 w-4 mr-2" />
                                  {user.status === "活跃" ? "禁用" : "启用"}
                                </DropdownMenuItem>
                                <DropdownMenuItem className="text-red-600">
                                  <Trash2 className="h-4 w-4 mr-2" />
                                  删除
                                </DropdownMenuItem>
                              </DropdownMenuContent>
                            </DropdownMenu>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </CardContent>
              </Card>
            </div>
          )}

          {/* Teams Module */}
          {activeModule === "teams" && (
            <div className="space-y-4">
              <div className="flex items-center justify-end">
                <Button size="sm" className="gap-2 bg-[#4895ff] hover:bg-[#3a7fd9]">
                  <Plus className="h-4 w-4" />
                  创建团队
                </Button>
              </div>

              <div className="grid grid-cols-3 gap-4">
                {teams.map((team) => (
                  <Card key={team.id} className="hover:shadow-md transition-shadow">
                    <CardContent className="p-5">
                      <div className="flex items-start justify-between mb-4">
                        <div className="h-12 w-12 rounded-xl bg-gradient-to-br from-[#4895ff] to-[#336df4] flex items-center justify-center">
                          <Building2 className="h-6 w-6 text-white" />
                        </div>
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="ghost" size="sm">
                              <MoreHorizontal className="h-4 w-4" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            <DropdownMenuItem><Edit2 className="h-4 w-4 mr-2" />编辑</DropdownMenuItem>
                            <DropdownMenuItem><Settings className="h-4 w-4 mr-2" />配额设置</DropdownMenuItem>
                            <DropdownMenuSeparator />
                            <DropdownMenuItem className="text-red-600"><Trash2 className="h-4 w-4 mr-2" />解散团队</DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </div>
                      <h3 className="font-semibold text-slate-900 mb-1">{team.name}</h3>
                      <p className="text-sm text-slate-500 mb-4">负责人: {team.leader}</p>
                      <div className="grid grid-cols-2 gap-4 text-sm">
                        <div>
                          <p className="text-slate-400">成员</p>
                          <p className="font-medium text-slate-900">{team.members}/{team.quota.members}</p>
                        </div>
                        <div>
                          <p className="text-slate-400">项目</p>
                          <p className="font-medium text-slate-900">{team.projects}/{team.quota.projects}</p>
                        </div>
                      </div>
                      <div className="mt-4 pt-4 border-t border-slate-100">
                        <p className="text-xs text-slate-400">创建于 {team.createdAt}</p>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          )}

          {/* Projects Module */}
          {activeModule === "projects" && (
            <div className="space-y-4">
              <Tabs defaultValue="all" className="w-full">
                <TabsList className="bg-slate-100 p-1">
                  <TabsTrigger value="all">全部项目</TabsTrigger>
                  <TabsTrigger value="active">进行中</TabsTrigger>
                  <TabsTrigger value="completed">已完成</TabsTrigger>
                  <TabsTrigger value="archived">已归档</TabsTrigger>
                </TabsList>

                <TabsContent value="all" className="mt-4">
                  <Card>
                    <CardContent className="p-0">
                      <table className="w-full">
                        <thead className="bg-slate-50 border-b border-slate-200">
                          <tr>
                            <th className="text-left px-4 py-3 text-sm font-medium text-slate-600">项目名称</th>
                            <th className="text-left px-4 py-3 text-sm font-medium text-slate-600">团队</th>
                            <th className="text-left px-4 py-3 text-sm font-medium text-slate-600">负责人</th>
                            <th className="text-left px-4 py-3 text-sm font-medium text-slate-600">状态</th>
                            <th className="text-left px-4 py-3 text-sm font-medium text-slate-600">进度</th>
                            <th className="text-left px-4 py-3 text-sm font-medium text-slate-600">创建时间</th>
                            <th className="text-right px-4 py-3 text-sm font-medium text-slate-600">操作</th>
                          </tr>
                        </thead>
                        <tbody>
                          {projects.map((project) => (
                            <tr key={project.id} className="border-b border-slate-100 hover:bg-slate-50">
                              <td className="px-4 py-3">
                                <p className="font-medium text-sm text-slate-900">{project.name}</p>
                                <p className="text-xs text-slate-500">{project.tasks} 个任务</p>
                              </td>
                              <td className="px-4 py-3 text-sm text-slate-600">{project.team}</td>
                              <td className="px-4 py-3 text-sm text-slate-600">{project.leader}</td>
                              <td className="px-4 py-3">
                                <Badge className={
                                  project.status === "进行中" ? "bg-blue-100 text-blue-700" :
                                  project.status === "已完成" ? "bg-green-100 text-green-700" :
                                  "bg-slate-100 text-slate-600"
                                }>
                                  {project.status}
                                </Badge>
                              </td>
                              <td className="px-4 py-3">
                                <div className="flex items-center gap-2">
                                  <div className="w-20 h-2 bg-slate-200 rounded-full overflow-hidden">
                                    <div 
                                      className="h-full bg-[#4895ff] rounded-full"
                                      style={{ width: `${project.completion}%` }}
                                    />
                                  </div>
                                  <span className="text-sm text-slate-600">{project.completion}%</span>
                                </div>
                              </td>
                              <td className="px-4 py-3 text-sm text-slate-600">{project.createdAt}</td>
                              <td className="px-4 py-3 text-right">
                                <DropdownMenu>
                                  <DropdownMenuTrigger asChild>
                                    <Button variant="ghost" size="sm">
                                      <MoreHorizontal className="h-4 w-4" />
                                    </Button>
                                  </DropdownMenuTrigger>
                                  <DropdownMenuContent align="end">
                                    <DropdownMenuItem><Eye className="h-4 w-4 mr-2" />查看</DropdownMenuItem>
                                    <DropdownMenuItem><UserCheck className="h-4 w-4 mr-2" />转让</DropdownMenuItem>
                                    <DropdownMenuSeparator />
                                    <DropdownMenuItem><Download className="h-4 w-4 mr-2" />归档</DropdownMenuItem>
                                    <DropdownMenuItem className="text-red-600"><Trash2 className="h-4 w-4 mr-2" />删除</DropdownMenuItem>
                                  </DropdownMenuContent>
                                </DropdownMenu>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </CardContent>
                  </Card>
                </TabsContent>
              </Tabs>
            </div>
          )}

          {/* Content Moderation Module */}
          {activeModule === "content" && (
            <div className="space-y-4">
              <Tabs defaultValue="reports" className="w-full">
                <TabsList className="bg-slate-100 p-1">
                  <TabsTrigger value="reports">举报中心</TabsTrigger>
                  <TabsTrigger value="review">内容审核</TabsTrigger>
                  <TabsTrigger value="keywords">敏感词配置</TabsTrigger>
                </TabsList>

                <TabsContent value="reports" className="mt-4">
                  <Card>
                    <CardContent className="p-0">
                      <table className="w-full">
                        <thead className="bg-slate-50 border-b border-slate-200">
                          <tr>
                            <th className="text-left px-4 py-3 text-sm font-medium text-slate-600">类型</th>
                            <th className="text-left px-4 py-3 text-sm font-medium text-slate-600">被举报内容</th>
                            <th className="text-left px-4 py-3 text-sm font-medium text-slate-600">举报人</th>
                            <th className="text-left px-4 py-3 text-sm font-medium text-slate-600">原因</th>
                            <th className="text-left px-4 py-3 text-sm font-medium text-slate-600">状态</th>
                            <th className="text-left px-4 py-3 text-sm font-medium text-slate-600">时间</th>
                            <th className="text-right px-4 py-3 text-sm font-medium text-slate-600">操作</th>
                          </tr>
                        </thead>
                        <tbody>
                          {mockReports.map((report) => (
                            <tr key={report.id} className="border-b border-slate-100 hover:bg-slate-50">
                              <td className="px-4 py-3">
                                <Badge variant="outline">{report.type}</Badge>
                              </td>
                              <td className="px-4 py-3 text-sm text-slate-900">{report.content}</td>
                              <td className="px-4 py-3 text-sm text-slate-600">{report.reporter}</td>
                              <td className="px-4 py-3 text-sm text-slate-600">{report.reason}</td>
                              <td className="px-4 py-3">
                                <Badge className={report.status === "待处理" ? "bg-yellow-100 text-yellow-700" : "bg-green-100 text-green-700"}>
                                  {report.status}
                                </Badge>
                              </td>
                              <td className="px-4 py-3 text-sm text-slate-600">{report.createdAt}</td>
                              <td className="px-4 py-3 text-right">
                                <div className="flex items-center justify-end gap-2">
                                  <Button variant="ghost" size="sm" className="text-green-600">
                                    <Check className="h-4 w-4" />
                                  </Button>
                                  <Button variant="ghost" size="sm" className="text-red-600">
                                    <X className="h-4 w-4" />
                                  </Button>
                                </div>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </CardContent>
                  </Card>
                </TabsContent>
              </Tabs>
            </div>
          )}

          {/* AI Config Module */}
          {activeModule === "ai" && (
            <div className="space-y-6">
              <div className="grid grid-cols-2 gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="text-base flex items-center gap-2">
                      <Bot className="h-5 w-5 text-[#4895ff]" />
                      AI 模型配置
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex items-center justify-between p-3 bg-slate-50 rounded-lg">
                      <div className="flex items-center gap-3">
                        <Sparkles className="h-5 w-5 text-purple-500" />
                        <div>
                          <p className="font-medium text-sm">GPT-4 Turbo</p>
                          <p className="text-xs text-slate-500">最新旗舰模型</p>
                        </div>
                      </div>
                      <Badge className="bg-green-100 text-green-700">已启用</Badge>
                    </div>
                    <div className="flex items-center justify-between p-3 bg-slate-50 rounded-lg">
                      <div className="flex items-center gap-3">
                        <Sparkles className="h-5 w-5 text-blue-500" />
                        <div>
                          <p className="font-medium text-sm">Claude 3 Opus</p>
                          <p className="text-xs text-slate-500">高级推理模型</p>
                        </div>
                      </div>
                      <Badge className="bg-green-100 text-green-700">已启用</Badge>
                    </div>
                    <div className="flex items-center justify-between p-3 bg-slate-50 rounded-lg">
                      <div className="flex items-center gap-3">
                        <Sparkles className="h-5 w-5 text-orange-500" />
                        <div>
                          <p className="font-medium text-sm">Gemini Pro</p>
                          <p className="text-xs text-slate-500">多模态模型</p>
                        </div>
                      </div>
                      <Badge className="bg-slate-100 text-slate-600">已禁用</Badge>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="text-base flex items-center gap-2">
                      <MessageSquare className="h-5 w-5 text-[#4895ff]" />
                      小耶系统提示词
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <textarea 
                      className="w-full h-40 p-3 text-sm border border-slate-200 rounded-lg resize-none focus:outline-none focus:ring-2 focus:ring-[#4895ff]/20 focus:border-[#4895ff]"
                      placeholder="配置小耶的系统提示词..."
                      defaultValue="你是小耶，WorkYeah 平台的 AI 助手。你需要帮助用户进行项目管理、任务分解、团队协作等工作。请保持友好、专业的态度，提供准确有用的建议。"
                    />
                    <Button size="sm" className="mt-3 bg-[#4895ff] hover:bg-[#3a7fd9]">保存配置</Button>
                  </CardContent>
                </Card>
              </div>

              <Card>
                <CardHeader>
                  <CardTitle className="text-base flex items-center gap-2">
                    <Zap className="h-5 w-5 text-[#4895ff]" />
                    API 限流设置
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-3 gap-6">
                    <div>
                      <label className="text-sm font-medium text-slate-700 mb-2 block">Hobby 用户 (次/天)</label>
                      <Input type="number" defaultValue={50} className="h-10" />
                    </div>
                    <div>
                      <label className="text-sm font-medium text-slate-700 mb-2 block">Pro 用户 (次/天)</label>
                      <Input type="number" defaultValue={500} className="h-10" />
                    </div>
                    <div>
                      <label className="text-sm font-medium text-slate-700 mb-2 block">Premium 用户 (次/天)</label>
                      <Input type="number" defaultValue={-1} className="h-10" />
                      <p className="text-xs text-slate-400 mt-1">-1 表示无限制</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          )}

          {/* Billing Module */}
          {activeModule === "billing" && (
            <div className="space-y-4">
              <Tabs defaultValue="orders" className="w-full">
                <TabsList className="bg-slate-100 p-1">
                  <TabsTrigger value="orders">订单管理</TabsTrigger>
                  <TabsTrigger value="refunds">退款处理</TabsTrigger>
                  <TabsTrigger value="coupons">优惠券管理</TabsTrigger>
                </TabsList>

                <TabsContent value="orders" className="mt-4">
                  <Card>
                    <CardContent className="p-0">
                      <table className="w-full">
                        <thead className="bg-slate-50 border-b border-slate-200">
                          <tr>
                            <th className="text-left px-4 py-3 text-sm font-medium text-slate-600">订单号</th>
                            <th className="text-left px-4 py-3 text-sm font-medium text-slate-600">用户</th>
                            <th className="text-left px-4 py-3 text-sm font-medium text-slate-600">套餐</th>
                            <th className="text-left px-4 py-3 text-sm font-medium text-slate-600">金额</th>
                            <th className="text-left px-4 py-3 text-sm font-medium text-slate-600">支付方式</th>
                            <th className="text-left px-4 py-3 text-sm font-medium text-slate-600">状态</th>
                            <th className="text-left px-4 py-3 text-sm font-medium text-slate-600">时间</th>
                          </tr>
                        </thead>
                        <tbody>
                          {mockOrders.map((order) => (
                            <tr key={order.id} className="border-b border-slate-100 hover:bg-slate-50">
                              <td className="px-4 py-3 text-sm font-mono text-slate-900">{order.id}</td>
                              <td className="px-4 py-3 text-sm text-slate-600">{order.user}</td>
                              <td className="px-4 py-3"><Badge variant="outline">{order.plan}</Badge></td>
                              <td className="px-4 py-3 text-sm font-medium text-slate-900">¥{order.amount}</td>
                              <td className="px-4 py-3 text-sm text-slate-600">{order.payMethod}</td>
                              <td className="px-4 py-3">
                                <Badge className={
                                  order.status === "已支付" ? "bg-green-100 text-green-700" :
                                  order.status === "待支付" ? "bg-yellow-100 text-yellow-700" :
                                  "bg-red-100 text-red-700"
                                }>
                                  {order.status}
                                </Badge>
                              </td>
                              <td className="px-4 py-3 text-sm text-slate-600">{order.createdAt}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </CardContent>
                  </Card>
                </TabsContent>

                <TabsContent value="coupons" className="mt-4">
                  <div className="flex justify-end mb-4">
                    <Button size="sm" className="gap-2 bg-[#4895ff] hover:bg-[#3a7fd9]">
                      <Gift className="h-4 w-4" />
                      创建优惠券
                    </Button>
                  </div>
                  <Card>
                    <CardContent className="p-6 text-center text-slate-500">
                      <Gift className="h-12 w-12 mx-auto mb-3 text-slate-300" />
                      <p>暂无优惠券</p>
                      <p className="text-sm">点击上方按钮创建新的优惠券</p>
                    </CardContent>
                  </Card>
                </TabsContent>
              </Tabs>
            </div>
          )}

          {/* System Config Module */}
          {activeModule === "system" && (
            <div className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="text-base flex items-center gap-2">
                    <Globe className="h-5 w-5 text-[#4895ff]" />
                    全局公告
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <textarea 
                    className="w-full h-24 p-3 text-sm border border-slate-200 rounded-lg resize-none focus:outline-none focus:ring-2 focus:ring-[#4895ff]/20 focus:border-[#4895ff]"
                    placeholder="输入全局公告内容..."
                  />
                  <div className="flex items-center gap-3 mt-3">
                    <Button size="sm" className="bg-[#4895ff] hover:bg-[#3a7fd9]">发布公告</Button>
                    <Button size="sm" variant="outline">预览</Button>
                  </div>
                </CardContent>
              </Card>

              <div className="grid grid-cols-2 gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="text-base flex items-center gap-2">
                      <Settings className="h-5 w-5 text-[#4895ff]" />
                      系统开关
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex items-center justify-between p-3 bg-slate-50 rounded-lg">
                      <div>
                        <p className="font-medium text-sm">维护模式</p>
                        <p className="text-xs text-slate-500">开启后用户无法访问系统</p>
                      </div>
                      <button 
                        onClick={() => setMaintenanceMode(!maintenanceMode)}
                        className={`w-12 h-6 rounded-full transition-colors ${maintenanceMode ? 'bg-[#4895ff]' : 'bg-slate-300'}`}
                      >
                        <div className={`w-5 h-5 bg-white rounded-full shadow transition-transform ${maintenanceMode ? 'translate-x-6' : 'translate-x-0.5'}`} />
                      </button>
                    </div>
                    <div className="flex items-center justify-between p-3 bg-slate-50 rounded-lg">
                      <div>
                        <p className="font-medium text-sm">Beta 功能</p>
                        <p className="text-xs text-slate-500">允许用户体验测试版功能</p>
                      </div>
                      <button 
                        onClick={() => setBetaFeatures(!betaFeatures)}
                        className={`w-12 h-6 rounded-full transition-colors ${betaFeatures ? 'bg-[#4895ff]' : 'bg-slate-300'}`}
                      >
                        <div className={`w-5 h-5 bg-white rounded-full shadow transition-transform ${betaFeatures ? 'translate-x-6' : 'translate-x-0.5'}`} />
                      </button>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="text-base flex items-center gap-2">
                      <Database className="h-5 w-5 text-[#4895ff]" />
                      存储配额
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div>
                      <label className="text-sm font-medium text-slate-700 mb-2 block">Hobby 用户附件上限 (MB)</label>
                      <Input type="number" defaultValue={80} className="h-10" />
                    </div>
                    <div>
                      <label className="text-sm font-medium text-slate-700 mb-2 block">Pro 用户附件上限 (MB)</label>
                      <Input type="number" defaultValue={500} className="h-10" />
                    </div>
                    <div>
                      <label className="text-sm font-medium text-slate-700 mb-2 block">Premium 用户附件上限 (GB)</label>
                      <Input type="number" defaultValue={2} className="h-10" />
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          )}

          {/* Stats Module */}
          {activeModule === "stats" && (
            <div className="space-y-6">
              {/* 核心指标卡片 */}
              <div className="grid grid-cols-4 gap-4">
                <Card className="border border-slate-200">
                  <CardContent className="p-5">
                    <div className="flex items-center gap-3">
                      <div className="h-10 w-10 rounded-lg bg-blue-100 flex items-center justify-center">
                        <TrendingUp className="h-5 w-5 text-blue-600" />
                      </div>
                      <div>
                        <p className="text-sm text-slate-500">日活跃用户</p>
                        <p className="text-2xl font-bold text-slate-900">{statsData.dau}</p>
                        <p className="text-xs text-green-500 mt-0.5">+8.2% 较昨日</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
                <Card className="border border-slate-200">
                  <CardContent className="p-5">
                    <div className="flex items-center gap-3">
                      <div className="h-10 w-10 rounded-lg bg-green-100 flex items-center justify-center">
                        <Activity className="h-5 w-5 text-green-600" />
                      </div>
                      <div>
                        <p className="text-sm text-slate-500">月活跃用户</p>
                        <p className="text-2xl font-bold text-slate-900">{statsData.mau}</p>
                        <p className="text-xs text-green-500 mt-0.5">+15.3% 较上月</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
                <Card className="border border-slate-200">
                  <CardContent className="p-5">
                    <div className="flex items-center gap-3">
                      <div className="h-10 w-10 rounded-lg bg-purple-100 flex items-center justify-center">
                        <Bot className="h-5 w-5 text-purple-600" />
                      </div>
                      <div>
                        <p className="text-sm text-slate-500">AI 调用次数</p>
                        <p className="text-2xl font-bold text-slate-900">{(statsData.aiCalls / 1000).toFixed(1)}K</p>
                        <p className="text-xs text-green-500 mt-0.5">+22.1% 较上月</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
                <Card className="border border-slate-200">
                  <CardContent className="p-5">
                    <div className="flex items-center gap-3">
                      <div className="h-10 w-10 rounded-lg bg-orange-100 flex items-center justify-center">
                        <DollarSign className="h-5 w-5 text-orange-600" />
                      </div>
                      <div>
                        <p className="text-sm text-slate-500">月收入</p>
                        <p className="text-2xl font-bold text-slate-900">¥{statsData.monthlyRevenue.toLocaleString()}</p>
                        <p className="text-xs text-green-500 mt-0.5">+12.5% 较上月</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* 图表区域 */}
              <div className="grid grid-cols-3 gap-6">
                {/* 用户增长趋势 - 折线图 */}
                <Card className="col-span-2 border border-slate-200">
                  <CardHeader className="pb-2">
                    <div className="flex items-center justify-between">
                      <CardTitle className="text-base">用户增长趋势</CardTitle>
                      <div className="flex items-center gap-4 text-sm">
                        <div className="flex items-center gap-1.5">
                          <div className="w-3 h-3 rounded-full bg-[#4895ff]"></div>
                          <span className="text-slate-500">新增用户</span>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <div className="w-3 h-3 rounded-full bg-emerald-500"></div>
                          <span className="text-slate-500">活跃用户</span>
                        </div>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="h-56 relative">
                      {(() => {
                        const newUsers = [65, 78, 82, 90, 85, 95, 110, 125, 118, 130, 145, 158]
                        const activeUsers = [45, 55, 57, 63, 60, 67, 77, 88, 83, 91, 102, 111]
                        const maxValue = 170
                        const chartHeight = 180
                        const chartWidth = 550
                        const padding = 30
                        const getY = (value: number) => padding + ((maxValue - value) / maxValue) * chartHeight
                        const getX = (index: number) => padding + (index / 11) * (chartWidth - padding * 2)
                        
                        const newUsersPath = newUsers.map((v, i) => `${i === 0 ? 'M' : 'L'} ${getX(i)} ${getY(v)}`).join(' ')
                        const activeUsersPath = activeUsers.map((v, i) => `${i === 0 ? 'M' : 'L'} ${getX(i)} ${getY(v)}`).join(' ')
                        
                        const newUsersAreaPath = `M ${getX(0)} ${padding + chartHeight} ${newUsers.map((v, i) => `L ${getX(i)} ${getY(v)}`).join(' ')} L ${getX(11)} ${padding + chartHeight} Z`
                        const activeUsersAreaPath = `M ${getX(0)} ${padding + chartHeight} ${activeUsers.map((v, i) => `L ${getX(i)} ${getY(v)}`).join(' ')} L ${getX(11)} ${padding + chartHeight} Z`
                        
                        return (
                          <svg viewBox={`0 0 ${chartWidth} ${chartHeight + padding * 2 + 20}`} className="w-full h-full">
                            <defs>
                              <linearGradient id="blueGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                                <stop offset="0%" stopColor="#4895ff" stopOpacity="0.3" />
                                <stop offset="100%" stopColor="#4895ff" stopOpacity="0.05" />
                              </linearGradient>
                              <linearGradient id="greenGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                                <stop offset="0%" stopColor="#10b981" stopOpacity="0.3" />
                                <stop offset="100%" stopColor="#10b981" stopOpacity="0.05" />
                              </linearGradient>
                            </defs>
                            
                            {[0, 1, 2, 3, 4].map((i) => (
                              <line key={i} x1={padding} y1={padding + i * (chartHeight / 4)} x2={chartWidth - padding} y2={padding + i * (chartHeight / 4)} stroke="#e2e8f0" strokeWidth="1" />
                            ))}
                            
                            <path d={newUsersAreaPath} fill="url(#blueGradient)" />
                            <path d={activeUsersAreaPath} fill="url(#greenGradient)" />
                            
                            <path d={newUsersPath} fill="none" stroke="#4895ff" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                            <path d={activeUsersPath} fill="none" stroke="#10b981" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                            
                            {newUsers.map((v, i) => (
                              <circle key={`new-${i}`} cx={getX(i)} cy={getY(v)} r="4" fill="#4895ff" stroke="white" strokeWidth="2" />
                            ))}
                            {activeUsers.map((v, i) => (
                              <circle key={`active-${i}`} cx={getX(i)} cy={getY(v)} r="4" fill="#10b981" stroke="white" strokeWidth="2" />
                            ))}
                            
                            {newUsers.map((_, i) => (
                              <text key={`label-${i}`} x={getX(i)} y={padding + chartHeight + 20} textAnchor="middle" fontSize="12" fill="#94a3b8">{i + 1}月</text>
                            ))}
                          </svg>
                        )
                      })()}
                    </div>
                  </CardContent>
                </Card>

                {/* 订阅分布 */}
                <Card className="border border-slate-200">
                  <CardHeader className="pb-2">
                    <CardTitle className="text-base">订阅分布</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="relative h-48 flex items-center justify-center">
                      <svg viewBox="0 0 100 100" className="w-40 h-40 transform -rotate-90">
                        <circle cx="50" cy="50" r="40" fill="none" stroke="#e2e8f0" strokeWidth="12" />
                        <circle cx="50" cy="50" r="40" fill="none" stroke="#4895ff" strokeWidth="12" strokeDasharray="125.6 251.2" strokeLinecap="round" />
                        <circle cx="50" cy="50" r="40" fill="none" stroke="#10b981" strokeWidth="12" strokeDasharray="62.8 251.2" strokeDashoffset="-125.6" strokeLinecap="round" />
                        <circle cx="50" cy="50" r="40" fill="none" stroke="#f59e0b" strokeWidth="12" strokeDasharray="37.7 251.2" strokeDashoffset="-188.4" strokeLinecap="round" />
                        <circle cx="50" cy="50" r="40" fill="none" stroke="#8b5cf6" strokeWidth="12" strokeDasharray="25.1 251.2" strokeDashoffset="-226.1" strokeLinecap="round" />
                      </svg>
                      <div className="absolute text-center">
                        <p className="text-2xl font-bold text-slate-900">1,258</p>
                        <p className="text-xs text-slate-500">总用户</p>
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-2 mt-2">
                      <div className="flex items-center gap-2">
                        <div className="w-3 h-3 rounded-full bg-[#4895ff]"></div>
                        <span className="text-xs text-slate-600">Hobby 50%</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="w-3 h-3 rounded-full bg-emerald-500"></div>
                        <span className="text-xs text-slate-600">Pro 25%</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="w-3 h-3 rounded-full bg-amber-500"></div>
                        <span className="text-xs text-slate-600">Pro+ 15%</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="w-3 h-3 rounded-full bg-purple-500"></div>
                        <span className="text-xs text-slate-600">Premium 10%</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* 第二行图表 */}
              <div className="grid grid-cols-3 gap-6">
                {/* AI 调用趋势 */}
                <Card className="border border-slate-200">
                  <CardHeader className="pb-2">
                    <CardTitle className="text-base">AI 调用趋势 (7天)</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="h-40 flex items-end justify-between gap-1">
                      {[3200, 4100, 3800, 5200, 4800, 5600, 6100].map((value, index) => (
                        <div key={index} className="flex-1 flex flex-col items-center gap-1">
                          <div 
                            className="w-full bg-purple-400 rounded-t-sm transition-all hover:bg-purple-500"
                            style={{ height: `${(value / 6100) * 120}px` }}
                          />
                          <span className="text-[10px] text-slate-400">{['一', '二', '三', '四', '五', '六', '日'][index]}</span>
                        </div>
                      ))}
                    </div>
                    <div className="mt-3 pt-3 border-t border-slate-100 flex justify-between text-sm">
                      <span className="text-slate-500">日均调用</span>
                      <span className="font-semibold text-slate-900">4,686 次</span>
                    </div>
                  </CardContent>
                </Card>

                {/* 项目完成情况 */}
                <Card className="border border-slate-200">
                  <CardHeader className="pb-2">
                    <CardTitle className="text-base">项目完成情况</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div>
                        <div className="flex justify-between text-sm mb-1.5">
                          <span className="text-slate-600">进行中</span>
                          <span className="font-medium text-slate-900">186 个</span>
                        </div>
                        <div className="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden">
                          <div className="h-full bg-blue-500 rounded-full" style={{ width: '45%' }} />
                        </div>
                      </div>
                      <div>
                        <div className="flex justify-between text-sm mb-1.5">
                          <span className="text-slate-600">已完成</span>
                          <span className="font-medium text-slate-900">228 个</span>
                        </div>
                        <div className="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden">
                          <div className="h-full bg-emerald-500 rounded-full" style={{ width: '55%' }} />
                        </div>
                      </div>
                      <div>
                        <div className="flex justify-between text-sm mb-1.5">
                          <span className="text-slate-600">已归档</span>
                          <span className="font-medium text-slate-900">42 个</span>
                        </div>
                        <div className="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden">
                          <div className="h-full bg-slate-400 rounded-full" style={{ width: '10%' }} />
                        </div>
                      </div>
                    </div>
                    <div className="mt-4 pt-3 border-t border-slate-100 flex justify-between text-sm">
                      <span className="text-slate-500">项目总数</span>
                      <span className="font-semibold text-slate-900">456 个</span>
                    </div>
                  </CardContent>
                </Card>

                {/* 收入报表 */}
                <Card className="border border-slate-200">
                  <CardHeader className="pb-2">
                    <CardTitle className="text-base">收入报表</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      <div className="flex items-center justify-between p-2.5 bg-slate-50 rounded-lg">
                        <div className="flex items-center gap-2">
                          <div className="w-2 h-2 rounded-full bg-[#4895ff]"></div>
                          <span className="text-sm text-slate-600">Pro 订阅</span>
                        </div>
                        <span className="font-semibold text-slate-900">¥6,820</span>
                      </div>
                      <div className="flex items-center justify-between p-2.5 bg-slate-50 rounded-lg">
                        <div className="flex items-center gap-2">
                          <div className="w-2 h-2 rounded-full bg-amber-500"></div>
                          <span className="text-sm text-slate-600">Pro+ 订阅</span>
                        </div>
                        <span className="font-semibold text-slate-900">¥12,740</span>
                      </div>
                      <div className="flex items-center justify-between p-2.5 bg-slate-50 rounded-lg">
                        <div className="flex items-center gap-2">
                          <div className="w-2 h-2 rounded-full bg-purple-500"></div>
                          <span className="text-sm text-slate-600">Premium 订阅</span>
                        </div>
                        <span className="font-semibold text-slate-900">¥9,040</span>
                      </div>
                    </div>
                    <div className="mt-4 pt-3 border-t border-slate-100 flex justify-between text-sm">
                      <span className="text-slate-500">本月总收入</span>
                      <span className="font-bold text-lg text-[#4895ff]">¥28,600</span>
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* 详细数据表格 */}
              <Card className="border border-slate-200">
                <CardHeader className="pb-2">
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-base">平台运营数据</CardTitle>
                    <Button variant="outline" size="sm" className="gap-2">
                      <Download className="h-4 w-4" />
                      导出报表
                    </Button>
                  </div>
                </CardHeader>
                <CardContent>
                  <table className="w-full">
                    <thead>
                      <tr className="border-b border-slate-200">
                        <th className="text-left py-3 text-sm font-medium text-slate-500">指标</th>
                        <th className="text-right py-3 text-sm font-medium text-slate-500">今日</th>
                        <th className="text-right py-3 text-sm font-medium text-slate-500">本周</th>
                        <th className="text-right py-3 text-sm font-medium text-slate-500">本月</th>
                        <th className="text-right py-3 text-sm font-medium text-slate-500">环比</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr className="border-b border-slate-100">
                        <td className="py-3 text-sm text-slate-700">新增用户</td>
                        <td className="py-3 text-sm text-right font-medium text-slate-900">23</td>
                        <td className="py-3 text-sm text-right font-medium text-slate-900">158</td>
                        <td className="py-3 text-sm text-right font-medium text-slate-900">612</td>
                        <td className="py-3 text-sm text-right text-green-500">+18.2%</td>
                      </tr>
                      <tr className="border-b border-slate-100">
                        <td className="py-3 text-sm text-slate-700">新建项目</td>
                        <td className="py-3 text-sm text-right font-medium text-slate-900">8</td>
                        <td className="py-3 text-sm text-right font-medium text-slate-900">45</td>
                        <td className="py-3 text-sm text-right font-medium text-slate-900">189</td>
                        <td className="py-3 text-sm text-right text-green-500">+24.5%</td>
                      </tr>
                      <tr className="border-b border-slate-100">
                        <td className="py-3 text-sm text-slate-700">完成任务</td>
                        <td className="py-3 text-sm text-right font-medium text-slate-900">156</td>
                        <td className="py-3 text-sm text-right font-medium text-slate-900">892</td>
                        <td className="py-3 text-sm text-right font-medium text-slate-900">3,456</td>
                        <td className="py-3 text-sm text-right text-green-500">+12.8%</td>
                      </tr>
                      <tr className="border-b border-slate-100">
                        <td className="py-3 text-sm text-slate-700">AI 对话</td>
                        <td className="py-3 text-sm text-right font-medium text-slate-900">4,521</td>
                        <td className="py-3 text-sm text-right font-medium text-slate-900">28,640</td>
                        <td className="py-3 text-sm text-right font-medium text-slate-900">125,800</td>
                        <td className="py-3 text-sm text-right text-green-500">+22.1%</td>
                      </tr>
                      <tr>
                        <td className="py-3 text-sm text-slate-700">付费转化</td>
                        <td className="py-3 text-sm text-right font-medium text-slate-900">3</td>
                        <td className="py-3 text-sm text-right font-medium text-slate-900">18</td>
                        <td className="py-3 text-sm text-right font-medium text-slate-900">72</td>
                        <td className="py-3 text-sm text-right text-green-500">+8.5%</td>
                      </tr>
                    </tbody>
                  </table>
                </CardContent>
              </Card>
            </div>
          )}

          {/* Logs Module */}
          {activeModule === "logs" && (
            <div className="space-y-4">
              <Tabs defaultValue="operations" className="w-full">
                <TabsList className="bg-slate-100 p-1">
                  <TabsTrigger value="operations">操作日志</TabsTrigger>
                  <TabsTrigger value="login">登录日志</TabsTrigger>
                  <TabsTrigger value="alerts">异常告警</TabsTrigger>
                </TabsList>

                <TabsContent value="operations" className="mt-4">
                  <Card>
                    <CardContent className="p-0">
                      <table className="w-full">
                        <thead className="bg-slate-50 border-b border-slate-200">
                          <tr>
                            <th className="text-left px-4 py-3 text-sm font-medium text-slate-600">操作人</th>
                            <th className="text-left px-4 py-3 text-sm font-medium text-slate-600">操作</th>
                            <th className="text-left px-4 py-3 text-sm font-medium text-slate-600">目标</th>
                            <th className="text-left px-4 py-3 text-sm font-medium text-slate-600">IP</th>
                            <th className="text-left px-4 py-3 text-sm font-medium text-slate-600">时间</th>
                          </tr>
                        </thead>
                        <tbody>
                          {mockLogs.map((log) => (
                            <tr key={log.id} className="border-b border-slate-100 hover:bg-slate-50">
                              <td className="px-4 py-3">
                                <div className="flex items-center gap-2">
                                  <img src="/Fine.jpg" alt={log.user} className="h-7 w-7 rounded-full object-cover" />
                                  <span className="text-sm font-medium text-slate-900">{log.user}</span>
                                </div>
                              </td>
                              <td className="px-4 py-3 text-sm text-slate-600">{log.action}</td>
                              <td className="px-4 py-3 text-sm text-slate-600">{log.target}</td>
                              <td className="px-4 py-3 text-sm font-mono text-slate-500">{log.ip}</td>
                              <td className="px-4 py-3 text-sm text-slate-500">{log.time}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </CardContent>
                  </Card>
                </TabsContent>

                <TabsContent value="alerts" className="mt-4">
                  <Card>
                    <CardContent className="p-6 text-center text-slate-500">
                      <Shield className="h-12 w-12 mx-auto mb-3 text-green-400" />
                      <p className="text-green-600 font-medium">系统运行正常</p>
                      <p className="text-sm">暂无异常告警</p>
                    </CardContent>
                  </Card>
                </TabsContent>
              </Tabs>
            </div>
          )}
        </main>
      </div>

      {/* User Detail Modal */}
      <Dialog open={isUserModalOpen} onOpenChange={setIsUserModalOpen}>
        <DialogContent className="max-w-lg">
          <DialogHeader>
            <DialogTitle>用户详情</DialogTitle>
          </DialogHeader>
          {selectedUser && (
            <div className="space-y-4">
              <div className="flex items-center gap-4">
                {selectedUser.avatar ? (
                  <img src={selectedUser.avatar} alt={selectedUser.name} className="h-16 w-16 rounded-full object-cover" />
                ) : (
                  <div className="h-16 w-16 rounded-full bg-slate-200 flex items-center justify-center text-xl font-medium text-slate-600">
                    {selectedUser.name[0]}
                  </div>
                )}
                <div>
                  <h3 className="text-lg font-semibold">{selectedUser.name}</h3>
                  <p className="text-sm text-slate-500">{selectedUser.email}</p>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4 pt-4 border-t">
                <div>
                  <p className="text-sm text-slate-500">角色</p>
                  <p className="font-medium">{selectedUser.role}</p>
                </div>
                <div>
                  <p className="text-sm text-slate-500">状态</p>
                  <Badge className={selectedUser.status === "活跃" ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"}>
                    {selectedUser.status}
                  </Badge>
                </div>
                <div>
                  <p className="text-sm text-slate-500">项目数</p>
                  <p className="font-medium">{selectedUser.projects}</p>
                </div>
                <div>
                  <p className="text-sm text-slate-500">加入时间</p>
                  <p className="font-medium">{selectedUser.joinDate}</p>
                </div>
              </div>
            </div>
          )}
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsUserModalOpen(false)}>关闭</Button>
            <Button className="bg-[#4895ff] hover:bg-[#3a7fd9]">编辑用户</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}

