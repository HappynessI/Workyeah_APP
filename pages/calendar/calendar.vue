<template>
  <view class="calendar-container">
    <view class="top-navbar">
      <view class="nav-left" @click="goBack">
        <image src="/static/back.png" class="back-icon-img" mode="aspectFit"></image>
        <text class="nav-title">日历</text>
      </view>
      <view class="nav-right">
        <image src="/static/clock.png" class="today-icon-img" mode="aspectFit" @click="goToToday"></image>
      </view>
    </view>

    <scroll-view class="calendar-content" scroll-y>
      <view class="month-selector">
        <view class="month-nav" @click="prevMonth">
          <image src="/static/arrow-left.png" class="nav-icon-img" mode="aspectFit"></image>
        </view>
        <text class="month-title">{{ currentYear }}年{{ currentMonth }}月</text>
        <view class="month-nav" @click="nextMonth">
          <image src="/static/arrow-right.png" class="nav-icon-img" mode="aspectFit"></image>
        </view>
      </view>

      <view class="week-header">
        <text class="week-day" v-for="day in weekDays" :key="day">{{ day }}</text>
      </view>

      <view class="calendar-grid">
        <view 
          v-for="(date, index) in calendarDates" 
          :key="index"
          class="calendar-cell"
          :class="{ 
            'other-month': date.isOtherMonth,
            'today': date.isToday,
            'selected': date.isSelected,
            'has-event': date.hasEvent
          }"
          @click="selectDate(date)"
        >
          <text class="date-number">{{ date.day }}</text>
          <view v-if="date.hasEvent" class="event-dot"></view>
        </view>
      </view>

      <view class="events-section" v-if="selectedDateEvents.length > 0">
        <view class="section-header">
          <text class="section-title">{{ selectedDateText }}的日程</text>
          <text class="event-count">{{ selectedDateEvents.length }}项</text>
        </view>
        <view class="events-list">
          <view 
            v-for="event in selectedDateEvents" 
            :key="event.id"
            class="event-item"
            @click="viewEventDetail(event)"
          >
            <view class="event-time-indicator" :style="{ backgroundColor: event.color }"></view>
            <view class="event-content">
              <text class="event-title">{{ event.title }}</text>
              <text class="event-time">{{ event.time }}</text>
              <text class="event-project">{{ event.project }}</text>
            </view>
          </view>
        </view>
      </view>

      <view class="no-events" v-else>
        <image src="/static/calendar-icon.png" class="placeholder-icon-img" mode="aspectFit"></image>
        <text class="placeholder-text">选择日期查看日程</text>
      </view>
    </scroll-view>

    <view class="fab-button" @click="addEvent">
      <image src="/static/plus.png" class="fab-icon-img" mode="aspectFit"></image>
    </view>

    <view v-if="showAddModal" class="modal-overlay" @click="showAddModal = false">
      <view class="modal-content" @click.stop>
        <view class="modal-header">
          <text class="modal-title">添加日程</text>
          <view class="modal-close" @click="showAddModal = false">
            <image src="/static/close.png" class="close-icon-img" mode="aspectFit"></image>
          </view>
        </view>
        
        <view class="modal-body">
          <view class="form-group">
            <text class="form-label">日程标题</text>
            <input class="form-input" v-model="newEvent.title" placeholder="输入日程标题"/>
          </view>
          
          <view class="form-group">
            <text class="form-label">日期</text>
            <picker mode="date" :value="newEvent.date" @change="onDateChange">
              <view class="picker-input">
                <text>{{ newEvent.date || '选择日期' }}</text>
                <image src="/static/dropdown.png" class="picker-arrow-img" mode="aspectFit"></image>
              </view>
            </picker>
          </view>
          
          <view class="form-group">
            <text class="form-label">时间</text>
            <picker mode="time" :value="newEvent.time" @change="onTimeChange">
              <view class="picker-input">
                <text>{{ newEvent.time || '选择时间' }}</text>
                <image src="/static/dropdown.png" class="picker-arrow-img" mode="aspectFit"></image>
              </view>
            </picker>
          </view>
          
          <view class="form-group">
            <text class="form-label">关联项目</text>
            <picker mode="selector" :range="projectOptions" @change="onProjectChange">
              <view class="picker-input">
                <text>{{ newEvent.project || '选择项目' }}</text>
                <image src="/static/dropdown.png" class="picker-arrow-img" mode="aspectFit"></image>
              </view>
            </picker>
          </view>
        </view>
        
        <view class="modal-footer">
          <view class="btn-cancel" @click="showAddModal = false">
            <text class="btn-text">取消</text>
          </view>
          <view class="btn-confirm" @click="saveEvent">
            <text class="btn-text-white">保存</text>
          </view>
        </view>
      </view>
    </view>
  </view>
