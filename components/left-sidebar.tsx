"use client"

import { useState, useRef, useEffect } from "react"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Home, Workflow, PlusCircle, FileText, UsersRound, UserPlus, Calendar, ChevronDown, ChevronRight, CheckSquare, X, Globe, Briefcase, Users } from "lucide-react"
import type { Project, ProjectId } from "@/lib/project-types"
import { useRouter, usePathname } from "next/navigation"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"

// Mock tasks data with notification counts
export const userTasks = [
  { id: "t1", title: "完成App原型设计", project: "智慧养老App", dueDate: "今天", messageCount: 2 },
  { id: "t2", title: "撰写需求文档", project: "智慧养老App", dueDate: "明天", messageCount: 0 },
  { id: "t3", title: "整理历史文献", project: "近代史汇报", dueDate: "后天", messageCount: 1 },
  { id: "t4", title: "制作SWOT分析图", project: "营销方案", dueDate: "本周", messageCount: 0 },
]

export type TaskId = "t1" | "t2" | "t3" | "t4" | null

interface LeftSidebarProps {
  projects: Project[]
  activeProjectId: ProjectId
  setActiveProjectId: (id: ProjectId) => void
  savedWorkflows?: string[]
  activeTaskId?: TaskId
  setActiveTaskId?: (id: TaskId) => void
}

// 模拟消息数量数据
const projectMessageCounts: Record<string, number> = {
  p1: 3,
  p2: 1,
  p3: 5,
}

