"use client"

import { useState } from "react"
import { LeftSidebar } from "@/components/left-sidebar"
import { ChevronLeft, ChevronRight, Plus } from "lucide-react"
import type { ProjectId } from "@/lib/project-types"
import { initialProjects } from "@/lib/initial-projects"

// Mock schedule data
const scheduleData: Record<string, { time: string; title: string; color: string }[]> = {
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

export default function CalendarPage() {
  const [activeProjectId, setActiveProjectId] = useState<ProjectId>("p1")
  const [currentDate, setCurrentDate] = useState(new Date(2026, 0, 22)) // January 22, 2026
  const [selectedDate, setSelectedDate] = useState(new Date(2026, 0, 22))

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
              className="flex h-10 w-10 items-center justify-center rounded-full text-white shadow-md hover:shadow-lg transition-all hover:scale-105"
              style={{ backgroundColor: '#4895ff' }}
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
    </div>
  )
}
