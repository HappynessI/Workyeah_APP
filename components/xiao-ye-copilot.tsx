"use client"

import { useState, useEffect, useRef } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { X, Settings, Paperclip, Mic, Sparkles, Send, ArrowLeft } from "lucide-react"
import { Button } from "@/components/ui/button"
import type { ReactNode } from "react"

interface Message {
  id: string
  type: 'user' | 'ai'
  content: string | ReactNode
  timestamp: Date
}

interface AgentNode {
  id: string
  name: string
  role?: string
  avatar: string
  color: string
  persona: string
  style: {
    tone: string
    expertise: string[]
    workPattern: string
  }
}

export function XiaoYeCopilot() {
  const [isOpen, setIsOpen] = useState(false)
  const [inputValue, setInputValue] = useState("")
  const [messages, setMessages] = useState<Message[]>([])
  const [showAgentMap, setShowAgentMap] = useState(false)
  const [selectedAgent, setSelectedAgent] = useState<string | null>(null)
  const [isDragging, setIsDragging] = useState(false)
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 })
  const [scrollPos, setScrollPos] = useState({ x: 0, y: 0 })
  const chatEndRef = useRef<HTMLDivElement>(null)
  const agentMapRef = useRef<HTMLDivElement>(null)
  
  // 当前用户（古德奈特）的风格信息
  const currentUserStyle = {
    name: "古德奈特",
    role: "队长",
    persona: "专家型",
    tone: "专业、高效、目标导向",
    workPattern: "注重规划和执行，善于分配任务和把控进度"
  }

  const scrollToBottom = () => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  // 处理个性化任务引导按钮点击
  const handlePersonalizedGuidance = () => {
    // 延迟2秒后显示个性化引导消息
    setTimeout(() => {
      const personalizedMessage: Message = {
        id: `personalized-${Date.now()}`,
        type: 'ai',
        content: (
          <div className="animate__animated animate__fadeInUp">
            <div className="bg-white rounded-2xl rounded-tl-sm p-4 shadow-sm space-y-4">
              {/* 个性化标识 */}
              <div className="flex items-center gap-2 pb-3 border-b border-slate-200">
                <div className="w-8 h-8 rounded-full overflow-hidden border-2" style={{ borderColor: '#4895ff' }}>
                  <img src="/gdnt.jpg" alt="古德奈特" className="w-full h-full object-cover" />
                </div>
                <div className="flex-1">
                  <p className="text-sm font-bold text-slate-900">专为你定制的任务引导</p>
                  <p className="text-xs text-slate-500">
                    基于 <span className="font-semibold" style={{ color: '#4895ff' }}>{currentUserStyle.name}</span> 的
                    <span className="font-semibold" style={{ color: '#4895ff' }}>{currentUserStyle.persona}</span>风格适配
                  </p>
                </div>
                <div className="px-2 py-1 rounded-full border" style={{ backgroundColor: '#e4edfc', borderColor: '#4895ff' }}>
                  <Sparkles className="h-4 w-4" style={{ color: '#4895ff' }} />
                </div>
              </div>

              {/* 风格说明 */}
              <div className="rounded-lg p-3 border" style={{ backgroundColor: '#e4edfc', borderColor: '#4895ff' }}>
                <p className="text-xs font-semibold mb-2" style={{ color: '#4895ff' }}>
                  你的工作风格特征
                </p>
                <div className="grid grid-cols-2 gap-2 text-xs">
                  <div className="flex items-start gap-1.5">
                    <span className="mt-0.5" style={{ color: '#4895ff' }}>•</span>
                    <span className="text-slate-700">
                      <span className="font-semibold">沟通风格：</span>{currentUserStyle.tone}
                    </span>
                  </div>
                  <div className="flex items-start gap-1.5">
                    <span className="mt-0.5" style={{ color: '#4895ff' }}>•</span>
                    <span className="text-slate-700">
                      <span className="font-semibold">工作特点：</span>{currentUserStyle.workPattern}
                    </span>
                  </div>
                </div>
              </div>

            {/* 个性化任务建议 */}
            <div>
              <p className="text-sm font-semibold text-slate-900 mb-3 flex items-center gap-2">
                <span className="w-1 h-4 rounded" style={{ backgroundColor: '#4895ff' }}></span>
                为你量身定制的任务执行方案
              </p>
              
              <div className="space-y-3">
                {/* 步骤1 */}
                <div className="bg-white border rounded-lg p-3" style={{ borderColor: '#4895ff' }}>
                  <div className="flex items-start gap-3">
                    <div className="w-6 h-6 rounded-full flex items-center justify-center text-white text-xs font-bold flex-shrink-0" style={{ backgroundColor: '#4895ff' }}>
                      1
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-semibold text-slate-900 mb-1">
                        制定清晰的项目框架 <span className="text-xs" style={{ color: '#4895ff' }}>【符合你的规划导向】</span>
                      </p>
                      <p className="text-xs text-slate-600 leading-relaxed mb-2">
                        作为队长，建议先搭建整体框架：明确各部分的逻辑关系、时间节点和质量标准。这样有利于你后续的进度把控和任务分配。
                      </p>
                      <div className="rounded p-2 text-xs text-slate-700" style={{ backgroundColor: '#e4edfc' }}>
                        <span className="font-semibold" style={{ color: '#4895ff' }}>专业建议：</span>
                        可以先花30分钟制作一个简单的思维导图或甘特图，标注关键节点和依赖关系
                      </div>
                    </div>
                  </div>
                </div>

                {/* 步骤2 */}
                <div className="bg-white border rounded-lg p-3" style={{ borderColor: '#4895ff' }}>
                  <div className="flex items-start gap-3">
                    <div className="w-6 h-6 rounded-full flex items-center justify-center text-white text-xs font-bold flex-shrink-0" style={{ backgroundColor: '#4895ff' }}>
                      2
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-semibold text-slate-900 mb-1">
                        高效收集与整合资料 <span className="text-xs" style={{ color: '#4895ff' }}>【提升执行效率】</span>
                      </p>
                      <p className="text-xs text-slate-600 leading-relaxed mb-2">
                        根据你的高效工作风格，建议采用"快速扫描+精读重点"的方式。先用20分钟浏览所有参考资料，标记核心内容，再深入研读。
                      </p>
                      <div className="rounded p-2 text-xs text-slate-700" style={{ backgroundColor: '#e4edfc' }}>
                        <span className="font-semibold" style={{ color: '#4895ff' }}>效率技巧：</span>
                        使用Zotero或Notion建立资料库，标注关键引用和数据，方便后续快速调用
                      </div>
                    </div>
                  </div>
                </div>

                {/* 步骤3 */}
                <div className="bg-white border rounded-lg p-3" style={{ borderColor: '#4895ff' }}>
                  <div className="flex items-start gap-3">
                    <div className="w-6 h-6 rounded-full flex items-center justify-center text-white text-xs font-bold flex-shrink-0" style={{ backgroundColor: '#4895ff' }}>
                      3
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-semibold text-slate-900 mb-1">
                        分阶段输出与团队协调 <span className="text-xs" style={{ color: '#4895ff' }}>【发挥协调优势】</span>
                      </p>
                      <p className="text-xs text-slate-600 leading-relaxed mb-2">
                        建议采用"初稿-互审-定稿"三阶段模式。你先完成初稿并设定审阅标准，让萧祷和一墨乾行互相review，你最后把关定稿。
                      </p>
                      <div className="rounded p-2 text-xs text-slate-700" style={{ backgroundColor: '#e4edfc' }}>
                        <span className="font-semibold" style={{ color: '#4895ff' }}>协作建议：</span>
                        设置明天下午3点为初稿ddl，预留2小时互审时间，确保质量和进度双重保障
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* 预期成果 */}
            <div className="rounded-lg p-3 border" style={{ backgroundColor: '#e4edfc', borderColor: '#4895ff' }}>
              <p className="text-xs font-semibold mb-2" style={{ color: '#4895ff' }}>按此方案执行的预期成果</p>
              <div className="grid grid-cols-3 gap-2">
                <div className="text-center p-2 bg-white rounded border" style={{ borderColor: '#4895ff' }}>
                  <p className="text-lg font-bold" style={{ color: '#4895ff' }}>8小时</p>
                  <p className="text-xs text-slate-600">预计总耗时</p>
                </div>
                <div className="text-center p-2 bg-white rounded border" style={{ borderColor: '#4895ff' }}>
                  <p className="text-lg font-bold" style={{ color: '#4895ff' }}>优秀</p>
                  <p className="text-xs text-slate-600">预期质量</p>
                </div>
                <div className="text-center p-2 bg-white rounded border" style={{ borderColor: '#4895ff' }}>
                  <p className="text-lg font-bold" style={{ color: '#4895ff' }}>100%</p>
                  <p className="text-xs text-slate-600">团队协同度</p>
                </div>
              </div>
            </div>
          </div>

          <div className="flex gap-2 mt-2">
            <button className="px-3 py-1.5 text-xs rounded-full transition-colors text-white hover:opacity-90" style={{ backgroundColor: '#4895ff' }}>
              立即开始执行
            </button>
            <button className="px-3 py-1.5 text-xs rounded-full transition-colors" style={{ backgroundColor: '#e4edfc', color: '#4895ff' }}>
              调整个性化方案
            </button>
            <button className="px-3 py-1.5 text-xs rounded-full transition-colors border hover:opacity-80" style={{ borderColor: '#4895ff', color: '#4895ff', backgroundColor: 'white' }}>
              查看其他成员风格
            </button>
          </div>
        </div>
      ),
      timestamp: new Date()
    }
      setMessages(prev => [...prev, personalizedMessage])
    }, 2000) // 延时2秒
  }

  useEffect(() => {
    if (isOpen && messages.length === 0) {
      // 初始AI消息
      setTimeout(() => {
        setMessages([
          {
            id: '1',
            type: 'ai',
            content: (
              <div>
                  <div className="bg-white rounded-2xl rounded-tl-sm p-3 shadow-sm">
                    <p className="text-sm text-slate-700">
                      检测到队长上传了《近代史大作业.pdf》。我已为你提取了其中的
                      <span className="font-semibold">评分标准</span>
                      ，是否需要查看？
                    </p>
                  </div>
                  <div className="flex gap-2 mt-2 flex-wrap">
                    <button className="px-3 py-1.5 text-xs rounded-full transition-colors" style={{ backgroundColor: '#e4edfc', color: '#4895ff' }}>
                      查看评分标准
                    </button>
                    <button className="px-3 py-1.5 text-xs rounded-full transition-colors" style={{ backgroundColor: '#e4edfc', color: '#4895ff' }}>
                      生成任务清单
                    </button>
                    <button 
                      onClick={handlePersonalizedGuidance}
                      className="px-3 py-1.5 text-xs rounded-full transition-colors flex items-center gap-1 border hover:opacity-80"
                      style={{ backgroundColor: '#e0e6f7', borderColor: '#4895ff', color: '#4895ff' }}
                    >
                      <Sparkles className="h-3 w-3" />
                      个性化任务引导
                    </button>
                  </div>
                </div>
            ),
            timestamp: new Date()
          }
        ])
      }, 500)
    }
  }, [isOpen, messages.length])

  const handleClose = () => {
    setIsOpen(false)
    setShowAgentMap(false)
    setSelectedAgent(null)
    setScrollPos({ x: 0, y: 0 })
    setIsDragging(false)
    // 关闭时清空消息，下次打开时会重新初始化
    setTimeout(() => {
      setMessages([])
    }, 300)
  }

  // 智能体节点数据
  const agentNodes: AgentNode[] = [
    {
      id: "gdnt",
      name: "古德奈特",
      role: "队长",
      avatar: "/gdnt.jpg",
      color: "#059669",
      persona: "专家型",
      style: {
        tone: "专业、高效、目标导向",
        expertise: ["项目管理", "需求分析", "团队协调"],
        workPattern: "注重规划和执行，善于分配任务和把控进度"
      }
    },
    {
      id: "xd",
      name: "萧祷",
      avatar: "/xd.jpg",
      color: "#2563eb",
      persona: "新手型",
      style: {
        tone: "谨慎、求教、细致",
        expertise: ["文档编写", "资料整理", "细节完善"],
        workPattern: "善于学习和请教，工作细致但需要指导"
      }
    },
    {
      id: "ymqx",
      name: "一墨乾行",
      avatar: "/ymqx.jpg",
      color: "#9333ea",
      persona: "协作型",
      style: {
        tone: "积极、协作、高效",
        expertise: ["技术实现", "问题解决", "快速交付"],
        workPattern: "响应快速，乐于协作，善于技术实现"
      }
    }
  ]

  const handleSendMessage = () => {
    if (!inputValue.trim()) return

    const userMessage: Message = {
      id: Date.now().toString(),
      type: 'user',
      content: inputValue,
      timestamp: new Date()
    }

    setMessages(prev => [...prev, userMessage])
    const userInput = inputValue.toLowerCase()
    setInputValue("")

    // 显示"正在分析..."
    const analyzingId = `analyzing-${Date.now()}`
    setTimeout(() => {
      const analyzingMessage: Message = {
        id: analyzingId,
        type: 'ai',
        content: (
                    <div className="bg-white rounded-2xl rounded-tl-sm p-3 shadow-sm">
                      <div className="flex items-center gap-2">
                        <div className="flex gap-1">
                          <div
                            className="w-2 h-2 rounded-full animate-bounce"
                            style={{ animationDelay: "0ms", backgroundColor: '#4895ff' }}
                          />
                          <div
                            className="w-2 h-2 rounded-full animate-bounce"
                            style={{ animationDelay: "150ms", backgroundColor: '#4895ff' }}
                          />
                          <div
                            className="w-2 h-2 rounded-full animate-bounce"
                            style={{ animationDelay: "300ms", backgroundColor: '#4895ff' }}
                          />
                        </div>
                        <p className="text-sm text-slate-500">正在分析...</p>
                      </div>
                    </div>
        ),
        timestamp: new Date()
      }
      setMessages(prev => [...prev, analyzingMessage])
    }, 500)

    // 根据用户输入智能回复
    setTimeout(() => {
      // 移除"正在分析..."消息
      setMessages(prev => prev.filter(msg => msg.id !== analyzingId))

      let aiResponse: Message

      if (userInput.includes('进度') || userInput.includes('完成') || userInput.includes('风险') || userInput.includes('检查')) {
        // 返回详细的进度报告
        aiResponse = {
          id: (Date.now() + 1).toString(),
          type: 'ai',
          content: (
            <div>
                    <div className="bg-white rounded-2xl rounded-tl-sm p-3 shadow-sm space-y-3">
                      <p className="text-sm text-slate-700 font-medium">
                        已为你检查完项目进度，以下是各成员的完成情况：
                      </p>

                      {/* Member Progress */}
                      <div className="space-y-2 pl-2 border-l-2 border-slate-200">
                        <div className="flex items-start gap-2">
                          <span className="font-bold text-xs mt-0.5" style={{ color: '#4895ff' }}>✓</span>
                          <div className="flex-1">
                            <p className="text-xs text-slate-600">
                        <span className="font-semibold">Fine（队长）</span> -
                              <span style={{ color: '#4895ff' }}> 已完成</span>
                            </p>
                            <p className="text-xs text-slate-500 mt-0.5">「项目需求文档」和「评分标准」已上传</p>
                          </div>
                        </div>

                        <div className="flex items-start gap-2">
                          <span className="font-bold text-xs mt-0.5" style={{ color: '#4895ff' }}>✓</span>
                          <div className="flex-1">
                            <p className="text-xs text-slate-600">
                        <span className="font-semibold">一墨乾行</span> -
                              <span style={{ color: '#4895ff' }}> 已完成</span>
                            </p>
                            <p className="text-xs text-slate-500 mt-0.5">「主要事件」初稿已提交，质量不错</p>
                          </div>
                        </div>

                        <div className="flex items-start gap-2">
                          <span className="text-amber-600 font-bold text-xs mt-0.5">⚠</span>
                          <div className="flex-1">
                            <p className="text-xs text-slate-600">
                        <span className="font-semibold">萧祷</span> -
                              <span className="text-amber-600"> 进度延迟</span>
                            </p>
                            <p className="text-xs text-slate-500 mt-0.5">「历史影响」部分尚未开始</p>
                          </div>
                        </div>

                        <div className="flex items-start gap-2">
                          <span className="text-red-600 font-bold text-xs mt-0.5">✕</span>
                          <div className="flex-1">
                            <p className="text-xs text-slate-600">
                              <span className="font-semibold">你</span> -<span className="text-red-600"> 即将逾期</span>
                            </p>
                            <p className="text-xs text-slate-500 mt-0.5">「背景分析」截止明天下午5点，建议尽快完成</p>
                          </div>
                        </div>
                      </div>

                      {/* Friendly Reminder */}
                      <div className="bg-amber-50 border border-amber-200 rounded-lg p-2.5 mt-3">
                        <p className="text-xs text-amber-800 leading-relaxed">
                          <span className="font-semibold">善意提醒：</span>
                    你负责的「背景分析」部分明天下午5点截止，目前还没有相关文件上传。建议今晚完成初稿，可以参考一墨乾行的写作风格。需要我帮你生成大纲吗？
                        </p>
                      </div>
                    </div>
                    <div className="flex gap-2 mt-2">
                      <button className="px-3 py-1.5 bg-amber-50 text-amber-700 text-xs rounded-full hover:bg-amber-100 transition-colors">
                        查看我的任务
                      </button>
                      <button className="px-3 py-1.5 text-xs rounded-full transition-colors" style={{ backgroundColor: '#e4edfc', color: '#336df4' }}>
                        生成背景分析大纲
                      </button>
                    </div>
                  </div>
          ),
          timestamp: new Date()
        }
      } else if (userInput.includes('sop') || userInput.includes('标准') || userInput.includes('流程') || userInput.includes('资料') || userInput.includes('参考')) {
        // 返回SOP和参考资料
        aiResponse = {
          id: (Date.now() + 1).toString(),
          type: 'ai',
          content: (
            <div>
                    <div className="bg-white rounded-2xl rounded-tl-sm p-3 shadow-sm space-y-3">
                      <p className="text-sm text-slate-700 font-medium">为你整理了当前任务的相关资料：</p>

                      {/* SOP Section */}
                <div className="bg-white border border-blue-500 rounded-lg p-2.5">
                        <div className="flex items-center gap-1.5 mb-1.5">
                          <svg
                            className="w-3.5 h-3.5 text-blue-600"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                            />
                          </svg>
                    <p className="text-xs font-semibold text-blue-600">标准作业流程 (SOP)</p>
                        </div>
                  <ul className="text-xs text-slate-700 space-y-1 pl-5 list-disc">
                          <li>查阅至少3篇一级文献</li>
                          <li>完成时代背景和社会环境分析</li>
                          <li>引用规范：使用APA格式</li>
                          <li>字数要求：1500-2000字</li>
                        </ul>
                      </div>

                      {/* Reference Materials Section */}
                <div className="bg-white border border-blue-500 rounded-lg p-2.5">
                        <div className="flex items-center gap-1.5 mb-1.5">
                          <svg
                      className="w-3.5 h-3.5 text-blue-600"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"
                            />
                          </svg>
                    <p className="text-xs font-semibold text-blue-600">推荐参考资料</p>
                        </div>
                  <ul className="text-xs text-slate-700 space-y-1">
                          <li className="flex items-start gap-1">
                      <span className="text-blue-500 mt-0.5">•</span>
                            <span>《辛亥革命史》- 章开沅（重点参考第2-4章）</span>
                          </li>
                          <li className="flex items-start gap-1">
                      <span className="text-blue-500 mt-0.5">•</span>
                      <span>一墨乾行已上传的「主要事件」初稿</span>
                          </li>
                          <li className="flex items-start gap-1">
                      <span className="text-blue-500 mt-0.5">•</span>
                            <span>课件：第五讲 - 清末政治格局</span>
                          </li>
                        </ul>
                      </div>

                      {/* Q&A Section */}
                <div className="bg-white border border-blue-500 rounded-lg p-2.5">
                        <div className="flex items-center gap-1.5 mb-1.5">
                          <svg
                      className="w-3.5 h-3.5 text-blue-600"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                            />
                          </svg>
                    <p className="text-xs font-semibold text-blue-600">常见问题</p>
                        </div>
                  <div className="text-xs text-slate-700 space-y-1.5">
                          <div>
                            <p className="font-medium">Q: 背景分析需要包含哪些方面？</p>
                      <p className="text-slate-600 mt-0.5">A: 国内外政治环境、经济状况、思想文化背景</p>
                          </div>
                          <div>
                            <p className="font-medium">Q: 如何避免与「主要事件」重复？</p>
                      <p className="text-slate-600 mt-0.5">A: 重点分析「为什么发生」而非「发生了什么」</p>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="flex gap-2 mt-2">
                      <button className="px-3 py-1.5 bg-blue-50 text-blue-700 text-xs rounded-full hover:bg-blue-100 transition-colors">
                        查看完整SOP
                      </button>
                      <button className="px-3 py-1.5 text-xs rounded-full transition-colors" style={{ backgroundColor: '#e4edfc', color: '#336df4' }}>
                        开始多轮问答
                      </button>
                    </div>
                  </div>
          ),
          timestamp: new Date()
        }
      } else {
        // 默认回复
        aiResponse = {
          id: (Date.now() + 1).toString(),
          type: 'ai',
          content: "我理解你的问题。基于当前项目上下文，我可以帮你分析项目进度、生成任务清单、提供SOP流程或检查潜在风险。你想了解哪方面的内容？",
          timestamp: new Date()
        }
      }

      setMessages(prev => [...prev, aiResponse])
    }, 2000)
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSendMessage()
    }
  }

  // 拖拽功能
  const handleMouseDown = (e: React.MouseEvent) => {
    if (!showAgentMap || e.button !== 0) return
    setIsDragging(true)
    setDragStart({
      x: e.clientX - scrollPos.x,
      y: e.clientY - scrollPos.y
    })
  }

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging) return
    const newX = e.clientX - dragStart.x
    const newY = e.clientY - dragStart.y
    setScrollPos({ x: newX, y: newY })
  }

  const handleMouseUp = () => {
    setIsDragging(false)
  }

  const handleMouseLeave = () => {
    setIsDragging(false)
  }

  return (
    <>
      {/* FAB - Floating Action Button */}
      <motion.button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-6 right-6 w-14 h-14 rounded-full shadow-2xl z-50 overflow-hidden group bg-white"
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
      >
        {/* WorkYeah Logo */}
        <div className="absolute inset-0 flex items-center justify-center p-2">
          <img 
            src="/littleyeah.png" 
            alt="WorkYeah" 
            className="w-full h-full object-contain"
          />
        </div>

        {/* Notification Badge */}
        <div className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 rounded-full flex items-center justify-center">
          <div className="absolute w-4 h-4 bg-red-500 rounded-full animate-ping opacity-75" />
          <div className="relative w-2 h-2 bg-red-600 rounded-full" />
        </div>

        {/* Tooltip */}
        <div className="absolute bottom-full right-0 mb-2 px-3 py-2 bg-slate-900 text-white text-sm rounded-lg whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
          1 条新建议：项目风险提醒
          <div className="absolute top-full right-4 -mt-1 border-4 border-transparent border-t-slate-900" />
        </div>
      </motion.button>

      {/* Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ scale: 0.8, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.8, opacity: 0, y: 20 }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
            className="fixed bottom-24 right-6 w-[480px] h-[700px] bg-white rounded-2xl shadow-2xl z-50 flex flex-col overflow-hidden"
          >
            {/* Header with Glassmorphism */}
            <div className="relative p-4 border-b bg-white/80 backdrop-blur-md">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  {showAgentMap && (
                    <Button 
                      variant="ghost" 
                      size="icon" 
                      className="h-8 w-8 text-slate-500 hover:text-slate-700"
                      onClick={() => {
                        setShowAgentMap(false)
                        setSelectedAgent(null)
                        setScrollPos({ x: 0, y: 0 })
                      }}
                    >
                      <ArrowLeft className="h-4 w-4" />
                    </Button>
                  )}
                  <div className="w-2 h-2 rounded-full animate-pulse" style={{ backgroundColor: '#4895ff' }} />
                  <h3 className="font-semibold text-slate-900">
                    {showAgentMap ? "智能体架构" : "小耶 Copilot"}
                  </h3>
                </div>
                <div className="flex items-center gap-2">
                  {!showAgentMap && (
                    <Button 
                      variant="ghost" 
                      size="icon" 
                      className="h-8 w-8 text-slate-500 hover:text-slate-700"
                      onClick={() => {
                        setShowAgentMap(true)
                        setScrollPos({ x: 0, y: 0 })
                      }}
                    >
                      <Settings className="h-4 w-4" />
                    </Button>
                  )}
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-8 w-8 text-slate-500 hover:text-slate-700"
                    onClick={handleClose}
                  >
                    <X className="h-4 w-4" />
                  </Button>
                </div>
              </div>
              <p className="text-xs text-slate-500 mt-1">
                {showAgentMap ? "中枢智能体与成员智能体的连接架构" : "基于上下文的智能辅助"}
              </p>
            </div>

            {/* Chat History or Agent Map */}
            {showAgentMap ? (
              // Agent Map View - Tree Layout
              <div 
                ref={agentMapRef}
                className="flex-1 overflow-hidden bg-gradient-to-br from-slate-50 to-blue-50 select-none"
                style={{ cursor: isDragging ? 'grabbing' : 'grab' }}
                onMouseDown={handleMouseDown}
                onMouseMove={handleMouseMove}
                onMouseUp={handleMouseUp}
                onMouseLeave={handleMouseLeave}
              >
                <div 
                  className="relative w-full h-full flex flex-col items-center justify-start pt-8"
                  style={{
                    transform: `translate(${scrollPos.x}px, ${scrollPos.y}px) scale(0.8)`,
                    transition: isDragging ? 'none' : 'transform 0.1s ease-out'
                  }}
                >
                  {/* Central Hub Agent - Top */}
                  <motion.div
                    initial={{ scale: 0, y: -50 }}
                    animate={{ scale: 1, y: 0 }}
                    transition={{ type: "spring", damping: 15 }}
                    className="relative"
                  >
                    <div className="relative">
                      <div className="w-24 h-24 rounded-full bg-gradient-to-br from-blue-500 to-blue-600 shadow-2xl flex items-center justify-center border-4 border-white overflow-hidden">
                        <img 
                          src="/littleyeah.png" 
                          alt="中枢智能体" 
                          className="w-full h-full object-cover scale-110"
                        />
                      </div>
                      <div className="absolute -bottom-10 left-1/2 transform -translate-x-1/2 whitespace-nowrap text-center">
                        <p className="text-sm font-bold text-slate-900">中枢智能体</p>
                        <p className="text-xs text-slate-500 mt-0.5">WorkYeah AI</p>
                      </div>
                    </div>
                  </motion.div>

                  {/* Main Vertical Connection Line */}
                  <motion.div
                    initial={{ scaleY: 0 }}
                    animate={{ scaleY: 1 }}
                    transition={{ delay: 0.3, duration: 0.5 }}
                    className="w-0.5 h-24 bg-blue-500"
                    style={{ transformOrigin: 'top' }}
                  />

                  {/* Connection Node */}
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 0.5, duration: 0.2 }}
                    className="w-2 h-2 rounded-full bg-blue-500 -my-1 z-10"
                  />

                  {/* Horizontal Distribution Line */}
                  <motion.div
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ delay: 0.5, duration: 0.5 }}
                    className="relative h-0.5 bg-blue-500 mb-16"
                    style={{ width: '520px', transformOrigin: 'center' }}
                  >
                    {/* Vertical drops to sub-agents */}
                    {[0, 1, 2].map((index) => (
                      <div
                        key={index}
                        className="absolute top-0"
                        style={{ 
                          left: `${index === 0 ? '16.67%' : index === 1 ? '50%' : '83.33%'}`,
                          transform: 'translateX(-50%)'
                        }}
                      >
                        {/* Connection node at top */}
                        <motion.div
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          transition={{ delay: 0.6 + 0.1 * index, duration: 0.2 }}
                          className="w-2 h-2 rounded-full bg-blue-500 absolute left-1/2 -translate-x-1/2 -top-1"
                        />
                        {/* Vertical line */}
                        <motion.div
                          initial={{ scaleY: 0 }}
                          animate={{ scaleY: 1 }}
                          transition={{ delay: 0.6 + 0.1 * index, duration: 0.4 }}
                          className="w-0.5 h-16 bg-blue-500 mx-auto"
                          style={{ transformOrigin: 'top' }}
                        />
                      </div>
                    ))}
                  </motion.div>

                  {/* Sub Agents - Middle Row */}
                  <div className="flex items-start justify-between relative mb-8" style={{ width: '500px' }}>
                    {agentNodes.map((agent, index) => {
                      return (
                        <div key={`sub-${agent.id}`} className="relative flex flex-col items-center">
                          {/* Sub Agent Node */}
                          <motion.div
                            initial={{ scale: 0, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            transition={{ delay: 0.8 + 0.1 * index, type: "spring", damping: 15 }}
                            className="relative"
                          >
                            <div className="w-16 h-16 rounded-full bg-gradient-to-br from-blue-400 to-blue-500 shadow-lg flex items-center justify-center border-3 border-white overflow-hidden">
                              <img 
                                src="/littleyeah.png" 
                                alt={`${agent.name}的子智能体`} 
                                className="w-full h-full object-cover scale-110"
                              />
                            </div>
                            <div className="absolute -bottom-10 left-1/2 transform -translate-x-1/2 whitespace-nowrap text-center">
                              <p className="text-xs font-medium text-slate-700">子智能体</p>
                            </div>
                          </motion.div>

                          {/* Dashed Connection Line to Member */}
                          <motion.div
                            initial={{ scaleY: 0 }}
                            animate={{ scaleY: 1 }}
                            transition={{ delay: 0.95 + 0.1 * index, duration: 0.4 }}
                            className="w-0.5 h-32 mt-12"
                            style={{ 
                              transformOrigin: 'top',
                              backgroundImage: 'repeating-linear-gradient(180deg, #60a5fa 0px, #60a5fa 6px, transparent 6px, transparent 12px)',
                              backgroundSize: '100% 12px'
                            }}
                          />

                          {/* Member Agent Node */}
                          <motion.div
                            initial={{ scale: 0, opacity: 0, y: 20 }}
                            animate={{ scale: 1, opacity: 1, y: 0 }}
                            transition={{ delay: 1.1 + 0.1 * index, type: "spring", damping: 15 }}
                            className="relative cursor-pointer mt-2"
                            onClick={(e) => {
                              e.stopPropagation()
                              setSelectedAgent(selectedAgent === agent.id ? null : agent.id)
                            }}
                          >
                            <motion.div
                              whileHover={{ scale: 1.05 }}
                              whileTap={{ scale: 0.95 }}
                              className="relative"
                            >
                              <div 
                                className="w-20 h-20 rounded-full shadow-xl flex items-center justify-center border-4 border-white overflow-hidden"
                                style={{ backgroundColor: agent.color }}
                              >
                                <img 
                                  src={agent.avatar} 
                                  alt={agent.name} 
                                  className="w-full h-full object-cover"
                                />
                              </div>
                              <div className="absolute -bottom-14 left-1/2 transform -translate-x-1/2 whitespace-nowrap text-center">
                                <p className="text-sm font-semibold text-slate-900">{agent.name}</p>
                                {agent.role && <p className="text-xs text-slate-500 mt-0.5">({agent.role})</p>}
                              </div>

                              {/* Agent Details Dropdown - Simplified */}
                              <AnimatePresence>
                                {selectedAgent === agent.id && (
                                  <motion.div
                                    initial={{ opacity: 0, y: 10, scale: 0.9 }}
                                    animate={{ opacity: 1, y: 0, scale: 1 }}
                                    exit={{ opacity: 0, y: 10, scale: 0.9 }}
                                    transition={{ duration: 0.2 }}
                                    className="absolute top-full mt-20 left-1/2 transform -translate-x-1/2 w-60 bg-white rounded-lg shadow-2xl p-4 z-50 border-2 border-blue-200"
                                    onClick={(e) => e.stopPropagation()}
                                  >
                                    <div className="space-y-2.5">
                                      <div className="flex items-center justify-between pb-2 border-b border-slate-200">
                                        <p className="text-sm font-bold text-slate-900">{agent.persona}</p>
                                        <span 
                                          className="px-2.5 py-1 bg-blue-50 text-blue-700 text-xs rounded-full font-medium"
                                        >
                                          {agent.style.expertise[0]}
                                        </span>
                                      </div>
                                      <div>
                                        <p className="text-xs font-medium text-slate-700 mb-1">沟通风格：</p>
                                        <p className="text-xs text-slate-600 leading-relaxed">{agent.style.tone}</p>
                                      </div>
                                      <div>
                                        <p className="text-xs font-medium text-slate-700 mb-1">工作模式：</p>
                                        <p className="text-xs text-slate-600">{agent.style.workPattern}</p>
                                      </div>
                                    </div>
                                  </motion.div>
                                )}
                              </AnimatePresence>
                            </motion.div>
                          </motion.div>
                        </div>
                      )
                    })}
                  </div>
                </div>
              </div>
            ) : (
              // Chat History View
              <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-slate-50">
                {messages.map((message) => (
                  <div key={message.id} className={`flex gap-2 ${message.type === 'user' ? 'justify-end' : ''}`}>
                    {message.type === 'ai' && (
                      <div className="flex-shrink-0 w-8 h-8 rounded-full bg-white flex items-center justify-center overflow-hidden">
                        <img 
                          src="/littleyeah.png" 
                          alt="WorkYeah" 
                          className="w-full h-full object-cover"
                        />
                      </div>
                    )}
                    <div className={message.type === 'ai' ? 'flex-1' : 'flex-1 flex justify-end'}>
                      {typeof message.content === 'string' ? (
                        <div className={`rounded-2xl p-3 shadow-sm ${
                          message.type === 'user' 
                            ? 'rounded-tr-sm max-w-[85%]' 
                            : 'rounded-tl-sm bg-white w-full'
                        }`} style={message.type === 'user' ? { backgroundColor: '#4895ff' } : {}}>
                          <p className={`text-sm ${message.type === 'user' ? 'text-white' : 'text-slate-700'}`}>
                            {message.content}
                          </p>
                        </div>
                      ) : (
                        message.content
                      )}
                    </div>
                  </div>
                ))}
                <div ref={chatEndRef} />
              </div>
            )}

            {/* Input Footer - Only show in chat mode */}
            {!showAgentMap && (
            <div className="border-t bg-white p-4">
              <div className="flex items-center gap-2 bg-slate-50 rounded-xl p-2">
                <input
                  type="text"
                  placeholder="Ask Xiao Ye anything..."
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                    onKeyDown={handleKeyPress}
                  className="flex-1 bg-transparent border-none outline-none text-sm text-slate-700 placeholder:text-slate-400 px-2"
                />
                  <Button 
                    size="icon" 
                    className="h-8 w-8 rounded-full" 
                    style={{ backgroundColor: '#4895ff' }}
                    onClick={handleSendMessage}
                  >
                  <Send className="h-4 w-4" />
                </Button>
              </div>
              <div className="flex items-center justify-center gap-4 mt-3">
                <button className="text-slate-400 transition-colors" style={{ color: '#4895ff' }}>
                  <Paperclip className="h-5 w-5" />
                </button>
                <button className="text-slate-400 transition-colors" style={{ color: '#4895ff' }}>
                  <Mic className="h-5 w-5" />
                </button>
                <button className="text-slate-400 transition-colors" style={{ color: '#4895ff' }}>
                  <Sparkles className="h-5 w-5" />
                </button>
              </div>
            </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      <style jsx>{`
        @keyframes rotate {
          from {
            transform: rotate(0deg);
          }
          to {
            transform: rotate(360deg);
          }
        }
      `}</style>
    </>
  )
}