export function LeftSidebar({ projects, activeProjectId, setActiveProjectId, savedWorkflows = [], activeTaskId, setActiveTaskId }: LeftSidebarProps) {
  const router = useRouter()
  const pathname = usePathname()
  const isMarketplace = pathname === "/marketplace"
  const isCalendar = pathname === "/calendar"
  const isMyWorkflows = pathname === "/my-workflows"
  const isProjectsShowcase = pathname === "/projects-showcase"
  const isRecruitmentCenter = pathname === "/recruitment-center"
  const [showMenu, setShowMenu] = useState(false)
  const [isProjectsExpanded, setIsProjectsExpanded] = useState(true)
  const [isTasksExpanded, setIsTasksExpanded] = useState(true)
  const [isCommunityExpanded, setIsCommunityExpanded] = useState(true)
  const [isMyWorkflowsExpanded, setIsMyWorkflowsExpanded] = useState(true)
  const menuRef = useRef<HTMLDivElement>(null)
  
  // 任务列表状态
  const [tasks, setTasks] = useState(userTasks)
  
  // 从 localStorage 加载任务
  useEffect(() => {
    const storedTasks = localStorage.getItem("userTasks")
    if (storedTasks) {
      try {
        setTasks(JSON.parse(storedTasks))
      } catch (e) {
        console.error("Failed to parse tasks:", e)
      }
    }
  }, [])
  
  // 模态框状态
  const [showCreateTask, setShowCreateTask] = useState(false)
  const [showCreateGroup, setShowCreateGroup] = useState(false)
  const [showAddContact, setShowAddContact] = useState(false)
  
  // 创建任务表单
  const [taskForm, setTaskForm] = useState({
    title: "",
    project: projects[0]?.name || "",
    dueDate: "",
    description: ""
  })
  
  // 创建群组表单
  const [groupForm, setGroupForm] = useState({
    name: "",
    description: "",
    members: ""
  })
  
  // 添加联系人表单
  const [contactForm, setContactForm] = useState({
    name: "",
    email: "",
    role: "",
    avatar: ""
  })

  // 点击外部关闭菜单
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setShowMenu(false)
      }
    }
    document.addEventListener("mousedown", handleClickOutside)
    return () => document.removeEventListener("mousedown", handleClickOutside)
  }, [])

  const handleLogoClick = () => {
    // 清除登录状态
    localStorage.removeItem("isLoggedIn")
    // 跳转到登录页面
    router.push("/login")
  }
  
  // 处理创建任务
  const handleCreateTask = () => {
    if (!taskForm.title.trim()) {
      alert("请输入任务标题")
      return
    }
    
    // 创建新任务
    const newTask = {
      id: `t${Date.now()}`,
      title: taskForm.title,
      project: taskForm.project,
      dueDate: taskForm.dueDate || "未设置",
      messageCount: 0,
      description: taskForm.description
    }
    
    // 更新任务列表
    const updatedTasks = [newTask, ...tasks]
    setTasks(updatedTasks)
    localStorage.setItem("userTasks", JSON.stringify(updatedTasks))
    
    // 重置表单
    setTaskForm({
      title: "",
      project: projects[0]?.name || "",
      dueDate: "",
      description: ""
    })
    setShowCreateTask(false)
    
    alert(`任务 "${newTask.title}" 创建成功！`)
  }
  
  // 处理创建群组
  const handleCreateGroup = () => {
    if (!groupForm.name.trim()) {
      alert("请输入群组名称")
      return
    }
    
    // 创建新群组
    const newGroup = {
      id: `g${Date.now()}`,
      name: groupForm.name,
      description: groupForm.description,
      members: groupForm.members.split(",").map(m => m.trim()).filter(m => m),
      createdAt: new Date().toLocaleString("zh-CN")
    }
    
    // 保存到 localStorage
    const existingGroups = localStorage.getItem("userGroups")
    const groups = existingGroups ? JSON.parse(existingGroups) : []
    groups.unshift(newGroup)
    localStorage.setItem("userGroups", JSON.stringify(groups))
    
    // 重置表单
    setGroupForm({
      name: "",
      description: "",
      members: ""
    })
    setShowCreateGroup(false)
    
    alert(`群组 "${newGroup.name}" 创建成功！`)
  }
  
  // 处理添加联系人
  const handleAddContact = () => {
    if (!contactForm.name.trim()) {
      alert("请输入联系人姓名")
      return
    }
    
    // 创建新联系人
    const newContact = {
      id: `c${Date.now()}`,
      name: contactForm.name,
      email: contactForm.email,
      role: contactForm.role,
      avatar: contactForm.avatar || "/gdnt.jpg",
      addedAt: new Date().toLocaleString("zh-CN")
    }
    
    // 保存到 localStorage
    const existingContacts = localStorage.getItem("userContacts")
    const contacts = existingContacts ? JSON.parse(existingContacts) : []
    contacts.unshift(newContact)
    localStorage.setItem("userContacts", JSON.stringify(contacts))
    
    // 重置表单
    setContactForm({
      name: "",
      email: "",
      role: "",
      avatar: ""
    })
    setShowAddContact(false)
    
    alert(`联系人 "${newContact.name}" 添加成功！`)
  }

  return (
    <div className="flex w-64 flex-col" style={{ backgroundColor: '#e0e6f7' }}>
      {/* Logo */}
      <div 
        className="flex h-16 items-center gap-3 px-4 cursor-pointer hover:bg-white/30 transition-colors"
        onClick={handleLogoClick}
      >
        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-white shadow-sm overflow-hidden">
          <img src="/littleyeah.png" alt="WorkYeah" className="h-full w-full object-cover" />
        </div>
        <div>
          <h1 className="text-lg font-semibold text-slate-900">WorkYeah</h1>
          <p className="text-xs text-slate-600">大作Yeah</p>
        </div>
      </div>

      {/* Navigation - 转换导航栏文本为中文 */}
      <div className="flex-1 overflow-y-auto p-3">
        {/* My Projects - Collapsible */}
        <div className="mb-4">
          <button
            onClick={() => setIsProjectsExpanded(!isProjectsExpanded)}
            className="mb-2 flex w-full items-center gap-2 px-2 text-base font-medium text-slate-700 hover:text-slate-900 transition-colors"
          >
            {isProjectsExpanded ? (
              <ChevronDown className="h-4 w-4" />
            ) : (
              <ChevronRight className="h-4 w-4" />
            )}
            <Home className="h-5 w-5" />
            <span>我的项目</span>
            <span className="ml-auto text-sm text-slate-500">{projects.length}</span>
          </button>
          {isProjectsExpanded && (
            <div className="space-y-1">
              {projects.map((project) => {
                const isActive = project.id === activeProjectId && !isMarketplace && !isCalendar && !isMyWorkflows && !isProjectsShowcase && !isRecruitmentCenter
                const messageCount = projectMessageCounts[project.id] || 0

                return (
                  <button
                    key={project.id}
                    onClick={() => {
                      setActiveProjectId(project.id)
                      if (isMarketplace || isCalendar || isMyWorkflows || isProjectsShowcase || isRecruitmentCenter) {
                        router.push("/workspace")
                      }
                    }}
                    className={`group flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left transition-colors ${
                      isActive ? "bg-white shadow-sm" : "hover:bg-white/50"
                    }`}
                  >
                    <div
                      className="flex h-8 w-8 items-center justify-center rounded-md text-xs font-medium shadow-sm text-white"
                      style={{ backgroundColor: '#336df4' }}
                    >
                      {project.name.slice(0, 2)}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className={`text-base font-medium truncate ${isActive ? "text-black" : "text-gray-500"}`}>
                        {project.name}
                      </p>
                      <p className={`text-xs ${isActive ? "text-slate-600" : "text-gray-400"}`}>
                        {project.lastModified}
                      </p>
                    </div>
                    {messageCount > 0 && (
                      <div className="flex h-5 w-5 items-center justify-center rounded-full bg-red-500 shadow-md">
                        <span className="text-xs font-medium text-white">{messageCount}</span>
                      </div>
                    )}
                  </button>
                )
              })}
            </div>
          )}
        </div>

        {/* My Tasks - Collapsible */}
        <div className="mb-4">
          <button
            onClick={() => setIsTasksExpanded(!isTasksExpanded)}
            className="mb-2 flex w-full items-center gap-2 px-2 text-base font-medium text-slate-700 hover:text-slate-900 transition-colors"
          >
            {isTasksExpanded ? (
              <ChevronDown className="h-4 w-4" />
            ) : (
              <ChevronRight className="h-4 w-4" />
            )}
            <CheckSquare className="h-5 w-5" />
            <span>我的任务</span>
            <span className="ml-auto text-sm text-slate-500">{tasks.length}</span>
          </button>
          {isTasksExpanded && (
            <div className="space-y-1">
              {tasks.map((task) => {
                const isActive = activeTaskId === task.id && !isMyWorkflows
                return (
                  <button
                    key={task.id}
                    onClick={() => {
                      setActiveTaskId?.(task.id as TaskId)
                      if (isMarketplace || isCalendar || isMyWorkflows) {
                        router.push("/workspace")
                      }
                    }}
                    className={`group flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left transition-colors ${
                      isActive ? "bg-white shadow-sm" : "hover:bg-white/50"
                    }`}
                  >
                    <div
                      className="flex h-8 w-8 items-center justify-center rounded-md text-xs font-medium shadow-sm text-white"
                      style={{ backgroundColor: '#336df4' }}
                    >
                      {task.title.slice(0, 2)}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className={`text-base font-medium truncate ${isActive ? "text-black" : "text-gray-500"}`}>
                        {task.title}
                      </p>
                      <p className={`text-xs ${isActive ? "text-slate-600" : "text-gray-400"}`}>
                        {task.project} · {task.dueDate}
                      </p>
                    </div>
                    {task.messageCount > 0 && (
                      <div className="flex h-5 w-5 items-center justify-center rounded-full bg-red-500 shadow-md">
                        <span className="text-xs font-medium text-white">{task.messageCount}</span>
                      </div>
                    )}
                  </button>
                )
              })}
            </div>
          )}
        </div>

        {/* My Workflows - Collapsible */}
        <div className="mb-4">
          <button
            onClick={() => setIsMyWorkflowsExpanded(!isMyWorkflowsExpanded)}
            className="mb-2 flex w-full items-center gap-2 px-2 text-base font-medium text-slate-700 hover:text-slate-900 transition-colors"
          >
            {isMyWorkflowsExpanded ? (
              <ChevronDown className="h-4 w-4" />
            ) : (
              <ChevronRight className="h-4 w-4" />
            )}
            <Workflow className="h-5 w-5" />
            <span>我的工作流</span>
            <span className="ml-auto text-sm text-slate-500">{savedWorkflows.length}</span>
          </button>
          {isMyWorkflowsExpanded && (
            <div className="space-y-1">
              {savedWorkflows.length > 0 ? (
                savedWorkflows.map((workflow, idx) => (
                  <button
                    key={idx}
                    onClick={() => {
                      setActiveProjectId(null as any)
                      setActiveTaskId?.(null)
                      router.push(`/my-workflows?id=${idx}`)
                    }}
                    className={`flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left text-base font-medium transition-colors ${
                      isMyWorkflows ? "bg-white shadow-sm text-black" : "text-slate-700 hover:bg-white/50"
                    }`}
                  >
                    <div
                      className="flex h-8 w-8 items-center justify-center rounded-md text-xs font-medium shadow-sm text-white"
                      style={{ backgroundColor: '#336df4' }}
                    >
                      {workflow.slice(0, 1)}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className={`text-base font-medium truncate ${isMyWorkflows ? "text-black" : "text-gray-500"}`}>
                        {workflow}
                      </p>
                    </div>
                  </button>
                ))
              ) : (
                <div className="px-3 py-2 text-sm text-slate-400">
                  暂无保存的工作流
                </div>
              )}
            </div>
          )}
        </div>

        {/* Community & Workflows */}
        <div className="mb-4">
          <button
            onClick={() => setIsCommunityExpanded(!isCommunityExpanded)}
            className="mb-2 flex w-full items-center gap-2 px-2 text-base font-medium text-slate-700 hover:text-slate-900 transition-colors"
          >
            {isCommunityExpanded ? (
              <ChevronDown className="h-4 w-4" />
            ) : (
              <ChevronRight className="h-4 w-4" />
            )}
            <Globe className="h-5 w-5" />
            <span>浏览社区内容</span>
          </button>
          {isCommunityExpanded && (
            <div className="space-y-1">
              <button
                onClick={() => {
                  setActiveProjectId(null as any)
                  setActiveTaskId?.(null)
                  router.push("/marketplace")
                }}
                className={`flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left text-base font-medium transition-colors ${
                  isMarketplace ? "bg-white shadow-sm text-black" : "text-slate-700 hover:bg-white/50"
                }`}
              >
                <div
                  className="flex h-8 w-8 items-center justify-center rounded-md text-xs font-medium shadow-sm text-white"
                  style={{ backgroundColor: '#336df4' }}
                >
                  浏
                </div>
                <div className="flex-1 min-w-0">
                  <p className={`text-base font-medium truncate ${isMarketplace ? "text-black" : "text-gray-500"}`}>
                    浏览模板
                  </p>
                </div>
              </button>

              <button
                onClick={() => {
                  setActiveProjectId(null as any)
                  setActiveTaskId?.(null)
                  router.push("/projects-showcase")
                }}
                className={`flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left text-base font-medium transition-colors ${
                  pathname === "/projects-showcase" ? "bg-white shadow-sm text-black" : "text-slate-700 hover:bg-white/50"
                }`}
              >
                <div
                  className="flex h-8 w-8 items-center justify-center rounded-md text-xs font-medium shadow-sm text-white"
                  style={{ backgroundColor: '#336df4' }}
                >
                  项
                </div>
                <div className="flex-1 min-w-0">
                  <p className={`text-base font-medium truncate ${pathname === "/projects-showcase" ? "text-black" : "text-gray-500"}`}>
                    项目展示
                  </p>
                </div>
              </button>

              <button
                onClick={() => {
                  setActiveProjectId(null as any)
                  setActiveTaskId?.(null)
                  router.push("/recruitment-center")
                }}
                className={`flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left text-base font-medium transition-colors ${
                  pathname === "/recruitment-center" ? "bg-white shadow-sm text-black" : "text-slate-700 hover:bg-white/50"
                }`}
              >
                <div
                  className="flex h-8 w-8 items-center justify-center rounded-md text-xs font-medium shadow-sm text-white"
                  style={{ backgroundColor: '#336df4' }}
                >
                  招
                </div>
                <div className="flex-1 min-w-0">
                  <p className={`text-base font-medium truncate ${pathname === "/recruitment-center" ? "text-black" : "text-gray-500"}`}>
                    招募中心
                  </p>
                </div>
              </button>
            </div>
          )}
        </div>

        {/* Calendar */}
        <div className="mb-4">
          <div className="mb-2 flex items-center gap-2 px-2 text-base font-medium text-slate-700">
            <Calendar className="h-5 w-5" />
            <span>日历</span>
          </div>
          <div className="space-y-1">
            <button
              onClick={() => {
                setActiveProjectId(null as any)
                setActiveTaskId?.(null)
                router.push("/calendar")
              }}
              className={`flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left text-base font-medium transition-colors ${
                isCalendar ? "bg-white shadow-sm text-black" : "text-slate-700 hover:bg-white/50"
              }`}
            >
              <div
                className="flex h-8 w-8 items-center justify-center rounded-md text-xs font-medium shadow-sm text-white"
                style={{ backgroundColor: '#336df4' }}
              >
                日
              </div>
              <div className="flex-1 min-w-0">
                <p className={`text-base font-medium truncate ${isCalendar ? "text-black" : "text-gray-500"}`}>
                  查看日历
                </p>
              </div>
            </button>
          </div>
        </div>
      </div>

      {/* User Profile */}
      <div className="p-3">
        <div className="flex w-full items-center gap-3 rounded-lg px-3 py-2">
          <button
            onClick={() => router.push("/profile")}
            className="transition-transform hover:scale-105"
          >
            <Avatar className="h-10 w-10 border-2 border-sky-300 cursor-pointer">
              <AvatarImage src="/gdnt.jpg" />
              <AvatarFallback className="bg-emerald-600 text-sm text-white">JD</AvatarFallback>
            </Avatar>
          </button>
          <div className="flex-1 text-left min-w-0">
            <p className="text-base font-medium text-slate-700 truncate">古德奈特</p>
          </div>
          <div className="relative" ref={menuRef}>
            <button 
              onClick={() => setShowMenu(!showMenu)}
              className="text-slate-400 transition-colors hover:text-slate-600"
            >
              <PlusCircle className="h-6 w-6" />
            </button>
            {showMenu && (
              <div className="absolute bottom-full right-0 mb-2 w-40 rounded-lg bg-white py-2 shadow-lg border border-slate-200">
                <button
                  onClick={() => { 
                    setShowMenu(false)
                    setShowCreateTask(true)
                  }}
                  className="flex w-full items-center gap-3 px-4 py-2 text-sm text-slate-700 hover:bg-slate-100"
                >
                  <CheckSquare className="h-4 w-4" />
                  <span>创建任务</span>
                </button>
                <button
                  onClick={() => { 
                    setShowMenu(false)
                    setShowCreateGroup(true)
                  }}
                  className="flex w-full items-center gap-3 px-4 py-2 text-sm text-slate-700 hover:bg-slate-100"
                >
                  <UsersRound className="h-4 w-4" />
                  <span>创建群组</span>
                </button>
                <button
                  onClick={() => { 
                    setShowMenu(false)
                    setShowAddContact(true)
                  }}
                  className="flex w-full items-center gap-3 px-4 py-2 text-sm text-slate-700 hover:bg-slate-100"
                >
                  <UserPlus className="h-4 w-4" />
                  <span>添加联系人</span>
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* 创建任务模态框 */}
      <Dialog open={showCreateTask} onOpenChange={setShowCreateTask}>
        <DialogContent className="sm:max-w-[500px]">
          <DialogHeader>
            <DialogTitle className="text-xl font-semibold">创建新任务</DialogTitle>
          </DialogHeader>
          <div className="space-y-4 mt-4">
            <div>
              <Label htmlFor="task-title" className="text-sm font-medium">任务标题 *</Label>
              <Input
                id="task-title"
                placeholder="输入任务标题"
                value={taskForm.title}
                onChange={(e) => setTaskForm({ ...taskForm, title: e.target.value })}
                className="mt-1.5"
              />
            </div>
            <div>
              <Label htmlFor="task-project" className="text-sm font-medium">所属项目</Label>
              <select
                id="task-project"
                value={taskForm.project}
                onChange={(e) => setTaskForm({ ...taskForm, project: e.target.value })}
                className="mt-1.5 w-full rounded-md border border-slate-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
              >
                {projects.map((project) => (
                  <option key={project.id} value={project.name}>
                    {project.name}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <Label htmlFor="task-date" className="text-sm font-medium">截止日期</Label>
              <Input
                id="task-date"
                type="date"
                value={taskForm.dueDate}
                onChange={(e) => setTaskForm({ ...taskForm, dueDate: e.target.value })}
                className="mt-1.5"
              />
            </div>
            <div>
              <Label htmlFor="task-description" className="text-sm font-medium">任务描述</Label>
              <Textarea
                id="task-description"
                placeholder="输入任务描述（可选）"
                value={taskForm.description}
                onChange={(e) => setTaskForm({ ...taskForm, description: e.target.value })}
                className="mt-1.5 min-h-[100px]"
              />
            </div>
            <div className="flex justify-end gap-3 pt-4">
              <Button
                variant="outline"
                onClick={() => setShowCreateTask(false)}
              >
                取消
              </Button>
              <Button
                onClick={handleCreateTask}
                className="bg-blue-600 hover:bg-blue-700"
              >
                创建任务
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* 创建群组模态框 */}
      <Dialog open={showCreateGroup} onOpenChange={setShowCreateGroup}>
        <DialogContent className="sm:max-w-[500px]">
          <DialogHeader>
            <DialogTitle className="text-xl font-semibold">创建新群组</DialogTitle>
          </DialogHeader>
          <div className="space-y-4 mt-4">
            <div>
              <Label htmlFor="group-name" className="text-sm font-medium">群组名称 *</Label>
              <Input
                id="group-name"
                placeholder="输入群组名称"
                value={groupForm.name}
                onChange={(e) => setGroupForm({ ...groupForm, name: e.target.value })}
                className="mt-1.5"
              />
            </div>
            <div>
              <Label htmlFor="group-description" className="text-sm font-medium">群组描述</Label>
              <Textarea
                id="group-description"
                placeholder="输入群组描述（可选）"
                value={groupForm.description}
                onChange={(e) => setGroupForm({ ...groupForm, description: e.target.value })}
                className="mt-1.5 min-h-[80px]"
              />
            </div>
            <div>
              <Label htmlFor="group-members" className="text-sm font-medium">成员</Label>
              <Input
                id="group-members"
                placeholder="输入成员名称，用逗号分隔"
                value={groupForm.members}
                onChange={(e) => setGroupForm({ ...groupForm, members: e.target.value })}
                className="mt-1.5"
              />
              <p className="mt-1 text-xs text-slate-500">例如：古德奈特, 萧祷, 一墨乾行</p>
            </div>
            <div className="flex justify-end gap-3 pt-4">
              <Button
                variant="outline"
                onClick={() => setShowCreateGroup(false)}
              >
                取消
              </Button>
              <Button
                onClick={handleCreateGroup}
                className="bg-blue-600 hover:bg-blue-700"
              >
                创建群组
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* 添加联系人模态框 */}
      <Dialog open={showAddContact} onOpenChange={setShowAddContact}>
        <DialogContent className="sm:max-w-[500px]">
          <DialogHeader>
            <DialogTitle className="text-xl font-semibold">添加新联系人</DialogTitle>
          </DialogHeader>
          <div className="space-y-4 mt-4">
            <div>
              <Label htmlFor="contact-name" className="text-sm font-medium">姓名 *</Label>
              <Input
                id="contact-name"
                placeholder="输入联系人姓名"
                value={contactForm.name}
                onChange={(e) => setContactForm({ ...contactForm, name: e.target.value })}
                className="mt-1.5"
              />
            </div>
            <div>
              <Label htmlFor="contact-email" className="text-sm font-medium">邮箱</Label>
              <Input
                id="contact-email"
                type="email"
                placeholder="输入联系人邮箱"
                value={contactForm.email}
                onChange={(e) => setContactForm({ ...contactForm, email: e.target.value })}
                className="mt-1.5"
              />
            </div>
            <div>
              <Label htmlFor="contact-role" className="text-sm font-medium">角色/职位</Label>
              <Input
                id="contact-role"
                placeholder="输入角色或职位"
                value={contactForm.role}
                onChange={(e) => setContactForm({ ...contactForm, role: e.target.value })}
                className="mt-1.5"
              />
            </div>
            <div>
              <Label htmlFor="contact-avatar" className="text-sm font-medium">头像URL</Label>
              <Input
                id="contact-avatar"
                placeholder="输入头像图片URL（可选）"
                value={contactForm.avatar}
                onChange={(e) => setContactForm({ ...contactForm, avatar: e.target.value })}
                className="mt-1.5"
              />
            </div>
            <div className="flex justify-end gap-3 pt-4">
              <Button
                variant="outline"
                onClick={() => setShowAddContact(false)}
              >
                取消
              </Button>
              <Button
                onClick={handleAddContact}
                className="bg-blue-600 hover:bg-blue-700"
              >
                添加联系人
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  )
}