</template>

<script setup>
import { ref, reactive, computed, onMounted } from 'vue'

const currentYear = ref(2026)
const currentMonth = ref(1)
const selectedDate = ref(null)
const weekDays = ['日', '一', '二', '三', '四', '五', '六']
const calendarDates = ref([])
const showAddModal = ref(false)
const projectOptions = ['智慧养老APP', '辛亥革命论文', '营销分析报告']
const projectColors = {
  '智慧养老APP': '#4895ff',
  '辛亥革命论文': '#10b981',
  '营销分析报告': '#f59e0b'
}
const newEvent = reactive({
  title: '',
  date: '',
  time: '',
  project: ''
})
let nextEventId = 100
const events = ref([
  { id: 'e1', date: '2026-01-20', time: '10:00', title: '团队周会', project: '智慧养老APP', color: '#4895ff' },
  { id: 'e2', date: '2026-01-21', time: '14:00', title: '需求评审会议', project: '智慧养老APP', color: '#4895ff' },
  { id: 'e3', date: '2026-01-22', time: '09:00', title: '历史资料整理', project: '辛亥革命论文', color: '#10b981' },
  { id: 'e4', date: '2026-01-22', time: '15:00', title: '参考文献收集', project: '辛亥革命论文', color: '#10b981' },
  { id: 'e5', date: '2026-01-23', time: '11:00', title: '竞品分析报告', project: '营销分析报告', color: '#f59e0b' },
  { id: 'e6', date: '2026-01-24', time: '16:00', title: 'UI设计稿评审', project: '智慧养老APP', color: '#4895ff' },
  { id: 'e7', date: '2026-01-26', time: '10:00', title: '项目进度汇报', project: '智慧养老APP', color: '#4895ff' },
  { id: 'e8', date: '2026-01-26', time: '14:30', title: '论文初稿提交', project: '辛亥革命论文', color: '#10b981' },
  { id: 'e9', date: '2026-01-27', time: '09:30', title: 'SWOT分析完成', project: '营销分析报告', color: '#f59e0b' },
  { id: 'e10', date: '2026-01-28', time: '18:00', title: '接口联调测试', project: '智慧养老APP', color: '#4895ff' },
  { id: 'e11', date: '2026-01-29', time: '10:00', title: '数据可视化设计', project: '营销分析报告', color: '#f59e0b' },
  { id: 'e12', date: '2026-01-30', time: '15:00', title: '论文修改反馈', project: '辛亥革命论文', color: '#10b981' }
])

const selectedDateText = computed(() => {
  if (!selectedDate.value) return ''
  return selectedDate.value.month + '月' + selectedDate.value.day + '日'
})

const selectedDateEvents = computed(() => {
  if (!selectedDate.value || selectedDate.value.isOtherMonth) return []
  const dateStr = currentYear.value + '-' + 
                  String(currentMonth.value).padStart(2, '0') + '-' + 
                  String(selectedDate.value.day).padStart(2, '0')
  return events.value.filter(e => e.date === dateStr)
})

onMounted(() => {
  const now = new Date()
  currentYear.value = now.getFullYear()
  currentMonth.value = now.getMonth() + 1
  generateCalendar()
  selectToday()
})

const goBack = () => {
  const pages = getCurrentPages()
  if (pages.length > 1) {
    uni.navigateBack({
      delta: 1,
      fail: () => {
        uni.switchTab({ url: '/pages/index/index' })
      }
    })
  } else {
    uni.switchTab({ url: '/pages/index/index' })
  }
}

const goToToday = () => {
  const now = new Date()
  currentYear.value = now.getFullYear()
  currentMonth.value = now.getMonth() + 1
  generateCalendar()
  selectToday()
}

const selectToday = () => {
  const todayCell = calendarDates.value.find(d => d.isToday && !d.isOtherMonth)
  if (todayCell) {
    selectDate(todayCell)
  }
}

const prevMonth = () => {
  if (currentMonth.value === 1) {
    currentMonth.value = 12
    currentYear.value--
  } else {
    currentMonth.value--
  }
  generateCalendar()
}

const nextMonth = () => {
  if (currentMonth.value === 12) {
    currentMonth.value = 1
    currentYear.value++
  } else {
    currentMonth.value++
  }
  generateCalendar()
}

