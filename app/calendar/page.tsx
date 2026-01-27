"use client"

import { useState } from "react"
import { LeftSidebar } from "@/components/left-sidebar"
import { ChevronLeft, ChevronRight, Plus, X, ClipboardList, Sparkles, Lightbulb } from "lucide-react"
import type { ProjectId } from "@/lib/project-types"
import { initialProjects } from "@/lib/initial-projects"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

// Initial schedule data
const initialScheduleData: Record<string, { time: string; title: string; color: string }[]> = {
  "2026-01-22": [
    { time: "09:00", title: "团队晨会", color: "#4895ff" },
    { time: "10:30", title: "产品需求评审", color: "#10b981" },
    { time: "14:00", title: "智慧养老App设计讨论", color: "#f59e0b" },
    { time: "16:00", title: "代码审查", color: "#8b5cf6" },
  ],
  "2026-01-23": [
    { time: "10:00", title: "客户会议", color: "#4895ff" },
    { time: "15:00", title: "市场分析报告", color: "#10b981" },
  ],
  "2026-01-24": [
    { time: "09:30", title: "洋务运动论文讨论", color: "#f59e0b" },
    { time: "14:00", title: "季度总结会", color: "#8b5cf6" },
    { time: "17:00", title: "团队建设活动", color: "#4895ff" },
  ],
}

const colorOptions = [
  { name: "蓝色", value: "#4895ff" },
  { name: "绿色", value: "#10b981" },
  { name: "橙色", value: "#f59e0b" },
  { name: "紫色", value: "#8b5cf6" },
  { name: "红色", value: "#ef4444" },
  { name: "粉色", value: "#ec4899" },
]

