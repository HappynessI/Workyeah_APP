"use client"
import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardHeader, CardContent } from "@/components/ui/card"
import { Slider } from "@/components/ui/slider"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { Switch } from "@/components/ui/switch"
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar"
import { Building2, MapPin, LinkIcon, Edit3, Star, Sparkles, User, GitFork, Code, FolderKanban, CheckSquare, Users, Check, TrendingUp, BarChart3, Trophy } from "lucide-react"
import { useState } from "react"

// Line Chart Component for New Projects over time
function NewProjectsLineChart() {
  const [hoveredPoint, setHoveredPoint] = useState<{ x: number; y: number; month: string; value: number } | null>(null)
  const [timeFilter, setTimeFilter] = useState("year")
  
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
    features: [
      "小Yeah（仅部分开源经济模型）",
      "子集项目上限 5个",
      "附件上限 30个/项目",
      "单附件大小上限 80MB",
      "团队成员上限 3人",
    ],
    highlight: false,
  },
  {
    name: "Pro",
    subtitle: "解锁核心生产力，适合团队",
    price: "¥22",
    priceUnit: "/月/人",
    includesText: "包含 Hobby 所有功能，以及：",
    features: [
      "专属 Agent 工作流开发者模式",
      "解锁最新 Agent 模型",
      "子集项目数量 无限制",
      "附件上限 300个/项目",
      "团队成员上限 8人",
    ],
    highlight: false,
  },
  {
    name: "Pro+",
    subtitle: "为追求极致速度的专家打造",
    price: "¥98",
    priceUnit: "/月/人",
    includesText: "包含 Pro 所有功能，以及：",
    features: [
      "优先生成队列（无需排队）",
      "解锁高级团队模板",
      "Beta 功能抢先体验权",
      "更长的上下文记忆窗口",
    ],
    highlight: true,
  },
  {
    name: "Premium",
    subtitle: "从容应对企业级挑战",
    price: "¥486",
    priceUnit: "/月/人",
    includesText: "包含 Pro+ 所有功能，以及：",
    features: [
      "Agent集成全球顶尖SOTA 模型",
      "附件数量 无限制",
      "单附件大小上限 2GB",
      "团队成员上限 20人",
    ],
    highlight: false,
  },
]

interface RadarChartProps {
  data: { label: string; value: number; max: number }[]
}

