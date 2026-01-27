"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Calendar, Clock, User, Paperclip, MessageSquare, CheckCircle2, Circle, ArrowRight, FileText, File, FileSpreadsheet, ChevronLeft } from "lucide-react"
import { userTasks, type TaskId } from "@/components/left-sidebar"

// Extended task details
const initialTaskDetails: Record<string, {
  description: string
  assignee: string
  dueDate: string
  attachments: string[]
  subtasks: { id: string; title: string; completed: boolean }[]
  comments: { user: string; content: string; time: string; avatar?: string }[]
}> = {
  t1: {
    description: "根据产品需求文档，完成智慧养老App的高保真原型设计，包括首页、健康监测、用药提醒、紧急呼叫等核心功能模块的界面设计。",
    assignee: "古德奈特",
    dueDate: "2024年1月25日 18:00",
    attachments: ["需求文档v2.docx", "竞品分析.pdf", "UI规范.sketch"],
    subtasks: [
      { id: "s1", title: "完成首页布局设计", completed: true },
      { id: "s2", title: "设计健康监测模块", completed: true },
      { id: "s3", title: "设计用药提醒功能", completed: false },
      { id: "s4", title: "设计紧急呼叫界面", completed: false },
      { id: "s5", title: "整合并导出原型文件", completed: false },
    ],
    comments: [
      { user: "萧祷", content: "首页的布局建议参考竞品分析中的方案B", time: "2小时前", avatar: "/xd.jpg" },
      { user: "Fine", content: "紧急呼叫按钮需要更醒目一些", time: "1小时前", avatar: "/Fine.jpg" },
    ]
  },
  t2: {
    description: "撰写智慧养老App的产品需求文档，详细描述各功能模块的业务逻辑、用户交互流程和技术要求。",
    assignee: "古德奈特",
    dueDate: "2024年1月26日 12:00",
    attachments: ["需求模板.docx"],
    subtasks: [
      { id: "s1", title: "整理用户调研结果", completed: true },
      { id: "s2", title: "编写功能需求列表", completed: false },
      { id: "s3", title: "绘制用户流程图", completed: false },
    ],
    comments: []
  },
  t3: {
    description: "收集并整理洋务运动相关的历史文献资料，为近代史汇报准备素材。",
    assignee: "古德奈特",
    dueDate: "2024年1月27日 09:00",
    attachments: ["参考书目.txt"],
    subtasks: [
      { id: "s1", title: "查阅图书馆资料", completed: true },
      { id: "s2", title: "整理网络文献", completed: false },
      { id: "s3", title: "编写文献综述", completed: false },
    ],
    comments: [
      { user: "刘老师", content: "注意引用格式要规范", time: "昨天" },
    ]
  },
  t4: {
    description: "根据Q3市场数据，制作营销方案的SWOT分析图表，分析优势、劣势、机会和威胁。",
    assignee: "古德奈特",
    dueDate: "2024年1月28日 18:00",
    attachments: ["Q3数据报表.xlsx", "市场调研.pptx"],
    subtasks: [
      { id: "s1", title: "收集市场数据", completed: true },
      { id: "s2", title: "分析竞争对手", completed: true },
      { id: "s3", title: "制作SWOT图表", completed: false },
    ],
    comments: []
  },
}

interface TaskDetailPanelProps {
  taskId: TaskId
  onBack?: () => void
}

