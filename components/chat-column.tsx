"use client"

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Dialog, DialogContent, DialogTitle, DialogDescription } from "@/components/ui/dialog"
import { Sparkles, Users2, Pencil, FileText, ImageIcon, Sheet, Palette, Video, Archive, Paperclip, Send, Settings, Share2, UserPlus, Languages, Copy, Link, Mail, QrCode } from "lucide-react"
import type { Scenario } from "@/app/page"
import { useState, useRef, useEffect } from "react"
import { TerminologyTooltip } from "@/components/ui/terminology-tooltip"

interface ChatMessage {
  id: string
  sender: string
  content: string
  time: string
  avatar?: string
  initials: string
  color: string
}

export function ChatColumn({ scenario }: { scenario: Scenario }) {
  const [memberMenuOpen, setMemberMenuOpen] = useState(false)
  const [isEditingName, setIsEditingName] = useState(false)
  const [groupName, setGroupName] = useState("")
  const [userMessages, setUserMessages] = useState<ChatMessage[]>([])
  const [messageInput, setMessageInput] = useState("")
  const [showInviteModal, setShowInviteModal] = useState(false)
  const [showShareModal, setShowShareModal] = useState(false)
  const [showTranslationModal, setShowTranslationModal] = useState(false)
  const [inviteType, setInviteType] = useState<"community" | "friend">("community")
  const inputRef = useRef<HTMLInputElement>(null)
  const textareaRef = useRef<HTMLTextAreaElement>(null)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (isEditingName && inputRef.current) {
      inputRef.current.focus()
      inputRef.current.select()
    }
  }, [isEditingName])

  useEffect(() => {
    // 滚动到底部
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }, [userMessages])

  const getProjectInfo = () => {
    if (scenario === "history") {
      return {
        name: "近代史报告项目组",
        status: "进行中",
        memberCount: 4,
        leader: "萧祷",
        members: [
          { name: "萧祷", initials: "萧", role: "队长", avatar: "/xd.jpg", persona: "新手型", workload: 65, color: "blue" },
          { name: "古德奈特", initials: "古", avatar: "/gdnt.jpg", persona: "专家型", workload: 30, color: "emerald" },
          { name: "一墨乾行", initials: "一", avatar: "/ymqx.jpg", persona: "协作型", workload: 55, color: "purple" },
        ],
      }
    } else if (scenario === "business") {
      return {
        name: "营销分析项目组",
        status: "正常",
        memberCount: 4,
        leader: "一墨乾行",
        members: [
          { name: "一墨乾行", initials: "一", role: "队长", avatar: "/ymqx.jpg", persona: "视觉型", workload: 50, color: "purple" },
          { name: "古德奈特", initials: "古", avatar: "/gdnt.jpg", persona: "专家型", workload: 40, color: "emerald" },
          { name: "萧祷", initials: "萧", avatar: "/xd.jpg", persona: "数据型", workload: 75, color: "blue" },
        ],
      }
    } else {
      return {
        name: "智慧养老 App 项目组",
        status: "正常",
        memberCount: 5,
        leader: "古德奈特",
        members: [
          { name: "古德奈特", initials: "古", role: "队长", avatar: "/gdnt.jpg", persona: "专家型", workload: 30, color: "emerald" },
          { name: "萧祷", initials: "萧", avatar: "/xd.jpg", persona: "新手型", workload: 35, color: "blue" },
          { name: "一墨乾行", initials: "一", avatar: "/ymqx.jpg", persona: "视觉型", workload: 85, color: "purple" },
        ],
      }
    }
  }

  const projectInfo = getProjectInfo()
  
  // Initialize group name from project info
  useEffect(() => {
      setGroupName(projectInfo.name)
  }, [projectInfo.name])

  const handleSendMessage = () => {
    if (!messageInput.trim()) return

    const now = new Date()
    const timeString = `${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}`

    // 古德奈特始终是当前用户（发送消息的人）
    const newMessage: ChatMessage = {
      id: Date.now().toString(),
      sender: "古德奈特",
      content: messageInput,
      time: timeString,
      avatar: "/gdnt.jpg",
      initials: "古",
      color: "emerald"
    }

    setUserMessages(prev => [...prev, newMessage])
    setMessageInput("")
    
    // 重置textarea高度
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto'
    }
  }

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSendMessage()
    }
  }

  return (
    <div className="flex h-full w-full flex-col">
      <div className="flex h-16 items-center justify-between border-b border-slate-200 px-6">
        <div className="flex items-center gap-3">
          <Avatar className="h-10 w-10 border-2 border-blue-400">
            <AvatarFallback className="bg-white text-blue-500 text-sm font-medium">
              {(groupName || projectInfo.name).slice(0, 2)}
            </AvatarFallback>
          </Avatar>
          <h2 className="text-lg font-semibold text-slate-900">{groupName || projectInfo.name}</h2>
          <div className="flex items-center gap-1 text-slate-500">
            <Users2 className="h-4 w-4" />
            <span className="text-sm">{projectInfo.memberCount}</span>
          </div>
        </div>

        <Popover open={memberMenuOpen} onOpenChange={setMemberMenuOpen}>
          <PopoverTrigger asChild>
            <Button variant="ghost" size="sm" className="h-9 w-9 p-0 hover:bg-slate-100">
              <Settings className="h-5 w-5 text-slate-600" />
            </Button>
          </PopoverTrigger>
          <PopoverContent className="w-80 p-0" align="end">
            {/* 群组信息 */}
            <div className="border-b border-slate-200 p-4">
              <div className="flex items-center justify-between">
                <div>
                  <div className="flex items-center gap-2">
                    {isEditingName ? (
                      <input
                        ref={inputRef}
                        type="text"
                        value={groupName}
                        onChange={(e) => setGroupName(e.target.value)}
                        onBlur={() => setIsEditingName(false)}
                        onKeyDown={(e) => {
                          if (e.key === "Enter") {
                            setIsEditingName(false)
                          }
                        }}
                        className="font-semibold text-slate-900 bg-transparent border-b border-slate-300 focus:border-blue-500 focus:outline-none"
                      />
                    ) : (
                      <h3 className="font-semibold text-slate-900">{groupName || projectInfo.name}</h3>
                    )}
                    <Button 
                      variant="ghost" 
                      size="sm" 
                      className="h-6 w-6 p-0"
                      onClick={() => setIsEditingName(true)}
                    >
                      <Pencil className="h-3 w-3 text-slate-400" />
                    </Button>
                  </div>
                  <p className="text-sm text-slate-500">#88291</p>
                </div>
              </div>
            </div>

            <div className="p-2">
              <p className="mb-2 px-2 text-sm font-medium text-slate-500">团队成员</p>

              {projectInfo.members.map((member, index) => (
                <div key={index} className="flex items-center gap-3 rounded-lg p-2 hover:bg-slate-50">
                  <Avatar className="h-10 w-10">
                    {member.avatar && <AvatarImage src={member.avatar} />}
                    <AvatarFallback className="bg-blue-600 text-white">{member.initials}</AvatarFallback>
                  </Avatar>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="text-base font-medium text-slate-900">
                        {member.name} {member.role ? `(${member.role})` : ""}
                      </span>
                      <Badge
                        variant="outline"
                        className="text-xs border-slate-300 text-black"
                      >
                        {member.persona}
                      </Badge>
                    </div>
                    {/* 工作量条 */}
                    <div className="mt-1 flex items-center gap-2">
                      <div className="h-1.5 w-24 rounded-full bg-slate-200">
                        <div
                          className={`h-full rounded-full ${
                            member.workload > 70
                              ? "bg-red-500"
                              : member.workload > 40
                                ? "bg-amber-500"
                                : "bg-emerald-500"
                          }`}
                          style={{ width: `${member.workload}%` }}
                        ></div>
                      </div>
                      <span className="text-sm text-slate-500">
                        工作量: {member.workload > 70 ? "高" : member.workload > 40 ? "中" : "低"}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* 操作按钮 */}
            <div className="border-t border-slate-200 p-2 space-y-1">
              {scenario === "default" && (
                <>
                  <Button
                    variant="ghost"
                    className="w-full justify-start text-base text-black hover:bg-slate-50"
                    onClick={() => {
                      setMemberMenuOpen(false)
                      setShowInviteModal(true)
                    }}
                  >
                    <UserPlus className="h-4 w-4 mr-2" />
                    邀请新成员
                  </Button>
                  <Button
                    variant="ghost"
                    className="w-full justify-start text-base text-black hover:bg-slate-50"
                    onClick={() => {
                      setMemberMenuOpen(false)
                      setShowShareModal(true)
                    }}
                  >
                    <Share2 className="h-4 w-4 mr-2" />
                    项目分享
                  </Button>
                </>
              )}
              <Button
                variant="ghost"
                className="w-full justify-start text-base text-black hover:bg-slate-50"
                onClick={() => {
                  setMemberMenuOpen(false)
                  setShowTranslationModal(true)
                }}
              >
                <Languages className="h-4 w-4 mr-2" />
                设置 AI 翻译偏好
              </Button>
              <Button variant="ghost" className="w-full justify-start text-base text-red-600 hover:bg-red-50">
                退出项目组
              </Button>
            </div>
          </PopoverContent>
        </Popover>
      </div>

      <div className="flex-1 overflow-y-auto p-6 space-y-4">
        {scenario === "history" ? (
          <>
            {/* 近代史场景聊天记录 */}
            <div className="flex justify-center">
              <div className="rounded-full bg-slate-100 px-3 py-1 text-sm text-slate-500">
                小耶 已创建群组 · 11月5日 14:00
              </div>
            </div>

            <div className="flex gap-3">
              <Avatar className="h-10 w-10 flex-shrink-0">
                <AvatarImage src="/xd.jpg" />
                <AvatarFallback className="bg-blue-600 text-white">成</AvatarFallback>
              </Avatar>
              <div className="max-w-[70%]">
                <div className="mb-1 flex items-baseline gap-2">
                  <span className="text-base font-medium text-slate-900">萧祷（队长）</span>
                  <span className="text-sm text-slate-500">下午2:15</span>
                </div>
                <div className="w-fit rounded-lg border border-slate-200 px-4 py-2.5 text-base text-black shadow-sm" style={{ backgroundColor: '#d1e3ff' }}>
                  我整理了一些课程资料，上传到任务文件区了。
                </div>
                <div className="mt-2 rounded-lg border border-slate-200 bg-slate-50 p-3 hover:bg-slate-100 transition-colors cursor-pointer">
                  <div className="flex items-center gap-3">
                    <FileText className="h-10 w-10 flex-shrink-0 text-slate-900" />
                    <div className="flex-1 min-w-0">
                      <p className="text-base font-medium text-slate-900 truncate">课程指南.pdf</p>
                      <p className="text-sm text-slate-500">1.2 MB</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex gap-3">
              <Avatar className="h-10 w-10 flex-shrink-0">
                <AvatarImage src="/littleyeah.png" />
                <AvatarFallback className="bg-blue-600 text-white">小</AvatarFallback>
              </Avatar>
              <div className="max-w-[70%]">
                <div className="mb-1 flex items-baseline gap-2">
                  <span className="text-base font-medium text-black">小耶</span>
                  <Badge variant="outline" className="border-slate-300 text-xs text-black">
                    AI助手
                  </Badge>
                  <span className="text-sm text-slate-500">下午2:16</span>
                </div>
                <div className="rounded-lg border border-purple-200 px-4 py-2.5 text-base text-black" style={{ backgroundColor: '#d1e3ff' }}>
                  已解析完成！这是一篇关于辛亥革命的历史论文，要求包括：背景分析、主要事件、历史影响三个部分。我已经为你们生成了初步的工作分解结构，可以在任务树中查看。
                </div>
              </div>
            </div>

            <div className="flex justify-end gap-3">
              <div className="flex flex-col items-end">
                <div className="mb-1 flex items-baseline gap-2">
                  <span className="text-sm text-slate-500">下午2:18</span>
                  <span className="text-base font-medium text-slate-900">古德奈特</span>
                </div>
                <div className="max-w-[70%] w-fit rounded-lg px-4 py-2.5 text-base text-black shadow-sm" style={{ backgroundColor: '#d1e3ff' }}>
                  太好了！那我负责背景部分，萧祷你负责主要事件？
                </div>
              </div>
              <Avatar className="h-10 w-10 flex-shrink-0">
                <AvatarImage src="/gdnt.jpg" />
                <AvatarFallback className="bg-blue-600 text-white">成</AvatarFallback>
              </Avatar>
            </div>

            <div className="flex gap-3">
              <Avatar className="h-10 w-10 flex-shrink-0">
                <AvatarImage src="/xd.jpg" />
                <AvatarFallback className="bg-blue-600 text-white">成</AvatarFallback>
              </Avatar>
              <div className="max-w-[70%]">
                <div className="mb-1 flex items-baseline gap-2">
                  <span className="text-base font-medium text-slate-900">萧祷（队长）</span>
                  <span className="text-sm text-slate-500">下午2:20</span>
                </div>
                <div className="w-fit rounded-lg border border-slate-200 px-4 py-2.5 text-base text-black shadow-sm" style={{ backgroundColor: '#d1e3ff' }}>
                  好的，没问题！我开始整理主要事件的时间线。
                </div>
              </div>
            </div>

            <div className="flex justify-center">
              <div className="rounded-full bg-slate-100 px-3 py-1 text-sm text-slate-500">11月8日 上午10:00</div>
            </div>

            <div className="flex gap-3">
              <Avatar className="h-10 w-10 flex-shrink-0">
                <AvatarImage src="/ymqx.jpg" />
                <AvatarFallback className="bg-blue-600 text-white">成</AvatarFallback>
              </Avatar>
              <div className="max-w-[70%]">
                <div className="mb-1 flex items-baseline gap-2">
                  <span className="text-base font-medium text-slate-900">一墨乾行</span>
                  <span className="text-sm text-slate-500">上午10:05</span>
                </div>
                <div className="w-fit rounded-lg border border-slate-200 px-4 py-2.5 text-base text-black shadow-sm" style={{ backgroundColor: '#d1e3ff' }}>
                  我找到一些历史资料的图片，已经上传到资产库了，可以用在报告里。
                </div>
                <div className="mt-2 rounded-lg border border-slate-200 bg-slate-50 p-3 hover:bg-slate-100 transition-colors cursor-pointer">
                  <div className="flex items-center gap-3">
                    <ImageIcon className="h-10 w-10 flex-shrink-0 text-slate-900" />
                    <div className="flex-1 min-w-0">
                      <p className="text-base font-medium text-slate-900 truncate">辛亥革命图片集.zip</p>
                      <p className="text-sm text-slate-500">8.5 MB</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex gap-3">
              <Avatar className="h-10 w-10 flex-shrink-0">
                <AvatarImage src="/littleyeah.png" />
                <AvatarFallback className="bg-blue-600 text-white">小</AvatarFallback>
              </Avatar>
              <div className="max-w-[70%]">
                <div className="mb-1 flex items-baseline gap-2">
                  <span className="text-base font-medium text-black">小耶</span>
                  <Badge variant="outline" className="border-slate-300 text-xs text-black">
                    AI助手
                  </Badge>
                  <span className="text-sm text-slate-500">上午10:06</span>
                </div>
                <div className="rounded-lg border border-purple-200 px-4 py-2.5 text-base text-black" style={{ backgroundColor: '#d1e3ff' }}>
                  很好！这些历史图片质量不错，我已经为它们添加了标注和说明，可以直接在报告预览中看到效果。
                </div>
              </div>
            </div>
          </>
        ) : scenario === "business" ? (
          <>
            {/* 营销分析场景聊天记录 */}
            <div className="flex justify-center">
              <div className="rounded-full bg-slate-100 px-3 py-1 text-sm text-slate-500">
                小耶 已创建群组 · 11月20日 09:00
              </div>
            </div>

            <div className="flex gap-3">
              <Avatar className="h-10 w-10 flex-shrink-0">
                <AvatarImage src="/xd.jpg" />
                <AvatarFallback className="bg-blue-600 text-white">成</AvatarFallback>
              </Avatar>
              <div className="max-w-[70%]">
                <div className="mb-1 flex items-baseline gap-2">
                  <span className="text-base font-medium text-slate-900">萧祷</span>
                  <span className="text-sm text-slate-500">上午9:30</span>
                </div>
                <div className="w-fit rounded-lg border border-slate-200 px-4 py-2.5 text-base text-black shadow-sm" style={{ backgroundColor: '#d1e3ff' }}>
                  我把Q3的财务数据Excel上传了，小耶帮忙分析一下吧！
                </div>
                <div className="mt-2 rounded-lg border border-slate-200 bg-slate-50 p-3 hover:bg-slate-100 transition-colors cursor-pointer">
                  <div className="flex items-center gap-3">
                    <Sheet className="h-10 w-10 flex-shrink-0 text-slate-900" />
                    <div className="flex-1 min-w-0">
                      <p className="text-base font-medium text-slate-900 truncate">财务数据分析.xlsx</p>
                      <p className="text-sm text-slate-500">245 KB</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex gap-3">
              <Avatar className="h-10 w-10 flex-shrink-0">
                <AvatarImage src="/littleyeah.png" />
                <AvatarFallback className="bg-blue-600 text-white">小</AvatarFallback>
              </Avatar>
              <div className="max-w-[70%]">
                <div className="mb-1 flex items-baseline gap-2">
                  <span className="text-base font-medium text-black">小耶</span>
                  <Badge variant="outline" className="border-slate-300 text-xs text-black">
                    AI助手
                  </Badge>
                  <span className="text-sm text-slate-500">上午9:31</span>
                </div>
                <div className="rounded-lg border border-purple-200 px-4 py-2.5 text-base text-black" style={{ backgroundColor: '#d1e3ff' }}>
                  数据已解析！我发现了几个关键洞察：Q3营收同比增长25%，但利润率下降了3个百分点。主要是因为营销成本上升。我已经生成了SWOT分析，可以在仪表盘中查看。
                </div>
              </div>
            </div>

            <div className="flex justify-end gap-3">
              <div className="flex flex-col items-end">
                <div className="mb-1 flex items-baseline gap-2">
                  <span className="text-sm text-slate-500">上午9:35</span>
                  <span className="text-base font-medium text-slate-900">古德奈特</span>
                </div>
                <div className="w-fit max-w-[70%] rounded-lg px-4 py-2.5 text-base text-black shadow-sm" style={{ backgroundColor: '#d1e3ff' }}>
                  这个洞察很有价值！看来我们需要优化营销ROI。一墨乾行，你能做一个数据可视化的PPT吗？
                </div>
              </div>
              <Avatar className="h-10 w-10 flex-shrink-0">
                <AvatarImage src="/gdnt.jpg" />
                <AvatarFallback className="bg-blue-600 text-white">成</AvatarFallback>
              </Avatar>
            </div>

            <div className="flex gap-3">
              <Avatar className="h-10 w-10 flex-shrink-0">
                <AvatarImage src="/ymqx.jpg" />
                <AvatarFallback className="bg-blue-600 text-white">成</AvatarFallback>
              </Avatar>
              <div className="max-w-[70%]">
                <div className="mb-1 flex items-baseline gap-2">
                  <span className="text-base font-medium text-slate-900">一墨乾行（队长）</span>
                  <span className="text-sm text-slate-500">上午9:40</span>
                </div>
                <div className="w-fit rounded-lg border border-slate-200 px-4 py-2.5 text-base text-black shadow-sm" style={{ backgroundColor: '#d1e3ff' }}>
                  没问题！我会基于小耶生成的数据做一套商务风格的图表。
                </div>
              </div>
            </div>

            <div className="flex justify-center">
              <div className="rounded-full bg-slate-100 px-3 py-1 text-sm text-slate-500">今天 下午3:00</div>
            </div>

            <div className="flex gap-3">
              <Avatar className="h-10 w-10 flex-shrink-0">
                <AvatarImage src="/ymqx.jpg" />
                <AvatarFallback className="bg-blue-600 text-white">成</AvatarFallback>
              </Avatar>
              <div className="max-w-[70%]">
                <div className="mb-1 flex items-baseline gap-2">
                  <span className="text-base font-medium text-slate-900">一墨乾行（队长）</span>
                  <span className="text-sm text-slate-500">下午3:15</span>
                </div>
                <div className="w-fit rounded-lg border border-slate-200 px-4 py-2.5 text-base text-black shadow-sm" style={{ backgroundColor: '#d1e3ff' }}>
                  PPT初稿完成了，已经上传到资产库，大家看看有什么需要修改的。
                </div>
              </div>
            </div>

            <div className="flex gap-3">
              <Avatar className="h-10 w-10 flex-shrink-0">
                <AvatarImage src="/littleyeah.png" />
                <AvatarFallback className="bg-blue-600 text-white">小</AvatarFallback>
              </Avatar>
              <div className="max-w-[70%]">
                <div className="mb-1 flex items-baseline gap-2">
                  <span className="text-base font-medium text-black">小耶</span>
                  <Badge variant="outline" className="border-slate-300 text-xs text-black">
                    AI助手
                  </Badge>
                  <span className="text-sm text-slate-500">下午3:16</span>
                </div>
                <div className="rounded-lg border border-purple-200 px-4 py-2.5 text-base text-black" style={{ backgroundColor: '#d1e3ff' }}>
                  PPT看起来很专业！建议在第5页添加一个竞品对比的图表，会让分析更完整。
                </div>
              </div>
            </div>

            <div className="flex gap-3">
              <Avatar className="h-10 w-10 flex-shrink-0">
                <AvatarImage src="/xd.jpg" />
                <AvatarFallback className="bg-blue-600 text-white">成</AvatarFallback>
              </Avatar>
              <div className="max-w-[70%]">
                <div className="mb-1 flex items-baseline gap-2">
                  <span className="text-base font-medium text-slate-900">萧祷</span>
                  <span className="text-sm text-slate-500">下午3:45</span>
                </div>
                <div className="w-fit rounded-lg border border-slate-200 px-4 py-2.5 text-base text-black shadow-sm" style={{ backgroundColor: '#d1e3ff' }}>
                  我整理了一些补充资料，包括产品演示视频、
                  <TerminologyTooltip term="用户画像" />
                  分析和原始调研数据。这次的
                  <TerminologyTooltip term="KOL" />
                  投放
                  <TerminologyTooltip term="ROI" />
                  比预期高30%，
                  <TerminologyTooltip term="私域流量" />的<TerminologyTooltip term="转化漏斗" />
                  也优化了。根据
                  <TerminologyTooltip term="A/B测试" />
                  结果，新版
                  <TerminologyTooltip term="落地页" />的<TerminologyTooltip term="跳出率" />
                  明显下降，
                  <TerminologyTooltip term="复购率" />
                  提升显著。
                </div>

                {/* 视频文件 - mp4 */}
                <div className="mt-2 rounded-lg border border-slate-200 bg-slate-50 p-3 hover:bg-slate-100 transition-colors cursor-pointer">
                  <div className="flex items-center gap-3">
                    <Video className="h-10 w-10 flex-shrink-0 text-slate-900" />
                    <div className="flex-1 min-w-0">
                      <p className="text-base font-medium text-slate-900 truncate">产品演示视频.mp4</p>
                      <p className="text-sm text-slate-500">15.8 MB</p>
                    </div>
                  </div>
                </div>

                {/* Markdown文件 - md */}
                <div className="mt-2 rounded-lg border border-slate-200 bg-slate-50 p-3 hover:bg-slate-100 transition-colors cursor-pointer">
                  <div className="flex items-center gap-3">
                    <FileText className="h-10 w-10 flex-shrink-0 text-slate-900" />
                    <div className="flex-1 min-w-0">
                      <p className="text-base font-medium text-slate-900 truncate">市场分析报告.md</p>
                      <p className="text-sm text-slate-500">128 KB</p>
                    </div>
                  </div>
                </div>

                {/* 压缩文件 - zip */}
                <div className="mt-2 rounded-lg border border-slate-200 bg-slate-50 p-3 hover:bg-slate-100 transition-colors cursor-pointer">
                  <div className="flex items-center gap-3">
                    <Archive className="h-10 w-10 flex-shrink-0 text-slate-900" />
                    <div className="flex-1 min-w-0">
                      <p className="text-base font-medium text-slate-900 truncate">原始调研数据.zip</p>
                      <p className="text-sm text-slate-500">4.2 MB</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex gap-3">
              <Avatar className="h-10 w-10 flex-shrink-0">
                <AvatarImage src="/littleyeah.png" />
                <AvatarFallback className="bg-blue-600 text-white">小</AvatarFallback>
              </Avatar>
              <div className="max-w-[70%]">
                <div className="mb-1 flex items-baseline gap-2">
                  <span className="text-base font-medium text-black">小耶</span>
                  <Badge variant="outline" className="border-slate-300 text-xs text-black">
                    AI助手
                  </Badge>
                  <span className="text-sm text-slate-500">下午3:48</span>
                </div>
                <div className="rounded-lg border border-purple-200 px-4 py-2.5 text-base text-black" style={{ backgroundColor: '#d1e3ff' }}>
                  已收到萧祷的补充资料！产品演示视频展示了完整的用户体验流程，市场分析报告包含了详细的用户画像和竞品分析，原始调研数据中有2000+份问卷结果。这些资料已同步到资产面板，可以用来支撑我们的营销策略优化。
                </div>
              </div>
            </div>
          </>
        ) : (
          <>
            {/* 智慧养老场景聊天记录 */}
            <div className="flex justify-center">
              <div className="rounded-full bg-slate-100 px-3 py-1 text-sm text-slate-500">
                小耶 已创建群组 · 10月10日 09:00
              </div>
            </div>

            <div className="flex gap-3">
              <Avatar className="h-10 w-10 flex-shrink-0">
                <AvatarImage src="/xd.jpg" />
                <AvatarFallback className="bg-blue-600 text-white">成</AvatarFallback>
              </Avatar>
              <div className="max-w-[70%]">
                <div className="mb-1 flex items-baseline gap-2">
                  <span className="text-base font-medium text-slate-900">萧祷</span>
                  <span className="text-sm text-slate-500">上午10:24</span>
                </div>
                <div className="w-fit rounded-lg border border-slate-200 px-4 py-2.5 text-base text-black shadow-sm" style={{ backgroundColor: '#d1e3ff' }}>
                  我已经更新了用户界面的UX流程模型。新的设计包含了更好的无障碍选项，特别适合老年用户。
                </div>
                <div className="mt-2 rounded-lg border border-slate-200 bg-slate-50 p-3 hover:bg-slate-100 transition-colors cursor-pointer">
                  <div className="flex items-center gap-3">
                    <Palette className="h-10 w-10 flex-shrink-0 text-slate-900" />
                    <div className="flex-1 min-w-0">
                      <p className="text-base font-medium text-slate-900 truncate">用户界面模型.sketch</p>
                      <p className="text-sm text-slate-500">3.8 MB</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex gap-3">
              <Avatar className="h-10 w-10 flex-shrink-0">
                <AvatarImage src="/littleyeah.png" />
                <AvatarFallback className="bg-blue-600 text-white">小</AvatarFallback>
              </Avatar>
              <div className="max-w-[70%]">
                <div className="mb-1 flex items-baseline gap-2">
                  <span className="text-base font-medium text-black">小耶</span>
                  <Badge variant="outline" className="border-slate-300 text-xs text-black">
                    AI助手
                  </Badge>
                  <span className="text-sm text-slate-500">上午10:25</span>
                </div>
                <div className="rounded-lg border border-purple-200 px-4 py-2.5 text-base text-black" style={{ backgroundColor: '#d1e3ff' }}>
                  已检测到萧祷上传的新文件。正在自动归档模型到资产面板。设计更新符合任务3.2中的无障碍要求。
                </div>
              </div>
            </div>

            <div className="flex justify-end gap-3">
              <div className="flex flex-col items-end">
                <div className="mb-1 flex items-baseline gap-2">
                  <span className="text-sm text-slate-500">上午11:15</span>
                  <span className="text-base font-medium text-slate-900">古德奈特（队长）</span>
                </div>
                <div className="w-fit max-w-[70%] rounded-lg px-4 py-2.5 text-base text-black shadow-sm" style={{ backgroundColor: '#d1e3ff' }}>
                  太好了！一墨乾行，你能帮忙实现用户数据存储的功能吗？我们需要保存用户的药物清单和紧急联系人。
                </div>
              </div>
              <Avatar className="h-10 w-10 flex-shrink-0">
                <AvatarImage src="/gdnt.jpg" />
                <AvatarFallback className="bg-blue-600 text-white">成</AvatarFallback>
              </Avatar>
            </div>

            <div className="flex gap-3">
              <Avatar className="h-10 w-10 flex-shrink-0">
                <AvatarImage src="/ymqx.jpg" />
                <AvatarFallback className="bg-blue-600 text-white">成</AvatarFallback>
              </Avatar>
              <div className="max-w-[70%]">
                <div className="mb-1 flex items-baseline gap-2">
                  <span className="text-base font-medium text-slate-900">一墨乾行</span>
                  <span className="text-sm text-slate-500">上午11:20</span>
                </div>
                <div className="w-fit rounded-lg border border-slate-200 px-4 py-2.5 text-base text-black shadow-sm" style={{ backgroundColor: '#d1e3ff' }}>
                  好的，我会尽快实现这个功能。
                </div>
              </div>
            </div>
          </>
        )}

        {/* 用户发送的消息 */}
        {userMessages.map((message) => {
          const isLeader = message.sender === projectInfo.leader
          return (
            <div key={message.id} className="flex justify-end gap-3">
              <div className="flex flex-col items-end">
                <div className="mb-1 flex items-baseline gap-2">
                  <span className="text-sm text-slate-500">{message.time}</span>
                  <span className="text-base font-medium text-slate-900">
                    {message.sender}{isLeader ? "（队长）" : ""}
                  </span>
                </div>
                <div className="w-fit max-w-[70%] rounded-lg px-4 py-2.5 text-base text-black shadow-sm" style={{ backgroundColor: '#d1e3ff' }}>
                  {message.content}
                </div>
              </div>
              <Avatar className="h-10 w-10 flex-shrink-0">
                <AvatarImage src={message.avatar} />
                <AvatarFallback className="bg-emerald-600 text-white">{message.initials}</AvatarFallback>
              </Avatar>
            </div>
          )
        })}

        <div ref={messagesEndRef} />
      </div>

      {/* 聊天输入框 */}
      <div className="border-t border-slate-200 p-4">
        <div className="flex flex-col rounded-lg border border-slate-300 bg-white px-4 py-3">
          <textarea
            ref={textareaRef}
            placeholder="输入消息..."
            rows={2}
            value={messageInput}
            onChange={(e) => setMessageInput(e.target.value)}
            onKeyDown={handleKeyDown}
            className="w-full resize-none bg-transparent text-base text-slate-900 placeholder:text-slate-500 focus:outline-none"
          />
          <div className="flex items-center justify-end gap-3 mt-2">
            <button className="text-slate-400 transition-colors hover:text-slate-600">
              <Paperclip className="h-6 w-6" />
            </button>
            <button 
              onClick={handleSendMessage}
              className="text-slate-400 transition-colors hover:text-blue-600 disabled:opacity-50 disabled:cursor-not-allowed"
              disabled={!messageInput.trim()}
              style={messageInput.trim() ? { color: '#4895ff' } : {}}
            >
              <Send className="h-6 w-6" />
            </button>
          </div>
        </div>
      </div>

      {/* 邀请新成员弹窗 */}
      <Dialog open={showInviteModal} onOpenChange={setShowInviteModal}>
        <DialogContent className="sm:max-w-md">
          <DialogTitle>邀请新成员</DialogTitle>
          <DialogDescription>选择邀请方式，扩展您的项目团队</DialogDescription>
          <div className="space-y-4 mt-4">
            {/* 邀请方式选择 */}
            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-700">邀请方式</label>
              <div className="grid grid-cols-2 gap-3">
                <button
                  onClick={() => setInviteType("community")}
                  className={`flex flex-col items-center gap-2 rounded-lg border-2 p-4 transition-colors ${
                    inviteType === "community"
                      ? "bg-[#e0e6f7]"
                      : "border-gray-200 hover:border-gray-300"
                  }`}
                  style={inviteType === "community" ? { borderColor: '#8fa3d9' } : {}}
                >
                  <Users2 className={`h-6 w-6 ${inviteType === "community" ? "text-[#5b7abf]" : "text-gray-400"}`} />
                  <span className={`text-sm font-medium ${inviteType === "community" ? "text-[#5b7abf]" : "text-gray-700"}`}>
                    社区招募
                  </span>
                  <span className="text-xs text-gray-500 text-center">发布到社区招募中心</span>
                </button>
                <button
                  onClick={() => setInviteType("friend")}
                  className={`flex flex-col items-center gap-2 rounded-lg border-2 p-4 transition-colors ${
                    inviteType === "friend"
                      ? "bg-[#e0e6f7]"
                      : "border-gray-200 hover:border-gray-300"
                  }`}
                  style={inviteType === "friend" ? { borderColor: '#8fa3d9' } : {}}
                >
                  <UserPlus className={`h-6 w-6 ${inviteType === "friend" ? "text-[#5b7abf]" : "text-gray-400"}`} />
                  <span className={`text-sm font-medium ${inviteType === "friend" ? "text-[#5b7abf]" : "text-gray-700"}`}>
                    好友邀请
                  </span>
                  <span className="text-xs text-gray-500 text-center">通过邮件或链接邀请</span>
                </button>
              </div>
            </div>

            {/* 社区招募选项 */}
            {inviteType === "community" && (
              <div className="space-y-3 rounded-lg border border-gray-200 p-4" style={{ backgroundColor: '#e0e6f7' }}>
                <div>
                  <label className="text-sm font-medium text-gray-700">招募需求</label>
                  <input
                    type="text"
                    placeholder="例如：前端开发工程师"
                    className="mt-1 w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 bg-white"
                    style={{ '--tw-ring-color': '#8fa3d9' } as any}
                  />
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-700">项目描述</label>
                  <textarea
                    placeholder="简要描述项目需求和工作内容..."
                    rows={3}
                    className="mt-1 w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 resize-none bg-white"
                    style={{ '--tw-ring-color': '#8fa3d9' } as any}
                  />
                </div>
                <Button className="w-full text-white" style={{ backgroundColor: '#5b7abf' }}>
                  发布到招募中心
                </Button>
              </div>
            )}

            {/* 好友邀请选项 */}
            {inviteType === "friend" && (
              <div className="space-y-3 rounded-lg border border-gray-200 p-4" style={{ backgroundColor: '#e0e6f7' }}>
                <div>
                  <label className="text-sm font-medium text-gray-700">邀请链接</label>
                  <div className="mt-1 flex gap-2">
                    <input
                      type="text"
                      value="https://workyeah.com/invite/p1-abc123"
                      readOnly
                      className="flex-1 rounded-md border border-gray-300 px-3 py-2 text-sm bg-white"
                    />
                    <Button variant="outline" size="sm" className="gap-2">
                      <Copy className="h-4 w-4" />
                      复制
                    </Button>
                  </div>
                  <p className="mt-1 text-xs text-gray-500">链接有效期：7天</p>
                </div>
                <div className="border-t border-gray-200 pt-3">
                  <label className="text-sm font-medium text-gray-700">通过邮件邀请</label>
                  <div className="mt-1 flex gap-2">
                    <input
                      type="email"
                      placeholder="输入邮箱地址"
                      className="flex-1 rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 bg-white"
                      style={{ '--tw-ring-color': '#8fa3d9' } as any}
                    />
                    <Button style={{ backgroundColor: '#5b7abf' }} className="gap-2 text-white">
                      <Mail className="h-4 w-4" />
                      发送
                    </Button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </DialogContent>
      </Dialog>

      {/* 项目分享弹窗 */}
      <Dialog open={showShareModal} onOpenChange={setShowShareModal}>
        <DialogContent className="sm:max-w-md">
          <DialogTitle>项目分享</DialogTitle>
          <DialogDescription>分享您的项目给其他用户查看</DialogDescription>
          <div className="space-y-4 mt-4">
            {/* 分享方式 */}
            <div className="grid grid-cols-3 gap-3">
              <button className="flex flex-col items-center gap-2 rounded-lg border border-gray-200 p-4 hover:bg-gray-50 transition-colors">
                <Link className="h-6 w-6 text-blue-500" />
                <span className="text-xs font-medium text-gray-700">复制链接</span>
              </button>
              <button className="flex flex-col items-center gap-2 rounded-lg border border-gray-200 p-4 hover:bg-gray-50 transition-colors">
                <QrCode className="h-6 w-6 text-green-500" />
                <span className="text-xs font-medium text-gray-700">二维码</span>
              </button>
              <button className="flex flex-col items-center gap-2 rounded-lg border border-gray-200 p-4 hover:bg-gray-50 transition-colors">
                <Mail className="h-6 w-6 text-purple-500" />
                <span className="text-xs font-medium text-gray-700">邮件分享</span>
              </button>
            </div>

            {/* 分享链接 */}
            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-700">分享链接</label>
              <div className="flex gap-2">
                <input
                  type="text"
                  value="https://workyeah.com/projects/p1-智慧养老"
                  readOnly
                  className="flex-1 rounded-md border border-gray-300 px-3 py-2 text-sm bg-gray-50"
                />
                <Button variant="outline" size="sm" className="gap-2">
                  <Copy className="h-4 w-4" />
                  复制
                </Button>
              </div>
            </div>

            {/* 权限设置 */}
            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-700">访问权限</label>
              <select className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500">
                <option>仅查看 - 访问者只能查看项目信息</option>
                <option>可评论 - 访问者可以查看和评论</option>
                <option>需要审批 - 访问者需要申请加入</option>
              </select>
            </div>

            {/* 分享到社区 */}
            <div className="rounded-lg border border-blue-200 bg-blue-50 p-4">
              <div className="flex items-start gap-3">
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-blue-500 flex-shrink-0">
                  <Share2 className="h-4 w-4 text-white" />
                </div>
                <div className="flex-1">
                  <h4 className="text-sm font-medium text-blue-900">分享到项目展示</h4>
                  <p className="text-xs text-blue-700 mt-1">将项目发布到社区项目展示，让更多人了解您的工作</p>
                  <Button className="mt-3 w-full" style={{ backgroundColor: '#4895ff' }}>
                    发布到社区
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* 设置AI翻译偏好弹窗 */}
      <Dialog open={showTranslationModal} onOpenChange={setShowTranslationModal}>
        <DialogContent className="sm:max-w-md">
          <DialogTitle>设置 AI 翻译偏好</DialogTitle>
          <DialogDescription>配置团队沟通的AI翻译选项，提升跨语言协作效率</DialogDescription>
          <div className="space-y-4 mt-4">
            {/* 启用翻译 */}
            <div className="flex items-center justify-between rounded-lg border border-gray-200 p-4">
              <div>
                <h4 className="text-sm font-medium text-gray-900">启用自动翻译</h4>
                <p className="text-xs text-gray-500 mt-1">自动检测并翻译不同语言的消息</p>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input type="checkbox" className="sr-only peer" defaultChecked />
                <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-500"></div>
              </label>
            </div>

            {/* 目标语言 */}
            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-700">我的偏好语言</label>
              <select className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500">
                <option value="zh-CN">简体中文</option>
                <option value="en">English</option>
                <option value="ja">日本語</option>
                <option value="ko">한국어</option>
                <option value="es">Español</option>
                <option value="fr">Français</option>
                <option value="de">Deutsch</option>
              </select>
              <p className="text-xs text-gray-500">AI 会将其他语言的消息翻译成您选择的语言</p>
            </div>

            {/* 翻译质量 */}
            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-700">翻译质量</label>
              <div className="grid grid-cols-3 gap-2">
                <button className="rounded-md border-2 border-blue-500 bg-blue-50 px-3 py-2 text-xs font-medium text-blue-700">
                  快速
                </button>
                <button className="rounded-md border border-gray-300 px-3 py-2 text-xs font-medium text-gray-700 hover:bg-gray-50">
                  平衡
                </button>
                <button className="rounded-md border border-gray-300 px-3 py-2 text-xs font-medium text-gray-700 hover:bg-gray-50">
                  精准
                </button>
              </div>
            </div>

            {/* 专业术语库 */}
            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-700">专业术语处理</label>
              <div className="rounded-lg border border-gray-200 p-3 space-y-2">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input type="checkbox" className="rounded border-gray-300" defaultChecked />
                  <span className="text-sm text-gray-700">保留技术术语原文</span>
                </label>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input type="checkbox" className="rounded border-gray-300" defaultChecked />
                  <span className="text-sm text-gray-700">使用项目专业词库</span>
                </label>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input type="checkbox" className="rounded border-gray-300" />
                  <span className="text-sm text-gray-700">显示原文对照</span>
                </label>
              </div>
            </div>

            {/* 保存按钮 */}
            <div className="flex gap-2 pt-2">
              <Button variant="outline" className="flex-1" onClick={() => setShowTranslationModal(false)}>
                取消
              </Button>
              <Button className="flex-1" style={{ backgroundColor: '#4895ff' }} onClick={() => setShowTranslationModal(false)}>
                保存设置
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  )
}
