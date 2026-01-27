"use client"

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Sparkles, Paperclip, Mic, Send, Users2, FileText } from "lucide-react"
import { useState, useEffect, useRef } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { TerminologyTooltip } from "@/components/ui/terminology-tooltip"

type Message = {
  id: string
  type: "system" | "user" | "ai" | "me"
  sender?: string
  time?: string
  content: string
  avatar?: string
  fileAttachment?: { name: string; size: string }
  hasTerms?: boolean
  triggerRightPanel?: boolean // 新增属性
}

const DEMO_SCRIPT: Message[] = [
  {
    id: "1",
    type: "system",
    content: "小耶 已创建群组 · 11月5日 14:00",
  },
  {
    id: "2",
    type: "user",
    sender: "古德奈特（队长）",
    avatar: "古",
    time: "下午2:15",
    content:
      "大家好！咱们这次近代史论文的选题定为“辛亥革命的历史影响与现代启示”。老师已经发了作业要求和评分标准，我上传到群里了，大家先看看。",
    fileAttachment: { name: "辛亥革命论文任务要求.pdf", size: "156 KB" },
  },
  {
    id: "2b",
    type: "user",
    sender: "古德奈特（队长）",
    avatar: "古",
    time: "下午2:15",
    content: "",
    fileAttachment: { name: "历史论文评分标准2024.pdf", size: "245 KB" },
  },
  {
    id: "3-ai",
    type: "ai",
    sender: "小耶",
    time: "下午2:16",
    content:
      "已解析完成！这是一篇关于辛亥革命的历史论文，要求包括：背景分析、主要事件、历史影响三个部分。我已经为你们生成了初步的工作分解结构，可以在任务树中查看。",
    triggerRightPanel: true, // 触发右侧面板显示
  },
  {
    id: "4",
    type: "user",
    sender: "萧祷",
    avatar: "萧",
    time: "下午2:17",
    content: "好的。第一部分需要引用大量一级文献，做好史料考证。我先去图书馆找些档案资料。",
    hasTerms: true,
  },
  {
    id: "5",
    type: "user",
    sender: "一墨乾行",
    avatar: "一",
    time: "下午2:18",
    content: "明白。我负责梳理时代背景和历史分期，这样能更清晰地分析辛亥革命的前因后果。",
    hasTerms: true,
  },
  // Phase 2 暂停点
  { id: "pause", type: "system", content: "" },
  // Phase 3: 用户输入后，显示成员上传文件
  {
    id: "6",
    type: "user",
    sender: "萧祷",
    avatar: "萧",
    time: "下午2:21",
    content: "我整理了一些参考资料的读书笔记，上传给大家参考。",
    fileAttachment: { name: "辛亥革命研究笔记.md", size: "28 KB" },
  },
  {
    id: "6-ai",
    type: "ai",
    sender: "小耶",
    time: "下午2:21",
    content: "已解析萧祷的研究笔记。笔记中详细记录了革命前夕的社会矛盾和清末新政的局限性，对背景分析部分很有帮助。",
  },
  {
    id: "7",
    type: "user",
    sender: "一墨乾行",
    avatar: "一",
    time: "下午2:23",
    content: "我找到了一些历史档案的扫描件，可以作为一级文献引用。",
    fileAttachment: { name: "清末民初档案选编.pdf", size: "3.2 MB" },
  },
  {
    id: "7-ai",
    type: "ai",
    sender: "小耶",
    time: "下午2:23",
    content: "已解析档案资料。发现多份关于革命团体活动的原始记录和报刊文章，可以作为核心史料支撑论文论点。",
  },
]

interface DemoChatColumnProps {
  onShowRightPanel: () => void
}