export function TaskDetailPanel({ taskId, onBack }: TaskDetailPanelProps) {
  const [subtasksState, setSubtasksState] = useState<Record<string, { id: string; title: string; completed: boolean }[]>>({})

  useEffect(() => {
    if (taskId && initialTaskDetails[taskId] && !subtasksState[taskId]) {
      setSubtasksState(prev => ({
        ...prev,
        [taskId]: [...initialTaskDetails[taskId].subtasks]
      }))
    }
  }, [taskId])

  if (!taskId) return null

  const task = userTasks.find(t => t.id === taskId)
  const details = initialTaskDetails[taskId]

  if (!task || !details) return null

  const currentSubtasks = subtasksState[taskId] || details.subtasks
  const completedSubtasks = currentSubtasks.filter(s => s.completed).length
  const totalSubtasks = currentSubtasks.length
  const progress = Math.round((completedSubtasks / totalSubtasks) * 100)

  const toggleSubtask = (subtaskId: string) => {
    setSubtasksState(prev => ({
      ...prev,
      [taskId]: (prev[taskId] || details.subtasks).map(s => 
        s.id === subtaskId ? { ...s, completed: !s.completed } : s
      )
    }))
  }

  return (
    <div className="flex flex-col h-full p-6 overflow-y-auto">
      {/* Back Button & Task Header */}
      <div className="mb-6">
        {onBack && (
          <button
            onClick={onBack}
            className="flex items-center gap-1 text-slate-500 hover:text-slate-900 mb-4 transition-colors"
          >
            <ChevronLeft className="h-5 w-5" />
            <span className="text-base">返回工作台</span>
          </button>
        )}
        <div className="flex items-center gap-3 mb-3">
          <Badge className="text-white" style={{ backgroundColor: '#336df4' }}>
            {task.project}
          </Badge>
          <Badge variant="outline" className="border-amber-500 text-amber-600">
            {task.dueDate}
          </Badge>
        </div>
        <h1 className="text-2xl font-bold text-slate-900 mb-2">{task.title}</h1>
        <p className="text-base text-slate-600 leading-relaxed">{details.description}</p>
      </div>

      {/* Task Info */}
      <div className="grid grid-cols-2 gap-4 mb-6">
        <Card className="border border-slate-200">
          <CardContent className="p-4 flex items-center gap-3">
            <div className="w-10 h-10 rounded-full overflow-hidden bg-white shadow-sm border-2 border-emerald-200 flex-shrink-0">
              <img src="/gdnt.jpg" alt="古德奈特" className="w-full h-full object-cover" />
            </div>
            <div>
              <p className="text-sm text-slate-500">负责人</p>
              <p className="text-base font-medium text-slate-900">{details.assignee}</p>
            </div>
          </CardContent>
        </Card>
        <Card className="border border-slate-200">
          <CardContent className="p-4 flex items-center gap-3">
            <Calendar className="h-5 w-5 text-slate-500" />
            <div>
              <p className="text-sm text-slate-500">截止日期</p>
              <p className="text-base font-medium text-slate-900">{details.dueDate}</p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Progress */}
      <Card className="border border-slate-200 mb-6">
        <CardHeader className="pb-2">
          <h3 className="text-lg font-semibold text-slate-900">任务进度</h3>
        </CardHeader>
        <CardContent>
          <div className="flex items-center gap-4 mb-3">
            <div className="flex-1 h-2 bg-slate-200 rounded-full overflow-hidden">
              <div 
                className="h-full rounded-full transition-all" 
                style={{ width: `${progress}%`, backgroundColor: '#4895ff' }}
              />
            </div>
            <span className="text-base font-semibold" style={{ color: '#4895ff' }}>{progress}%</span>
          </div>
          <p className="text-sm text-slate-500">已完成 {completedSubtasks}/{totalSubtasks} 个子任务</p>
        </CardContent>
      </Card>

      {/* Subtasks */}
      <Card className="border border-slate-200 mb-6">
        <CardHeader className="pb-2">
          <h3 className="text-lg font-semibold text-slate-900">子任务清单</h3>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {currentSubtasks.map((subtask) => (
              <div 
                key={subtask.id} 
                className="flex items-center gap-3 p-2 rounded-lg hover:bg-slate-50 transition-colors cursor-pointer"
                onClick={() => toggleSubtask(subtask.id)}
              >
                {subtask.completed ? (
                  <CheckCircle2 className="h-5 w-5 text-green-500 transition-colors" />
                ) : (
                  <Circle className="h-5 w-5 text-slate-300 hover:text-slate-400 transition-colors" />
                )}
                <span className={`text-base transition-all ${subtask.completed ? 'text-slate-400 line-through' : 'text-slate-700'}`}>
                  {subtask.title}
                </span>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Attachments */}
      {details.attachments.length > 0 && (
        <Card className="border border-slate-200 mb-6">
          <CardHeader className="pb-2">
            <div className="flex items-center gap-2">
              <Paperclip className="h-5 w-5 text-slate-500" />
              <h3 className="text-lg font-semibold text-slate-900">附件 ({details.attachments.length})</h3>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              {details.attachments.map((file, idx) => {
                const ext = file.split('.').pop()?.toLowerCase()
                const getFileIcon = () => {
                  if (ext === 'docx' || ext === 'doc') return <FileText className="h-5 w-5 text-blue-600" />
                  if (ext === 'pdf') return <File className="h-5 w-5 text-red-600" />
                  if (ext === 'xlsx' || ext === 'xls') return <FileSpreadsheet className="h-5 w-5 text-green-600" />
                  if (ext === 'sketch') return <File className="h-5 w-5 text-amber-600" />
                  return <File className="h-5 w-5 text-slate-600" />
                }
                return (
                <div key={idx} className="flex items-center gap-3 p-2 rounded-lg bg-slate-50 hover:bg-slate-100 transition-colors cursor-pointer">
                    {getFileIcon()}
                    <span className="text-base text-slate-700">{file}</span>
                  </div>
                )
              })}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Comments */}
      {details.comments.length > 0 && (
        <Card className="border border-slate-200">
          <CardHeader className="pb-2">
            <div className="flex items-center gap-2">
              <MessageSquare className="h-5 w-5 text-slate-500" />
              <h3 className="text-lg font-semibold text-slate-900">评论 ({details.comments.length})</h3>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {details.comments.map((comment, idx) => (
                <div key={idx} className="flex gap-3">
                  <Avatar className="h-8 w-8">
                    {comment.avatar && <AvatarImage src={comment.avatar} />}
                    <AvatarFallback className="text-white text-sm font-medium" style={{ backgroundColor: '#4895ff' }}>
                    {comment.user.slice(0, 1)}
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-base font-medium text-slate-900">{comment.user}</span>
                      <span className="text-sm text-slate-400">{comment.time}</span>
                    </div>
                    <p className="text-base text-slate-600">{comment.content}</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
