"use client"

import type React from "react"

import { useState, useEffect, useRef } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Send, FileText, Sparkles, Menu, CheckCircle2, Clock } from "lucide-react"
import { Button } from "@/components/ui/button"

const TermHighlight = ({ term, tooltip }: { term: string; tooltip: string }) => {
  const [showTooltip, setShowTooltip] = useState(false)

  return (
    <span className="relative">
      <span
        className="border-b border-dashed border-gray-400 cursor-help"
        onMouseEnter={() => setShowTooltip(true)}
        onMouseLeave={() => setShowTooltip(false)}
      >
        {term}
      </span>
      {showTooltip && (
        <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-3 py-2 bg-gray-900 text-white text-sm rounded-lg whitespace-nowrap z-50 shadow-xl">
          {tooltip}
          <div className="absolute top-full left-1/2 -translate-x-1/2 -mt-1 border-4 border-transparent border-t-gray-900" />
        </div>
      )}
    </span>
  )
}

const FileCard = ({ fileName, size }: { fileName: string; size: string }) => {
  return (
    <div className="flex items-center gap-3 bg-white border border-gray-200 rounded-lg p-3 shadow-sm hover:shadow-md transition-shadow max-w-xs">
      <FileText className="h-8 w-8 text-gray-700 flex-shrink-0" />
      <div className="flex-1 min-w-0">
        <p className="text-sm font-medium text-gray-900 truncate">{fileName}</p>
        <p className="text-xs text-gray-500">{size}</p>
      </div>
    </div>
  )
}

const ThinkingLoader = () => {
  return (
    <div className="relative w-8 h-8">
      <div
        className="absolute inset-0 rounded-full bg-gradient-conic from-emerald-500 via-blue-500 to-purple-500 animate-spin"
        style={{ animationDuration: "2s" }}
      />
      <div className="absolute inset-1 rounded-full bg-white" />
    </div>
  )
}

type Message = {
  id: string
  sender: string
  content: React.ReactNode
  avatar: string
  time: string
  align: "left" | "right"
  hasFile?: boolean
  fileName?: string
  fileSize?: string
  isAI?: boolean
  isThinking?: boolean
}

