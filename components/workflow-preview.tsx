interface WorkflowNode {
  id: string
  type: string
  label: string
  assignee?: string
  status?: string
  deadline?: string
  x: number
  y: number
}

interface WorkflowEdge {
  id: string
  source: string
  target: string
  sourceHandle?: string
  targetHandle?: string
}

interface WorkflowPreviewProps {
  nodes: WorkflowNode[]
  edges: WorkflowEdge[]
  scale?: number
}

export function WorkflowPreview({ nodes, edges, scale = 0.5 }: WorkflowPreviewProps) {
  const minX = Math.min(...nodes.map((n) => n.x))
  const maxX = Math.max(...nodes.map((n) => n.x))
  const minY = Math.min(...nodes.map((n) => n.y))
  const maxY = Math.max(...nodes.map((n) => n.y))

  const width = (maxX - minX + 200) * scale
  const height = (maxY - minY + 120) * scale

  const getStatusColor = (status?: string) => {
    switch (status) {
      case "已完成":
        return { bg: "#dcfce7", border: "#16a34a", text: "#15803d" }
      case "进行中":
        return { bg: "#dbeafe", border: "#3b82f6", text: "#1e40af" }
      case "待办":
        return { bg: "#f3f4f6", border: "#9ca3af", text: "#4b5563" }
      case "逾期":
        return { bg: "#fee2e2", border: "#ef4444", text: "#dc2626" }
      default:
        return { bg: "#f3f4f6", border: "#d1d5db", text: "#6b7280" }
    }
  }

  const getInitials = (name?: string) => {
    if (!name) return "?"
    if (name.includes("古德奈特")) return "古"
    if (name.includes("萧祷")) return "萧"
    if (name.includes("一墨乾行")) return "一"
    return name.charAt(0).toUpperCase()
  }

  const getAvatarColor = (name?: string) => {
    if (!name) return "#3b82f6"
    if (name.includes("古德奈特")) return "#059669" // emerald-600
    if (name.includes("萧祷")) return "#2563eb" // blue-600
    if (name.includes("一墨乾行")) return "#9333ea" // purple-600
    return "#3b82f6" // default blue
  }

  const getAvatarPath = (name?: string) => {
    if (!name) return null
    if (name.includes("古德奈特")) return "/gdnt.jpg"
    if (name.includes("萧祷")) return "/xd.jpg"
    if (name.includes("一墨乾行")) return "/ymqx.jpg"
    return null
  }

  return (
    <svg
      viewBox={`${minX - 100} ${minY - 60} ${maxX - minX + 200} ${maxY - minY + 120}`}
      className="w-full h-full"
      style={{ background: "#ffffff" }}
    >
      {edges.map((edge) => {
        const sourceNode = nodes.find((n) => n.id === edge.source)
        const targetNode = nodes.find((n) => n.id === edge.target)
        if (!sourceNode || !targetNode) return null

        return (
          <g key={edge.id}>
            <line
              x1={sourceNode.x + 90}
              y1={sourceNode.y + 50}
              x2={targetNode.x}
              y2={targetNode.y + 50}
              stroke="#cbd5e1"
              strokeWidth="2.5"
              markerEnd="url(#arrowhead)"
            />
          </g>
        )
      })}

      <defs>
        <marker
          id="arrowhead"
          markerWidth="10"
          markerHeight="10"
          refX="9"
          refY="3"
          orient="auto"
          markerUnits="strokeWidth"
        >
          <path d="M0,0 L0,6 L9,3 z" fill="#94a3b8" />
        </marker>
        <filter id="shadow" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur in="SourceAlpha" stdDeviation="3" />
          <feOffset dx="0" dy="2" result="offsetblur" />
          <feComponentTransfer>
            <feFuncA type="linear" slope="0.15" />
          </feComponentTransfer>
          <feMerge>
            <feMergeNode />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
        {nodes.map((node) => (
          <clipPath key={`clip-${node.id}`} id={`avatar-clip-${node.id}`}>
            <circle cx={node.x + 24} cy={node.y + 52} r="14" />
          </clipPath>
        ))}
      </defs>

      {nodes.map((node) => {
        const statusColors = getStatusColor(node.status)
        return (
          <g key={node.id} filter="url(#shadow)">
            {/* 主卡片 */}
            <rect
              x={node.x}
              y={node.y}
              width="180"
              height="100"
              rx="8"
              fill={node.type === "ai" ? "#f0fdf4" : "#ffffff"}
              stroke={node.type === "ai" ? "#10b981" : "#e5e7eb"}
              strokeWidth="2"
            />

            {/* 标题 */}
            <text x={node.x + 12} y={node.y + 24} fontSize="14" fill="#111827" fontWeight="600">
              {node.label.length > 10 ? node.label.slice(0, 10) + "..." : node.label}
            </text>

            {/* 负责人头像和信息 */}
            {node.assignee && (
              <g>
                {getAvatarPath(node.assignee) ? (
                  <>
                    <circle cx={node.x + 24} cy={node.y + 52} r="14" fill={getAvatarColor(node.assignee)} />
                    <image
                      href={getAvatarPath(node.assignee)!}
                      x={node.x + 10}
                      y={node.y + 38}
                      width="28"
                      height="28"
                      clipPath={`url(#avatar-clip-${node.id})`}
                      preserveAspectRatio="xMidYMid slice"
                    />
                  </>
                ) : (
                  <>
                    <circle cx={node.x + 24} cy={node.y + 52} r="14" fill={getAvatarColor(node.assignee)} />
                    <text
                      x={node.x + 24}
                      y={node.y + 52}
                      textAnchor="middle"
                      dominantBaseline="middle"
                      fontSize="11"
                      fill="#ffffff"
                      fontWeight="600"
                    >
                      {getInitials(node.assignee)}
                    </text>
                  </>
                )}
                <text x={node.x + 44} y={node.y + 54} fontSize="11" fill="#6b7280">
                  {node.assignee}
                </text>
              </g>
            )}

            {/* 截止日期 */}
            {node.deadline && (
              <g>
                <rect x={node.x + 10} y={node.y + 70} width="16" height="16" rx="3" fill="#f3f4f6" />
                <text x={node.x + 18} y={node.y + 78} textAnchor="middle" fontSize="10" fill="#6b7280">
                  📅
                </text>
                <text x={node.x + 32} y={node.y + 80} fontSize="10" fill="#6b7280">
                  {node.deadline}
                </text>
              </g>
            )}

            {/* 状态标签 */}
            {node.status && (
              <g>
                <rect
                  x={node.x + 120}
                  y={node.y + 68}
                  width="52"
                  height="22"
                  rx="11"
                  fill={statusColors.bg}
                  stroke={statusColors.border}
                  strokeWidth="1"
                />
                <text
                  x={node.x + 146}
                  y={node.y + 79}
                  textAnchor="middle"
                  fontSize="10"
                  fill={statusColors.text}
                  fontWeight="600"
                >
                  {node.status}
                </text>
              </g>
            )}
          </g>
        )
      })}
    </svg>
  )
}
