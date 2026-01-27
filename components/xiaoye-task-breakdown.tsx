"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Sparkles, Clock, CheckCircle2, Circle, ArrowRight, Lightbulb, Zap, Target, X, Plus, Trash2, GripVertical, Edit3 } from "lucide-react"
import { userTasks, type TaskId } from "@/components/left-sidebar"

// XiaoYe's AI task breakdown suggestions
const taskBreakdowns: Record<string, {
  summary: string
  estimatedTime: string
  steps: { id: string; title: string; duration: string; tips: string }[]
  suggestions: string[]
}> = {
  t1: {
    summary: "根据任务分析，我建议将原型设计工作分解为以下步骤，预计总耗时约8小时。",
    estimatedTime: "8小时",
    steps: [
      { id: "1", title: "分析需求文档，梳理功能模块", duration: "1小时", tips: "重点关注用户流程和交互逻辑" },
      { id: "2", title: "绘制低保真线框图", duration: "2小时", tips: "先确定页面结构，不用关注视觉细节" },
      { id: "3", title: "设计首页和导航结构", duration: "1.5小时", tips: "参考竞品分析中的方案B" },
      { id: "4", title: "完成健康监测模块", duration: "1.5小时", tips: "数据可视化要清晰易读" },
      { id: "5", title: "完成用药提醒和紧急呼叫", duration: "1.5小时", tips: "紧急呼叫按钮要足够醒目" },
      { id: "6", title: "整合原型并添加交互", duration: "0.5小时", tips: "确保页面跳转逻辑正确" },
    ],
    suggestions: [
      "建议使用 Figma 进行原型设计，方便团队协作",
      "可以复用之前项目的组件库，提高效率",
      "设计时多考虑老年用户的使用习惯，字体要大、对比度要高",
    ]
  },
  t2: {
    summary: "需求文档撰写需要系统性地整理信息，建议按照以下步骤进行，预计总耗时约6小时。",
    estimatedTime: "6小时",
    steps: [
      { id: "1", title: "整理用户调研数据", duration: "1小时", tips: "提取关键用户需求和痛点" },
      { id: "2", title: "定义功能优先级", duration: "0.5小时", tips: "使用MoSCoW方法分类" },
      { id: "3", title: "编写功能需求描述", duration: "2小时", tips: "每个功能要有明确的验收标准" },
      { id: "4", title: "绘制用户流程图", duration: "1.5小时", tips: "使用标准流程图符号" },
      { id: "5", title: "添加技术要求说明", duration: "0.5小时", tips: "与开发团队确认可行性" },
      { id: "6", title: "文档审核和修改", duration: "0.5小时", tips: "请产品经理审核" },
    ],
    suggestions: [
      "使用标准的PRD模板，确保内容完整",
      "功能描述要具体，避免歧义",
      "记得添加非功能性需求，如性能和安全要求",
    ]
  },
  t3: {
    summary: "历史文献整理工作需要细致和系统，建议按照以下步骤进行，预计总耗时约5小时。",
    estimatedTime: "5小时",
    steps: [
      { id: "1", title: "确定文献搜索关键词", duration: "0.5小时", tips: "包括洋务运动、自强运动等" },
      { id: "2", title: "图书馆资料检索", duration: "1.5小时", tips: "重点查阅原始史料" },
      { id: "3", title: "网络学术资源搜集", duration: "1小时", tips: "使用知网、万方等数据库" },
      { id: "4", title: "文献分类和筛选", duration: "0.5小时", tips: "按时间线和主题分类" },
      { id: "5", title: "编写文献综述初稿", duration: "1.5小时", tips: "注意引用格式规范" },
    ],
    suggestions: [
      "建议使用Zotero等文献管理工具",
      "重要观点要标注出处，方便后续引用",
      "可以参考最新的学术论文获取研究视角",
    ]
  },
  t4: {
    summary: "SWOT分析需要全面的市场洞察，建议按照以下步骤进行，预计总耗时约4小时。",
    estimatedTime: "4小时",
    steps: [
      { id: "1", title: "整理Q3市场数据", duration: "0.5小时", tips: "提取关键指标和趋势" },
      { id: "2", title: "分析内部优势(S)", duration: "0.5小时", tips: "聚焦核心竞争力" },
      { id: "3", title: "识别内部劣势(W)", duration: "0.5小时", tips: "诚实面对不足" },
      { id: "4", title: "发现外部机会(O)", duration: "0.5小时", tips: "关注市场趋势和新机遇" },
      { id: "5", title: "评估外部威胁(T)", duration: "0.5小时", tips: "分析竞争对手动态" },
      { id: "6", title: "制作可视化图表", duration: "1小时", tips: "使用专业的图表工具" },
      { id: "7", title: "撰写分析结论", duration: "0.5小时", tips: "提出可行的战略建议" },
    ],
    suggestions: [
      "SWOT各象限要相互关联，形成战略矩阵",
      "数据要有来源支撑，增强说服力",
      "建议同时准备PPT版本，方便汇报",
    ]
  },
}