const generateCalendar = () => {
  const firstDay = new Date(currentYear.value, currentMonth.value - 1, 1)
  const lastDay = new Date(currentYear.value, currentMonth.value, 0)
  const firstDayOfWeek = firstDay.getDay()
  const daysInMonth = lastDay.getDate()
  
  const today = new Date()
  const isCurrentMonth = today.getFullYear() === currentYear.value && 
                        today.getMonth() + 1 === currentMonth.value
  const todayDate = today.getDate()
  
  const dates = []
  
  const prevMonthLastDay = new Date(currentYear.value, currentMonth.value - 1, 0).getDate()
  for (let i = firstDayOfWeek - 1; i >= 0; i--) {
    dates.push({
      day: prevMonthLastDay - i,
      month: currentMonth.value - 1 || 12,
      isOtherMonth: true,
      isToday: false,
      isSelected: false,
      hasEvent: false
    })
  }
  
  for (let i = 1; i <= daysInMonth; i++) {
    const dateStr = currentYear.value + '-' + 
                   String(currentMonth.value).padStart(2, '0') + '-' + 
                   String(i).padStart(2, '0')
    const hasEvent = events.value.some(e => e.date === dateStr)
    
    dates.push({
      day: i,
      month: currentMonth.value,
      isOtherMonth: false,
      isToday: isCurrentMonth && i === todayDate,
      isSelected: false,
      hasEvent: hasEvent
    })
  }
  
  const remainingCells = 42 - dates.length
  for (let i = 1; i <= remainingCells; i++) {
    dates.push({
      day: i,
      month: currentMonth.value + 1 > 12 ? 1 : currentMonth.value + 1,
      isOtherMonth: true,
      isToday: false,
      isSelected: false,
      hasEvent: false
    })
  }
  
  calendarDates.value = dates
}

const selectDate = (date) => {
  calendarDates.value.forEach(d => {
    d.isSelected = false
  })
  date.isSelected = true
  selectedDate.value = date
  calendarDates.value = [...calendarDates.value]
}

const viewEventDetail = (event) => {
  uni.showToast({
    title: '查看事件: ' + event.title,
    icon: 'none'
  })
}

const addEvent = () => {
  const today = new Date()
  let defaultDate = ''
  if (selectedDate.value && !selectedDate.value.isOtherMonth) {
    defaultDate = currentYear.value + '-' + 
                 String(currentMonth.value).padStart(2, '0') + '-' + 
                 String(selectedDate.value.day).padStart(2, '0')
  } else {
    defaultDate = today.getFullYear() + '-' + 
                 String(today.getMonth() + 1).padStart(2, '0') + '-' + 
                 String(today.getDate()).padStart(2, '0')
  }
  newEvent.title = ''
  newEvent.date = defaultDate
  newEvent.time = '09:00'
  newEvent.project = projectOptions[0]
  showAddModal.value = true
}

const onDateChange = (e) => {
  newEvent.date = e.detail.value
}

const onTimeChange = (e) => {
  newEvent.time = e.detail.value
}

const onProjectChange = (e) => {
  newEvent.project = projectOptions[e.detail.value]
}

const saveEvent = () => {
  if (!newEvent.title.trim()) {
    uni.showToast({
      title: '请输入日程标题',
      icon: 'none'
    })
    return
  }
  
  const event = {
    id: 'e' + nextEventId++,
    date: newEvent.date,
    time: newEvent.time,
    title: newEvent.title.trim(),
    project: newEvent.project,
    color: projectColors[newEvent.project] || '#4895ff'
  }
  
  events.value.push(event)
  showAddModal.value = false
  generateCalendar()
  
  uni.showToast({
    title: '日程已添加',
    icon: 'success'
  })
}
</script>

<style>
.calendar-container {
  display: flex;
  flex-direction: column;
  height: 100vh;
  background-color: #f8fafc;
}

.top-navbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 12px 16px;
  background-color: #ffffff;
  border-bottom: 1px solid #e2e8f0;
}

.nav-left {
  display: flex;
  align-items: center;
  gap: 8px;
}

.back-icon-img {
  width: 24px;
  height: 24px;
}

.nav-title {
  font-size: 18px;
  font-weight: 600;
  color: #0f172a;
}

.nav-right {
  padding: 4px;
}

.today-icon-img {
  width: 20px;
  height: 20px;
}

.nav-icon-img {
  width: 20px;
  height: 20px;
}

.placeholder-icon-img {
  width: 60px;
  height: 60px;
}

.fab-icon-img {
  width: 24px;
  height: 24px;
}

.close-icon-img {
  width: 20px;
  height: 20px;
}

.picker-arrow-img {
  width: 16px;
  height: 16px;
}

.calendar-content {
  flex: 1;
  padding-bottom: 80px;
}

.month-selector {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 12px 16px;
  background-color: #ffffff;
}

.month-nav {
  width: 28px;
  height: 28px;
  border-radius: 14px;
  background-color: #f8fafc;
  display: flex;
  align-items: center;
  justify-content: center;
}

.month-nav:active {
  background-color: #e2e8f0;
}

.month-title {
  font-size: 16px;
  font-weight: 600;
  color: #0f172a;
}

.week-header {
  display: grid;
  grid-template-columns: repeat(7, 1fr);
  padding: 8px 12px;
  background-color: #ffffff;
}