export default function CalendarPage() {
  const [activeProjectId, setActiveProjectId] = useState<ProjectId>("p1")
  const [currentDate, setCurrentDate] = useState(new Date(2026, 0, 22)) // January 22, 2026
  const [selectedDate, setSelectedDate] = useState(new Date(2026, 0, 22))
  const [scheduleData, setScheduleData] = useState(initialScheduleData)
  const [isAddModalOpen, setIsAddModalOpen] = useState(false)
  const [newEvent, setNewEvent] = useState({
    title: "",
    time: "09:00",
    color: "#4895ff"
  })

  const year = currentDate.getFullYear()
  const month = currentDate.getMonth()

  // Get days in month
  const daysInMonth = new Date(year, month + 1, 0).getDate()
  const firstDayOfMonth = new Date(year, month, 1).getDay()

  // Generate calendar days
  const calendarDays: (number | null)[] = []
  for (let i = 0; i < firstDayOfMonth; i++) {
    calendarDays.push(null)
  }
  for (let day = 1; day <= daysInMonth; day++) {
    calendarDays.push(day)
  }

  const monthNames = ["一月", "二月", "三月", "四月", "五月", "六月", "七月", "八月", "九月", "十月", "十一月", "十二月"]
  const weekDays = ["星期日", "星期一", "星期二", "星期三", "星期四", "星期五", "星期六"]

  const goToPrevMonth = () => {
    setCurrentDate(new Date(year, month - 1, 1))
  }

  const goToNextMonth = () => {
    setCurrentDate(new Date(year, month + 1, 1))
  }

  const formatDateKey = (date: Date) => {
    const y = date.getFullYear()
    const m = String(date.getMonth() + 1).padStart(2, "0")
    const d = String(date.getDate()).padStart(2, "0")
    return `${y}-${m}-${d}`
  }

  const selectedDateKey = formatDateKey(selectedDate)
  const daySchedule = scheduleData[selectedDateKey] || []

  const handleAddEvent = () => {
    if (!newEvent.title.trim()) {
      alert("请输入日程标题")
      return
    }

    const dateKey = formatDateKey(selectedDate)
    const updatedSchedule = { ...scheduleData }
    
    if (!updatedSchedule[dateKey]) {
      updatedSchedule[dateKey] = []
    }
    
    updatedSchedule[dateKey] = [
      ...updatedSchedule[dateKey],
      {
        time: newEvent.time,
        title: newEvent.title,
        color: newEvent.color
      }
    ].sort((a, b) => a.time.localeCompare(b.time))
    
    setScheduleData(updatedSchedule)
    setIsAddModalOpen(false)
    setNewEvent({
      title: "",
      time: "09:00",
      color: "#4895ff"
    })
  }

  const isToday = (day: number) => {
    return day === 22 && month === 0 && year === 2026
  }

  const isSelected = (day: number) => {
    return (
      day === selectedDate.getDate() &&
      month === selectedDate.getMonth() &&
      year === selectedDate.getFullYear()
    )
  }

  const hasEvents = (day: number) => {
    const dateKey = `${year}-${String(month + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`
    return scheduleData[dateKey] && scheduleData[dateKey].length > 0
  }

  // Generate 24 hour slots
  const hours = Array.from({ length: 24 }, (_, i) => i)

  return (
    <div className="flex h-screen w-full overflow-hidden" style={{ backgroundColor: "#e0e6f7" }}>
      <LeftSidebar
        projects={initialProjects}
        activeProjectId={activeProjectId}
        setActiveProjectId={setActiveProjectId}
      />

      <div className="flex flex-1 gap-2 p-2">
        {/* Calendar Panel */}
        <div className="w-80 rounded-2xl bg-white shadow-sm overflow-hidden flex flex-col">
          <div className="p-4">
            {/* Month Navigation */}
            <div className="flex items-center justify-between mb-4">
              <button
                onClick={goToPrevMonth}
                className="p-2 rounded-lg hover:bg-slate-100 transition-colors"
              >
                <ChevronLeft className="h-5 w-5 text-slate-600" />
              </button>
              <h2 className="text-xl font-semibold text-slate-900">
                {year}年 {monthNames[month]}
              </h2>
              <button
                onClick={goToNextMonth}
                className="p-2 rounded-lg hover:bg-slate-100 transition-colors"
              >
                <ChevronRight className="h-5 w-5 text-slate-600" />
              </button>
            </div>

            {/* Week Days Header */}
            <div className="grid grid-cols-7 gap-1 mb-2">
              {weekDays.map((day) => (
                <div
                  key={day}
                  className="text-center text-sm font-medium text-slate-500 py-2"
                >
                  {day}
                </div>
              ))}
            </div>

            {/* Calendar Grid */}
            <div className="grid grid-cols-7 gap-1">
              {calendarDays.map((day, index) => (
                <button
                  key={index}
                  onClick={() => {
                    if (day) {
                      setSelectedDate(new Date(year, month, day))
                    }
                  }}
                  disabled={!day}
                  className={`
                    relative aspect-square flex items-center justify-center rounded-lg text-base transition-colors
                    ${!day ? "invisible" : ""}
                    ${isSelected(day || 0) ? "text-white" : "text-slate-700 hover:bg-slate-100"}
                    ${isToday(day || 0) && !isSelected(day || 0) ? "font-bold text-[#4895ff]" : ""}
                  `}
                  style={isSelected(day || 0) ? { backgroundColor: "#4895ff" } : {}}
                >
                  {day}
                  {day && hasEvents(day) && !isSelected(day) && (
                    <div
                      className="absolute bottom-1 left-1/2 -translate-x-1/2 h-1 w-1 rounded-full"
                      style={{ backgroundColor: "#4895ff" }}
                    />
                  )}
                </button>
              ))}
            </div>

            {/* 小耶提醒 */}
            <div className="mt-4 p-4 bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 rounded-xl border border-blue-100">
              <div className="flex items-start gap-3">
                <img src="/littleyeah.png" alt="小耶" className="h-12 w-12 rounded-full object-cover ring-2 ring-blue-200" />
                <div className="flex-1 space-y-2">
                  <div className="flex items-center gap-2">
                    <p className="text-sm font-semibold text-slate-800">小耶 · AI助手</p>
                    <span className="text-xs px-2 py-0.5 rounded-full bg-purple-100 text-purple-600">智能分析</span>
                  </div>
                  <p className="text-sm text-slate-600">
                    古德奈特，本月您共有 <span className="font-bold" style={{ color: '#4895ff' }}>{Object.entries(scheduleData).filter(([key]) => key.startsWith(`${year}-${String(month + 1).padStart(2, "0")}`)).reduce((sum, [, events]) => sum + events.length, 0)}</span> 个安排。
                  </p>
                  <div className="text-xs text-slate-500 space-y-1.5">
                    {daySchedule.length > 0 ? (
                      <p className="flex items-center gap-1.5">
                        <ClipboardList className="h-3.5 w-3.5 text-blue-500 flex-shrink-0" />
                        <span>今日有 <span className="text-amber-600 font-medium">{daySchedule.length}</span> 个任务待处理，建议优先关注上午的会议安排</span>
                      </p>
                    ) : (
                      <p className="flex items-center gap-1.5">
                        <Sparkles className="h-3.5 w-3.5 text-purple-500 flex-shrink-0" />
                        <span>今日暂无安排，是进行代码审查或架构规划的好时机</span>
                      </p>
                    )}
                    <p className="flex items-center gap-1.5">
                      <Lightbulb className="h-3.5 w-3.5 text-amber-500 flex-shrink-0" />
                      <span>作为全栈架构师，记得预留时间进行技术复盘和团队协调</span>
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Today's Summary */}
          <div className="border-t border-slate-200 p-4 mt-auto">
            <h3 className="text-base font-medium text-slate-700 mb-2">
              {selectedDate.getMonth() + 1}月{selectedDate.getDate()}日 安排
            </h3>
            <p className="text-sm text-slate-500">
              {daySchedule.length > 0 ? `${daySchedule.length} 个日程` : "暂无日程"}
            </p>
          </div>
        </div>

        {/* Daily Schedule Panel */}
        <div className="flex-1 rounded-2xl bg-white shadow-sm overflow-hidden flex flex-col">
          {/* Header */}
          <div className="border-b border-slate-200 p-4 flex items-start justify-between">
            <div>
              <h2 className="text-xl font-semibold text-slate-900">
                {selectedDate.getFullYear()}年{selectedDate.getMonth() + 1}月{selectedDate.getDate()}日 日程
              </h2>
              <p className="text-base text-slate-500 mt-1">
                {weekDays[selectedDate.getDay()]}
              </p>
            </div>
            <button
              onClick={() => setIsAddModalOpen(true)}
              className="flex h-10 w-10 items-center justify-center rounded-full bg-white border-2 hover:bg-blue-50 shadow-md hover:shadow-lg transition-all hover:scale-105"
              style={{ borderColor: '#4895ff', color: '#4895ff' }}
              title="新增日程"
            >
              <Plus className="h-5 w-5" />
            </button>
          </div>

          {/* 24 Hour Timeline */}
          <div className="flex-1 overflow-y-auto p-4">
            <div className="relative">
              {hours.map((hour) => {
                const hourStr = String(hour).padStart(2, "0") + ":00"
                const eventsAtHour = daySchedule.filter((event) => event.time.startsWith(String(hour).padStart(2, "0")))

                return (
                  <div key={hour} className="flex min-h-[60px] border-b border-slate-100">
                    {/* Time Label */}
                    <div className="w-16 flex-shrink-0 text-sm text-slate-500 pt-1">
                      {hourStr}
                    </div>

                    {/* Event Area */}
                    <div className="flex-1 py-1">
                      {eventsAtHour.map((event, idx) => (
                        <div
                          key={idx}
                          className="rounded-lg px-3 py-2 mb-1 text-white"
                          style={{ backgroundColor: event.color }}
                        >
                          <p className="text-sm font-medium">{event.title}</p>
                          <p className="text-xs opacity-80">{event.time}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Add Event Modal */}
      {isAddModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md mx-4 animate-fadeInUp">
            {/* Modal Header */}
            <div className="flex items-center justify-between p-6 border-b border-slate-200">
              <h3 className="text-xl font-semibold text-slate-900">新增日程</h3>
              <button
                onClick={() => setIsAddModalOpen(false)}
                className="p-2 rounded-lg hover:bg-slate-100 transition-colors"
              >
                <X className="h-5 w-5 text-slate-500" />
              </button>
            </div>

            {/* Modal Body */}
            <div className="p-6 space-y-4">
              {/* Date Display */}
              <div className="bg-blue-50 rounded-lg p-3">
                <p className="text-sm text-slate-600">日期</p>
                <p className="text-base font-medium text-slate-900">
                  {selectedDate.getFullYear()}年{selectedDate.getMonth() + 1}月{selectedDate.getDate()}日
                </p>
              </div>

              {/* Title Input */}
              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-700">日程标题 *</label>
                <Input
                  type="text"
                  placeholder="请输入日程标题"
                  value={newEvent.title}
                  onChange={(e) => setNewEvent({ ...newEvent, title: e.target.value })}
                  className="h-12 rounded-xl border-slate-200 focus:border-[#4895ff] focus:ring-[#4895ff]"
                />
              </div>

              {/* Time Input */}
              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-700">时间</label>
                <Input
                  type="time"
                  value={newEvent.time}
                  onChange={(e) => setNewEvent({ ...newEvent, time: e.target.value })}
                  className="h-12 rounded-xl border-slate-200 focus:border-[#4895ff] focus:ring-[#4895ff]"
                />
              </div>

              {/* Color Picker */}
              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-700">标签颜色</label>
                <div className="grid grid-cols-6 gap-2">
                  {colorOptions.map((color) => (
                    <button
                      key={color.value}
                      onClick={() => setNewEvent({ ...newEvent, color: color.value })}
                      className={`h-10 rounded-lg border-2 transition-all hover:scale-105 ${
                        newEvent.color === color.value ? "border-slate-900 scale-105" : "border-transparent"
                      }`}
                      style={{ backgroundColor: color.value }}
                      title={color.name}
                    />
                  ))}
                </div>
              </div>
            </div>

            {/* Modal Footer */}
            <div className="flex gap-3 p-6 border-t border-slate-200">
              <Button
                variant="outline"
                onClick={() => setIsAddModalOpen(false)}
                className="flex-1 h-12 rounded-xl border-slate-200 hover:bg-slate-50"
              >
                取消
              </Button>
              <Button
                onClick={handleAddEvent}
                className="flex-1 h-12 rounded-xl text-white"
                style={{ backgroundColor: '#4895ff' }}
              >
                确认添加
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