function RadarChart({ data }: RadarChartProps) {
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
    <div className="relative flex justify-center items-center">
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
  const contributions = Array.from({ length: weeks * daysPerWeek }, () => Math.floor(Math.random() * 5))

  const getColor = (level: number) => {
    if (level === 0) return "#ebedf0"
    if (level === 1) return "#c6dbff"
    if (level === 2) return "#4895ff"
    if (level === 3) return "#336df4"
    return "#1356f0"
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

export function ProfilePage() {
  const [activeTab, setActiveTab] = useState("overview")
  const [temperature, setTemperature] = useState([0.7])
  const [model, setModel] = useState("xiaoye-v1")
  const [docFormat, setDocFormat] = useState("docx")
  const [systemInstructions, setSystemInstructions] = useState("")
  const [googleSearch, setGoogleSearch] = useState(true)
  const [codeExecution, setCodeExecution] = useState(false)
  const [functionCalling, setFunctionCalling] = useState(false)

  const radarData = [
    { label: "代码能力", value: 85, max: 100 },
    { label: "文档能力", value: 88, max: 100 },
    { label: "逻辑思维", value: 92, max: 100 },
    { label: "风险感知", value: 78, max: 100 },
    { label: "上下文理解", value: 90, max: 100 },
  ]

  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-[1280px] mx-auto px-8 py-8">
        <div className="grid grid-cols-[25%_75%] gap-6">
          {/* Left Sidebar */}
          <div className="space-y-4">
            {/* Avatar */}
            <div className="relative">
              <Avatar className="w-[260px] h-[260px] border-2" style={{ borderColor: '#4895ff' }}>
                <AvatarImage src="/gdnt.jpg" className="object-cover" />
                <AvatarFallback className="bg-white">
                  <User className="w-32 h-32" style={{ color: '#4895ff' }} strokeWidth={1.5} />
                </AvatarFallback>
              </Avatar>
            </div>

          {/* Name & Handle */}
          <div>
            <h1 className="text-3xl font-bold text-slate-900">古德奈特</h1>
            <p className="text-xl text-slate-500">@wangyihan_dev</p>
              <Badge className="mt-2 bg-purple-100 text-purple-700 border-purple-200 flex items-center gap-1 w-fit text-base">
                <Sparkles className="w-4 h-4" />
                AI 人设：全栈架构师
              </Badge>
            </div>

            {/* Edit Profile Button */}
            <Button
              variant="outline"
              className="w-full border-slate-300 text-slate-700 hover:bg-slate-50 bg-transparent text-base"
            >
              <Edit3 className="w-5 h-5 mr-2" />
              编辑资料
            </Button>

            {/* Bio */}
            <p className="text-base text-slate-600">用AI构建智能系统 · 开源爱好者 · WorkYeah重度用户</p>

            {/* Meta Info */}
            <div className="space-y-2 text-base text-slate-600">
              <div className="flex items-center gap-2">
                <Building2 className="w-5 h-5" />
                <span>清华大学</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="w-5 h-5" />
                <span>北京，中国</span>
              </div>
              <div className="flex items-center gap-2">
                <LinkIcon className="w-5 h-5" />
                <a href="#" className="text-blue-600 hover:underline">
                  wangyihan.dev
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
                    <CardHeader>
                      <h3 className="font-semibold text-lg text-slate-900">个人能力雷达图</h3>
                    </CardHeader>
                    <CardContent>
                      <RadarChart data={radarData} />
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
              <div>
                <h2 className="text-xl font-semibold text-slate-900 mb-6">选择您的订阅计划</h2>
                <div className="grid grid-cols-4 gap-5">
                  {subscriptionPlans.map((plan, index) => (
                    <Card 
                      key={index} 
                      className={`border-2 transition-all hover:shadow-lg flex flex-col ${plan.highlight ? 'border-[#4895ff] shadow-lg' : 'border-slate-200'}`}
                      style={{ 
                        background: plan.highlight 
                          ? 'linear-gradient(to bottom, #e4edfc, #f8fafc)' 
                          : 'linear-gradient(to bottom, #f1f5f9, #ffffff)',
                        minWidth: '220px'
                      }}
                    >
                      <CardContent className="p-5 flex flex-col flex-1">
                        {/* Plan Name */}
                        <h3 className="text-2xl font-bold text-slate-900">{plan.name}</h3>
                        <p className="text-sm text-[#4895ff] mt-1 mb-3 line-clamp-1">{plan.subtitle}</p>
                        
                        {/* Price */}
                        <div className="mb-3">
                          <span className="text-3xl font-bold text-slate-900">{plan.price}</span>
                          <span className="text-sm text-slate-500">{plan.priceUnit}</span>
                        </div>
                        
                        {/* Includes Text */}
                        {plan.includesText && (
                          <p className="text-sm text-slate-700 mb-3 font-medium">{plan.includesText}</p>
                        )}
                        
                        {/* Features List */}
                        <ul className="space-y-2 flex-1">
                          {plan.features.map((feature, fIndex) => (
                            <li key={fIndex} className="flex items-start gap-2">
                              <Check className="w-4 h-4 mt-0.5 flex-shrink-0" style={{ color: '#4895ff' }} />
                              <span className="text-sm text-slate-700 leading-snug">{feature}</span>
                            </li>
                          ))}
                        </ul>
                        
                        {/* Subscribe Button - Fixed at bottom */}
                        <Button 
                          className="w-full text-base py-2 h-10 mt-4"
                          style={{ 
                            backgroundColor: plan.highlight ? '#4895ff' : 'transparent',
                            color: plan.highlight ? 'white' : '#4895ff',
                            border: plan.highlight ? 'none' : '2px solid #4895ff'
                          }}
                        >
                          {plan.price === "Free" ? "当前计划" : "升级订阅"}
                        </Button>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