.week-day {
  font-size: 12px;
  font-weight: 500;
  color: #64748b;
  text-align: center;
}

.calendar-grid {
  display: grid;
  grid-template-columns: repeat(7, 1fr);
  gap: 2px;
  padding: 4px 12px 12px;
  background-color: #ffffff;
  margin-bottom: 12px;
}

.calendar-cell {
  height: 40px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  border-radius: 6px;
  position: relative;
  transition: all 0.2s;
}

.calendar-cell:active {
  transform: scale(0.95);
}

.calendar-cell.other-month .date-number {
  color: #cbd5e1;
}

.calendar-cell.today {
  background-color: #e0e6f7;
}

.calendar-cell.today .date-number {
  color: #4895ff;
  font-weight: 600;
}

.calendar-cell.selected {
  background-color: #4895ff;
}

.calendar-cell.selected .date-number {
  color: #ffffff;
  font-weight: 600;
}

.date-number {
  font-size: 13px;
  color: #0f172a;
}

.event-dot {
  width: 4px;
  height: 4px;
  border-radius: 2px;
  background-color: #4895ff;
  position: absolute;
  bottom: 4px;
}

.calendar-cell.selected .event-dot {
  background-color: #ffffff;
}

.events-section {
  background-color: #ffffff;
  padding: 16px;
  margin-bottom: 12px;
}

.section-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 12px;
}

.section-title {
  font-size: 16px;
  font-weight: 600;
  color: #0f172a;
}

.event-count {
  font-size: 13px;
  font-weight: 500;
  color: #64748b;
  background-color: #e2e8f0;
  padding: 2px 8px;
  border-radius: 10px;
}

.events-list {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.event-item {
  display: flex;
  gap: 12px;
  padding: 12px;
  background-color: #f8fafc;
  border-radius: 8px;
}

.event-item:active {
  background-color: #e2e8f0;
}

.event-time-indicator {
  width: 4px;
  border-radius: 2px;
  flex-shrink: 0;
}

.event-content {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.event-title {
  font-size: 15px;
  font-weight: 500;
  color: #0f172a;
}

.event-time {
  font-size: 13px;
  color: #64748b;
}

.event-project {
  font-size: 12px;
  color: #94a3b8;
}

.no-events {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 40px 20px;
  background-color: #ffffff;
}

.placeholder-text {
  font-size: 14px;
  color: #94a3b8;
}

.fab-button {
  position: fixed;
  bottom: 24px;
  right: 24px;
  width: 56px;
  height: 56px;
  border-radius: 28px;
  background-color: #4895ff;
  box-shadow: 0 8px 24px rgba(72, 149, 255, 0.4);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 999;
}

.fab-button:active {
  transform: scale(0.95);
  background-color: #336df4;
}

.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: rgba(0, 0, 0, 0.5);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
  padding: 20px;
}

.modal-content {
  width: 100%;
  max-width: 340px;
  background-color: #ffffff;
  border-radius: 16px;
  overflow: hidden;
}

.modal-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 16px 20px;
  border-bottom: 1px solid #e2e8f0;
}

.modal-title {
  font-size: 17px;
  font-weight: 600;
  color: #0f172a;
}

.modal-close {
  width: 32px;
  height: 32px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.modal-body {
  padding: 20px;
}

.form-group {
  margin-bottom: 16px;
}

.form-label {
  display: block;
  font-size: 14px;
  font-weight: 500;
  color: #475569;
  margin-bottom: 8px;
}

.form-input {
  width: 100%;
  height: 44px;
  padding: 0 14px;
  background-color: #f8fafc;
  border: 1px solid #e2e8f0;
  border-radius: 8px;
  font-size: 14px;
  color: #0f172a;
  box-sizing: border-box;
}

.picker-input {
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 100%;
  height: 44px;
  padding: 0 14px;
  background-color: #f8fafc;
  border: 1px solid #e2e8f0;
  border-radius: 8px;
  font-size: 14px;
  color: #0f172a;
  box-sizing: border-box;
}

.modal-footer {
  display: flex;
  gap: 12px;
  padding: 16px 20px;
  border-top: 1px solid #e2e8f0;
}

.btn-cancel {
  flex: 1;
  height: 44px;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: #f1f5f9;
  border-radius: 8px;
}

.btn-cancel:active {
  background-color: #e2e8f0;
}

.btn-text {
  font-size: 15px;
  font-weight: 500;
  color: #64748b;
}

.btn-confirm {
  flex: 1;
  height: 44px;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: #4895ff;
  border-radius: 8px;
}

.btn-confirm:active {
  background-color: #336df4;
}

.btn-text-white {
  font-size: 15px;
  font-weight: 500;
  color: #ffffff;
}
</style>
