"use client"
import { motion, AnimatePresence } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardHeader, CardContent } from "@/components/ui/card"
import { Slider } from "@/components/ui/slider"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { Input } from "@/components/ui/input"
import { Switch } from "@/components/ui/switch"
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Building2, MapPin, LinkIcon, Edit3, Star, Sparkles, User, GitFork, Code, FolderKanban, CheckSquare, Users, Check, TrendingUp, BarChart3, Trophy, RefreshCw, X } from "lucide-react"
import { useState, useEffect } from "react"

// Line Chart Component for New Projects over time
function NewProjectsLineChart() {
  const [hoveredPoint, setHoveredPoint] = useState<{ x: number; y: number; month: string; value: number } | null>(null)
  const [timeFilter, setTimeFilter] = useState("year")
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])
  
  const data = [
    { month: "1月", value: 8 },
    { month: "2月", value: 12 },
    { month: "3月", value: 15 },
    { month: "4月", value: 11 },
    { month: "5月", value: 18 },
    { month: "6月", value: 22 },
    { month: "7月", value: 19 },
    { month: "8月", value: 25 },
    { month: "9月", value: 21 },
    { month: "10月", value: 28 },
    { month: "11月", value: 24 },
    { month: "12月", value: 30 },
  ]
  
  const maxValue = Math.max(...data.map(d => d.value))
  const height = 320
  const width = 900
  const padding = 50
  const chartWidth = width - padding * 2
  const chartHeight = height - padding * 2
  
  const points = data.map((d, i) => {
    const x = padding + (i / (data.length - 1)) * chartWidth
    const y = height - padding - (d.value / maxValue) * chartHeight
    return { x, y, ...d }
  })
  
  const pathD = points.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x} ${p.y}`).join(' ')
  const areaD = `${pathD} L ${points[points.length - 1].x} ${height - padding} L ${padding} ${height - padding} Z`

  const timeOptions = [
    { value: "week", label: "按周" },
    { value: "month", label: "按月" },
    { value: "year", label: "按年" },
  ]

  if (!mounted) {
    return (
      <svg width="100%" height={height} viewBox={`0 0 ${width} ${height}`} preserveAspectRatio="xMidYMid meet">
        <rect width={width} height={height} fill="transparent" />
      </svg>
    )
  }

  return (
    <div className="w-full relative">
      <div className="absolute top-0 right-0 z-10">
        <Select value={timeFilter} onValueChange={setTimeFilter}>
          <SelectTrigger className="w-[100px] h-8 text-sm border-slate-200 bg-white">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {timeOptions.map((opt) => (
              <SelectItem key={opt.value} value={opt.value} className="text-sm">{opt.label}</SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
      
      <svg width="100%" height={height} viewBox={`0 0 ${width} ${height}`} preserveAspectRatio="xMidYMid meet">
        <defs>
          <linearGradient id="lineGradient" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#4895ff" stopOpacity="0.3" />
            <stop offset="100%" stopColor="#4895ff" stopOpacity="0.05" />
          </linearGradient>
        </defs>
        
        {/* Grid lines */}
        {[0, 0.25, 0.5, 0.75, 1].map((ratio, i) => (
          <line
            key={i}
            x1={padding}
            y1={height - padding - ratio * chartHeight}
            x2={width - padding}
            y2={height - padding - ratio * chartHeight}
            stroke="#e5e7eb"
            strokeWidth="1"
          />
        ))}
        
        {/* Area fill */}
        <path d={areaD} fill="url(#lineGradient)" />
        
        {/* Line */}
        <path d={pathD} fill="none" stroke="#4895ff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
        
        {/* Data points with hover */}
        {points.map((p, i) => (
          <g key={i}>
            <circle 
              cx={p.x} 
              cy={p.y} 
              r="6" 
              fill="#4895ff" 
              stroke="white" 
              strokeWidth="2"
              className="cursor-pointer transition-all"
              onMouseEnter={() => setHoveredPoint(p)}
              onMouseLeave={() => setHoveredPoint(null)}
            />
            <circle 
              cx={p.x} 
              cy={p.y} 
              r="15" 
              fill="transparent"
              className="cursor-pointer"
              onMouseEnter={() => setHoveredPoint(p)}
              onMouseLeave={() => setHoveredPoint(null)}
            />
          </g>
        ))}
        
        {/* Tooltip */}
        {hoveredPoint && (
          <g>
            <rect
              x={hoveredPoint.x - 40}
              y={hoveredPoint.y - 50}
              width="80"
              height="36"
              fill="white"
              stroke="#e5e7eb"
              strokeWidth="1"
              rx="4"
              filter="drop-shadow(0 2px 4px rgba(0,0,0,0.1))"
            />
            <text
              x={hoveredPoint.x}
              y={hoveredPoint.y - 35}
              textAnchor="middle"
              className="text-xs fill-slate-600"
            >
              {hoveredPoint.month}
            </text>
            <text
              x={hoveredPoint.x}
              y={hoveredPoint.y - 20}
              textAnchor="middle"
              className="text-sm font-semibold fill-[#4895ff]"
            >
              {hoveredPoint.value} 个项目
            </text>
          </g>
        )}
        
        {/* X-axis labels */}
        {points.map((p, i) => (
          <text key={i} x={p.x} y={height - 12} textAnchor="middle" className="text-sm fill-slate-500">{p.month}</text>
        ))}
      </svg>
    </div>
  )
}

// Bar Chart Component for Completed Projects over time
function CompletedProjectsBarChart() {
  const [hoveredBar, setHoveredBar] = useState<{ x: number; y: number; month: string; value: number; barWidth: number } | null>(null)
  const [timeFilter, setTimeFilter] = useState("year")
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])
  
  const data = [
    { month: "1月", value: 6 },
    { month: "2月", value: 9 },
    { month: "3月", value: 12 },
    { month: "4月", value: 8 },
    { month: "5月", value: 14 },
    { month: "6月", value: 18 },
    { month: "7月", value: 15 },
    { month: "8月", value: 20 },
    { month: "9月", value: 17 },
    { month: "10月", value: 22 },
    { month: "11月", value: 19 },
    { month: "12月", value: 25 },
  ]
  
  const maxValue = Math.max(...data.map(d => d.value))
  const height = 320
  const width = 900
  const padding = 50
  const chartWidth = width - padding * 2
  const chartHeight = height - padding * 2
  const barWidth = chartWidth / data.length * 0.6
  const barGap = chartWidth / data.length * 0.4

  const timeOptions = [
    { value: "week", label: "按周" },
    { value: "month", label: "按月" },
    { value: "year", label: "按年" },
  ]

  if (!mounted) {
    return (
      <svg width="100%" height={height} viewBox={`0 0 ${width} ${height}`} preserveAspectRatio="xMidYMid meet">
        <rect width={width} height={height} fill="transparent" />
      </svg>
    )
  }

  return (
    <div className="w-full relative">
      <div className="absolute top-0 right-0 z-10">
        <Select value={timeFilter} onValueChange={setTimeFilter}>
          <SelectTrigger className="w-[100px] h-8 text-sm border-slate-200 bg-white">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {timeOptions.map((opt) => (
              <SelectItem key={opt.value} value={opt.value} className="text-sm">{opt.label}</SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
      
      <svg width="100%" height={height} viewBox={`0 0 ${width} ${height}`} preserveAspectRatio="xMidYMid meet">
        {/* Grid lines */}
        {[0, 0.25, 0.5, 0.75, 1].map((ratio, i) => (
          <line
            key={i}
            x1={padding}
            y1={height - padding - ratio * chartHeight}
            x2={width - padding}
            y2={height - padding - ratio * chartHeight}
            stroke="#e5e7eb"
            strokeWidth="1"
          />
        ))}
        
        {/* Bars with hover */}
        {data.map((d, i) => {
          const barHeight = (d.value / maxValue) * chartHeight
          const x = padding + i * (barWidth + barGap) + barGap / 2
          const y = height - padding - barHeight
          const isHovered = hoveredBar?.month === d.month
          return (
            <g key={i}>
              <rect
                x={x}
                y={y}
                width={barWidth}
                height={barHeight}
                fill={isHovered ? "#336df4" : "#4895ff"}
                rx="4"
                className="cursor-pointer transition-all"
                onMouseEnter={() => setHoveredBar({ x: x + barWidth / 2, y, month: d.month, value: d.value, barWidth })}
                onMouseLeave={() => setHoveredBar(null)}
              />
              <text x={x + barWidth / 2} y={height - 12} textAnchor="middle" className="text-sm fill-slate-500">{d.month}</text>
            </g>
          )
        })}
        
        {/* Tooltip */}
        {hoveredBar && (
          <g>
            <rect
              x={hoveredBar.x - 40}
              y={hoveredBar.y - 50}
              width="80"
              height="36"
              fill="white"
              stroke="#e5e7eb"
              strokeWidth="1"
              rx="4"
              filter="drop-shadow(0 2px 4px rgba(0,0,0,0.1))"
            />
            <text
              x={hoveredBar.x}
              y={hoveredBar.y - 35}
              textAnchor="middle"
              className="text-xs fill-slate-600"
            >
              {hoveredBar.month}
            </text>
            <text
              x={hoveredBar.x}
              y={hoveredBar.y - 20}
              textAnchor="middle"
              className="text-sm font-semibold fill-[#4895ff]"
            >
              {hoveredBar.value} 个项目
            </text>
          </g>
        )}
      </svg>
    </div>
  )
}

// Subscription plans data
const subscriptionPlans = [
  {
    name: "Hobby",
    subtitle: "适合个人尝鲜与轻量级探索",
    price: "Free",
    priceUnit: "",
    badge: "",
    features: [
      "小耶 AI 助手（基础模型）",
      "项目上限 5 个",
      "附件上限 30 个/项目",
      "单附件大小上限 80MB",
      "团队成员上限 3 人",
      "社区支持",
    ],
    highlight: false,
    isCurrent: true,
  },
  {
    name: "Pro",
    subtitle: "解锁核心生产力，适合团队",
    price: "¥22",
    priceUnit: "/月/人",
    badge: "",
    includesText: "包含 Hobby 所有功能，以及：",
    features: [
      "专属 Agent 工作流开发者模式",
      "解锁最新 Agent 模型",
      "项目数量 无限制",
      "附件上限 300 个/项目",
      "团队成员上限 8 人",
      "邮件支持",
    ],
    highlight: false,
    isCurrent: false,
  },
  {
    name: "Pro+",
    subtitle: "为追求极致速度的专家打造",
    price: "¥98",
    priceUnit: "/月/人",
    badge: "最受欢迎",
    includesText: "包含 Pro 所有功能，以及：",
    features: [
      "优先生成队列（无需排队）",
      "解锁高级团队模板",
      "Beta 功能抢先体验权",
      "更长的上下文记忆窗口",
      "优先技术支持",
    ],
    highlight: true,
    isCurrent: false,
  },
  {
    name: "Premium",
    subtitle: "从容应对企业级挑战",
    price: "¥486",
    priceUnit: "/月/人",
    badge: "企业首选",
    includesText: "包含 Pro+ 所有功能，以及：",
    features: [
      "Agent 集成全球顶尖 SOTA 模型",
      "附件数量 无限制",
      "单附件大小上限 2GB",
      "团队成员上限 20 人",
      "专属客户经理",
      "SLA 服务保障",
    ],
    highlight: false,
    isCurrent: false,
  },
]

interface RadarChartProps {
  data: { label: string; value: number; max: number }[]
  onClick?: () => void
}

function RadarChart({ data, onClick }: RadarChartProps) {
  const size = 320
  const center = size / 2
  const maxRadius = center - 60
  const angleStep = (Math.PI * 2) / data.length

  const getPolygonPoints = (radius: number) => {
    return Array.from({ length: data.length })
      .map((_, i) => {
        const angle = angleStep * i - Math.PI / 2
        const x = center + Math.cos(angle) * radius
        const y = center + Math.sin(angle) * radius
        return `${x},${y}`
      })
      .join(" ")
  }

  const getDataPoints = () => {
    return data
      .map((item, i) => {
        const angle = angleStep * i - Math.PI / 2
        const radius = (item.value / item.max) * maxRadius
        const x = center + Math.cos(angle) * radius
        const y = center + Math.sin(angle) * radius
        return `${x},${y}`
      })
      .join(" ")
  }

  return (
    <div 
      className="relative flex justify-center items-center cursor-pointer group transition-all hover:scale-105" 
      onClick={onClick}
      title="点击重新评估能力"
    >
      <svg width={size} height={size} className="overflow-visible">
        <defs>
          <linearGradient id="radarGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#4895ff" stopOpacity="0.3" />
            <stop offset="100%" stopColor="#4895ff" stopOpacity="0.05" />
          </linearGradient>
        </defs>

        {[0.2, 0.4, 0.6, 0.8, 1].map((scale) => (
          <polygon
            key={scale}
            points={getPolygonPoints(maxRadius * scale)}
            fill="none"
            stroke="#d1d5db"
            strokeWidth="1"
          />
        ))}

        {Array.from({ length: data.length }).map((_, i) => {
          const angle = angleStep * i - Math.PI / 2
          const x = center + Math.cos(angle) * maxRadius
          const y = center + Math.sin(angle) * maxRadius
          return <line key={i} x1={center} y1={center} x2={x} y2={y} stroke="#d1d5db" strokeWidth="1" />
        })}

        <motion.polygon
          points={getDataPoints()}
          fill="url(#radarGradient)"
          stroke="#4895ff"
          strokeWidth="2"
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        />

        {data.map((item, i) => {
          const angle = angleStep * i - Math.PI / 2
          const radius = (item.value / item.max) * maxRadius
          const x = center + Math.cos(angle) * radius
          const y = center + Math.sin(angle) * radius
          return (
            <motion.circle
              key={i}
              cx={x}
              cy={y}
              r="6"
              fill="#4895ff"
              stroke="white"
              strokeWidth="2"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ duration: 0.5, delay: 0.1 * i }}
            />
          )
        })}

        {data.map((item, i) => {
          const angle = angleStep * i - Math.PI / 2
          const labelRadius = maxRadius + 35
          const x = center + Math.cos(angle) * labelRadius
          const y = center + Math.sin(angle) * labelRadius
          return (
            <text
              key={i}
              x={x}
              y={y}
              textAnchor="middle"
              dominantBaseline="middle"
              className="text-sm font-medium fill-slate-600"
            >
              {item.label}
              <tspan x={x} dy="16" className="text-sm font-semibold" fill="#4895ff">
                {item.value}
              </tspan>
            </text>
          )
        })}
      </svg>
    </div>
  )
}

function ContributionGraph() {
  const weeks = 52
  const daysPerWeek = 7
  const [contributions, setContributions] = useState<number[]>([])

  // 只在客户端生成随机数，避免 SSR/CSR 不匹配
  useEffect(() => {
    setContributions(Array.from({ length: weeks * daysPerWeek }, () => Math.floor(Math.random() * 5)))
  }, [])

  const getColor = (level: number) => {
    if (level === 0) return "#ebedf0"
    if (level === 1) return "#c6dbff"
    if (level === 2) return "#4895ff"
    if (level === 3) return "#336df4"
    return "#1356f0"
  }

  // 如果还没生成数据，显示占位符
  if (contributions.length === 0) {
    return (
      <div className="overflow-x-auto">
        <div className="inline-flex gap-[4px]">
          {Array.from({ length: weeks }).map((_, weekIndex) => (
            <div key={weekIndex} className="flex flex-col gap-[4px]">
              {Array.from({ length: daysPerWeek }).map((_, dayIndex) => (
                <div
                  key={dayIndex}
                  className="w-[14px] h-[14px] rounded-sm bg-slate-100"
                />
              ))}
            </div>
          ))}
        </div>
      </div>
    )
  }

  return (
    <div className="overflow-x-auto">
      <div className="inline-flex gap-[4px]">
        {Array.from({ length: weeks }).map((_, weekIndex) => (
          <div key={weekIndex} className="flex flex-col gap-[4px]">
            {Array.from({ length: daysPerWeek }).map((_, dayIndex) => {
              const index = weekIndex * daysPerWeek + dayIndex
              return (
                <div
                  key={dayIndex}
                  className="w-[14px] h-[14px] rounded-sm transition-all hover:ring-2 hover:ring-slate-400 cursor-pointer"
                  style={{ backgroundColor: getColor(contributions[index]) }}
                  title={`${contributions[index]} contributions`}
                />
              )
            })}
          </div>
        ))}
      </div>
    </div>
  )
}

// GitHub style repository list
const repositories = [
  {
    name: "智慧养老App",
    description: "基于AI的智慧养老服务平台，提供健康监测、用药提醒、紧急呼叫等功能",
    language: "TypeScript",
    languageColor: "#3178c6",
    stars: 128,
    forks: 34,
    updatedAt: "2天前更新",
  },
  {
    name: "近代史汇报",
    description: "洋务运动历史研究项目，包含文献整理、时间线分析和多媒体展示",
    language: "Markdown",
    languageColor: "#083fa1",
    stars: 56,
    forks: 12,
    updatedAt: "1周前更新",
  },
  {
    name: "营销分析系统",
    description: "Q3市场营销方案及SWOT分析，数据可视化仪表板",
    language: "Python",
    languageColor: "#3572A5",
    stars: 89,
    forks: 23,
    updatedAt: "3天前更新",
  },
  {
    name: "WorkYeah-SDK",
    description: "WorkYeah平台开发工具包，提供API封装和组件库",
    language: "TypeScript",
    languageColor: "#3178c6",
    stars: 234,
    forks: 67,
    updatedAt: "5小时前更新",
  },
  {
    name: "AI-Assistant-Framework",
    description: "通用AI助手框架，支持多模型切换和插件扩展",
    language: "Python",
    languageColor: "#3572A5",
    stars: 312,
    forks: 89,
    updatedAt: "1天前更新",
  },
]

// 问卷问题配置
const assessmentQuestions = [
  {
    id: 1,
    category: "代码能力",
    question: "我能够独立完成复杂的编程任务，并且代码质量高、可维护性强",
  },
  {
    id: 2,
    category: "代码能力",
    question: "我熟悉多种编程语言和框架，能够快速学习新技术",
  },
  {
    id: 3,
    category: "文档能力",
    question: "我擅长撰写清晰的技术文档和用户手册",
  },
  {
    id: 4,
    category: "文档能力",
    question: "我能够准确地理解和分析复杂的文档需求",
  },
  {
    id: 5,
    category: "逻辑思维",
    question: "我能够快速分析问题并找到最优解决方案",
  },
  {
    id: 6,
    category: "逻辑思维",
    question: "我善于抽象思考，能够设计出合理的系统架构",
  },
  {
    id: 7,
    category: "风险感知",
    question: "我能够提前识别项目中的潜在风险和隐患",
  },
  {
    id: 8,
    category: "风险感知",
    question: "我在决策时会充分考虑各种可能的负面影响",
  },
  {
    id: 9,
    category: "上下文理解",
    question: "我能够快速理解项目背景和业务需求",
  },
  {
    id: 10,
    category: "上下文理解",
    question: "我善于从多个角度理解问题，把握全局",
  },
]

export function ProfilePage() {
  const [activeTab, setActiveTab] = useState("overview")
  const [temperature, setTemperature] = useState([0.7])
  const [model, setModel] = useState("xiaoye-v1")
  const [docFormat, setDocFormat] = useState("docx")
  const [systemInstructions, setSystemInstructions] = useState("")
  const [googleSearch, setGoogleSearch] = useState(true)
  const [codeExecution, setCodeExecution] = useState(false)
  const [functionCalling, setFunctionCalling] = useState(false)

  // 雷达图数据和问卷相关状态
  const [radarData, setRadarData] = useState([
    { label: "代码能力", value: 85, max: 100 },
    { label: "文档能力", value: 88, max: 100 },
    { label: "逻辑思维", value: 92, max: 100 },
    { label: "风险感知", value: 78, max: 100 },
    { label: "上下文理解", value: 90, max: 100 },
  ])
  const [showAssessmentModal, setShowAssessmentModal] = useState(false)
  const [assessmentAnswers, setAssessmentAnswers] = useState<Record<number, number>>({})
  const [isAnalyzing, setIsAnalyzing] = useState(false)
  
  // 编辑资料相关状态
  const [showEditModal, setShowEditModal] = useState(false)
  const [profileData, setProfileData] = useState({
    name: "古德奈特",
    username: "wangyihan_dev",
    aiPersona: "全栈架构师",
    bio: "用AI构建智能系统 · 开源爱好者 · WorkYeah重度用户",
    company: "清华大学",
    location: "北京，中国",
    website: "wangyihan.dev",
    avatarUrl: "/gdnt.jpg"
  })
  const [editForm, setEditForm] = useState(profileData)

  // 处理问卷答案变化
  const handleAnswerChange = (questionId: number, value: number) => {
    setAssessmentAnswers(prev => ({
      ...prev,
      [questionId]: value
    }))
  }

  // 根据问卷答案计算雷达图数据
  const calculateRadarData = () => {
    const categories = ["代码能力", "文档能力", "逻辑思维", "风险感知", "上下文理解"]
    const categoryScores: Record<string, number[]> = {}

    // 收集每个类别的所有评分
    assessmentQuestions.forEach(q => {
      const score = assessmentAnswers[q.id]
      if (score !== undefined) {
        if (!categoryScores[q.category]) {
          categoryScores[q.category] = []
        }
        categoryScores[q.category].push(score)
      }
    })

    // 计算每个类别的平均分，并添加AI的微调（模拟AI分析）
    const newRadarData = categories.map(category => {
      const scores = categoryScores[category] || []
      if (scores.length === 0) {
        return { label: category, value: 0, max: 100 }
      }

      // 基础平均分（1-5分转换为0-100分）
      const avgScore = scores.reduce((a, b) => a + b, 0) / scores.length
      let value = Math.round((avgScore / 5) * 100)

      // AI微调：根据答案模式进行智能调整
      const variance = Math.max(...scores) - Math.min(...scores)
      if (variance > 2) {
        // 如果同一类别答案差异大，说明不够稳定，略微降低
        value = Math.max(0, value - Math.floor(Math.random() * 5 + 3))
      } else if (variance === 0 && avgScore >= 4) {
        // 如果答案一致且高分，说明很有信心，略微提升
        value = Math.min(100, value + Math.floor(Math.random() * 5 + 2))
      }

      return { label: category, value, max: 100 }
    })

    return newRadarData
  }

  // 提交问卷并更新雷达图
  const handleSubmitAssessment = () => {
    // 检查是否所有问题都已回答
    const allAnswered = assessmentQuestions.every(q => assessmentAnswers[q.id] !== undefined)
    
    if (!allAnswered) {
      alert("请完成所有问题的评分")
      return
    }

    // 显示AI分析动画
    setIsAnalyzing(true)

    // 模拟AI分析延迟
    setTimeout(() => {
      const newRadarData = calculateRadarData()
      setRadarData(newRadarData)
      setIsAnalyzing(false)
      setShowAssessmentModal(false)
      
      // 可以添加成功提示
      setTimeout(() => {
        alert("AI已根据您的回答重新评估您的能力模型！")
      }, 300)
    }, 2000)
  }

  // 重置问卷
  const handleResetAssessment = () => {
    setAssessmentAnswers({})
  }

  // 打开编辑资料弹窗
  const handleEditProfile = () => {
    setEditForm(profileData)
    setShowEditModal(true)
  }

  // 保存资料
  const handleSaveProfile = () => {
    setProfileData(editForm)
    setShowEditModal(false)
    // 可选：保存到 localStorage
    localStorage.setItem('userProfile', JSON.stringify(editForm))
  }

  // 从 localStorage 加载资料（可选）
  useEffect(() => {
    const savedProfile = localStorage.getItem('userProfile')
    if (savedProfile) {
      const parsed = JSON.parse(savedProfile)
      setProfileData(parsed)
      setEditForm(parsed)
    }
  }, [])

  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-[1280px] mx-auto px-8 py-8">
        <div className="grid grid-cols-[25%_75%] gap-6">
          {/* Left Sidebar */}
          <div className="space-y-4">
            {/* Avatar */}
            <div className="relative">
              <Avatar className="w-[260px] h-[260px] border-2" style={{ borderColor: '#4895ff' }}>
                <AvatarImage src={profileData.avatarUrl} className="object-cover" />
                <AvatarFallback className="bg-white">
                  <User className="w-32 h-32" style={{ color: '#4895ff' }} strokeWidth={1.5} />
                </AvatarFallback>
              </Avatar>
            </div>

          {/* Name & Handle */}
          <div>
            <h1 className="text-3xl font-bold text-slate-900">{profileData.name}</h1>
            <p className="text-xl text-slate-500">@{profileData.username}</p>
              <Badge className="mt-2 bg-purple-100 text-purple-700 border-purple-200 flex items-center gap-1 w-fit text-base">
                <Sparkles className="w-4 h-4" />
                AI 人设：{profileData.aiPersona}
              </Badge>
            </div>

            {/* Edit Profile Button */}
            <Button
              variant="outline"
              className="w-full border-slate-300 text-slate-700 hover:bg-slate-50 bg-transparent text-base"
              onClick={handleEditProfile}
            >
              <Edit3 className="w-5 h-5 mr-2" />
              编辑资料
            </Button>

            {/* Bio */}
            <p className="text-base text-slate-600">{profileData.bio}</p>

            {/* Meta Info */}
            <div className="space-y-2 text-base text-slate-600">
              <div className="flex items-center gap-2">
                <Building2 className="w-5 h-5" />
                <span>{profileData.company}</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="w-5 h-5" />
                <span>{profileData.location}</span>
              </div>
              <div className="flex items-center gap-2">
                <LinkIcon className="w-5 h-5" />
                <a href={`https://${profileData.website}`} target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">
                  {profileData.website}
                </a>
              </div>
            </div>

            {/* Stats */}
            <div className="flex items-center gap-4 text-base text-slate-600">
              <div>
                <span className="font-semibold text-slate-900">128</span> 关注者
              </div>
              <div>
                <span className="font-semibold text-slate-900">89</span> 正在关注
              </div>
              <div className="flex items-center gap-1">
                <Star className="w-5 h-5" />
                <span className="font-semibold text-slate-900">42</span>
              </div>
            </div>
          </div>

          {/* Right Main Content */}
          <div className="space-y-6">
            {/* Navigation Tabs */}
            <div className="border-b border-slate-200">
              <div className="flex gap-6">
                {[
                  { id: "overview", label: "概览" },
                  { id: "repositories", label: "仓库" },
                  { id: "ai-settings", label: "AI 设置" },
                  { id: "subscription", label: "订阅" },
                ].map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`pb-3 text-lg font-medium transition-colors relative ${
                      activeTab === tab.id ? "text-slate-900" : "text-slate-500 hover:text-slate-700"
                    }`}
                  >
                    {tab.label}
                    {activeTab === tab.id && (
                      <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#4895ff] rounded-t-full" />
                    )}
                  </button>
                ))}
              </div>
            </div>

            {/* Overview Tab Content */}
            {activeTab === "overview" && (
              <>
                {/* Core Stats Cards */}
                <div className="grid grid-cols-3 gap-4">
                  <Card className="border border-slate-200 bg-gradient-to-br from-blue-50 to-white">
                    <CardContent className="p-6">
                      <div className="flex items-center gap-3 mb-2">
                        <div className="w-10 h-10 rounded-lg flex items-center justify-center" style={{ backgroundColor: '#e4edfc' }}>
                          <FolderKanban className="w-5 h-5" style={{ color: '#4895ff' }} />
                        </div>
                        <p className="text-lg text-slate-600">项目数</p>
                      </div>
                      <p className="text-4xl font-bold text-slate-900">24</p>
                      <p className="text-base text-slate-400 mt-1">参与中</p>
                    </CardContent>
                  </Card>
                  <Card className="border border-slate-200 bg-gradient-to-br from-blue-50 to-white">
                    <CardContent className="p-6">
                      <div className="flex items-center gap-3 mb-2">
                        <div className="w-10 h-10 rounded-lg flex items-center justify-center" style={{ backgroundColor: '#e4edfc' }}>
                          <CheckSquare className="w-5 h-5" style={{ color: '#4895ff' }} />
                        </div>
                        <p className="text-lg text-slate-600">任务数</p>
                      </div>
                      <p className="text-4xl font-bold text-slate-900">156</p>
                      <p className="text-base text-slate-400 mt-1">待处理</p>
                    </CardContent>
                  </Card>
                  <Card className="border border-slate-200 bg-gradient-to-br from-blue-50 to-white">
                    <CardContent className="p-6">
                      <div className="flex items-center gap-3 mb-2">
                        <div className="w-10 h-10 rounded-lg flex items-center justify-center" style={{ backgroundColor: '#e4edfc' }}>
                          <Users className="w-5 h-5" style={{ color: '#4895ff' }} />
                        </div>
                        <p className="text-lg text-slate-600">团队数</p>
                      </div>
                      <p className="text-4xl font-bold text-slate-900">8</p>
                      <p className="text-base text-slate-400 mt-1">协作中</p>
                    </CardContent>
                  </Card>
                </div>

                {/* Activity Graph - Larger */}
                <div className="mt-6">
                  <h2 className="text-lg font-semibold text-slate-700 mb-4">
                    过去一年 <span className="text-[#4895ff]">1,204</span> 次贡献
                  </h2>
                  <ContributionGraph />
                </div>

                {/* New Projects Line Chart */}
                <Card className="border border-slate-200 mt-6">
                  <CardHeader>
                    <div className="flex items-center gap-2">
                      <TrendingUp className="w-5 h-5" style={{ color: '#4895ff' }} />
                      <h3 className="font-semibold text-lg text-slate-900">新增项目趋势</h3>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <NewProjectsLineChart />
                  </CardContent>
                </Card>

                {/* Completed Projects Bar Chart */}
                <Card className="border border-slate-200 mt-6">
                  <CardHeader>
                    <div className="flex items-center gap-2">
                      <BarChart3 className="w-5 h-5" style={{ color: '#4895ff' }} />
                      <h3 className="font-semibold text-lg text-slate-900">完成项目统计</h3>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <CompletedProjectsBarChart />
                  </CardContent>
                </Card>

                {/* Achievements Section */}
                <div className="mt-6">
                  <div className="flex items-center gap-2 mb-4">
                    <Trophy className="w-5 h-5" style={{ color: '#4895ff' }} />
                    <h2 className="text-lg font-semibold text-slate-900">成就统计</h2>
                  </div>
                  <div className="grid grid-cols-4 gap-4">
                    <Card className="border border-slate-200">
                      <CardContent className="p-5">
                        <p className="text-base text-slate-500 mb-1">完成项目</p>
                        <p className="text-3xl font-bold text-slate-900">127</p>
                        <p className="text-sm text-slate-400 mt-1">过去一年</p>
                      </CardContent>
                    </Card>
                    <Card className="border border-slate-200">
                      <CardContent className="p-5">
                        <p className="text-base text-slate-500 mb-1">准时完成率</p>
                        <p className="text-3xl font-bold text-[#4895ff]">99%</p>
                        <p className="text-sm text-slate-400 mt-1">DDL达成</p>
                      </CardContent>
                    </Card>
                    <Card className="border border-slate-200">
                      <CardContent className="p-5">
                        <p className="text-base text-slate-500 mb-1">协作次数</p>
                        <p className="text-3xl font-bold text-slate-900">1,204</p>
                        <p className="text-sm text-slate-400 mt-1">团队贡献</p>
                      </CardContent>
                    </Card>
                    <Card className="border border-slate-200">
                      <CardContent className="p-5">
                        <p className="text-base text-slate-500 mb-1">平均响应时间</p>
                        <p className="text-3xl font-bold text-slate-900">2.3h</p>
                        <p className="text-sm text-slate-400 mt-1">消息回复</p>
                      </CardContent>
                    </Card>
                  </div>
                </div>
              </>
            )}

            {/* Repositories Tab Content */}
            {activeTab === "repositories" && (
              <div className="space-y-4">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-xl font-semibold text-slate-900">我的仓库</h2>
                  <Button className="text-white text-base" style={{ backgroundColor: '#4895ff' }}>
                    <Code className="w-5 h-5 mr-2" />
                    新建仓库
                  </Button>
                </div>
                <div className="space-y-4">
                  {repositories.map((repo, index) => (
                    <Card key={index} className="border border-slate-200 hover:border-[#4895ff] transition-colors cursor-pointer">
                      <CardContent className="p-5">
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <div className="flex items-center gap-3 mb-2">
                              <h3 className="text-lg font-semibold text-[#4895ff] hover:underline">{repo.name}</h3>
                              <Badge variant="outline" className="text-sm">Public</Badge>
                            </div>
                            <p className="text-base text-slate-600 mb-3">{repo.description}</p>
                            <div className="flex items-center gap-5 text-sm text-slate-500">
                              <div className="flex items-center gap-1.5">
                                <div className="w-3 h-3 rounded-full" style={{ backgroundColor: repo.languageColor }} />
                                <span className="text-base">{repo.language}</span>
                              </div>
                              <div className="flex items-center gap-1.5">
                                <Star className="w-4 h-4" />
                                <span className="text-base">{repo.stars}</span>
                              </div>
                              <div className="flex items-center gap-1.5">
                                <GitFork className="w-4 h-4" />
                                <span className="text-base">{repo.forks}</span>
                              </div>
                              <span className="text-base">{repo.updatedAt}</span>
                            </div>
                          </div>
                          <Button variant="outline" size="sm" className="bg-transparent text-base">
                            <Star className="w-4 h-4 mr-1" />
                            Star
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
            )}

            {/* AI Settings Tab Content */}
            {activeTab === "ai-settings" && (
              <div>
                <h2 className="text-xl font-semibold text-slate-900 mb-4">AI 用户建模</h2>
                <div className="grid grid-cols-2 gap-6">
                  {/* Card A: AI Cognitive Model */}
                  <Card className="border border-slate-200">
                    <CardHeader className="flex flex-row items-center justify-between">
                      <h3 className="font-semibold text-lg text-slate-900">个人能力雷达图</h3>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => setShowAssessmentModal(true)}
                        className="text-[#4895ff] border-[#4895ff] hover:bg-blue-50"
                      >
                        <RefreshCw className="w-4 h-4 mr-1" />
                        重新评估
                      </Button>
                    </CardHeader>
                    <CardContent>
                      <RadarChart 
                        data={radarData} 
                        onClick={() => setShowAssessmentModal(true)}
                      />
                      <p className="text-center text-sm text-slate-400 mt-3">
                        点击图表或按钮进行能力评估
                      </p>
                    </CardContent>
                  </Card>

                  {/* Card B: AI Interaction Preferences */}
                  <Card className="border border-slate-200">
                    <CardHeader>
                      <h3 className="font-semibold text-lg text-slate-900">小耶回答偏好设置</h3>
                    </CardHeader>
                    <CardContent className="space-y-6">
                      {/* Model Selection */}
                      <div className="space-y-2">
                        <label className="text-base font-medium text-slate-700">模型选择</label>
                        <Select value={model} onValueChange={setModel}>
                          <SelectTrigger className="w-full border-slate-300 focus:ring-[#4895ff] data-[state=open]:border-[#4895ff] text-base">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="xiaoye-v1" className="text-base">XiaoYe-V1</SelectItem>
                            <SelectItem value="gemini-3-pro" className="text-base">Gemini 3 Pro</SelectItem>
                            <SelectItem value="gpt-4" className="text-base">GPT-4</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>

                      {/* Document Format Preference */}
                      <div className="space-y-2">
                        <label className="text-base font-medium text-slate-700">文档格式偏好</label>
                        <Select value={docFormat} onValueChange={setDocFormat}>
                          <SelectTrigger className="w-full border-slate-300 focus:ring-[#4895ff] data-[state=open]:border-[#4895ff] text-base">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="docx" className="text-base">DOCX (Word文档)</SelectItem>
                            <SelectItem value="pdf" className="text-base">PDF (便携式文档)</SelectItem>
                            <SelectItem value="md" className="text-base">Markdown (MD)</SelectItem>
                            <SelectItem value="txt" className="text-base">纯文本 (TXT)</SelectItem>
                            <SelectItem value="html" className="text-base">HTML (网页)</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>

                      {/* System Instructions */}
                      <div className="space-y-2">
                        <label className="text-base font-medium text-slate-700">系统指令</label>
                        <Textarea
                          placeholder="输入可选的语气和风格指令..."
                          value={systemInstructions}
                          onChange={(e) => setSystemInstructions(e.target.value)}
                          className="min-h-[80px] border-slate-300 focus:ring-[#4895ff] focus:border-[#4895ff] text-base"
                        />
                      </div>

                      {/* Temperature Slider */}
                      <div className="space-y-3">
                        <div className="flex justify-between items-center">
                          <label className="text-base font-medium text-slate-700">随机性 (Temperature)</label>
                          <span className="text-base font-semibold text-[#4895ff]">{temperature[0].toFixed(1)}</span>
                        </div>
                        <Slider
                          value={temperature}
                          onValueChange={setTemperature}
                          min={0}
                          max={1}
                          step={0.1}
                          className="w-full [&_[role=slider]]:bg-[#4895ff] [&_[role=slider]]:border-[#4895ff] [&_.bg-primary]:bg-[#4895ff]"
                        />
                        <div className="flex justify-between text-sm text-slate-500">
                          <span>精确</span>
                          <span>随机</span>
                        </div>
                      </div>

                      {/* Tools Section */}
                      <div className="space-y-3">
                        <label className="text-base font-medium text-slate-700">工具调用</label>
                        <div className="space-y-3 border border-slate-200 rounded-md p-4">
                          {/* Google Search */}
                          <div className="flex items-center justify-between">
                            <div className="flex-1">
                              <p className="text-base font-medium text-slate-900">联网搜索 (Google Search)</p>
                              <p className="text-sm text-slate-500">允许AI访问互联网获取最新信息</p>
                            </div>
                            <Switch
                              checked={googleSearch}
                              onCheckedChange={setGoogleSearch}
                              className="data-[state=checked]:bg-[#4895ff]"
                            />
                          </div>

                          {/* Code Execution */}
                          <div className="flex items-center justify-between">
                            <div className="flex-1">
                              <p className="text-base font-medium text-slate-900">代码执行 (Code Execution)</p>
                              <p className="text-sm text-slate-500">允许AI执行代码并返回结果</p>
                            </div>
                            <Switch
                              checked={codeExecution}
                              onCheckedChange={setCodeExecution}
                              className="data-[state=checked]:bg-[#4895ff]"
                            />
                          </div>

                          {/* Function Calling */}
                          <div className="flex items-center justify-between">
                            <div className="flex-1">
                              <p className="text-base font-medium text-slate-900">函数调用 (Function Calling)</p>
                              <p className="text-sm text-slate-500">允许AI调用自定义函数</p>
                            </div>
                            <Switch
                              checked={functionCalling}
                              onCheckedChange={setFunctionCalling}
                              className="data-[state=checked]:bg-[#4895ff]"
                            />
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </div>
            )}

            {/* Subscription Tab Content */}
            {activeTab === "subscription" && (
              <div className="space-y-8">
                {/* Header */}
                <div className="text-center max-w-2xl mx-auto">
                  <h2 className="text-2xl font-bold text-slate-900 mb-3">选择适合您的订阅计划</h2>
                  <p className="text-slate-500">解锁更强大的 AI 能力，提升团队协作效率</p>
                </div>

                {/* Plans Grid */}
                <div className="grid grid-cols-4 gap-5">
                  {subscriptionPlans.map((plan, index) => (
                    <Card 
                      key={index} 
                      className={`border-2 transition-all hover:shadow-xl hover:-translate-y-1 flex flex-col relative ${plan.highlight ? 'border-[#4895ff] shadow-lg' : 'border-slate-200'}`}
                      style={{ 
                        background: plan.highlight 
                          ? 'linear-gradient(to bottom, #e4edfc, #f8fafc)' 
                          : 'linear-gradient(to bottom, #f8fafc, #ffffff)',
                        minWidth: '220px'
                      }}
                    >
                      {/* Badge */}
                      {plan.badge && (
                        <div 
                          className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full text-xs font-semibold text-white"
                          style={{ backgroundColor: plan.highlight ? '#4895ff' : '#10b981' }}
                        >
                          {plan.badge}
                        </div>
                      )}
                      
                      <CardContent className="p-5 flex flex-col flex-1">
                        {/* Plan Name */}
                        <h3 className="text-2xl font-bold text-slate-900">{plan.name}</h3>
                        <p className="text-sm text-slate-500 mt-1 mb-4 line-clamp-2">{plan.subtitle}</p>
                        
                        {/* Price */}
                        <div className="mb-4 pb-4 border-b border-slate-200">
                          <span className="text-4xl font-bold text-slate-900">{plan.price}</span>
                          <span className="text-sm text-slate-500 ml-1">{plan.priceUnit}</span>
                        </div>
                        
                        {/* Includes Text */}
                        {plan.includesText && (
                          <p className="text-sm text-slate-600 mb-3 font-medium">{plan.includesText}</p>
                        )}
                        
                        {/* Features List */}
                        <ul className="space-y-2.5 flex-1">
                          {plan.features.map((feature, fIndex) => (
                            <li key={fIndex} className="flex items-start gap-2">
                              <Check className="w-4 h-4 mt-0.5 flex-shrink-0" style={{ color: plan.highlight ? '#4895ff' : '#10b981' }} />
                              <span className="text-sm text-slate-700 leading-snug">{feature}</span>
                            </li>
                          ))}
                        </ul>
                        
                        {/* Subscribe Button */}
                        <Button 
                          className={`w-full text-base py-2 h-11 mt-5 font-medium transition-all ${plan.isCurrent ? 'cursor-default' : 'hover:opacity-90'}`}
                          style={{ 
                            backgroundColor: plan.isCurrent ? '#e2e8f0' : (plan.highlight ? '#4895ff' : 'transparent'),
                            color: plan.isCurrent ? '#64748b' : (plan.highlight ? 'white' : '#4895ff'),
                            border: plan.isCurrent ? 'none' : (plan.highlight ? 'none' : '2px solid #4895ff')
                          }}
                          disabled={plan.isCurrent}
                        >
                          {plan.isCurrent ? "当前计划" : "升级订阅"}
                        </Button>
                      </CardContent>
                    </Card>
                  ))}
                </div>

                {/* FAQ Section */}
                <div className="mt-10 p-6 bg-slate-50 rounded-2xl">
                  <h3 className="text-lg font-semibold text-slate-900 mb-4">常见问题</h3>
                  <div className="grid grid-cols-2 gap-6">
                    <div>
                      <h4 className="font-medium text-slate-900 mb-2">如何升级订阅？</h4>
                      <p className="text-sm text-slate-600">点击您想要的计划的"升级订阅"按钮，按照提示完成支付即可立即生效。</p>
                    </div>
                    <div>
                      <h4 className="font-medium text-slate-900 mb-2">可以随时取消吗？</h4>
                      <p className="text-sm text-slate-600">是的，您可以随时取消订阅。取消后，您仍可使用当前计划直到订阅期结束。</p>
                    </div>
                    <div>
                      <h4 className="font-medium text-slate-900 mb-2">支持哪些支付方式？</h4>
                      <p className="text-sm text-slate-600">支持微信支付、支付宝、银行卡等多种支付方式，企业用户还可申请对公转账。</p>
                    </div>
                    <div>
                      <h4 className="font-medium text-slate-900 mb-2">团队版有优惠吗？</h4>
                      <p className="text-sm text-slate-600">5人以上团队可享9折优惠，20人以上可联系我们获取专属企业报价。</p>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* 能力评估问卷弹窗 */}
      <AnimatePresence>
        {showAssessmentModal && (
          <Dialog open={showAssessmentModal} onOpenChange={setShowAssessmentModal}>
            <DialogContent 
              className="!max-w-none w-[90vw] sm:w-[90vw] md:w-[90vw] lg:w-[90vw] xl:w-[90vw] max-h-[85vh] overflow-y-auto p-6"
              style={{ maxWidth: '1600px' }}
            >
              <DialogHeader>
                <DialogTitle className="text-2xl font-bold text-slate-900 flex items-center gap-2">
                  <Sparkles className="w-6 h-6" style={{ color: '#4895ff' }} />
                  AI 能力评估问卷
                </DialogTitle>
                <p className="text-sm text-slate-500 mt-2">
                  请根据您的实际情况，对以下每个陈述进行1-5分的评分（1=完全不符合，5=完全符合）
                </p>
              </DialogHeader>

              {isAnalyzing ? (
                <div className="py-20 flex flex-col items-center justify-center">
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                  >
                    <Sparkles className="w-16 h-16" style={{ color: '#4895ff' }} />
                  </motion.div>
                  <p className="text-xl font-bold text-slate-700 mt-6">AI 正在分析您的能力模型...</p>
                  <p className="text-base text-slate-500 mt-2">基于您的回答进行智能评估</p>
                  <div className="mt-4 flex gap-2">
                    {[0, 1, 2].map((i) => (
                      <motion.div
                        key={i}
                        className="w-2.5 h-2.5 rounded-full bg-[#4895ff]"
                        animate={{
                          scale: [1, 1.5, 1],
                          opacity: [0.3, 1, 0.3],
                        }}
                        transition={{
                          duration: 1.5,
                          repeat: Infinity,
                          delay: i * 0.2,
                        }}
                      />
                    ))}
                  </div>
                </div>
              ) : (
                <div className="space-y-4 py-3">
                  {assessmentQuestions.map((q, idx) => (
                    <motion.div
                      key={q.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: idx * 0.05 }}
                      className="space-y-3 p-4 rounded-lg border border-slate-200 hover:border-[#4895ff] transition-colors bg-white"
                    >
                      <div className="flex items-start gap-3">
                        <Badge 
                          className="mt-0.5 flex-shrink-0 px-3 py-1 text-xs font-medium" 
                          style={{ backgroundColor: '#e4edfc', color: '#4895ff' }}
                        >
                          {q.category}
                        </Badge>
                        <p className="text-base text-slate-700 flex-1 leading-normal">
                          <span className="font-semibold text-slate-900">{idx + 1}.</span> {q.question}
                        </p>
                      </div>
                      
                      <div className="flex items-center gap-4 pl-2">
                        <span className="text-sm text-slate-500 w-24 flex-shrink-0">完全不符合</span>
                        <div className="flex gap-4 flex-1 justify-center items-center">
                          {[1, 2, 3, 4, 5].map((score) => (
                            <button
                              key={score}
                              onClick={() => handleAnswerChange(q.id, score)}
                              className={`w-12 h-12 rounded-full font-semibold text-lg transition-all ${
                                assessmentAnswers[q.id] === score
                                  ? 'bg-[#4895ff] text-white scale-110 shadow-lg ring-4 ring-blue-200'
                                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200 hover:scale-105'
                              }`}
                            >
                              {score}
                            </button>
                          ))}
                        </div>
                        <span className="text-sm text-slate-500 w-24 text-right flex-shrink-0">完全符合</span>
                      </div>
                    </motion.div>
                  ))}

                  <div className="space-y-3 pt-4 border-t border-slate-200">
                    <div className="text-center">
                      <p className="text-base font-medium text-slate-600">
                        已完成 <span className="text-xl font-bold text-[#4895ff]">{Object.keys(assessmentAnswers).length}</span> / {assessmentQuestions.length} 题
                      </p>
                      <div className="mt-2 w-full bg-slate-200 rounded-full h-2 overflow-hidden">
                        <motion.div
                          className="h-full bg-[#4895ff] rounded-full"
                          initial={{ width: 0 }}
                          animate={{ width: `${(Object.keys(assessmentAnswers).length / assessmentQuestions.length) * 100}%` }}
                          transition={{ duration: 0.3 }}
                        />
                      </div>
                    </div>

                    <div className="flex gap-3">
                      <Button
                        variant="outline"
                        onClick={handleResetAssessment}
                        className="flex-1 text-slate-600 border-slate-300 h-10 text-sm"
                      >
                        <X className="w-4 h-4 mr-1" />
                        重置答案
                      </Button>
                      <Button
                        onClick={handleSubmitAssessment}
                        className="flex-1 text-white h-10 text-sm font-semibold"
                        style={{ backgroundColor: '#4895ff' }}
                      >
                        <Sparkles className="w-4 h-4 mr-1" />
                        提交并生成雷达图
                      </Button>
                    </div>
                  </div>
                </div>
              )}
            </DialogContent>
          </Dialog>
        )}
      </AnimatePresence>

      {/* 编辑资料弹窗 */}
      <Dialog open={showEditModal} onOpenChange={setShowEditModal}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle className="text-2xl font-bold text-slate-900 flex items-center gap-2">
              <Edit3 className="w-6 h-6" style={{ color: '#4895ff' }} />
              编辑个人资料
            </DialogTitle>
          </DialogHeader>

          <div className="space-y-5 py-4 max-h-[70vh] overflow-y-auto">
            {/* 姓名 */}
            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-700">姓名</label>
              <Input
                value={editForm.name}
                onChange={(e) => setEditForm({ ...editForm, name: e.target.value })}
                className="border-slate-300 focus:ring-1 focus:ring-[#4895ff] focus:border-[#4895ff]"
                placeholder="输入您的姓名"
              />
            </div>

            {/* 用户名 */}
            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-700">用户名</label>
              <Input
                value={editForm.username}
                onChange={(e) => setEditForm({ ...editForm, username: e.target.value })}
                className="border-slate-300 focus:ring-1 focus:ring-[#4895ff] focus:border-[#4895ff]"
                placeholder="输入用户名（不含@符号）"
              />
            </div>

            {/* AI 人设 */}
            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-700 flex items-center gap-1">
                <Sparkles className="w-4 h-4" style={{ color: '#4895ff' }} />
                AI 人设
              </label>
              <Select value={editForm.aiPersona} onValueChange={(value) => setEditForm({ ...editForm, aiPersona: value })}>
                <SelectTrigger className="border-slate-300 focus:ring-1 focus:ring-[#4895ff] focus:border-[#4895ff]">
                  <SelectValue placeholder="选择您的AI人设" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="全栈架构师">全栈架构师</SelectItem>
                  <SelectItem value="前端工程师">前端工程师</SelectItem>
                  <SelectItem value="后端工程师">后端工程师</SelectItem>
                  <SelectItem value="产品经理">产品经理</SelectItem>
                  <SelectItem value="UI/UX 设计师">UI/UX 设计师</SelectItem>
                  <SelectItem value="数据科学家">数据科学家</SelectItem>
                  <SelectItem value="DevOps 工程师">DevOps 工程师</SelectItem>
                  <SelectItem value="项目经理">项目经理</SelectItem>
                  <SelectItem value="技术总监">技术总监</SelectItem>
                  <SelectItem value="创业者">创业者</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* 个人简介 */}
            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-700">个人简介</label>
              <Textarea
                value={editForm.bio}
                onChange={(e) => setEditForm({ ...editForm, bio: e.target.value })}
                className="min-h-[80px] border-slate-300 focus:ring-1 focus:ring-[#4895ff] focus:border-[#4895ff]"
                placeholder="简单介绍一下自己..."
              />
            </div>

            {/* 公司/学校 */}
            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-700 flex items-center gap-1">
                <Building2 className="w-4 h-4" />
                公司/学校
              </label>
              <Input
                value={editForm.company}
                onChange={(e) => setEditForm({ ...editForm, company: e.target.value })}
                className="border-slate-300 focus:ring-1 focus:ring-[#4895ff] focus:border-[#4895ff]"
                placeholder="输入公司或学校"
              />
            </div>

            {/* 地点 */}
            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-700 flex items-center gap-1">
                <MapPin className="w-4 h-4" />
                地点
              </label>
              <Input
                value={editForm.location}
                onChange={(e) => setEditForm({ ...editForm, location: e.target.value })}
                className="border-slate-300 focus:ring-1 focus:ring-[#4895ff] focus:border-[#4895ff]"
                placeholder="例如：北京，中国"
              />
            </div>

            {/* 个人网站 */}
            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-700 flex items-center gap-1">
                <LinkIcon className="w-4 h-4" />
                个人网站
              </label>
              <Input
                value={editForm.website}
                onChange={(e) => setEditForm({ ...editForm, website: e.target.value })}
                className="border-slate-300 focus:ring-1 focus:ring-[#4895ff] focus:border-[#4895ff]"
                placeholder="example.com"
              />
            </div>
          </div>

          <div className="flex gap-3 pt-4 border-t border-slate-200">
            <Button
              variant="outline"
              onClick={() => setShowEditModal(false)}
              className="flex-1 text-slate-600 border-slate-300"
            >
              取消
            </Button>
            <Button
              onClick={handleSaveProfile}
              className="flex-1 text-white"
              style={{ backgroundColor: '#4895ff' }}
            >
              <Check className="w-4 h-4 mr-2" />
              保存
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  )
}
