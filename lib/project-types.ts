export type ProjectId = "p1" | "p2" | "p3"

export interface NodeData {
  id: string
  type: "member" | "ai" | "checkpoint"
  label: string
  assignee?: string
  status?: string
  deadline?: string
  x: number
  y: number
}

export interface Edge {
  id: string
  source: string
  target: string
  sourceHandle?: string
  targetHandle?: string
}

export interface WorkflowData {
  nodes: NodeData[]
  edges: Edge[]
}

export interface Project {
  id: ProjectId
  name: string
  type: "IT开发" | "人文报告" | "商业分析"
  lastModified: string
  workflow: WorkflowData
  leader: "古德奈特" | "萧祷" | "一墨乾行"
}
