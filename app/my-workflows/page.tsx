"use client"

import { useState, useEffect, Suspense } from "react"
import { useRouter, useSearchParams } from "next/navigation"
import { LeftSidebar } from "@/components/left-sidebar"
import { ChevronLeft, Trash2, Calendar, Workflow as WorkflowIcon, Sparkles, Edit3, ShieldCheck, X } from "lucide-react"
import { INITIAL_PROJECTS } from "@/lib/initial-projects"
import type { WorkflowData } from "@/lib/project-types"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { WorkflowEditorModal } from "@/components/workflow-editor-modal"

// 根据人员名称获取头像信息
const getAvatarInfo = (assignee?: string) => {
  if (!assignee) return { avatar: null, fallback: "UN", color: "bg-blue-500" }
  
  if (assignee.includes("古德奈特")) {
    return { avatar: "/gdnt.jpg", fallback: "古", color: "bg-emerald-600" }
  }
  if (assignee.includes("萧祷")) {
    return { avatar: "/xd.jpg", fallback: "萧", color: "bg-blue-600" }
  }
  if (assignee.includes("一墨乾行")) {
    return { avatar: "/ymqx.jpg", fallback: "一", color: "bg-purple-600" }
  }
  
  return { avatar: null, fallback: assignee.slice(0, 2), color: "bg-blue-500" }
}

interface SavedWorkflowItem {
  id: string
  name: string
  projectName: string
  workflow: WorkflowData
  timestamp: string
}

