"use client"

import { useState, useEffect } from "react"
import { LeftSidebar, type TaskId } from "@/components/left-sidebar"
import { ChatColumn } from "@/components/chat-column"
import { WorkPanel } from "@/components/work-panel"
import { XiaoYeCopilot } from "@/components/xiao-ye-copilot"
import { TaskDetailPanel } from "@/components/task-detail-panel"
import { XiaoYeTaskBreakdown } from "@/components/xiaoye-task-breakdown"
import { INITIAL_PROJECTS } from "@/lib/initial-projects"
import type { Project, ProjectId, WorkflowData } from "@/lib/project-types"

export type Scenario = "history" | "business" | "default"

const PROJECT_TO_SCENARIO: Record<ProjectId, Scenario> = {
  p1: "default",
  p2: "history",
  p3: "business",
}

interface SavedWorkflowItem {
  id: string
  name: string
  projectName: string
  workflow: WorkflowData
  timestamp: string
}

export default function WorkspaceApp() {
  const [projects, setProjects] = useState<Project[]>(INITIAL_PROJECTS)
  const [activeProjectId, setActiveProjectId] = useState<ProjectId>("p1")
  const [activeTaskId, setActiveTaskId] = useState<TaskId>(null)
  const [savedWorkflows, setSavedWorkflows] = useState<SavedWorkflowItem[]>([])

  // When selecting a task, clear project selection context
  const handleTaskSelect = (taskId: TaskId) => {
    setActiveTaskId(taskId)
  }

  // When selecting a project, clear task selection
  const handleProjectSelect = (projectId: ProjectId) => {
    setActiveProjectId(projectId)
    setActiveTaskId(null)
  }

  // 确保始终有活动项目
  useEffect(() => {
    if (!activeProjectId || !projects.find((p) => p.id === activeProjectId)) {
      setActiveProjectId("p1")
    }
  }, [activeProjectId, projects])

  // 从localStorage加载保存的工作流
  useEffect(() => {
    const stored = localStorage.getItem("savedWorkflows")
    if (stored) {
      try {
        const workflows = JSON.parse(stored) as SavedWorkflowItem[]
        setSavedWorkflows(workflows)
      } catch (e) {
        console.error("Failed to parse saved workflows:", e)
      }
    }
  }, [])

  const scenario = PROJECT_TO_SCENARIO[activeProjectId]
  const activeProject = projects.find((p) => p.id === activeProjectId)
  
  // 如果没有活动项目，返回加载状态
  if (!activeProject) {
    return null
  }

  const handleUpdateProjectWorkflow = (projectId: ProjectId, workflow: WorkflowData) => {
    setProjects((prev) =>
      prev.map((p) =>
        p.id === projectId
          ? {
              ...p,
              workflow,
              lastModified: new Date().toLocaleString("zh-CN", {
                month: "2-digit",
                day: "2-digit",
                hour: "2-digit",
                minute: "2-digit",
              }),
            }
          : p,
      ),
    )
  }

  const handleWorkflowSave = () => {
    const timestamp = new Date().toLocaleString("zh-CN", {
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
    })
    const newWorkflowItem: SavedWorkflowItem = {
      id: `workflow-${Date.now()}`,
      name: `${activeProject.name} 工作流`,
      projectName: activeProject.name,
      workflow: activeProject.workflow,
      timestamp,
    }
    setSavedWorkflows([...savedWorkflows, newWorkflowItem])
    
    // 保存到localStorage
    const allWorkflows = [...savedWorkflows, newWorkflowItem]
    localStorage.setItem("savedWorkflows", JSON.stringify(allWorkflows))
  }

  return (
    <div className="flex h-screen w-full overflow-hidden" style={{ backgroundColor: '#e0e6f7' }}>
      <LeftSidebar
        projects={projects}
        activeProjectId={activeProjectId}
        setActiveProjectId={handleProjectSelect}
        savedWorkflows={savedWorkflows.map(w => w.name + " (" + w.timestamp + ")")}
        activeTaskId={activeTaskId}
        setActiveTaskId={handleTaskSelect}
      />
      
      {/* Task View Mode - When a task is selected */}
      {activeTaskId ? (
        <div className="flex flex-1 gap-2 p-2">
          <div className="flex-1 rounded-2xl bg-white shadow-sm overflow-hidden">
            <TaskDetailPanel taskId={activeTaskId} onBack={() => setActiveTaskId(null)} />
          </div>
          <div className="w-[500px] rounded-2xl bg-white shadow-sm overflow-hidden">
            <XiaoYeTaskBreakdown taskId={activeTaskId} />
          </div>
        </div>
      ) : (
        /* Project View Mode - Default */
        <div className="flex flex-1 gap-2 p-2">
          <div className="flex-1 rounded-2xl bg-white shadow-sm overflow-hidden">
            <ChatColumn scenario={scenario} />
          </div>
          <div className="w-[600px] rounded-2xl bg-white shadow-sm overflow-hidden">
            <WorkPanel
              scenario={scenario}
              projectName={activeProject.name}
              workflow={activeProject.workflow}
              onWorkflowUpdate={(workflow) => handleUpdateProjectWorkflow(activeProjectId, workflow)}
              onWorkflowSave={handleWorkflowSave}
              showContentOnly={true}
            />
          </div>
        </div>
      )}
      <XiaoYeCopilot />
    </div>
  )
}

