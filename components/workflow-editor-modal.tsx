"use client"

import type React from "react"
import { useState, useRef, useCallback, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import {
  X,
  Plus,
  ZoomIn,
  ZoomOut,
  Maximize2,
  Save,
  ChevronDown,
  Calendar,
  Trash2,
  MousePointer2,
  Hand,
  Lock,
  Sparkles,
  User,
  Play,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import type { WorkflowData } from "@/lib/project-types"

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

interface WorkflowEditorModalProps {
  isOpen: boolean
  onClose: () => void
  projectName: string
  initialWorkflow: WorkflowData
  onWorkflowUpdate: (workflow: WorkflowData) => void
  onSave?: () => void
}

interface NodeData {
  id: string
  type: "member" | "ai"
  label: string
  assignee?: string
  status?: string
  deadline?: string
  x: number
  y: number
}

interface Edge {
  id: string
  source: string
  target: string
  sourceHandle?: string
  targetHandle?: string
}

interface Viewport {
  x: number
  y: number
  zoom: number
}

type InteractionMode = "pointer" | "hand" | "lock"

const calculateOrthogonalPath = (
  sourceNode: NodeData,
  targetNode: NodeData,
  sourceHandle = "right",
  targetHandle = "left",
): string => {
  const nodeWidth = 180
  const nodeHeight = 100
  const offset = 20

  const handlePositions = {
    top: { x: nodeWidth / 2, y: 0 },
    right: { x: nodeWidth, y: nodeHeight / 2 },
    bottom: { x: nodeWidth / 2, y: nodeHeight },
    left: { x: 0, y: nodeHeight / 2 },
  }

  const startPos = handlePositions[sourceHandle as keyof typeof handlePositions]
  const endPos = handlePositions[targetHandle as keyof typeof handlePositions]

  const start = {
    x: sourceNode.x + startPos.x,
    y: sourceNode.y + startPos.y,
  }

  const end = {
    x: targetNode.x + endPos.x,
    y: targetNode.y + endPos.y,
  }

  if (sourceHandle === "right" && targetHandle === "left") {
    const midX = (start.x + end.x) / 2
    return `M ${start.x} ${start.y} H ${midX} V ${end.y} H ${end.x}`
  }

  if (sourceHandle === "left" && targetHandle === "right") {
    const midX = (start.x + end.x) / 2
    return `M ${start.x} ${start.y} H ${midX} V ${end.y} H ${end.x}`
  }

  if (sourceHandle === "top" || sourceHandle === "bottom") {
    const exitY = sourceHandle === "top" ? start.y - offset : start.y + offset
    const entryX = targetHandle === "left" ? end.x - offset : targetHandle === "right" ? end.x + offset : end.x
    return `M ${start.x} ${start.y} V ${exitY} H ${entryX} V ${end.y} H ${end.x}`
  }

  const midX = (start.x + end.x) / 2
  return `M ${start.x} ${start.y} H ${midX} V ${end.y} H ${end.x}`
}

export function WorkflowEditorModal({
  isOpen,
  onClose,
  projectName,
  initialWorkflow,
  onWorkflowUpdate,
  onSave,
}: WorkflowEditorModalProps) {
  const [view, setView] = useState<Viewport>({ x: 400, y: 200, zoom: 1.2 })
  const [activeTool, setActiveTool] = useState<InteractionMode>("pointer")
  const [selectedNodeId, setSelectedNodeId] = useState<string | null>(null)
  const [isPanning, setIsPanning] = useState(false)
  const [isDraggingNode, setIsDraggingNode] = useState(false)
  const [panStart, setPanStart] = useState({ x: 0, y: 0 })
  const [draggedNodeId, setDraggedNodeId] = useState<string | null>(null)
  const [dragStart, setDragStart] = useState({ x: 0, y: 0, nodeX: 0, nodeY: 0 })
  const [showInspector, setShowInspector] = useState(false)
  const [addTaskMenuOpen, setAddTaskMenuOpen] = useState(false)
  const [hoveredNodeId, setHoveredNodeId] = useState<string | null>(null)

  const [selectedModel, setSelectedModel] = useState("DeepSeek-V3")
  const [isGenerating, setIsGenerating] = useState(false)
  const [modelMenuOpen, setModelMenuOpen] = useState(false)

  const [isConnecting, setIsConnecting] = useState(false)
  const [tempConnection, setTempConnection] = useState<{ x: number; y: number } | null>(null)
  const [connectionSource, setConnectionSource] = useState<{
    nodeId: string
    handle: string
  } | null>(null)

  const [selectedEdgeId, setSelectedEdgeId] = useState<string | null>(null)

  const viewportRef = useRef<HTMLDivElement>(null)

  const [nodes, setNodes] = useState<NodeData[]>(initialWorkflow.nodes)
  const [edges, setEdges] = useState<Edge[]>(initialWorkflow.edges)

  const hasInitialFitRef = useRef(false)

  useEffect(() => {
    if (isOpen && !hasInitialFitRef.current) {
      // 延迟执行确保viewport引用已准备好
      setTimeout(() => {
        fitView()
        hasInitialFitRef.current = true
      }, 50)
    } else if (!isOpen) {
      // 重置标记，下次打开时重新fit
      hasInitialFitRef.current = false
    }
  }, [isOpen]) // 移除fitView依赖，只在isOpen变化时执行

  useEffect(() => {
    setNodes(initialWorkflow.nodes)
    setEdges(initialWorkflow.edges)
    setSelectedNodeId(null)
    setSelectedEdgeId(null)
  }, [initialWorkflow])

  const handlePointerDown = useCallback(
    (e: React.PointerEvent) => {
      if (activeTool === "lock") return

      const target = e.target as HTMLElement

      // Check if clicking on a node or handle
      if (target.closest(".workflow-node") || target.closest(".node-handle")) {
        return
      }

      if (activeTool === "hand") {
        setIsPanning(true)
        setPanStart({
          x: e.clientX - view.x,
          y: e.clientY - view.y,
        })
        // Deselect when clicking background
        setSelectedNodeId(null)
        setShowInspector(false)
        setSelectedEdgeId(null)
      } else if (activeTool === "pointer") {
        // In pointer mode, clicking background only deselects
        setSelectedNodeId(null)
        setShowInspector(false)
        setSelectedEdgeId(null)
      }
    },
    [activeTool, view],
  )

  const handlePointerMove = useCallback(
    (e: React.PointerEvent) => {
      if (activeTool === "lock") return

      if (isDraggingNode && draggedNodeId) {
        const deltaX = (e.clientX - dragStart.x) / view.zoom
        const deltaY = (e.clientY - dragStart.y) / view.zoom

        setNodes((prevNodes) =>
          prevNodes.map((node) =>
            node.id === draggedNodeId
              ? {
                  ...node,
                  x: dragStart.nodeX + deltaX,
                  y: dragStart.nodeY + deltaY,
                }
              : node,
          ),
        )
      } else if (isPanning) {
        setView((prev) => ({
          ...prev,
          x: e.clientX - panStart.x,
          y: e.clientY - panStart.y,
        }))
      } else if (isConnecting && connectionSource) {
        const rect = viewportRef.current?.getBoundingClientRect()
        if (rect) {
          setTempConnection({
            x: (e.clientX - rect.left - view.x) / view.zoom,
            y: (e.clientY - rect.top - view.y) / view.zoom,
          })
        }
      }
    },
    [isDraggingNode, draggedNodeId, dragStart, isPanning, panStart, view, activeTool, isConnecting, connectionSource],
  )

  const handlePointerUp = useCallback(() => {
    setIsPanning(false)
    setIsDraggingNode(false)
    setDraggedNodeId(null)
  }, [])

  const handleHandlePointerDown = (e: React.PointerEvent, nodeId: string, handle: string) => {
    e.stopPropagation()
    if (activeTool !== "pointer") return

    setIsConnecting(true)
    setConnectionSource({ nodeId, handle })
    setTempConnection(null)
  }

  const handleHandlePointerUp = (e: React.PointerEvent, nodeId: string, handle: string) => {
    e.stopPropagation()
    if (!isConnecting || !connectionSource || connectionSource.nodeId === nodeId) {
      setIsConnecting(false)
      setConnectionSource(null)
      setTempConnection(null)
      return
    }

    // Create new edge
    const newEdge: Edge = {
      id: `e${Date.now()}`,
      source: connectionSource.nodeId,
      target: nodeId,
      sourceHandle: connectionSource.handle,
      targetHandle: handle,
    }
    setEdges([...edges, newEdge])

    setIsConnecting(false)
    setConnectionSource(null)
    setTempConnection(null)
  }

  const handleNodePointerDown = (e: React.PointerEvent, nodeId: string) => {
    if (activeTool !== "pointer" || (e.target as HTMLElement).closest(".node-handle")) return

    e.stopPropagation()
    const node = nodes.find((n) => n.id === nodeId)
    if (!node) return

    setIsDraggingNode(true)
    setDraggedNodeId(nodeId)
    setDragStart({
      x: e.clientX,
      y: e.clientY,
      nodeX: node.x,
      nodeY: node.y,
    })
  }

  const handleNodeClick = (nodeId: string) => {
    if (activeTool === "pointer") {
      setSelectedNodeId(nodeId)
      setSelectedEdgeId(null)
    }
  }

  const handleNodeDoubleClick = (nodeId: string) => {
    setSelectedNodeId(nodeId)
    setShowInspector(true)
  }

  const handleAddMemberTask = () => {
    const newId = `node-${Date.now()}`
    const newNode: NodeData = {
      id: newId,
      type: "member",
      label: "新成员任务",
      assignee: "古德奈特（队长）",
      status: "待办",
      deadline: new Date().toISOString().split("T")[0],
      x: 300 + Math.random() * 200,
      y: 200 + Math.random() * 200,
    }
    setNodes([...nodes, newNode])
    setAddTaskMenuOpen(false)
  }

  const handleAddAITask = () => {
    const newId = `node-${Date.now()}`
    const newNode: NodeData = {
      id: newId,
      type: "ai",
      label: "小耶：新AI任务",
      status: "待办",
      x: 400 + Math.random() * 200,
      y: 200 + Math.random() * 200,
    }
    setNodes([...nodes, newNode])
    setAddTaskMenuOpen(false)
  }

  const handleAutoGenerate = async () => {
    setIsGenerating(true)

    // Simulate AI thinking
    await new Promise((resolve) => setTimeout(resolve, 2000))

    // Generate complex tree structure
    const baseX = 300
    const baseY = 100
    const generatedNodes: NodeData[] = [
      {
        id: `gen-root-${Date.now()}`,
        type: "ai",
        label: `小耶：${selectedModel}分析`,
        status: "已完成",
        x: baseX,
        y: baseY,
      },
      {
        id: `gen-1-${Date.now()}`,
        type: "member",
        label: "需求分析",
        assignee: "古德奈特（队长）",
        status: "进行中",
        deadline: "2024-02-10",
        x: baseX - 200,
        y: baseY + 150,
      },
      {
        id: `gen-2-${Date.now()}`,
        type: "member",
        label: "技术选型",
        assignee: "萧祷",
        status: "待办",
        deadline: "2024-02-15",
        x: baseX + 200,
        y: baseY + 150,
      },
      {
        id: `gen-3-${Date.now()}`,
        type: "ai",
        label: "小耶：代码生成",
        status: "待办",
        x: baseX,
        y: baseY + 300,
      },
    ]

    const generatedEdges: Edge[] = [
      {
        id: `e-gen-1-${Date.now()}`,
        source: generatedNodes[0].id,
        target: generatedNodes[1].id,
        sourceHandle: "left",
        targetHandle: "top",
      },
      {
        id: `e-gen-2-${Date.now()}`,
        source: generatedNodes[0].id,
        target: generatedNodes[2].id,
        sourceHandle: "right",
        targetHandle: "top",
      },
      {
        id: `e-gen-3-${Date.now()}`,
        source: generatedNodes[1].id,
        target: generatedNodes[3].id,
        sourceHandle: "bottom",
        targetHandle: "left",
      },
      {
        id: `e-gen-4-${Date.now()}`,
        source: generatedNodes[2].id,
        target: generatedNodes[3].id,
        sourceHandle: "bottom",
        targetHandle: "right",
      },
    ]

    setNodes([...nodes, ...generatedNodes])
    setEdges([...edges, ...generatedEdges])
    setIsGenerating(false)
  }

  const handleZoomIn = () => setView((prev) => ({ ...prev, zoom: Math.min(prev.zoom + 0.1, 2) }))
  const handleZoomOut = () => setView((prev) => ({ ...prev, zoom: Math.max(prev.zoom - 0.1, 0.5) }))
  const handleFitView = () => fitView()

  const fitView = useCallback(() => {
    if (nodes.length === 0) {
      // If no nodes, reset to default view with 120% zoom
      setView({ x: 0, y: 0, zoom: 1.2 })
      return
    }

    const padding = 100
    const nodeWidth = 180
    const nodeHeight = 100

    const minX = Math.min(...nodes.map((n) => n.x))
    const maxX = Math.max(...nodes.map((n) => n.x + nodeWidth))
    const minY = Math.min(...nodes.map((n) => n.y))
    const maxY = Math.max(...nodes.map((n) => n.y + nodeHeight))

    const graphCenterX = (minX + maxX) / 2
    const graphCenterY = (minY + maxY) / 2

    const viewportWidth = viewportRef.current?.clientWidth || 1000
    const viewportHeight = viewportRef.current?.clientHeight || 600

    // Use fixed 120% zoom instead of calculating optimal zoom
    const fixedZoom = 1.2

    const viewX = viewportWidth / 2 - graphCenterX * fixedZoom
    const viewY = viewportHeight / 2 - graphCenterY * fixedZoom

    setView({ x: viewX, y: viewY, zoom: fixedZoom })
  }, [nodes])

  const handleDeleteNode = () => {
    if (selectedNodeId) {
      setNodes((prev) => prev.filter((n) => n.id !== selectedNodeId))
      setEdges((prev) => prev.filter((e) => e.source !== selectedNodeId && e.target !== selectedNodeId))
      setSelectedNodeId(null)
      setShowInspector(false)
    }
  }

  const handleUpdateNode = (field: keyof NodeData, value: any) => {
    if (selectedNodeId) {
      setNodes((prev) => prev.map((node) => (node.id === selectedNodeId ? { ...node, [field]: value } : node)))
    }
  }

  const handleSave = () => {
    onWorkflowUpdate({ nodes, edges })
    onSave?.()
    alert(`工作流已保存到项目：${projectName}`)
  }

  const getNodeById = (id: string) => nodes.find((n) => n.id === id)
  const selectedNode = selectedNodeId ? getNodeById(selectedNodeId) : null

  const handleEdgeClick = (e: React.MouseEvent, edgeId: string) => {
    e.stopPropagation()
    if (activeTool === "pointer") {
      setSelectedEdgeId(edgeId)
      setSelectedNodeId(null)
      setShowInspector(false)
    }
  }

  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      // Ignore global shortcuts when typing in input fields
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) {
        return
      }

      if (e.key === "Backspace" || e.key === "Delete") {
        e.preventDefault()

        if (selectedEdgeId) {
          setEdges((prev) => prev.filter((edge) => edge.id !== selectedEdgeId))
          setSelectedEdgeId(null)
        }

        if (selectedNodeId) {
          setNodes((prev) => prev.filter((n) => n.id !== selectedNodeId))
          setEdges((prev) => prev.filter((e) => e.source !== selectedNodeId && e.target !== selectedNodeId))
          setSelectedNodeId(null)
          setShowInspector(false)
        }
      }
    },
    [selectedEdgeId, selectedNodeId],
  )

  const getCursorStyle = () => {
    if (activeTool === "lock") return "not-allowed"
    if (isConnecting) return "crosshair"
    if (activeTool === "hand") return isPanning ? "grabbing" : "grab"
    return isDraggingNode ? "grabbing" : "default"
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/30 backdrop-blur-sm"
          onClick={onClose}
        >
          <motion.div
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.95, opacity: 0 }}
            transition={{ type: "spring", duration: 0.3 }}
            className="relative h-[92vh] w-[95vw] overflow-hidden rounded-2xl bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-slate-200 bg-white px-6 py-3">
              <div>
                <h2 className="text-lg font-semibold text-slate-900">工作流编辑器</h2>
                <p className="text-xs text-slate-500">可视化编辑项目计划</p>
              </div>
              <Button variant="ghost" size="icon" onClick={onClose} className="rounded-full hover:bg-slate-100">
                <X className="h-5 w-5" />
              </Button>
            </div>

            <div className="absolute left-1/2 top-20 z-30 -translate-x-1/2">
              <div className="flex items-center gap-px rounded-full border border-slate-200 bg-white/95 p-1.5 shadow-xl backdrop-blur-lg">
                {/* 交互模式组 */}
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setActiveTool("pointer")}
                  className={`gap-1.5 rounded-full px-3 py-2 text-sm ${
                    activeTool === "pointer" ? "bg-blue-100 text-blue-600" : "text-slate-600 hover:bg-slate-100"
                  }`}
                  title="选择/移动"
                >
                  <MousePointer2 className="h-4 w-4" />
                </Button>

                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setActiveTool("hand")}
                  className={`gap-1.5 rounded-full px-3 py-2 text-sm ${
                    activeTool === "hand" ? "bg-blue-100 text-blue-600" : "text-slate-600 hover:bg-slate-100"
                  }`}
                  title="拖动画布"
                >
                  <Hand className="h-4 w-4" />
                </Button>

                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setActiveTool("lock")}
                  className={`gap-1.5 rounded-full px-3 py-2 text-sm ${
                    activeTool === "lock" ? "bg-red-100 text-red-600" : "text-slate-600 hover:bg-slate-100"
                  }`}
                  title="锁定画布"
                >
                  <Lock className="h-4 w-4" />
                </Button>

                <div className="mx-2 h-6 w-px bg-slate-200"></div>

                {/* 添加任务下拉菜单 */}
                <div className="relative">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setAddTaskMenuOpen(!addTaskMenuOpen)}
                    className="gap-1.5 rounded-full px-3 py-2 text-sm hover:bg-blue-50 hover:text-blue-700"
                  >
                    <Plus className="h-4 w-4" />
                    添加任务
                    <ChevronDown className="h-3 w-3" />
                  </Button>

                  {addTaskMenuOpen && (
                    <div className="absolute left-0 top-full z-10 mt-2 w-48 rounded-lg border border-slate-200 bg-white shadow-xl">
                      <button
                        onClick={handleAddMemberTask}
                        className="flex w-full items-center gap-3 px-4 py-3 text-left text-sm hover:bg-slate-50"
                      >
                        <User className="h-4 w-4 text-blue-600" />
                        <div>
                          <div className="font-medium text-slate-900">成员任务</div>
                          <div className="text-xs text-slate-500">分配给团队成员</div>
                        </div>
                      </button>
                      <button
                        onClick={handleAddAITask}
                        className="flex w-full items-center gap-3 px-4 py-3 text-left text-sm hover:bg-slate-50"
                      >
                        <Sparkles className="h-4 w-4 text-purple-600" />
                        <div>
                          <div className="font-medium text-slate-900">小耶AI任务</div>
                          <div className="text-xs text-slate-500">分配给AI助手</div>
                        </div>
                      </button>
                    </div>
                  )}
                </div>

                <div className="mx-2 h-6 w-px bg-slate-200"></div>

                {/* AI控制中心 */}
                <div className="relative">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setModelMenuOpen(!modelMenuOpen)}
                    className="gap-1.5 rounded-full px-3 py-2 text-sm hover:bg-purple-50 hover:text-purple-700"
                  >
                    <Sparkles className="h-4 w-4" />
                    {selectedModel}
                    <ChevronDown className="h-3 w-3" />
                  </Button>

                  {modelMenuOpen && (
                    <div className="absolute left-0 top-full z-10 mt-2 w-40 rounded-lg border border-slate-200 bg-white shadow-xl">
                      <button
                        onClick={() => {
                          setSelectedModel("DeepSeek-V3")
                          setModelMenuOpen(false)
                        }}
                        className={`flex w-full items-center px-4 py-2 text-left text-sm hover:bg-slate-50 ${
                          selectedModel === "DeepSeek-V3" ? "bg-purple-50 text-purple-700" : ""
                        }`}
                      >
                        DeepSeek-V3
                      </button>
                      <button
                        onClick={() => {
                          setSelectedModel("GPT-4o")
                          setModelMenuOpen(false)
                        }}
                        className={`flex w-full items-center px-4 py-2 text-left text-sm hover:bg-slate-50 ${
                          selectedModel === "GPT-4o" ? "bg-purple-50 text-purple-700" : ""
                        }`}
                      >
                        GPT-4o
                      </button>
                    </div>
                  )}
                </div>

                <Button
                  variant="ghost"
                  size="sm"
                  onClick={handleAutoGenerate}
                  disabled={isGenerating}
                  className="gap-1.5 rounded-full px-3 py-2 text-sm hover:bg-purple-50 hover:text-purple-700"
                >
                  {isGenerating ? (
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{ duration: 1, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
                    >
                      <Sparkles className="h-4 w-4" />
                    </motion.div>
                  ) : (
                    <Play className="h-4 w-4" />
                  )}
                  {isGenerating ? "生成中..." : "自动生成"}
                </Button>

                <div className="mx-2 h-6 w-px bg-slate-200"></div>

                <Button
                  variant="ghost"
                  size="sm"
                  onClick={handleSave}
                  className="gap-1.5 rounded-full px-3 py-2 text-sm hover:bg-slate-100"
                >
                  <Save className="h-4 w-4" />
                  保存计划
                </Button>
              </div>
            </div>

            {/* Zoom Controls */}
            <div className="absolute bottom-6 right-6 z-30 flex flex-col gap-2 rounded-lg border border-slate-200 bg-white/95 p-2 shadow-lg backdrop-blur-lg">
              <Button
                variant="ghost"
                size="icon"
                onClick={handleZoomIn}
                className="h-8 w-8 hover:bg-slate-100"
                disabled={activeTool === "lock"}
              >
                <ZoomIn className="h-4 w-4" />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                onClick={handleZoomOut}
                className="h-8 w-8 hover:bg-slate-100"
                disabled={activeTool === "lock"}
              >
                <ZoomOut className="h-4 w-4" />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                onClick={handleFitView}
                className="h-8 w-8 hover:bg-slate-100"
                disabled={activeTool === "lock"}
              >
                <Maximize2 className="h-4 w-4" />
              </Button>
              <div className="mt-1 border-t border-slate-200 pt-2 text-center text-xs text-slate-600">
                {Math.round(view.zoom * 100)}%
              </div>
            </div>

            {/* Canvas */}
            <div
              ref={viewportRef}
              className="relative h-[calc(100%-3.5rem)] overflow-hidden bg-white"
              style={{
                backgroundImage: "radial-gradient(#e5e7eb 1px, transparent 1px)",
                backgroundSize: `${20 * view.zoom}px ${20 * view.zoom}px`,
                backgroundPosition: `${view.x}px ${view.y}px`,
                cursor: getCursorStyle(),
              }}
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerUp}
              onPointerLeave={handlePointerUp}
            >
              {/* World Transform Layer */}
              <div
                className="absolute left-0 top-0"
                style={{
                  transform: `translate(${view.x}px, ${view.y}px) scale(${view.zoom})`,
                  transformOrigin: "0 0",
                }}
              >
                {/* SVG Layer for Connections */}
                <svg
                  className="pointer-events-none absolute left-0 top-0"
                  style={{ width: "5000px", height: "5000px" }}
                >
                  <defs>
                    <marker
                      id="arrowhead"
                      markerWidth="10"
                      markerHeight="10"
                      refX="9"
                      refY="3"
                      orient="auto"
                      className="fill-slate-400"
                    >
                      <polygon points="0 0, 10 3, 0 6" />
                    </marker>
                    <marker
                      id="arrowhead-selected"
                      markerWidth="10"
                      markerHeight="10"
                      refX="9"
                      refY="3"
                      orient="auto"
                      className="fill-amber-500"
                    >
                      <polygon points="0 0, 10 3, 0 6" />
                    </marker>
                  </defs>

                  {edges.map((edge) => {
                    const sourceNode = getNodeById(edge.source)
                    const targetNode = getNodeById(edge.target)
                    if (!sourceNode || !targetNode) return null

                    const path = calculateOrthogonalPath(sourceNode, targetNode, edge.sourceHandle, edge.targetHandle)
                    const isSelected = selectedEdgeId === edge.id

                    return (
                      <g key={edge.id}>
                        {/* Invisible thick hit area for easy clicking */}
                        <path
                          d={path}
                          fill="none"
                          stroke="transparent"
                          strokeWidth="20"
                          className="pointer-events-auto cursor-pointer"
                          onClick={(e) => handleEdgeClick(e, edge.id)}
                        />
                        {/* Visible line with selection state */}
                        <path
                          d={path}
                          fill="none"
                          stroke={isSelected ? "#f59e0b" : "#94a3b8"}
                          strokeWidth={isSelected ? "3" : "2"}
                          markerEnd={isSelected ? "url(#arrowhead-selected)" : "url(#arrowhead)"}
                          className="pointer-events-none transition-all"
                        />
                      </g>
                    )
                  })}

                  {isConnecting && connectionSource && tempConnection && (
                    <line
                      x1={
                        getNodeById(connectionSource.nodeId)!.x +
                        (connectionSource.handle === "right" ? 180 : connectionSource.handle === "left" ? 0 : 90)
                      }
                      y1={
                        getNodeById(connectionSource.nodeId)!.y +
                        (connectionSource.handle === "bottom" ? 100 : connectionSource.handle === "top" ? 0 : 50)
                      }
                      x2={tempConnection.x}
                      y2={tempConnection.y}
                      stroke="#10b981"
                      strokeWidth="2"
                      strokeDasharray="5,5"
                      className="pointer-events-none"
                    />
                  )}
                </svg>

                {nodes.map((node) => {
                  const isSelected = selectedNodeId === node.id
                  const isHovered = hoveredNodeId === node.id
                  const showHandles = isHovered || isSelected || isConnecting

                  return (
                    <div
                      key={node.id}
                      className="workflow-node absolute"
                      style={{
                        left: `${node.x}px`,
                        top: `${node.y}px`,
                        width: "180px",
                        pointerEvents: activeTool === "lock" ? "none" : "auto",
                      }}
                      onPointerDown={(e) => handleNodePointerDown(e, node.id)}
                      onClick={() => handleNodeClick(node.id)}
                      onDoubleClick={() => handleNodeDoubleClick(node.id)}
                      onMouseEnter={() => setHoveredNodeId(node.id)}
                      onMouseLeave={() => setHoveredNodeId(null)}
                    >
                      <motion.div
                        initial={false}
                        animate={{
                          scale: isSelected ? 1.02 : 1,
                          borderColor: isSelected ? "#3b82f6" : "transparent",
                        }}
                        className={`rounded-xl border-2 bg-white p-4 shadow-lg transition-shadow hover:shadow-xl ${
                          node.type === "ai" ? "bg-purple-50/50" : ""
                        }`}
                      >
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
                      </motion.div>

                      {showHandles && (
                        <>
                          {/* Top Handle */}
                          <div
                            className="node-handle absolute left-1/2 top-0 -translate-x-1/2 -translate-y-1/2"
                            onPointerDown={(e) => handleHandlePointerDown(e, node.id, "top")}
                            onPointerUp={(e) => handleHandlePointerUp(e, node.id, "top")}
                          >
                            <div className="h-3 w-3 cursor-crosshair rounded-full border-2 border-blue-500 bg-white shadow-md transition-all hover:scale-125 hover:bg-blue-100" />
                          </div>

                          {/* Right Handle */}
                          <div
                            className="node-handle absolute right-0 top-1/2 -translate-y-1/2 translate-x-1/2"
                            onPointerDown={(e) => handleHandlePointerDown(e, node.id, "right")}
                            onPointerUp={(e) => handleHandlePointerUp(e, node.id, "right")}
                          >
                            <div className="h-3 w-3 cursor-crosshair rounded-full border-2 border-blue-500 bg-white shadow-md transition-all hover:scale-125 hover:bg-blue-100" />
                          </div>

                          {/* Bottom Handle */}
                          <div
                            className="node-handle absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2"
                            onPointerDown={(e) => handleHandlePointerDown(e, node.id, "bottom")}
                            onPointerUp={(e) => handleHandlePointerUp(e, node.id, "bottom")}
                          >
                            <div className="h-3 w-3 cursor-crosshair rounded-full border-2 border-blue-500 bg-white shadow-md transition-all hover:scale-125 hover:bg-blue-100" />
                          </div>

                          {/* Left Handle */}
                          <div
                            className="node-handle absolute left-0 top-1/2 -translate-x-1/2 -translate-y-1/2"
                            onPointerDown={(e) => handleHandlePointerDown(e, node.id, "left")}
                            onPointerUp={(e) => handleHandlePointerUp(e, node.id, "left")}
                          >
                            <div className="h-3 w-3 cursor-crosshair rounded-full border-2 border-blue-500 bg-white shadow-md transition-all hover:scale-125 hover:bg-blue-100" />
                          </div>
                        </>
                      )}
                    </div>
                  )
                })}
              </div>
            </div>

            {/* Inspector Panel */}
            <AnimatePresence>
              {showInspector && selectedNode && (
                <motion.div
                  initial={{ x: "100%" }}
                  animate={{ x: 0 }}
                  exit={{ x: "100%" }}
                  transition={{ type: "spring", damping: 25, stiffness: 300 }}
                  className="absolute right-0 top-0 z-40 h-full w-80 border-l border-slate-200 bg-white shadow-2xl"
                >
                  <div className="flex h-full flex-col">
                    <div className="flex items-center justify-between border-b border-slate-200 p-4">
                      <h3 className="font-semibold text-slate-900">任务详情</h3>
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => setShowInspector(false)}
                        className="h-8 w-8 rounded-full"
                      >
                        <X className="h-4 w-4" />
                      </Button>
                    </div>

                    <div className="flex-1 space-y-4 overflow-y-auto p-4">
                      <div>
                        <label className="text-sm font-medium text-slate-700">任务名称</label>
                        <input
                          type="text"
                          value={selectedNode.label}
                          onChange={(e) => handleUpdateNode("label", e.target.value)}
                          className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                        />
                      </div>

                      {selectedNode.type === "member" && (
                        <>
                          <div>
                            <label className="text-sm font-medium text-slate-700">负责人</label>
                            <select
                              value={selectedNode.assignee || ""}
                              onChange={(e) => handleUpdateNode("assignee", e.target.value)}
                              className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                            >
                              <option value="古德奈特（队长）">古德奈特（队长）</option>
                              <option value="萧祷">萧祷</option>
                              <option value="一墨乾行">一墨乾行</option>
                            </select>
                          </div>

                          <div>
                            <label className="text-sm font-medium text-slate-700">截止日期</label>
                            <input
                              type="date"
                              value={selectedNode.deadline || ""}
                              onChange={(e) => handleUpdateNode("deadline", e.target.value)}
                              className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                            />
                          </div>
                        </>
                      )}

                      <div>
                        <label className="text-sm font-medium text-slate-700">状态</label>
                        <select
                          value={selectedNode.status || ""}
                          onChange={(e) => handleUpdateNode("status", e.target.value)}
                          className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                        >
                          <option value="待办">待办</option>
                          <option value="进行中">进行中</option>
                          <option value="已完成">已完成</option>
                        </select>
                      </div>
                    </div>

                    <div className="border-t border-slate-200 p-4">
                      <Button variant="destructive" onClick={handleDeleteNode} className="w-full gap-2">
                        <Trash2 className="h-4 w-4" />
                        删除任务
                      </Button>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