interface XiaoYeTaskBreakdownProps {
  taskId: TaskId
}

export function XiaoYeTaskBreakdown({ taskId }: XiaoYeTaskBreakdownProps) {
  const [isAdjustModalOpen, setIsAdjustModalOpen] = useState(false)
  const [customSteps, setCustomSteps] = useState<Record<string, { id: string; title: string; duration: string; tips: string }[]>>({})
  const [editingSteps, setEditingSteps] = useState<{ id: string; title: string; duration: string; tips: string }[]>([])

  useEffect(() => {
    if (taskId && taskBreakdowns[taskId] && !customSteps[taskId]) {
      setCustomSteps(prev => ({
        ...prev,
        [taskId]: [...taskBreakdowns[taskId].steps]
      }))
    }
  }, [taskId])

  if (!taskId) return null

  const task = userTasks.find(t => t.id === taskId)
  const breakdown = taskBreakdowns[taskId]

  if (!task || !breakdown) return null

  const currentSteps = customSteps[taskId] || breakdown.steps

  const openAdjustModal = () => {
    setEditingSteps([...currentSteps])
    setIsAdjustModalOpen(true)
  }

  const handleStepChange = (index: number, field: string, value: string) => {
    setEditingSteps(prev => prev.map((step, i) => 
      i === index ? { ...step, [field]: value } : step
    ))
  }

  const addStep = () => {
    const newId = `new-${Date.now()}`
    setEditingSteps(prev => [...prev, { id: newId, title: "", duration: "0.5小时", tips: "" }])
  }

  const removeStep = (index: number) => {
    setEditingSteps(prev => prev.filter((_, i) => i !== index))
  }

  const saveChanges = () => {
    setCustomSteps(prev => ({
      ...prev,
      [taskId]: editingSteps.filter(step => step.title.trim() !== "")
    }))
    setIsAdjustModalOpen(false)
  }

  const calculateTotalTime = (steps: { duration: string }[]) => {
    let total = 0
    steps.forEach(step => {
      const match = step.duration.match(/(\d+\.?\d*)/)
      if (match) total += parseFloat(match[1])
    })
    return total % 1 === 0 ? `${total}小时` : `${total.toFixed(1)}小时`
  }

  return (
    <div className="flex flex-col h-full p-6 overflow-y-auto">
      {/* Header */}
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 rounded-full flex items-center justify-center overflow-hidden bg-white shadow-sm border-2" style={{ borderColor: '#4895ff' }}>
          <img src="/littleyeah.png" alt="小耶" className="w-full h-full object-cover" />
        </div>
        <div>
          <h2 className="text-xl font-bold text-slate-900">小耶任务拆解</h2>
          <p className="text-sm text-slate-500">AI智能分析，助你高效完成任务</p>
        </div>
      </div>

      {/* Summary */}
      <Card className="border-2 mb-6" style={{ borderColor: '#4895ff', backgroundColor: '#f8fafc' }}>
        <CardContent className="p-4">
          <div className="flex items-start gap-3">
            <Lightbulb className="h-5 w-5 mt-0.5" style={{ color: '#4895ff' }} />
            <p className="text-base text-slate-700 leading-relaxed">{breakdown.summary}</p>
          </div>
        </CardContent>
      </Card>

      {/* Estimated Time */}
      <div className="flex items-center gap-4 mb-6 p-4 bg-slate-50 rounded-xl">
        <div className="flex items-center gap-2">
          <Clock className="h-5 w-5 text-slate-500" />
          <span className="text-base text-slate-600">预计总耗时</span>
        </div>
        <Badge className="text-white text-lg px-4 py-1" style={{ backgroundColor: '#4895ff' }}>
          {calculateTotalTime(currentSteps)}
        </Badge>
      </div>

      {/* Steps */}
      <Card className="border border-slate-200 mb-6">
        <CardHeader className="pb-2">
          <div className="flex items-center gap-2">
            <Target className="h-5 w-5" style={{ color: '#4895ff' }} />
            <h3 className="text-lg font-semibold text-slate-900">推荐步骤</h3>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {currentSteps.map((step, index) => (
              <div key={step.id} className="flex gap-4 p-3 rounded-xl bg-slate-50 hover:bg-slate-100 transition-colors">
                <div className="flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center text-white text-sm font-bold" style={{ backgroundColor: '#4895ff' }}>
                  {index + 1}
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-1">
                    <h4 className="text-base font-medium text-slate-900">{step.title}</h4>
                    <Badge variant="outline" className="text-sm">{step.duration}</Badge>
                  </div>
                  <p className="text-sm text-slate-500">{step.tips}</p>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* AI Suggestions */}
      <Card className="border border-slate-200">
        <CardHeader className="pb-2">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded-full flex items-center justify-center overflow-hidden bg-white shadow-sm border-2" style={{ borderColor: '#4895ff' }}>
              <img src="/littleyeah.png" alt="小耶" className="w-full h-full object-cover" />
            </div>
            <h3 className="text-lg font-semibold text-slate-900">小耶建议</h3>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {breakdown.suggestions.map((suggestion, idx) => (
              <div key={idx} className="flex items-start gap-3 p-3 rounded-lg bg-amber-50">
                <ArrowRight className="h-4 w-4 mt-1 text-amber-600 flex-shrink-0" />
                <p className="text-base text-slate-700">{suggestion}</p>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Action Buttons */}
      <div className="flex gap-3 mt-6">
        <Button 
          className="flex-1 text-white"
          style={{ backgroundColor: '#4895ff' }}
        >
          开始执行任务
        </Button>
        <Button 
          variant="outline" 
          className="flex-1 bg-transparent"
          style={{ borderColor: '#4895ff', color: '#4895ff' }}
          onClick={openAdjustModal}
        >
          调整拆解方案
        </Button>
      </div>

      {/* Adjust Modal */}
      {isAdjustModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl mx-4 max-h-[85vh] flex flex-col animate-fadeInUp">
            <div className="flex items-center justify-between p-6 border-b border-slate-200">
              <div className="flex items-center gap-3">
                <Edit3 className="h-5 w-5" style={{ color: '#4895ff' }} />
                <h3 className="text-xl font-semibold text-slate-900">调整拆解方案</h3>
              </div>
              <button
                onClick={() => setIsAdjustModalOpen(false)}
                className="p-2 rounded-lg hover:bg-slate-100 transition-colors"
              >
                <X className="h-5 w-5 text-slate-500" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-6">
              <div className="space-y-4">
                {editingSteps.map((step, index) => (
                  <div key={step.id} className="p-4 rounded-xl border border-slate-200 bg-slate-50">
                    <div className="flex items-start gap-3">
                      <div className="flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center text-white text-sm font-bold mt-1" style={{ backgroundColor: '#4895ff' }}>
                        {index + 1}
                      </div>
                      <div className="flex-1 space-y-3">
                        <div className="flex gap-3">
                          <Input
                            value={step.title}
                            onChange={(e) => handleStepChange(index, 'title', e.target.value)}
                            placeholder="步骤标题"
                            className="flex-1 h-10 rounded-lg border-slate-200"
                          />
                          <Input
                            value={step.duration}
                            onChange={(e) => handleStepChange(index, 'duration', e.target.value)}
                            placeholder="耗时"
                            className="w-24 h-10 rounded-lg border-slate-200"
                          />
                        </div>
                        <Input
                          value={step.tips}
                          onChange={(e) => handleStepChange(index, 'tips', e.target.value)}
                          placeholder="小提示（可选）"
                          className="h-10 rounded-lg border-slate-200"
                        />
                      </div>
                      <button
                        onClick={() => removeStep(index)}
                        className="p-2 rounded-lg hover:bg-red-50 text-slate-400 hover:text-red-500 transition-colors"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                ))}

                <button
                  onClick={addStep}
                  className="w-full p-4 rounded-xl border-2 border-dashed border-slate-300 hover:border-blue-400 hover:bg-blue-50 transition-colors flex items-center justify-center gap-2 text-slate-500 hover:text-blue-600"
                >
                  <Plus className="h-5 w-5" />
                  <span className="text-base font-medium">添加步骤</span>
                </button>
              </div>

              <div className="mt-6 p-4 bg-blue-50 rounded-xl">
                <div className="flex items-center gap-2 text-sm">
                  <Clock className="h-4 w-4" style={{ color: '#4895ff' }} />
                  <span className="text-slate-600">调整后总耗时：</span>
                  <span className="font-bold" style={{ color: '#4895ff' }}>{calculateTotalTime(editingSteps)}</span>
                </div>
              </div>
            </div>

            <div className="flex gap-3 p-6 border-t border-slate-200">
              <Button
                variant="outline"
                onClick={() => setIsAdjustModalOpen(false)}
                className="flex-1 h-12 rounded-xl border-slate-200 hover:bg-slate-50"
              >
                取消
              </Button>
              <Button
                onClick={saveChanges}
                className="flex-1 h-12 rounded-xl text-white"
                style={{ backgroundColor: '#4895ff' }}
              >
                保存方案
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
