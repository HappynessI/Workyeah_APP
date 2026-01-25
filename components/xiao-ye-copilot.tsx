"use client"

import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { X, Settings, Paperclip, Mic, Sparkles, Send } from "lucide-react"
import { Button } from "@/components/ui/button"

export function XiaoYeCopilot() {
  const [isOpen, setIsOpen] = useState(false)
  const [inputValue, setInputValue] = useState("")
  const [showAnalyzing, setShowAnalyzing] = useState(false)
  const [showProgressReport, setShowProgressReport] = useState(false)
  const [showSOPMessage, setShowSOPMessage] = useState(false)

  useEffect(() => {
    if (isOpen) {
      setShowAnalyzing(true)
      setTimeout(() => {
        setShowAnalyzing(false)
        setShowProgressReport(true)
      }, 2500)
      setTimeout(() => {
        setShowSOPMessage(true)
      }, 3000)
    }
  }, [isOpen])

  return (
    <>
      {/* FAB - Floating Action Button */}
      <motion.button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-6 right-6 w-14 h-14 rounded-full shadow-2xl z-50 overflow-hidden group"
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        style={{
          background: "conic-gradient(from 0deg, #4895ff, #336df4, #1356f0, #4895ff)",
          animation: "rotate 8s linear infinite",
        }}
      >
        {/* Mascot Icon */}
        <div className="absolute inset-0 flex items-center justify-center">
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" className="text-white">
            <path
              d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm-2-6.5c-.55 0-1-.45-1-1s.45-1 1-1 1 .45 1 1-.45 1-1 1zm4 0c-.55 0-1-.45-1-1s.45-1 1-1 1 .45 1 1-.45 1-1 1zm-2 4c-2.33 0-4.31-1.46-5.11-3.5h10.22c-.8 2.04-2.78 3.5-5.11 3.5z"
              fill="currentColor"
            />
          </svg>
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
                  <div className="w-2 h-2 rounded-full animate-pulse" style={{ backgroundColor: '#4895ff' }} />
                  <h3 className="font-semibold text-slate-900">小耶 Copilot</h3>
                </div>
                <div className="flex items-center gap-2">
                  <Button variant="ghost" size="icon" className="h-8 w-8 text-slate-500 hover:text-slate-700">
                    <Settings className="h-4 w-4" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-8 w-8 text-slate-500 hover:text-slate-700"
                    onClick={() => setIsOpen(false)}
                  >
                    <X className="h-4 w-4" />
                  </Button>
                </div>
              </div>
              <p className="text-xs text-slate-500 mt-1">基于上下文的智能辅助</p>
            </div>

            {/* Chat History - Scrollable */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-slate-50">
              {/* AI Message 1 */}
              <div className="flex gap-2">
                <div className="flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center text-white text-sm font-bold" style={{ background: 'linear-gradient(to bottom right, #4895ff, #336df4)' }}>
                  耶
                </div>
                <div className="flex-1">
                  <div className="bg-white rounded-2xl rounded-tl-sm p-3 shadow-sm">
                    <p className="text-sm text-slate-700">
                      检测到队长上传了《近代史大作业.pdf》。我已为你提取了其中的
                      <span className="font-semibold">评分标准</span>
                      ，是否需要查看？
                    </p>
                  </div>
                  <div className="flex gap-2 mt-2">
                    <button className="px-3 py-1.5 text-xs rounded-full transition-colors" style={{ backgroundColor: '#e4edfc', color: '#336df4' }}>
                      查看评分标准
                    </button>
                    <button className="px-3 py-1.5 text-xs rounded-full transition-colors" style={{ backgroundColor: '#e4edfc', color: '#336df4' }}>
                      生成任务清单
                    </button>
                  </div>
                </div>
              </div>

              {/* User Message */}
              <div className="flex gap-2 justify-end">
                <div className="rounded-2xl rounded-tr-sm p-3 shadow-sm max-w-[80%]" style={{ backgroundColor: '#4895ff' }}>
                  <p className="text-sm text-white">不需要，帮我检查一下当前进度的风险点。</p>
                </div>
              </div>

              {showAnalyzing && (
                <div className="flex gap-2">
                  <div className="flex-shrink-0 w-8 h-8 rounded-full bg-gradient-to-br from-emerald-400 to-cyan-500 flex items-center justify-center text-white text-sm font-bold">
                    耶
                  </div>
                  <div className="flex-1">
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
                  </div>
                </div>
              )}

              {/* AI Message 2 - Progress Report with Member Details */}
              {showProgressReport && (
                <div className="flex gap-2">
                  <div className="flex-shrink-0 w-8 h-8 rounded-full bg-gradient-to-br from-emerald-400 to-cyan-500 flex items-center justify-center text-white text-sm font-bold">
                    耶
                  </div>
                  <div className="flex-1">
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
                </div>
              )}

              {showSOPMessage && (
                <div className="flex gap-2">
                  <div className="flex-shrink-0 w-8 h-8 rounded-full bg-gradient-to-br from-emerald-400 to-cyan-500 flex items-center justify-center text-white text-sm font-bold">
                    耶
                  </div>
                  <div className="flex-1">
                    <div className="bg-white rounded-2xl rounded-tl-sm p-3 shadow-sm space-y-3">
                      <p className="text-sm text-slate-700 font-medium">为你整理了当前任务的相关资料：</p>

                      {/* SOP Section */}
                      <div className="bg-blue-50 border border-blue-200 rounded-lg p-2.5">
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
                          <p className="text-xs font-semibold text-blue-800">标准作业流程 (SOP)</p>
                        </div>
                        <ul className="text-xs text-blue-700 space-y-1 pl-5 list-disc">
                          <li>查阅至少3篇一级文献</li>
                          <li>完成时代背景和社会环境分析</li>
                          <li>引用规范：使用APA格式</li>
                          <li>字数要求：1500-2000字</li>
                        </ul>
                      </div>

                      {/* Reference Materials Section */}
                      <div className="bg-purple-50 border border-purple-200 rounded-lg p-2.5">
                        <div className="flex items-center gap-1.5 mb-1.5">
                          <svg
                            className="w-3.5 h-3.5 text-purple-600"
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
                          <p className="text-xs font-semibold text-purple-800">推荐参考资料</p>
                        </div>
                        <ul className="text-xs text-purple-700 space-y-1">
                          <li className="flex items-start gap-1">
                            <span className="text-purple-400 mt-0.5">•</span>
                            <span>《辛亥革命史》- 章开沅（重点参考第2-4章）</span>
                          </li>
                          <li className="flex items-start gap-1">
                            <span className="text-purple-400 mt-0.5">•</span>
                            <span>一墨乾行已上传的「主要事件」初稿</span>
                          </li>
                          <li className="flex items-start gap-1">
                            <span className="text-purple-400 mt-0.5">•</span>
                            <span>课件：第五讲 - 清末政治格局</span>
                          </li>
                        </ul>
                      </div>

                      {/* Q&A Section */}
                      <div className="bg-emerald-50 border border-emerald-200 rounded-lg p-2.5">
                        <div className="flex items-center gap-1.5 mb-1.5">
                          <svg
                            className="w-3.5 h-3.5 text-emerald-600"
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
                          <p className="text-xs font-semibold text-emerald-800">常见问题</p>
                        </div>
                        <div className="text-xs text-emerald-700 space-y-1.5">
                          <div>
                            <p className="font-medium">Q: 背景分析需要包含哪些方面？</p>
                            <p className="text-emerald-600 mt-0.5">A: 国内外政治环境、经济状况、思想文化背景</p>
                          </div>
                          <div>
                            <p className="font-medium">Q: 如何避免与「主要事件」重复？</p>
                            <p className="text-emerald-600 mt-0.5">A: 重点分析「为什么发生」而非「发生了什么」</p>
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
                </div>
              )}
            </div>

            {/* Input Footer */}
            <div className="border-t bg-white p-4">
              <div className="flex items-center gap-2 bg-slate-50 rounded-xl p-2">
                <input
                  type="text"
                  placeholder="Ask Xiao Ye anything..."
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  className="flex-1 bg-transparent border-none outline-none text-sm text-slate-700 placeholder:text-slate-400 px-2"
                />
                <Button size="icon" className="h-8 w-8 rounded-full" style={{ backgroundColor: '#4895ff' }}>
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