function MyWorkflowsContent() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const [savedWorkflows, setSavedWorkflows] = useState<SavedWorkflowItem[]>([])
  const [selectedWorkflowId, setSelectedWorkflowId] = useState<string | null>(null)
  const [isWorkflowModalOpen, setIsWorkflowModalOpen] = useState(false)
  const [showAuthModal, setShowAuthModal] = useState(false)
  const [isAuthenticated, setIsAuthenticated] = useState(false)

  useEffect(() => {
    const stored = localStorage.getItem("savedWorkflows")
    if (stored) {
      try {
        const workflows = JSON.parse(stored) as SavedWorkflowItem[]
        setSavedWorkflows(workflows)
        
        const id = searchParams.get("id")
        if (id && workflows[Number(id)]) {
          setSelectedWorkflowId(workflows[Number(id)].id)
        } else if (workflows.length > 0) {
          setSelectedWorkflowId(workflows[0].id)
        }
      } catch (e) {
        console.error("Failed to parse saved workflows:", e)
      }
    }
  }, [searchParams])

  const selectedWorkflow = savedWorkflows.find(w => w.id === selectedWorkflowId)

  const handleDelete = (id: string) => {
    const updatedWorkflows = savedWorkflows.filter(w => w.id !== id)
    setSavedWorkflows(updatedWorkflows)
    localStorage.setItem("savedWorkflows", JSON.stringify(updatedWorkflows))
    
    if (selectedWorkflowId === id && updatedWorkflows.length > 0) {
      setSelectedWorkflowId(updatedWorkflows[0].id)
    } else if (updatedWorkflows.length === 0) {
      setSelectedWorkflowId(null)
    }
  }

  return (
    <div className="flex h-screen w-full overflow-hidden" style={{ backgroundColor: '#e0e6f7' }}>
      <LeftSidebar
        projects={INITIAL_PROJECTS}
        activeProjectId="p1"
        setActiveProjectId={() => {}}
        savedWorkflows={savedWorkflows.map(w => w.name + " (" + w.timestamp + ")")}
      />

      <div className="flex flex-1 gap-2 p-2">
        {/* Left Panel - Workflow List */}
        <div className="w-80 rounded-2xl bg-white shadow-sm overflow-hidden flex flex-col">
          <div className="border-b border-slate-200 p-4">
            <div className="flex items-center gap-3">
              <button
                onClick={() => router.push("/workspace")}
                className="p-2 hover:bg-slate-100 rounded-lg transition-colors"
              >
                <ChevronLeft className="h-5 w-5 text-slate-600" />
              </button>
              <div>
                <h2 className="text-lg font-semibold text-slate-900">我的工作流</h2>
                <p className="text-sm text-slate-500">{savedWorkflows.length} 个工作流</p>
              </div>
            </div>
          </div>

          <div className="flex-1 overflow-y-auto p-3">
            {savedWorkflows.length === 0 ? (
              <div className="flex flex-col items-center justify-center h-full text-center p-6">
                <WorkflowIcon className="h-12 w-12 text-slate-300 mb-3" />
                <p className="text-slate-500 text-sm mb-2">还没有保存的工作流</p>
                <p className="text-slate-400 text-xs">
                  在项目中编辑工作流后点击保存即可在此查看
                </p>
              </div>
            ) : (
              <div className="space-y-2">
                {savedWorkflows.map((workflow) => (
                  <div
                    key={workflow.id}
                    onClick={() => setSelectedWorkflowId(workflow.id)}
                    className={`rounded-lg border p-3 cursor-pointer transition-all ${
                      selectedWorkflowId === workflow.id
                        ? "border-blue-500 bg-blue-50"
                        : "border-slate-200 bg-white hover:border-blue-300 hover:bg-slate-50"
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex-1 min-w-0">
                        <h3 className="font-medium text-slate-900 truncate">
                          {workflow.name}
                        </h3>
                        <p className="text-xs text-slate-500 mt-1">
                          项目: {workflow.projectName}
                        </p>
                        <div className="flex items-center gap-1 mt-2 text-xs text-slate-400">
                          <Calendar className="h-3 w-3" />
                          {workflow.timestamp}
                        </div>
                      </div>
                      <button
                        onClick={(e) => {
                          e.stopPropagation()
                          handleDelete(workflow.id)
                        }}
                        className="p-1.5 hover:bg-red-50 rounded transition-colors"
                        title="删除"
                      >
                        <Trash2 className="h-4 w-4 text-red-500" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Right Panel - Workflow Preview */}
        <div className="flex-1 rounded-2xl bg-white shadow-sm overflow-hidden">
          {selectedWorkflow ? (
            <div className="flex flex-col h-full">
              <div className="border-b border-slate-200 p-4 flex items-start justify-between">
                <div>
                  <h3 className="text-xl font-semibold text-slate-900">
                    {selectedWorkflow.name}
                  </h3>
                  <div className="flex items-center gap-4 mt-2 text-sm text-slate-500">
                    <span>项目: {selectedWorkflow.projectName}</span>
                    <span>•</span>
                    <span>{selectedWorkflow.timestamp}</span>
                    <span>•</span>
                    <span>{selectedWorkflow.workflow.nodes.length} 个任务</span>
                  </div>
                </div>
                <Button
                  onClick={() => {
                    if (isAuthenticated) {
                      setIsWorkflowModalOpen(true)
                    } else {
                      setShowAuthModal(true)
                    }
                  }}
                  className="flex items-center gap-2 text-white"
                  style={{ backgroundColor: '#4895ff' }}
                >
                  <Edit3 className="h-4 w-4" />
                  编辑工作流
                </Button>
              </div>
              <div className="flex-1 overflow-auto p-4 bg-slate-50">
                {(() => {
                  const maxX = Math.max(...selectedWorkflow.workflow.nodes.map(n => n.x)) + 300
                  const maxY = Math.max(...selectedWorkflow.workflow.nodes.map(n => n.y)) + 200
                  const containerWidth = Math.max(800, maxX)
                  const containerHeight = Math.max(600, maxY)
                  return (
                <div 
                  className="relative bg-white rounded-lg border border-slate-200 p-6 w-full h-full min-w-fit min-h-fit"
                >
                  {/* SVG for edges */}
                  <svg
                    className="absolute inset-0 pointer-events-none"
                    style={{
                      width: "100%",
                      height: "100%",
                    }}
                  >
                    {selectedWorkflow.workflow.edges.map((edge) => {
                      const sourceNode = selectedWorkflow.workflow.nodes.find((n) => n.id === edge.source)
                      const targetNode = selectedWorkflow.workflow.nodes.find((n) => n.id === edge.target)
                      if (!sourceNode || !targetNode) return null

                      const sourceX = sourceNode.x * 0.8 + 100
                      const sourceY = sourceNode.y * 0.8 + 45
                      const targetX = targetNode.x * 0.8
                      const targetY = targetNode.y * 0.8 + 45

                      const midX = (sourceX + targetX) / 2

                      return (
                        <g key={edge.id}>
                          <path
                            d={`M ${sourceX} ${sourceY} C ${midX} ${sourceY}, ${midX} ${targetY}, ${targetX} ${targetY}`}
                            fill="none"
                            stroke="#cbd5e1"
                            strokeWidth="2"
                          />
                          <circle cx={targetX} cy={targetY} r="4" fill="#cbd5e1" />
                        </g>
                      )
                    })}
                  </svg>

                  {/* Nodes */}
                  {selectedWorkflow.workflow.nodes.map((node) => (
                    <div
                      key={node.id}
                      className="absolute"
                      style={{
                        left: `${node.x * 0.8}px`,
                        top: `${node.y * 0.8}px`,
                        width: "200px",
                      }}
                    >
                      <div className="rounded-xl border-2 border-transparent bg-white p-3 shadow-lg transition-all hover:shadow-xl hover:border-blue-300">
                        <div className="flex items-start gap-2.5">
                          {node.type === "ai" ? (
                            <div className="flex h-7 w-7 items-center justify-center rounded-full bg-purple-100">
                              <Sparkles className="h-3.5 w-3.5 text-purple-600" />
                            </div>
                          ) : (() => {
                            const avatarInfo = getAvatarInfo(node.assignee)
                            return (
                              <Avatar className="h-7 w-7 text-xs">
                                {avatarInfo.avatar && <AvatarImage src={avatarInfo.avatar} />}
                                <AvatarFallback className={`${avatarInfo.color} text-white`}>
                                  {avatarInfo.fallback}
                                </AvatarFallback>
                              </Avatar>
                            )
                          })()}
                          <div className="flex-1 min-w-0">
                            <div className="font-medium text-sm text-slate-900 truncate">{node.label}</div>
                            {node.assignee && <div className="mt-1 text-xs text-slate-500">{node.assignee}</div>}
                            {node.deadline && (
                              <div className="mt-1 flex items-center gap-1 text-xs text-slate-500">
                                <Calendar className="h-3 w-3" />
                                {node.deadline}
                              </div>
                            )}
                            {node.status && (
                              <Badge
                                variant="secondary"
                                className={`mt-2 text-xs px-2 py-0.5 ${
                                  node.status === "已完成"
                                    ? "bg-blue-100 text-blue-700"
                                    : node.status === "进行中"
                                      ? "bg-blue-50 text-blue-600"
                                      : "bg-slate-100 text-slate-700"
                                }`}
                              >
                                {node.status}
                              </Badge>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
                  )
                })()}
              </div>
            </div>
          ) : (
            <div className="flex items-center justify-center h-full">
              <div className="text-center">
                <WorkflowIcon className="h-16 w-16 text-slate-300 mx-auto mb-4" />
                <p className="text-slate-500">选择一个工作流查看详情</p>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* 队长认证弹窗 */}
      {showAuthModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md mx-4 animate-fadeInUp">
            <div className="flex items-center justify-between p-6 border-b border-slate-200">
              <div className="flex items-center gap-3">
                <ShieldCheck className="h-6 w-6" style={{ color: '#4895ff' }} />
                <h3 className="text-xl font-semibold text-slate-900">队长身份认证</h3>
              </div>
              <button
                onClick={() => setShowAuthModal(false)}
                className="p-2 rounded-lg hover:bg-slate-100 transition-colors"
              >
                <X className="h-5 w-5 text-slate-500" />
              </button>
            </div>

            <div className="p-6">
              <div className="flex items-center gap-4 p-4 bg-blue-50 rounded-xl mb-6">
                <Avatar className="h-14 w-14 ring-2 ring-blue-200">
                  <AvatarImage src="/gdnt.jpg" />
                  <AvatarFallback className="bg-emerald-600 text-white">古</AvatarFallback>
                </Avatar>
                <div>
                  <p className="font-semibold text-slate-900">古德奈特</p>
                  <div className="flex items-center gap-2 mt-1">
                    <Badge className="text-white text-xs" style={{ backgroundColor: '#4895ff' }}>项目队长</Badge>
                    <span className="text-sm text-slate-500">全栈架构师</span>
                  </div>
                </div>
              </div>

              <p className="text-sm text-slate-600 mb-6">
                编辑工作流需要项目队长权限。请确认您是当前项目的队长，点击下方按钮完成身份验证。
              </p>

              <div className="flex gap-3">
                <Button
                  variant="outline"
                  onClick={() => setShowAuthModal(false)}
                  className="flex-1 h-12 rounded-xl border-slate-200"
                >
                  取消
                </Button>
                <Button
                  onClick={() => {
                    setIsAuthenticated(true)
                    setShowAuthModal(false)
                    setIsWorkflowModalOpen(true)
                  }}
                  className="flex-1 h-12 rounded-xl text-white"
                  style={{ backgroundColor: '#4895ff' }}
                >
                  <ShieldCheck className="h-4 w-4 mr-2" />
                  确认身份
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 工作流编辑弹窗 */}
      {selectedWorkflow && (
        <WorkflowEditorModal
          isOpen={isWorkflowModalOpen}
          onClose={() => setIsWorkflowModalOpen(false)}
          projectName={selectedWorkflow.projectName}
          initialWorkflow={selectedWorkflow.workflow}
          onWorkflowUpdate={(updatedWorkflow) => {
            const updatedWorkflows = savedWorkflows.map(w => 
              w.id === selectedWorkflowId 
                ? { ...w, workflow: updatedWorkflow }
                : w
            )
            setSavedWorkflows(updatedWorkflows)
            localStorage.setItem("savedWorkflows", JSON.stringify(updatedWorkflows))
          }}
          onSave={() => {
            setIsWorkflowModalOpen(false)
          }}
        />
      )}
    </div>
  )
}

export default function MyWorkflowsPage() {
  return (
    <Suspense fallback={<div className="flex h-screen w-full items-center justify-center" style={{ backgroundColor: '#e0e6f7' }}>
      <div className="text-slate-500">加载中...</div>
    </div>}>
      <MyWorkflowsContent />
    </Suspense>
  )
}
