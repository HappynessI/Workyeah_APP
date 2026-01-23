"use client"

import { useState } from "react"
import { LeftSidebar } from "@/components/left-sidebar"
import { WorkPanel } from "@/components/work-panel"
import { XiaoYeCopilot } from "@/components/xiao-ye-copilot"
import { INITIAL_PROJECTS } from "@/lib/initial-projects"
import type { Project, ProjectId, WorkflowData } from "@/lib/project-types"
import { DemoChatColumn } from "@/components/demo-chat-column"

export default function DemoPage() {
  const [projects] = useState<Project[]>(INITIAL_PROJECTS)
  const [activeProjectId] = useState<ProjectId>("p2") // 固定为近代史
  const [savedWorkflows] = useState<string[]>([])
  const [showRightPanelContent, setShowRightPanelContent] = useState(false)

  const scenario = "history" // 固定为近代史场景
  const activeProject = projects.find((p) => p.id === activeProjectId)!

  const handleUpdateProjectWorkflow = (projectId: ProjectId, workflow: WorkflowData) => {
    // Demo mode - no actual state updates
  }

  const handleWorkflowSave = () => {
    // Demo mode - no actual saves
  }

  return (
    <div className="flex h-screen w-full overflow-hidden bg-white">
      <LeftSidebar
        projects={projects}
        activeProjectId={activeProjectId}
        setActiveProjectId={() => {}} // Demo mode - no project switching
        savedWorkflows={savedWorkflows}
      />
      <DemoChatColumn onShowRightPanel={() => setShowRightPanelContent(true)} />

      <div className="w-[35%]">
        <WorkPanel
          scenario={scenario}
          projectName={activeProject.name}
          workflow={activeProject.workflow}
          onWorkflowUpdate={(workflow) => handleUpdateProjectWorkflow(activeProjectId, workflow)}
          onWorkflowSave={handleWorkflowSave}
          showContentOnly={showRightPanelContent}
        />
      </div>
      <XiaoYeCopilot />
    </div>
  )
}