export function DemoChatColumn({ onShowRightPanel }: DemoChatColumnProps) {
  const [displayedMessages, setDisplayedMessages] = useState<Message[]>([])
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isPaused, setIsPaused] = useState(false)
  const [userInput, setUserInput] = useState("")
  const [isThinking, setIsThinking] = useState(false)
  const [continueAfterInput, setContinueAfterInput] = useState(false) // 跟踪是否应该继续播放
  const messagesEndRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    if (currentIndex >= DEMO_SCRIPT.length || (isPaused && !continueAfterInput)) return

    const currentMessage = DEMO_SCRIPT[currentIndex]

    if (currentMessage.id === "pause") {
      setIsPaused(true)
      setContinueAfterInput(false)
      setTimeout(() => inputRef.current?.focus(), 100)
      return
    }

    const isAIMessage = currentMessage.type === "ai"
    const delay = currentMessage.type === "system" ? 800 : isAIMessage ? 0 : 1500

    if (isAIMessage) {
      setIsThinking(true)
      const thinkingTimer = setTimeout(() => {
        setIsThinking(false)
        setTimeout(() => {
          setDisplayedMessages((prev) => [...prev, currentMessage])

          if (currentMessage.triggerRightPanel) {
            setTimeout(() => {
              onShowRightPanel()
            }, 500)
          }

          setCurrentIndex((prev) => prev + 1)
        }, 200)
      }, 2000)

      return () => clearTimeout(thinkingTimer)
    } else {
      const timer = setTimeout(() => {
        setDisplayedMessages((prev) => [...prev, currentMessage])
        setCurrentIndex((prev) => prev + 1)
      }, delay)

      return () => clearTimeout(timer)
    }
  }, [currentIndex, isPaused, continueAfterInput, onShowRightPanel])

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }, [displayedMessages, isThinking])

  const handleSendMessage = () => {
    if (!userInput.trim() || !isPaused) return

    const userMessage: Message = {
      id: `user-${Date.now()}`,
      type: "me",
      time: "下午2:20",
      content: userInput,
    }
    setDisplayedMessages((prev) => [...prev, userMessage])
    setUserInput("")
    setIsPaused(false)

    setContinueAfterInput(true)
    setCurrentIndex((prev) => prev + 1)
  }

  return (
    <div className="flex w-[45%] flex-col border-r border-slate-200 bg-slate-50">
      <div className="flex h-16 items-center justify-between border-b border-slate-200 bg-white px-6">
        <div>
          <h2 className="text-lg font-semibold text-slate-900">近代史汇报</h2>
          <p className="text-sm text-slate-500">3名成员 · 协作中</p>
        </div>
        <Popover>
          <PopoverTrigger asChild>
            <Button variant="ghost" size="sm" className="gap-2">
              <Users2 className="h-4 w-4" />
              成员
            </Button>
          </PopoverTrigger>
          <PopoverContent align="end" className="w-80">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="font-semibold">群组成员 (3)</h3>
              </div>
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <Avatar className="h-8 w-8">
                    <AvatarImage src="/gdnt.jpg" />
                    <AvatarFallback className="bg-emerald-600 text-white">古</AvatarFallback>
                  </Avatar>
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-medium">古德奈特</span>
                      <Badge variant="secondary" className="text-xs">
                        队长
                      </Badge>
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Avatar className="h-8 w-8">
                    <AvatarImage src="/xd.jpg" />
                    <AvatarFallback className="bg-blue-600 text-white">萧</AvatarFallback>
                  </Avatar>
                  <div className="flex-1">
                    <span className="text-sm font-medium">萧祷</span>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Avatar className="h-8 w-8">
                    <AvatarImage src="/ymqx.jpg" />
                    <AvatarFallback className="bg-purple-600 text-white">一</AvatarFallback>
                  </Avatar>
                  <div className="flex-1">
                    <span className="text-sm font-medium">一墨乾行</span>
                  </div>
                </div>
              </div>
            </div>
          </PopoverContent>
        </Popover>
      </div>

      <div className="flex-1 overflow-y-auto p-6 space-y-4">
        <AnimatePresence>
          {displayedMessages.map((message) => (
            <motion.div
              key={message.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
            >
              {message.type === "system" && (
                <div className="flex justify-center">
                  <div className="rounded-full bg-slate-100 px-3 py-1 text-xs text-slate-500">{message.content}</div>
                </div>
              )}

              {message.type === "user" && (
                <div className="flex gap-3">
                  <Avatar className="h-8 w-8 flex-shrink-0">
                    <AvatarFallback className="bg-blue-600 text-xs text-white">{message.avatar}</AvatarFallback>
                  </Avatar>
                  <div className="flex-1 max-w-[70%]">
                    <div className="mb-1 flex items-baseline gap-2">
                      <span className="text-sm font-medium text-slate-900">{message.sender}</span>
                      <span className="text-xs text-slate-500">{message.time}</span>
                    </div>
                    {message.content && (
                      <div className="rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm text-slate-700 shadow-sm">
                        {message.hasTerms ? (
                          <>
                            {message.id === "4" && (
                              <>
                                好的。第一部分需要引用大量
                                <TerminologyTooltip term="一级文献" />
                                ，做好
                                <TerminologyTooltip term="史料考证" />
                                。我先去图书馆找些档案资料。
                              </>
                            )}
                            {message.id === "5" && (
                              <>
                                明白。我负责梳理
                                <TerminologyTooltip term="时代背景" />和
                                <TerminologyTooltip term="历史分期" />
                                ，这样能更清晰地分析辛亥革命的前因后果。
                              </>
                            )}
                          </>
                        ) : (
                          message.content
                        )}
                      </div>
                    )}
                    {message.fileAttachment && (
                      <div className="mt-2 rounded-lg border border-slate-200 bg-slate-50 p-3 hover:bg-slate-100 transition-colors cursor-pointer">
                        <div className="flex items-center gap-3">
                          <FileText className="h-8 w-8 flex-shrink-0 text-slate-900" />
                          <div className="flex-1 min-w-0">
                            <p className="text-sm font-medium text-slate-900 truncate">{message.fileAttachment.name}</p>
                            <p className="text-xs text-slate-500">{message.fileAttachment.size}</p>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              )}

              {message.type === "ai" && (
                <div className="flex gap-3">
                  <Avatar className="h-8 w-8 flex-shrink-0 border-2 border-purple-200 bg-gradient-to-br from-purple-100 to-purple-50">
                    <div className="flex h-full w-full items-center justify-center">
                      <Sparkles className="h-4 w-4 text-purple-600" />
                    </div>
                  </Avatar>
                  <div className="flex-1 max-w-[70%]">
                    <div className="mb-1 flex items-baseline gap-2">
                      <span className="text-sm font-medium text-purple-700">{message.sender}</span>
                      <Badge variant="outline" className="border-purple-200 text-[10px] text-purple-600">
                        AI助手
                      </Badge>
                      <span className="text-xs text-slate-500">{message.time}</span>
                    </div>
                    <div className="rounded-lg bg-purple-50 border border-purple-200 px-4 py-2.5 text-sm text-purple-900">
                      {message.content}
                    </div>
                  </div>
                </div>
              )}

              {message.type === "me" && (
                <div className="flex justify-end gap-3">
                  <div className="flex-1 max-w-[70%] flex flex-col items-end">
                    <div className="mb-1 flex items-baseline gap-2">
                      <span className="text-xs text-slate-500">{message.time}</span>
                      <span className="text-sm font-medium text-slate-900">我</span>
                    </div>
                    <div className="rounded-lg bg-emerald-500 px-4 py-2.5 text-sm text-white shadow-sm">
                      {message.content}
                    </div>
                  </div>
                  <Avatar className="h-8 w-8 flex-shrink-0">
                    <AvatarFallback className="bg-emerald-600 text-xs text-white">我</AvatarFallback>
                  </Avatar>
                </div>
              )}
            </motion.div>
          ))}

          {isThinking && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
              className="flex gap-3"
            >
              <Avatar className="h-8 w-8 flex-shrink-0 border-2 border-purple-200 bg-gradient-to-br from-purple-100 to-purple-50">
                <div className="flex h-full w-full items-center justify-center">
                  <Sparkles className="h-4 w-4 text-purple-600" />
                </div>
              </Avatar>
              <div className="flex-1 max-w-[70%]">
                <div className="mb-1 flex items-baseline gap-2">
                  <span className="text-sm font-medium text-purple-700">小耶</span>
                  <Badge variant="outline" className="border-purple-200 text-[10px] text-purple-600">
                    AI助手
                  </Badge>
                </div>
                <div className="rounded-lg bg-purple-50 border border-purple-200 px-4 py-2.5">
                  <div className="flex items-center gap-2">
                    <motion.div
                      className="h-2 w-2 rounded-full bg-purple-500"
                      animate={{ scale: [1, 1.2, 1], opacity: [1, 0.5, 1] }}
                      transition={{ repeat: Number.POSITIVE_INFINITY, duration: 1, delay: 0 }}
                    />
                    <motion.div
                      className="h-2 w-2 rounded-full bg-purple-500"
                      animate={{ scale: [1, 1.2, 1], opacity: [1, 0.5, 1] }}
                      transition={{ repeat: Number.POSITIVE_INFINITY, duration: 1, delay: 0.2 }}
                    />
                    <motion.div
                      className="h-2 w-2 rounded-full bg-purple-500"
                      animate={{ scale: [1, 1.2, 1], opacity: [1, 0.5, 1] }}
                      transition={{ repeat: Number.POSITIVE_INFINITY, duration: 1, delay: 0.4 }}
                    />
                    <span className="text-xs text-purple-600 ml-1">正在思考...</span>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <div ref={messagesEndRef} />
      </div>

      <div className="border-t border-slate-200 p-4">
        <motion.div
          animate={isPaused ? { scale: [1, 1.02, 1] } : {}}
          transition={{ repeat: Number.POSITIVE_INFINITY, duration: 1.5 }}
          className="flex items-center gap-3 rounded-lg border border-slate-300 bg-white px-4 py-3 focus-within:border-emerald-500 focus-within:ring-2 focus-within:ring-emerald-100"
        >
          <button className="text-slate-400 transition-colors hover:text-emerald-600">
            <Paperclip className="h-5 w-5" />
          </button>
          <input
            ref={inputRef}
            type="text"
            value={userInput}
            onChange={(e) => setUserInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSendMessage()}
            placeholder={isPaused ? "输入你的消息继续演示..." : "自动演示中，请稍候..."}
            disabled={!isPaused}
            className="flex-1 bg-transparent text-sm text-slate-900 placeholder:text-slate-500 focus:outline-none disabled:opacity-50"
          />
          <button className="text-slate-400 transition-colors hover:text-emerald-600">
            <Mic className="h-5 w-5" />
          </button>
          <motion.button
            onClick={handleSendMessage}
            disabled={!isPaused || !userInput.trim()}
            animate={isPaused && userInput.trim() ? { scale: [1, 1.15, 1] } : {}}
            transition={{ repeat: Number.POSITIVE_INFINITY, duration: 1.2 }}
            className="rounded-md bg-emerald-600 p-2 text-white transition-colors hover:bg-emerald-700 disabled:opacity-40 disabled:cursor-not-allowed"
          >
            <Send className="h-4 w-4" />
          </motion.button>
        </motion.div>
      </div>
    </div>
  )
}
