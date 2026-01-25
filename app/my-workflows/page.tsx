"use client"

import { useState, useEffect } from "react"
import { useRouter, useSearchParams } from "next/navigation"
import { LeftSidebar } from "@/components/left-sidebar"
import { ChevronLeft, Trash2, Calendar, Workflow as WorkflowIcon, Sparkles } from "lucide-react"
import { INITIAL_PROJECTS } from "@/lib/initial-projects"
import type { WorkflowData } from "@/lib/project-types"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"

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

export default function MyWorkflowsPage() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const [savedWorkflows, setSavedWorkflows] = useState<SavedWorkflowItem[]>([])
  const [selectedWorkflowId, setSelectedWorkflowId] = useState<string | null>(null)

  useEffect(() => {
    const stored = localStorage.getItem("savedWorkflows")
    if (stored) {
      try {
        const workflows = JSON.parse(stored) as SavedWorkflowItem[]
        setSavedWorkflows(workflows)
        
        // 从URL参数获取选中的工作流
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
              <div className="border-b border-slate-200 p-4">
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
              <div className="flex-1 overflow-auto p-8 bg-slate-50">
                <div className="relative min-h-[800px] bg-white rounded-lg border border-slate-200 p-6">
                  {/* SVG for edges */}
                  <svg
                    className="absolute inset-0 pointer-events-none"
                    style={{
                      width: "100%",
                      height: "100%",
                      minHeight: "800px",
                    }}
                  >
                    {selectedWorkflow.workflow.edges.map((edge) => {
                      const sourceNode = selectedWorkflow.workflow.nodes.find((n) => n.id === edge.source)
                      const targetNode = selectedWorkflow.workflow.nodes.find((n) => n.id === edge.target)
                      if (!sourceNode || !targetNode) return null

                      const sourceX = sourceNode.x + 125
                      const sourceY = sourceNode.y + 65
                      const targetX = targetNode.x
                      const targetY = targetNode.y + 65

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
                        left: `${node.x}px`,
                        top: `${node.y}px`,
                        width: "250px",
                      }}
                    >
                      <div className="rounded-xl border-2 border-transparent bg-white p-4 shadow-lg transition-all hover:shadow-xl hover:border-blue-300">
                        <div className="flex items-start gap-3">
                          {node.type === "ai" ? (
                            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-purple-100">
                              <Sparkles className="h-4 w-4 text-purple-600" />
                            </div>
                          ) : (() => {
                            const avatarInfo = getAvatarInfo(node.assignee)
                            return (
                              <Avatar className="h-8 w-8 text-xs">
                                {avatarInfo.avatar && <AvatarImage src={avatarInfo.avatar} />}
                                <AvatarFallback className={`${avatarInfo.color} text-white`}>
                                  {avatarInfo.fallback}
                                </AvatarFallback>
                              </Avatar>
                            )
                          })()}
                          <div className="flex-1">
                            <div className="font-medium text-slate-900">{node.label}</div>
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
                                className={`mt-2 ${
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
    </div>
  )
}