export function CinematicDemo() {
  const [messages, setMessages] = useState<Message[]>([])
  const [userInput, setUserInput] = useState("")
  const [phase, setPhase] = useState<"auto" | "waiting" | "ai-magic">("auto")
  const [showRightPanel, setShowRightPanel] = useState(false)
  const [activeTab, setActiveTab] = useState<"tasks" | "assets">("tasks")
  const [syncedFiles, setSyncedFiles] = useState<Array<{ name: string; size: string }>>([])
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    if (phase !== "auto") return

    const timeline = [
      {
        delay: 1000,
        action: () => {
          setMessages([
            {
              id: "1",
              sender: "队长",
              content: "大家看下，这是老师发的评分细则。",
              avatar: "🎓",
              time: "10:15",
              align: "left" as const,
              hasFile: true,
              fileName: "History_Rubric_2024.pdf",
              fileSize: "2.3 MB",
            },
          ])
          // Sync file to assets
          setSyncedFiles([{ name: "History_Rubric_2024.pdf", size: "2.3 MB" }])
        },
      },
      {
        delay: 2500,
        action: () => {
          setMessages((prev) => [
            ...prev,
            {
              id: "2",
              sender: "萧祷",
              content: (
                <>
                  收到。第一部分需要引用大量
                  <TermHighlight
                    term="一级文献"
                    tooltip="小耶科普：指原始的、第一手的历史资料，如档案、日记、信件等。"
                  />
                  ，大家注意一下。
                </>
              ),
              avatar: "👤",
              time: "10:16",
              align: "left" as const,
            },
          ])
        },
      },
      {
        delay: 3000,
        action: () => {
          setPhase("waiting")
          setTimeout(() => inputRef.current?.focus(), 100)
        },
      },
    ]

    timeline.forEach(({ delay, action }) => {
      setTimeout(action, delay)
    })
  }, [phase])

  const handleSendMessage = () => {
    if (!userInput.trim() || phase !== "waiting") return

    setMessages((prev) => [
      ...prev,
      {
        id: `user-${Date.now()}`,
        sender: "我",
        content: userInput,
        avatar: "👨",
        time: "10:17",
        align: "right" as const,
      },
    ])
    setUserInput("")
    setPhase("ai-magic")
  }

  useEffect(() => {
    if (phase !== "ai-magic") return

    const aiSequence = [
      {
        delay: 500,
        action: () => {
          setMessages((prev) => [
            ...prev,
            {
              id: "ai-thinking",
              sender: "小耶",
              content: "小耶正在深度解析上下文与文件...",
              avatar: "🤖",
              time: "10:17",
              align: "left" as const,
              isAI: true,
              isThinking: true,
            },
          ])
        },
      },
      {
        delay: 3000,
        action: () => {
          setMessages((prev) =>
            prev.map((m) =>
              m.id === "ai-thinking"
                ? { ...m, content: "解析完成！已生成任务树，相关文件已归档至右侧资产库。", isThinking: false }
                : m,
            ),
          )
        },
      },
      {
        delay: 3500,
        action: () => {
          setShowRightPanel(true)
        },
      },
    ]

    aiSequence.forEach(({ delay, action }) => {
      setTimeout(action, delay)
    })
  }, [phase])

  return (
    <div className="flex h-screen bg-gray-50">
      {/* Left Sidebar */}
      <div className="w-16 bg-white border-r border-gray-200 flex flex-col items-center py-4 gap-4">
        <Button variant="ghost" size="icon" className="rounded-xl">
          <Menu className="h-5 w-5" />
        </Button>
        <div className="flex-1 flex flex-col gap-3">
          <div className="w-10 h-10 bg-emerald-500 rounded-xl flex items-center justify-center text-white font-bold shadow-lg">
            📚
          </div>
          <div className="w-10 h-10 bg-gray-100 rounded-xl flex items-center justify-center">💼</div>
          <div className="w-10 h-10 bg-gray-100 rounded-xl flex items-center justify-center">🏥</div>
        </div>
      </div>

      {/* Middle Column - Chat */}
      <div className="flex-1 flex flex-col">
        {/* Chat Header */}
        <div className="h-16 bg-white border-b border-gray-200 flex items-center px-6">
          <h2 className="text-lg font-semibold text-gray-900">近代史汇报</h2>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-6 space-y-4">
          <AnimatePresence initial={false}>
            {messages.map((message) => (
              <motion.div
                key={message.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
                className={`flex gap-3 ${message.align === "right" ? "flex-row-reverse" : ""}`}
              >
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-emerald-400 to-emerald-600 flex items-center justify-center text-white flex-shrink-0">
                  {message.avatar}
                </div>
                <div className={`flex flex-col gap-1 max-w-xl ${message.align === "right" ? "items-end" : ""}`}>
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <span className="font-medium">{message.sender}</span>
                    <span>{message.time}</span>
                  </div>
                  <div
                    className={`px-4 py-2 rounded-2xl ${
                      message.align === "right"
                        ? "bg-emerald-500 text-white"
                        : message.isAI
                          ? "bg-gradient-to-r from-purple-50 to-emerald-50 border border-emerald-200"
                          : "bg-white border border-gray-200"
                    }`}
                  >
                    {message.isThinking && (
                      <div className="flex items-center gap-3">
                        <ThinkingLoader />
                        <span>{message.content}</span>
                      </div>
                    )}
                    {!message.isThinking && <div className="text-sm leading-relaxed">{message.content}</div>}
                  </div>
                  {message.hasFile && (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: 0.2 }}
                    >
                      <FileCard fileName={message.fileName!} size={message.fileSize!} />
                    </motion.div>
                  )}
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Input */}
        <div className="p-4 bg-white border-t border-gray-200">
          <div className="flex gap-3">
            <input
              ref={inputRef}
              type="text"
              value={userInput}
              onChange={(e) => setUserInput(e.target.value)}
              onKeyPress={(e) => e.key === "Enter" && handleSendMessage()}
              placeholder={phase === "waiting" ? "输入你的消息..." : ""}
              disabled={phase !== "waiting"}
              className="flex-1 px-4 py-2 border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-emerald-500 disabled:bg-gray-100"
            />
            <Button
              onClick={handleSendMessage}
              disabled={phase !== "waiting" || !userInput.trim()}
              className={`rounded-full px-6 bg-emerald-500 hover:bg-emerald-600 ${
                phase === "waiting" && userInput.trim() ? "animate-pulse" : ""
              }`}
            >
              <Send className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>

      {/* Right Panel */}
      <AnimatePresence>
        {showRightPanel && (
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className="w-96 bg-white border-l border-gray-200 flex flex-col"
          >
            {/* Tabs */}
            <div className="h-16 border-b border-gray-200 flex items-center px-4 gap-2">
              <button
                onClick={() => setActiveTab("tasks")}
                className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                  activeTab === "tasks" ? "bg-emerald-500 text-white" : "text-gray-600 hover:bg-gray-100"
                }`}
              >
                任务树
              </button>
              <button
                onClick={() => setActiveTab("assets")}
                className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                  activeTab === "assets" ? "bg-emerald-500 text-white" : "text-gray-600 hover:bg-gray-100"
                }`}
              >
                资产
              </button>
            </div>

            {/* Content */}
            <div className="flex-1 overflow-y-auto p-4">
              {activeTab === "tasks" && (
                <div className="space-y-3">
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="p-3 bg-emerald-50 border border-emerald-200 rounded-lg"
                  >
                    <div className="flex items-center gap-2 mb-2">
                      <Clock className="h-4 w-4 text-emerald-600" />
                      <span className="font-medium text-emerald-900">1. 史料搜集</span>
                    </div>
                    <p className="text-sm text-emerald-700">进行中</p>
                  </motion.div>
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 }}
                    className="p-3 bg-gray-50 border border-gray-200 rounded-lg"
                  >
                    <div className="flex items-center gap-2 mb-2">
                      <CheckCircle2 className="h-4 w-4 text-gray-400" />
                      <span className="font-medium text-gray-900">2. 观点提炼</span>
                    </div>
                    <p className="text-sm text-gray-500">待开始</p>
                  </motion.div>
                </div>
              )}

              {activeTab === "assets" && (
                <div className="space-y-3">
                  {syncedFiles.map((file, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.1 }}
                    >
                      <FileCard fileName={file.name} size={file.size} />
                    </motion.div>
                  ))}
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Copilot */}
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 5, type: "spring" }}
        className="fixed bottom-6 right-6"
      >
        <div className="relative">
          <Button
            size="icon"
            className="w-14 h-14 rounded-full bg-gradient-to-br from-emerald-500 to-emerald-600 shadow-xl hover:shadow-2xl"
          >
            <Sparkles className="h-6 w-6 text-white" />
          </Button>
          {showRightPanel && <div className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full animate-pulse" />}
        </div>
      </motion.div>
    </div>
  )
}
