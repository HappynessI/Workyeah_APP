"use client"

import { useState, useRef, useEffect } from "react"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Home, Workflow, PlusCircle, FileText, UsersRound, UserPlus, Calendar, ChevronDown, ChevronRight, CheckSquare } from "lucide-react"
import type { Project, ProjectId } from "@/lib/project-types"
import { useRouter, usePathname } from "next/navigation"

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
  const [showMenu, setShowMenu] = useState(false)
  const [isProjectsExpanded, setIsProjectsExpanded] = useState(true)
  const [isTasksExpanded, setIsTasksExpanded] = useState(true)
  const menuRef = useRef<HTMLDivElement>(null)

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
                const isActive = project.id === activeProjectId && !isMarketplace && !isCalendar
                const messageCount = projectMessageCounts[project.id] || 0

                return (
                  <button
                    key={project.id}
                    onClick={() => {
                      setActiveProjectId(project.id)
                      if (isMarketplace || isCalendar) {
                        router.push("/")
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
            <span className="ml-auto text-sm text-slate-500">{userTasks.length}</span>
          </button>
          {isTasksExpanded && (
            <div className="space-y-1">
              {userTasks.map((task) => {
                const isActive = activeTaskId === task.id
                return (
                  <button
                    key={task.id}
                    onClick={() => {
                      setActiveTaskId?.(task.id as TaskId)
                      if (isMarketplace || isCalendar) {
                        router.push("/")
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

        {/* Community & Workflows */}
        <div className="mb-4">
          <div className="mb-2 flex items-center gap-2 px-2 text-base font-medium text-slate-700">
            <Workflow className="h-5 w-5" />
            <span>共享工作流</span>
          </div>
          <div className="space-y-1">
            <button
              onClick={() => router.push("/marketplace")}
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
          </div>
        </div>

        {/* My Workflows */}
        <div className="mb-4">
          <div className="mb-2 flex items-center gap-2 px-2 text-base font-medium text-slate-700">
            <Workflow className="h-5 w-5" />
            <span>我的工作流</span>
          </div>
          <div className="space-y-1">
            {savedWorkflows.length > 0 ? (
              savedWorkflows.map((workflow, idx) => (
                <button
                  key={idx}
                  onClick={() => router.push(`/my-workflows?id=${idx}`)}
                  className="flex w-full items-center gap-3 rounded-lg px-3 py-2 text-left text-base text-gray-500 transition-colors hover:bg-white/50"
                >
                  <Workflow className="h-4 w-4 text-slate-600" />
                  <span className="truncate">{workflow}</span>
                </button>
              ))
            ) : (
              <div className="px-3 py-2 text-sm text-slate-400">
                暂无保存的工作流
              </div>
            )}
          </div>
        </div>

        {/* Calendar */}
        <div className="mb-4">
          <div className="mb-2 flex items-center gap-2 px-2 text-base font-medium text-slate-700">
            <Calendar className="h-5 w-5" />
            <span>日历</span>
          </div>
          <div className="space-y-1">
            <button
              onClick={() => router.push("/calendar")}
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
            <p className="text-sm text-slate-500">队长</p>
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
                  onClick={() => { setShowMenu(false) }}
                  className="flex w-full items-center gap-3 px-4 py-2 text-sm text-slate-700 hover:bg-slate-100"
                >
                  <CheckSquare className="h-4 w-4" />
                  <span>创建任务</span>
                </button>
                <button
                  onClick={() => { setShowMenu(false) }}
                  className="flex w-full items-center gap-3 px-4 py-2 text-sm text-slate-700 hover:bg-slate-100"
                >
                  <UsersRound className="h-4 w-4" />
                  <span>创建群组</span>
                </button>
                <button
                  onClick={() => { setShowMenu(false) }}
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
    </div>
  )
}
