"use client"

import { useState } from "react"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { WorkflowEditorModal } from "@/components/workflow-editor-modal"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  FileText,
  ListTree,
  Eye,
  ChevronRight,
  ChevronDown,
  Circle,
  CheckCircle2,
  Clock,
  Presentation,
  MessageSquare,
  Download,
  TrendingUp,
  TrendingDown,
  AlertCircle,
  Target,
  BarChart3,
  CheckCircle,
  User,
} from "lucide-react"
import { SmartAssetsPanel } from "@/components/smart-assets-panel"
import type { WorkflowData } from "@/lib/project-types"

interface WorkPanelProps {
  scenario: "default" | "history" | "business"
  projectName: string
  workflow: WorkflowData
  onWorkflowUpdate: (workflow: WorkflowData) => void
  onWorkflowSave: () => void
  showContentOnly?: boolean
}

export function WorkPanel({
  scenario,
  projectName,
  workflow,
  onWorkflowUpdate,
  onWorkflowSave,
  showContentOnly = true,
}: WorkPanelProps) {
  const [expandedTasks, setExpandedTasks] = useState<string[]>(["task-1", "task-3"])
  const [isWorkflowModalOpen, setIsWorkflowModalOpen] = useState(false)
  const [activeTab, setActiveTab] = useState("tasks")

  const toggleTask = (taskId: string) => {
    setExpandedTasks((prev) => (prev.includes(taskId) ? prev.filter((id) => id !== taskId) : [...prev, taskId]))
  }

  return (
    <>
      <div className="flex flex-col h-full bg-white">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="flex flex-col h-full">
          {/* Tabs Header - 转换所有标签为中文 */}
          <div className="border-b border-slate-200 px-6">
            <TabsList className="h-16 w-full justify-start gap-1 bg-transparent p-0">
              <TabsTrigger
                value="tasks"
                className="gap-2 rounded-lg px-4 py-1 text-slate-400 data-[state=active]:text-[#1356f0]"
              >
                <ListTree className="h-11 w-11" />
                <span className="text-xl">任务树</span>
              </TabsTrigger>
              <TabsTrigger
                value="assets"
                className="gap-2 rounded-lg px-4 py-1 text-slate-400 data-[state=active]:text-[#1356f0]"
              >
                <FileText className="h-11 w-11" />
                <span className="text-xl">资产</span>
              </TabsTrigger>
              <TabsTrigger
                value="preview"
                className="gap-2 rounded-lg px-4 py-1 text-slate-400 data-[state=active]:text-[#1356f0]"
              >
                <Eye className="h-11 w-11" />
                <span className="text-xl">实时预览</span>
              </TabsTrigger>
              {scenario === "default" && (
                <TabsTrigger
                  value="progress"
                  className="gap-2 rounded-lg px-4 py-1 text-slate-400 data-[state=active]:text-[#1356f0]"
                >
                  <BarChart3 className="h-11 w-11" />
                  <span className="text-xl">进度管理</span>
                </TabsTrigger>
              )}
            </TabsList>
          </div>

          {showContentOnly ? (
            <>
              {/* Task Tree Tab - 转换任务相关文本为中文 */}
              <TabsContent value="tasks" className="flex-1 p-6 m-0 overflow-y-auto">
                <div className="mb-4 flex items-center justify-between">
                  <h3 className="text-xl font-semibold text-slate-900">项目工作分解结构</h3>
                  <Button
                    size="sm"
                    variant="outline"
                    className="border-slate-400 text-black hover:bg-slate-50 bg-transparent text-base"
                    onClick={() => setIsWorkflowModalOpen(true)}
                  >
                    修改计划
                  </Button>
                </div>

                <div className="space-y-2">
                  {/* Task 1 - 史料搜集 */}
                  <div className="rounded-lg border-2 border-slate-200" style={{ backgroundColor: '#e4edfc' }}>
                    <button
                      onClick={() => toggleTask("task-1")}
                      className="flex w-full items-center gap-2 p-3 text-left hover:bg-[#cdd5f0]"
                    >
                      {expandedTasks.includes("task-1") ? (
                        <ChevronDown className="h-5 w-5 text-slate-600" />
                      ) : (
                        <ChevronRight className="h-5 w-5 text-slate-600" />
                      )}
                      <Clock className="h-5 w-5 text-slate-600" />
                      <span className="flex-1 text-lg font-medium text-slate-900">
                        {scenario === "history" ? "1. 史料搜集与整理" : "1. 需求分析"}
                      </span>
                      <Badge variant="outline" className="border-slate-400 text-black bg-transparent text-base">进行中</Badge>
                    </button>
                    {expandedTasks.includes("task-1") && (
                      <div className="space-y-1 border-t border-slate-200 bg-white rounded-b-lg p-3 pl-10">
                        <div className="flex items-center gap-2 rounded bg-slate-50 py-1.5">
                          <Clock className="h-4 w-4 text-slate-600" />
                          <span className="flex-1 text-lg font-medium text-slate-900">
                            {scenario === "history" ? "1.1 一级文献筛选（清史稿、洋务运动档案）" : "1.1 用户访谈"}
                          </span>
                          <Avatar className="h-8 w-8">
                            <AvatarImage src="/gdnt.jpg" />
                            <AvatarFallback className="bg-emerald-600 text-white">古</AvatarFallback>
                          </Avatar>
                        </div>
                        <div className="flex items-center gap-2 py-1.5">
                          <Circle className="h-4 w-4 text-slate-300" />
                          <span className="flex-1 text-lg text-slate-500">
                            {scenario === "history" ? "1.2 二手资料阅读（现代学者研究）" : "1.2 功能优先级"}
                          </span>
                          <Avatar className="h-8 w-8">
                            <AvatarImage src="/xd.jpg" />
                            <AvatarFallback className="bg-blue-600 text-white">萧</AvatarFallback>
                          </Avatar>
                        </div>
                        <div className="flex items-center gap-2 py-1.5">
                          <Circle className="h-4 w-4 text-slate-300" />
                          <span className="flex-1 text-lg text-slate-500">
                            {scenario === "history" ? "1.3 史料考证与真实性验证" : "1.3 竞品分析"}
                          </span>
                          <Avatar className="h-8 w-8">
                            <AvatarImage src="/ymqx.jpg" />
                            <AvatarFallback className="bg-purple-600 text-white">一</AvatarFallback>
                          </Avatar>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Task 2 - 背景分析 */}
                  <div className="rounded-lg border border-slate-200 bg-white">
                    <button
                      onClick={() => toggleTask("task-2")}
                      className="flex w-full items-center gap-2 p-3 text-left hover:bg-slate-50"
                    >
                      {expandedTasks.includes("task-2") ? (
                        <ChevronDown className="h-5 w-5 text-slate-600" />
                      ) : (
                        <ChevronRight className="h-5 w-5 text-slate-600" />
                      )}
                      <Circle className="h-5 w-5 text-slate-300" />
                      <span className="flex-1 text-lg font-medium text-slate-900">
                        {scenario === "history" ? "2. 时代背景分析" : "2. 界面设计"}
                      </span>
                      <Badge variant="outline" className="text-base">待办</Badge>
                    </button>
                    {expandedTasks.includes("task-2") && (
                      <div className="space-y-1 border-t border-slate-100 p-3 pl-10">
                        <div className="flex items-center gap-2 py-1.5">
                          <Circle className="h-4 w-4 text-slate-300" />
                          <span className="flex-1 text-lg text-slate-500">
                            {scenario === "history" ? "2.1 晚清政治经济形势梳理" : "2.1 低保真原型"}
                          </span>
                          <Avatar className="h-8 w-8">
                            <AvatarImage src="/gdnt.jpg" />
                            <AvatarFallback className="bg-emerald-600 text-white">古</AvatarFallback>
                          </Avatar>
                        </div>
                        <div className="flex items-center gap-2 py-1.5">
                          <Circle className="h-4 w-4 text-slate-300" />
                          <span className="flex-1 text-lg text-slate-500">
                            {scenario === "history" ? "2.2 列强侵略与民族危机" : "2.2 UI视觉设计"}
                          </span>
                          <Avatar className="h-8 w-8">
                            <AvatarImage src="/xd.jpg" />
                            <AvatarFallback className="bg-blue-600 text-white">萧</AvatarFallback>
                          </Avatar>
                        </div>
                        <div className="flex items-center gap-2 py-1.5">
                          <Circle className="h-4 w-4 text-slate-300" />
                          <span className="flex-1 text-lg text-slate-500">
                            {scenario === "history" ? "2.3 社会思潮演变分析" : "2.3 交互动效"}
                          </span>
                          <Avatar className="h-8 w-8">
                            <AvatarImage src="/ymqx.jpg" />
                            <AvatarFallback className="bg-purple-600 text-white">一</AvatarFallback>
                          </Avatar>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Task 3 - 主要事件梳理 */}
                  <div className="rounded-lg border border-slate-200 bg-white">
                    <button
                      onClick={() => toggleTask("task-3")}
                      className="flex w-full items-center gap-2 p-3 text-left hover:bg-slate-50"
                    >
                      {expandedTasks.includes("task-3") ? (
                        <ChevronDown className="h-5 w-5 text-slate-600" />
                      ) : (
                        <ChevronRight className="h-5 w-5 text-slate-600" />
                      )}
                      <Circle className="h-5 w-5 text-slate-300" />
                      <span className="flex-1 text-lg font-medium text-slate-900">
                        {scenario === "history" ? "3. 主要事件梳理" : "3. 后端开发"}
                      </span>
                      <Badge variant="outline" className="text-base">待办</Badge>
                    </button>
                    {expandedTasks.includes("task-3") && (
                      <div className="space-y-1 border-t border-slate-100 p-3 pl-10">
                        <div className="flex items-center gap-2 py-1.5">
                          <Circle className="h-4 w-4 text-slate-300" />
                          <span className="flex-1 text-lg text-slate-700">
                            {scenario === "history" ? "3.1 洋务运动起因（鸦片战争后）" : "3.1 数据库架构"}
                          </span>
                          <Avatar className="h-8 w-8">
                            <AvatarImage src="/gdnt.jpg" />
                            <AvatarFallback className="bg-emerald-600 text-white">古</AvatarFallback>
                          </Avatar>
                        </div>
                        <div className="flex items-center gap-2 py-1.5">
                          <Circle className="h-4 w-4 text-slate-300" />
                          <span className="flex-1 text-lg text-slate-700">
                            {scenario === "history" ? "3.2 军事工业改革（安庆内军械所）" : "3.2 API接口"}
                          </span>
                          <Avatar className="h-8 w-8">
                            <AvatarImage src="/xd.jpg" />
                            <AvatarFallback className="bg-blue-600 text-white">萧</AvatarFallback>
                          </Avatar>
                        </div>
                        <div className="flex items-center gap-2 py-1.5">
                          <Circle className="h-4 w-4 text-slate-300" />
                          <span className="flex-1 text-lg text-slate-700">
                            {scenario === "history" ? "3.3 民用工业发展（轮船招商局）" : "3.3 身份验证"}
                          </span>
                          <Avatar className="h-8 w-8">
                            <AvatarImage src="/ymqx.jpg" />
                            <AvatarFallback className="bg-purple-600 text-white">一</AvatarFallback>
                          </Avatar>
                        </div>
                        <div className="flex items-center gap-2 py-1.5">
                          <Circle className="h-4 w-4 text-slate-300" />
                          <span className="flex-1 text-lg text-slate-700">
                            {scenario === "history" ? "3.4 教育改革（京师同文馆）" : "3.4 支付集成"}
                          </span>
                          <Avatar className="h-8 w-8">
                            <AvatarImage src="/gdnt.jpg" />
                            <AvatarFallback className="bg-emerald-600 text-white">古</AvatarFallback>
                          </Avatar>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Task 4 - 历史影响评估 */}
                  <div className="rounded-lg border border-slate-200 bg-white">
                    <button
                      onClick={() => toggleTask("task-4")}
                      className="flex w-full items-center gap-2 p-3 text-left hover:bg-slate-50"
                    >
                      {expandedTasks.includes("task-4") ? (
                        <ChevronDown className="h-5 w-5 text-slate-600" />
                      ) : (
                        <ChevronRight className="h-5 w-5 text-slate-600" />
                      )}
                      <Circle className="h-5 w-5 text-slate-300" />
                      <span className="flex-1 text-lg font-medium text-slate-900">
                        {scenario === "history" ? "4. 历史影响评估" : "4. 测试与质保"}
                      </span>
                      <Badge variant="outline" className="text-base">待办</Badge>
                    </button>
                    {expandedTasks.includes("task-4") && (
                      <div className="space-y-1 border-t border-slate-100 p-3 pl-10">
                        <div className="flex items-center gap-2 py-1.5">
                          <Circle className="h-4 w-4 text-slate-300" />
                          <span className="flex-1 text-lg text-slate-700">
                            {scenario === "history" ? "4.1 积极影响分析（工业基础）" : "4.1 单元测试"}
                          </span>
                          <Avatar className="h-8 w-8">
                            <AvatarImage src="/xd.jpg" />
                            <AvatarFallback className="bg-blue-600 text-white">萧</AvatarFallback>
                          </Avatar>
                        </div>
                        <div className="flex items-center gap-2 py-1.5">
                          <Circle className="h-4 w-4 text-slate-300" />
                          <span className="flex-1 text-lg text-slate-700">
                            {scenario === "history" ? "4.2 局限性探讨（体制束缚）" : "4.2 集成测试"}
                          </span>
                          <Avatar className="h-8 w-8">
                            <AvatarImage src="/ymqx.jpg" />
                            <AvatarFallback className="bg-purple-600 text-white">一</AvatarFallback>
                          </Avatar>
                        </div>
                        <div className="flex items-center gap-2 py-1.5">
                          <Circle className="h-4 w-4 text-slate-300" />
                          <span className="flex-1 text-lg text-slate-700">
                            {scenario === "history" ? "4.3 对后世改革的启示" : "4.3 性能优化"}
                          </span>
                          <Avatar className="h-8 w-8">
                            <AvatarImage src="/gdnt.jpg" />
                            <AvatarFallback className="bg-emerald-600 text-white">古</AvatarFallback>
                          </Avatar>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Task 5 - 论文撰写 */}
                  <div className="rounded-lg border border-slate-200 bg-white">
                    <button
                      onClick={() => toggleTask("task-5")}
                      className="flex w-full items-center gap-2 p-3 text-left hover:bg-slate-50"
                    >
                      {expandedTasks.includes("task-5") ? (
                        <ChevronDown className="h-5 w-5 text-slate-600" />
                      ) : (
                        <ChevronRight className="h-5 w-5 text-slate-600" />
                      )}
                      <Circle className="h-5 w-5 text-slate-300" />
                      <span className="flex-1 text-lg font-medium text-slate-900">
                        {scenario === "history" ? "5. 论文撰写与格式规范" : "5. 项目部署"}
                      </span>
                      <Badge variant="outline" className="text-base">待办</Badge>
                    </button>
                    {expandedTasks.includes("task-5") && (
                      <div className="space-y-1 border-t border-slate-100 p-3 pl-10">
                        <div className="flex items-center gap-2 py-1.5">
                          <Circle className="h-4 w-4 text-slate-300" />
                          <span className="flex-1 text-lg text-slate-700">
                            {scenario === "history" ? "5.1 摘要与关键词撰写" : "5.1 服务器部署"}
                          </span>
                          <Avatar className="h-8 w-8">
                            <AvatarImage src="/gdnt.jpg" />
                            <AvatarFallback className="bg-emerald-600 text-white">古</AvatarFallback>
                          </Avatar>
                        </div>
                        <div className="flex items-center gap-2 py-1.5">
                          <Circle className="h-4 w-4 text-slate-300" />
                          <span className="flex-1 text-lg text-slate-700">
                            {scenario === "history" ? "5.2 引用格式统一（芝加哥格式）" : "5.2 域名配置"}
                          </span>
                          <Avatar className="h-8 w-8">
                            <AvatarImage src="/xd.jpg" />
                            <AvatarFallback className="bg-blue-600 text-white">萧</AvatarFallback>
                          </Avatar>
                        </div>
                        <div className="flex items-center gap-2 py-1.5">
                          <Circle className="h-4 w-4 text-slate-300" />
                          <span className="flex-1 text-lg text-slate-700">
                            {scenario === "history" ? "5.3 语言润色与查重检查" : "5.3 监控配置"}
                          </span>
                          <Avatar className="h-8 w-8">
                            <AvatarImage src="/ymqx.jpg" />
                            <AvatarFallback className="bg-purple-600 text-white">一</AvatarFallback>
                          </Avatar>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </TabsContent>

              {/* Assets Tab */}
              <TabsContent value="assets" className="flex-1 m-0">
                <SmartAssetsPanel scenario={scenario} />
              </TabsContent>

              {/* History Report Preview - 转换报告相关文本为中文 */}
              {scenario === "history" && (
                <TabsContent value="preview" className="flex-1 m-0 overflow-y-auto">
                  <div className="flex flex-col">
                    <div className="border-b border-slate-200 px-6 py-3 bg-white sticky top-0 z-10">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <Badge variant="outline" className="border-slate-400 text-black text-sm">
                            <div className="mr-1 h-2 w-2 rounded-full bg-slate-900"></div>
                            实时渲染
                          </Badge>
                          <span className="text-sm text-slate-500">最后更新 2分钟前</span>
                        </div>
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                        <Button
                          size="sm"
                              className="gap-2 text-black text-sm hover:bg-slate-100 bg-white"
                              variant="ghost"
                        >
                              <Download className="h-5 w-5" />
                              导出
                              <ChevronDown className="h-4 w-4" />
                        </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            <DropdownMenuItem>
                              <Presentation className="h-4 w-4 mr-2" />
                              生成PPT
                            </DropdownMenuItem>
                            <DropdownMenuItem>
                              <FileText className="h-4 w-4 mr-2" />
                              导出Word
                            </DropdownMenuItem>
                            <DropdownMenuItem>
                              <FileText className="h-4 w-4 mr-2" />
                              导出PDF
                            </DropdownMenuItem>
                            <DropdownMenuItem>
                              <FileText className="h-4 w-4 mr-2" />
                              导出MD
                            </DropdownMenuItem>
                            <DropdownMenuItem>
                              <FileText className="h-4 w-4 mr-2" />
                              导出HTML
                            </DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </div>
                    </div>

                    <div className="bg-slate-50 p-6">
                      <div className="mx-auto max-w-4xl rounded-lg border border-slate-200 bg-white p-12 shadow-sm font-serif">
                        <div className="mb-12 text-center border-b-2 border-slate-900 pb-8">
                          <h1 className="mb-4 text-4xl font-bold text-slate-900">西学东渐运动：历史分析</h1>
                          <p className="text-lg text-slate-600">对现代中国发展的影响</p>
                          <div className="mt-6 text-sm text-slate-500">
                            <p>古德奈特、萧祷、一墨乾行</p>
                            <p>现代历史课程</p>
                            <p>{new Date().toLocaleDateString()}</p>
                          </div>
                        </div>

                        <div className="relative mb-10">
                          <div className="absolute -left-8 top-1 flex items-center gap-2">
                            <div className="h-8 w-1 rounded-full bg-emerald-500"></div>
                            <Avatar className="h-6 w-6">
                              <AvatarImage src="/gdnt.jpg" />
                              <AvatarFallback className="bg-emerald-600 text-white text-xs">古</AvatarFallback>
                            </Avatar>
                          </div>
                          <h2 className="mb-4 text-2xl font-bold text-slate-900">第一章：历史背景</h2>
                          <p className="mb-4 text-base leading-loose text-slate-700">
                            洋务运动，又称自强运动，是晚清时期在第一次和第二次鸦片战争失败后发起的一系列制度改革。从1860年代开始，持续到大约1895年，这场运动代表了中国首次系统性地采用西方技术和组织方法，同时保持传统儒家价值观的尝试。
                          </p>
                          <p className="mb-4 text-base leading-loose text-slate-700">
                            李鸿章、曾国藩、左宗棠等关键人物倡导了这场改革，建立了现代兵工厂、造船厂和军事学院。根据原始历史文献，李鸿章曾有名言：“中国危在旦夕，无暇从容择从善而行”，这句话概括了改革的紧迫性。
                          </p>
                          <div className="rounded-lg border-l-4 border-emerald-600 bg-emerald-50 p-4 my-6">
                            <p className="text-sm font-semibold text-emerald-900 mb-2">原始资料：</p>
                            <p className="text-sm italic text-slate-700 leading-relaxed">
                              “师夷长技以制夷。” — 魏源，《海国图志》，1844年
                            </p>
                          </div>
                          <Badge variant="secondary" className="bg-emerald-100 text-emerald-700 text-xs">
                            已完成 • 古德奈特
                          </Badge>
                        </div>

                        <div className="relative mb-10">
                          <div className="absolute -left-8 top-1 flex items-center gap-2">
                            <div className="h-8 w-1 rounded-full bg-blue-500 animate-pulse"></div>
                            <Avatar className="h-6 w-6 ring-2 ring-blue-300 ring-offset-2">
                              <AvatarImage src="/xd.jpg" />
                              <AvatarFallback className="bg-blue-600 text-white text-xs">萧</AvatarFallback>
                            </Avatar>
                          </div>
                          <div className="absolute -right-12 top-0">
                            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-blue-100 text-blue-700 shadow-sm">
                              <MessageSquare className="h-4 w-4" />
                            </div>
                          </div>
                          <h2 className="mb-4 text-2xl font-bold text-slate-900">第二章：经济与社会影响</h2>
                          <p className="mb-4 text-base leading-loose text-slate-700">
                            洋务运动发起的经济转型从根本上改变了中国的工业格局。1865年江南制造总局、1866年福州船政局以及其他众多现代企业的建立，标志着中国工业化的开端。这些机构不仅生产军事装备，还培养了新一代中国工程师和技术人员。
                          </p>
                          <p className="mb-4 text-base leading-loose text-slate-700 bg-blue-50 p-2 rounded">
                            社会影响同样深远。该运动通过强调技术技能和实践知识，挑战了传统的中国士大夫文化
                            <span className="inline-block h-3 w-1 bg-blue-600 animate-pulse ml-1"></span>
                          </p>
                          <Badge className="bg-blue-600 text-white text-xs">进行中 • 萧祷正在输入...</Badge>
                        </div>

                        <div className="relative mb-10 opacity-40">
                          <div className="absolute -left-8 top-1 flex items-center gap-2">
                            <div className="h-8 w-1 rounded-full bg-slate-300"></div>
                            <Avatar className="h-6 w-6">
                              <AvatarImage src="/ymqx.jpg" />
                              <AvatarFallback className="bg-purple-600 text-white text-xs">一</AvatarFallback>
                            </Avatar>
                          </div>
                          <h2 className="mb-4 text-2xl font-bold text-slate-500">第三章：批判性分析与结论</h2>
                          <p className="text-base leading-loose text-slate-400">
                            [本章将分析洋务运动的成就和局限性，探讨为何改革最终未能阻止中国在甲午战争中战败...]
                          </p>
                          <Badge variant="outline" className="text-xs mt-4">
                            待办 • 一墨乾行
                          </Badge>
                        </div>

                        <div className="mt-12 pt-8 border-t border-slate-200">
                          <h3 className="mb-4 text-xl font-bold text-slate-900">参考文献</h3>
                          <div className="space-y-2 text-sm text-slate-700 leading-relaxed">
                            <p className="pl-6 -indent-6">
                              1. Fairbank, John K. "The Self-Strengthening Movement, 1861-1895." Cambridge History of
                              China, Vol. 10, 1978.
                            </p>
                            <p className="pl-6 -indent-6">
                              2. Li Hongzhang. "Letter to the Zongli Yamen." Historical Archives of the Qing Dynasty,
                              1872.
                            </p>
                            <p className="pl-6 -indent-6">
                              3. Wei Yuan. Illustrated Treatise on the Maritime Kingdoms (海國圖志). 1844.
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </TabsContent>
              )}

              {/* Business Preview - SWOT Analysis */}
              {scenario === "business" && (
                <TabsContent value="preview" className="flex-1 m-0 overflow-y-auto">
                  <div className="flex flex-col">
                    <div className="border-b border-slate-200 px-6 py-3 bg-white sticky top-0 z-10">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <Badge variant="outline" className="border-slate-400 text-black text-sm">
                            <div className="mr-1 h-2 w-2 rounded-full bg-slate-900"></div>
                            实时渲染
                          </Badge>
                          <span className="text-sm text-slate-500">最后更新 2分钟前</span>
                        </div>
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                        <Button
                          size="sm"
                              className="gap-2 text-black text-sm hover:bg-slate-100 bg-white"
                              variant="ghost"
                        >
                              <Download className="h-5 w-5" />
                              导出
                              <ChevronDown className="h-4 w-4" />
                        </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            <DropdownMenuItem>
                              <Presentation className="h-4 w-4 mr-2" />
                              生成PPT
                            </DropdownMenuItem>
                            <DropdownMenuItem>
                              <FileText className="h-4 w-4 mr-2" />
                              导出Word
                            </DropdownMenuItem>
                            <DropdownMenuItem>
                              <FileText className="h-4 w-4 mr-2" />
                              导出PDF
                            </DropdownMenuItem>
                            <DropdownMenuItem>
                              <FileText className="h-4 w-4 mr-2" />
                              导出MD
                            </DropdownMenuItem>
                            <DropdownMenuItem>
                              <FileText className="h-4 w-4 mr-2" />
                              导出HTML
                            </DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </div>
                    </div>

                    <div className="bg-slate-50 p-6">
                      <div className="mx-auto max-w-6xl space-y-6">
                        {/* SWOT Matrix - 2x2 Grid */}
                        <div className="grid grid-cols-2 gap-4">
                          {/* Strengths */}
                          <div className="rounded-lg border-2 bg-white p-6 relative" style={{ borderColor: '#4895ff' }}>
                            <div className="absolute -left-4 top-4 flex items-center gap-2">
                              <div className="h-8 w-1 rounded-full animate-pulse" style={{ backgroundColor: '#4895ff' }}></div>
                              <Avatar className="h-6 w-6 ring-2" style={{ ringColor: '#e4edfc' }}>
                                <AvatarImage src="/gdnt.jpg" />
                                <AvatarFallback className="bg-emerald-600 text-white text-xs">古</AvatarFallback>
                              </Avatar>
                            </div>
                            <div className="flex items-center gap-2 mb-4">
                              <TrendingUp className="h-5 w-5" style={{ color: '#4895ff' }} />
                              <h3 className="text-lg font-bold text-slate-900">优势 Strengths</h3>
                              <Badge className="text-white text-xs ml-auto" style={{ backgroundColor: '#4895ff' }}>更新中...</Badge>
                            </div>
                            <ul className="space-y-3 text-sm text-slate-700">
                              <li className="flex items-start gap-2 p-3 rounded" style={{ backgroundColor: '#e4edfc' }}>
                                <span className="font-bold" style={{ color: '#4895ff' }}>•</span>
                                <span>强劲的营收增长（同比23%）显示市场需求</span>
                              </li>
                              <li className="flex items-start gap-2 p-3 rounded animate-pulse" style={{ backgroundColor: '#e4edfc' }}>
                                <span className="font-bold" style={{ color: '#4895ff' }}>•</span>
                                <span>充足的现金储备（1280万美元）提供财务灵活性</span>
                              </li>
                              <li className="flex items-start gap-2">
                                <span className="font-bold" style={{ color: '#4895ff' }}>•</span>
                                <span>EBITDA利润率提升显示运营效率</span>
                              </li>
                              <li className="flex items-start gap-2">
                                <span className="font-bold" style={{ color: '#4895ff' }}>•</span>
                                <span>在核心市场建立的品牌影响力</span>
                              </li>
                              <li className="flex items-start gap-2">
                                <span className="font-bold" style={{ color: '#4895ff' }}>•</span>
                                <span>强大的技术团队和研发能力</span>
                              </li>
                            </ul>
                          </div>

                          {/* Weaknesses */}
                          <div className="rounded-lg border-2 border-red-300 bg-white p-6 relative">
                            <div className="flex items-center gap-2 mb-4">
                              <TrendingDown className="h-5 w-5 text-red-600" />
                              <h3 className="text-lg font-bold text-red-900">劣势 Weaknesses</h3>
                            </div>
                            <ul className="space-y-3 text-sm text-slate-700">
                              <li className="flex items-start gap-2">
                                <span className="text-red-600 font-bold">•</span>
                                <span>高客户获取成本限制盈利能力</span>
                              </li>
                              <li className="flex items-start gap-2">
                                <span className="text-red-600 font-bold">•</span>
                                <span>地域多样化有限（主要为国内市场）</span>
                              </li>
                              <li className="flex items-start gap-2">
                                <span className="text-red-600 font-bold">•</span>
                                <span>技术岗位依赖关键人员</span>
                              </li>
                              <li className="flex items-start gap-2">
                                <span className="text-red-600 font-bold">•</span>
                                <span>产品开发周期相对竞争对手较慢</span>
                              </li>
                            </ul>
                          </div>

                          {/* Opportunities */}
                          <div className="rounded-lg border-2 border-blue-300 bg-white p-6 relative">
                            <div className="absolute -left-4 top-24 flex items-center gap-2">
                              <div className="h-6 w-1 rounded-full bg-blue-500"></div>
                              <Avatar className="h-6 w-6">
                                <AvatarImage src="/xd.jpg" />
                                <AvatarFallback className="bg-blue-600 text-white text-xs">萧</AvatarFallback>
                              </Avatar>
                            </div>
                            <div className="flex items-center gap-2 mb-4">
                              <Target className="h-5 w-5 text-blue-600" />
                              <h3 className="text-lg font-bold text-blue-900">机会 Opportunities</h3>
                            </div>
                            <ul className="space-y-3 text-sm text-slate-700">
                              <li className="flex items-start gap-2">
                                <span className="text-blue-600 font-bold">•</span>
                                <span>不断扩大的国际市场需求增长</span>
                              </li>
                              <li className="flex items-start gap-2">
                                <span className="text-blue-600 font-bold">•</span>
                                <span>与我们专业领域契合的新兴AI/ML技术</span>
                              </li>
                              <li className="flex items-start gap-2">
                                <span className="text-blue-600 font-bold">•</span>
                                <span>与企业客户的战略合作机会</span>
                              </li>
                              <li className="flex items-start gap-2">
                                <span className="text-blue-600 font-bold">•</span>
                                <span>政府对技术创新的激励政策</span>
                              </li>
                            </ul>
                          </div>

                          {/* Threats */}
                          <div className="rounded-lg border-2 border-orange-300 bg-white p-6 relative">
                            <div className="absolute -left-4 top-16 flex items-center gap-2">
                              <div className="h-4 w-1 rounded-full bg-purple-500"></div>
                              <Avatar className="h-6 w-6">
                                <AvatarImage src="/ymqx.jpg" />
                                <AvatarFallback className="bg-purple-600 text-white text-xs">一</AvatarFallback>
                              </Avatar>
                            </div>
                            <div className="flex items-center gap-2 mb-4">
                              <AlertCircle className="h-5 w-5 text-orange-600" />
                              <h3 className="text-lg font-bold text-orange-900">威胁 Threats</h3>
                            </div>
                            <ul className="space-y-3 text-sm text-slate-700">
                              <li className="flex items-start gap-2">
                                <span className="text-orange-600 font-bold">•</span>
                                <span>资金充足的创业公司带来激烈竞争</span>
                              </li>
                              <li className="flex items-start gap-2">
                                <span className="text-orange-600 font-bold">•</span>
                                <span>快速的技术变革需要持续适应</span>
                              </li>
                              <li className="flex items-start gap-2">
                                <span className="text-orange-600 font-bold">•</span>
                                <span>数据隐私和AI治理的监管不确定性</span>
                              </li>
                              <li className="flex items-start gap-2">
                                <span className="text-orange-600 font-bold">•</span>
                                <span>经济下行影响企业支出</span>
                              </li>
                            </ul>
                          </div>
                        </div>

                        {/* Data Visualization from Excel */}
                        <div className="rounded-lg border border-slate-200 bg-white p-6">
                          <h3 className="mb-4 text-lg font-bold text-slate-900">财务表现（来自Excel数据）</h3>
                          <div className="grid grid-cols-3 gap-4 mb-6">
                            <div className="rounded-lg border p-4" style={{ borderColor: '#4895ff', backgroundColor: '#e4edfc' }}>
                              <p className="text-sm text-slate-600 mb-1">营收</p>
                              <p className="text-2xl font-bold" style={{ color: '#336df4' }}>$45.2M</p>
                              <p className="text-xs" style={{ color: '#4895ff' }}>↑ 同比23%</p>
                            </div>
                            <div className="rounded-lg border p-4" style={{ borderColor: '#4895ff', backgroundColor: '#e4edfc' }}>
                              <p className="text-sm text-slate-600 mb-1">EBITDA利润率</p>
                              <p className="text-2xl font-bold" style={{ color: '#336df4' }}>18.5%</p>
                              <p className="text-xs" style={{ color: '#4895ff' }}>↑ 从15.2%</p>
                            </div>
                            <div className="rounded-lg border p-4" style={{ borderColor: '#4895ff', backgroundColor: '#e4edfc' }}>
                              <p className="text-sm text-slate-600 mb-1">现金储备</p>
                              <p className="text-2xl font-bold" style={{ color: '#336df4' }}>$12.8M</p>
                              <p className="text-xs" style={{ color: '#4895ff' }}>强劲地位</p>
                            </div>
                          </div>

                          {/* Simple Bar Chart Visualization */}
                          <div className="space-y-3">
                            <div>
                              <div className="flex items-center justify-between mb-1">
                                <span className="text-sm text-slate-700">Q1 2024</span>
                                <span className="text-sm font-medium text-slate-900">$9.8M</span>
                              </div>
                              <div className="h-8 w-full rounded-full bg-slate-100">
                                <div
                                  className="h-8 rounded-full"
                                  style={{ width: "65%", background: 'linear-gradient(to right, #4895ff, #336df4)' }}
                                ></div>
                              </div>
                            </div>
                            <div>
                              <div className="flex items-center justify-between mb-1">
                                <span className="text-sm text-slate-700">Q2 2024</span>
                                <span className="text-sm font-medium text-slate-900">$10.5M</span>
                              </div>
                              <div className="h-8 w-full rounded-full bg-slate-100">
                                <div
                                  className="h-8 rounded-full"
                                  style={{ width: "70%", background: 'linear-gradient(to right, #4895ff, #336df4)' }}
                                ></div>
                              </div>
                            </div>
                            <div>
                              <div className="flex items-center justify-between mb-1">
                                <span className="text-sm text-slate-700">Q3 2024</span>
                                <span className="text-sm font-medium text-slate-900">$11.9M</span>
                              </div>
                              <div className="h-8 w-full rounded-full bg-slate-100">
                                <div
                                  className="h-8 rounded-full"
                                  style={{ width: "79%", background: 'linear-gradient(to right, #4895ff, #336df4)' }}
                                ></div>
                              </div>
                            </div>
                            <div>
                              <div className="flex items-center justify-between mb-1">
                                <span className="text-sm text-slate-700">Q4 2024</span>
                                <span className="text-sm font-medium text-slate-900">$13.0M</span>
                              </div>
                              <div className="h-8 w-full rounded-full bg-slate-100">
                                <div
                                  className="h-8 rounded-full"
                                  style={{ width: "87%", background: 'linear-gradient(to right, #4895ff, #336df4)' }}
                                ></div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </TabsContent>
              )}

              {/* Default Preview Tab - 转换默认预览为中文 */}
              {scenario === "default" && (
                <TabsContent value="preview" className="flex-1 m-0 overflow-y-auto">
                  <div className="flex flex-col">
                    {/* Preview Toolbar */}
                    <div className="border-b border-slate-200 px-6 py-3 bg-white sticky top-0 z-10">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <Badge variant="outline" className="border-slate-400 text-black text-sm">
                            <div className="mr-1 h-2 w-2 rounded-full bg-slate-900"></div>
                            实时渲染
                          </Badge>
                          <span className="text-sm text-slate-500">最后更新 2分钟前</span>
                        </div>
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                        <Button
                          size="sm"
                          className="gap-2 text-black text-sm hover:bg-slate-100 bg-white"
                          variant="ghost"
                        >
                              <Download className="h-5 w-5" />
                              导出
                              <ChevronDown className="h-4 w-4" />
                        </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            <DropdownMenuItem>
                              <Presentation className="h-4 w-4 mr-2" />
                              生成PPT
                            </DropdownMenuItem>
                            <DropdownMenuItem>
                              <FileText className="h-4 w-4 mr-2" />
                              导出Word
                            </DropdownMenuItem>
                            <DropdownMenuItem>
                              <FileText className="h-4 w-4 mr-2" />
                              导出PDF
                            </DropdownMenuItem>
                            <DropdownMenuItem>
                              <FileText className="h-4 w-4 mr-2" />
                              导出MD
                            </DropdownMenuItem>
                            <DropdownMenuItem>
                              <FileText className="h-4 w-4 mr-2" />
                              导出HTML
                            </DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </div>
                    </div>

                    {/* Document Preview */}
                    <div className="bg-slate-50 p-6">
                      <div className="mx-auto max-w-4xl rounded-lg border border-slate-200 bg-white p-12 shadow-sm">
                        {/* Document Header */}
                        <div className="mb-8 border-b border-slate-200 pb-6">
                          <h1 className="mb-2 text-3xl font-bold text-slate-900">智慧养老应用</h1>
                          <p className="text-sm text-slate-500">项目提案与技术规格</p>
                          <div className="mt-4 flex items-center gap-4 text-xs text-slate-500">
                            <span>团队：智慧养老</span>
                            <span>•</span>
                            <span>状态：开发中</span>
                            <span>•</span>
                            <span>更新：{new Date().toLocaleDateString()}</span>
                          </div>
                        </div>

                        {/* Section 1 - With live indicator */}
                        <div className="relative mb-8">
                          <div className="absolute -left-8 top-1 flex items-center gap-2">
                            <div className="h-6 w-1 rounded-full bg-emerald-500"></div>
                            <Avatar className="h-6 w-6 opacity-0 transition-opacity group-hover:opacity-100">
                              <AvatarFallback className="bg-emerald-600 text-[10px] text-white">JD</AvatarFallback>
                            </Avatar>
                          </div>
                          <h2 className="mb-3 text-xl font-semibold text-slate-900">1. 执行摘要</h2>
                          <p className="mb-3 text-slate-700 leading-relaxed">
                            我们的智慧养老应用解决了老年用户对可访问、用户友好型医疗管理工具日益增长的需求。该应用结合了直观的设计原则和强大的功能，提供全面的护理管理解决方案。
                          </p>
                          <p className="text-slate-700 leading-relaxed">
                            主要功能包括用药提醒、健康跟踪、紧急联系人以及为优化可访问性而设计的简化通信界面。
                          </p>
                        </div>

                        {/* Section 2 - With live indicator and comment */}
                        <div className="relative mb-8">
                          <div className="absolute -left-8 top-1 flex items-center gap-2">
                            <div className="h-6 w-1 rounded-full bg-blue-500"></div>
                          </div>
                          <div className="absolute -right-12 top-0">
                            <button className="flex h-8 w-8 items-center justify-center rounded-full bg-amber-100 text-amber-700 shadow-sm hover:bg-amber-200">
                              <MessageSquare className="h-4 w-4" />
                            </button>
                          </div>
                          <h2 className="mb-3 text-xl font-semibold text-slate-900">2. 用户研究与分析</h2>
                          <p className="mb-3 text-slate-700 leading-relaxed">
                            通过全面的用户访谈和可访问性研究，我们识别了老年用户现有医疗应用中的关键痛点。
                          </p>
                          <p className="mb-3 text-slate-700 leading-relaxed">• 复杂导航模式让老年用户感到困惑</p>
                          <p className="mb-3 text-slate-700 leading-relaxed">• 文字过小和对比度不足</p>
                          <p className="mb-3 text-slate-700 leading-relaxed">• 功能过多且优先级不明确</p>
                          <p className="mb-3 text-slate-700 leading-relaxed">• 缺乏紧急响应集成</p>
                        </div>

                        {/* Section 3 - With live indicator */}
                        <div className="relative mb-8">
                          <div className="absolute -left-8 top-1 flex items-center gap-2">
                            <div className="h-6 w-1 rounded-full bg-purple-500"></div>
                          </div>
                          <h2 className="mb-3 text-xl font-semibold text-slate-900">3. 技术架构</h2>
                          <p className="mb-3 text-slate-700 leading-relaxed">
                            该应用建立在现代、可扩展的架构之上，旨在提高可靠性和性能：
                          </p>
                          <div className="mb-4 rounded-lg bg-slate-50 border border-slate-200 p-4">
                            <h3 className="mb-2 text-sm font-semibold text-slate-900">后端堆栈</h3>
                            <ul className="space-y-1 text-sm text-slate-700">
                              <li>• Node.js with Express framework</li>
                              <li>• PostgreSQL database with optimized indexing</li>
                              <li>• Redis caching layer for performance</li>
                              <li>• RESTful API design with JWT authentication</li>
                            </ul>
                          </div>
                          <div className="rounded-lg bg-slate-50 border border-slate-200 p-4">
                            <h3 className="mb-2 text-sm font-semibold text-slate-900">前端堆栈</h3>
                            <ul className="space-y-1 text-sm text-slate-700">
                              <li>• React Native for cross-platform compatibility</li>
                              <li>• Accessibility-first component library</li>
                              <li>• Offline-first architecture with sync capabilities</li>
                              <li>• Voice interface integration with fallback text UI</li>
                            </ul>
                          </div>
                        </div>

                        {/* Section 4 */}
                        <div className="relative mb-8">
                          <h2 className="mb-3 text-xl font-semibold text-slate-900">4. 实施时间表</h2>
                          <p className="mb-3 text-slate-700 leading-relaxed">
                            我们的开发路线图跨越12周，每个阶段都有明确的里程碑和交付成果。
                          </p>
                          <div className="space-y-2 text-sm text-slate-700">
                            <div className="flex items-start gap-3 rounded-lg border border-emerald-200 bg-emerald-50 p-3">
                              <CheckCircle2 className="mt-0.5 h-4 w-4 text-emerald-600" />
                              <div>
                                <p className="font-medium text-slate-900">阶段1：需求与设计（第1-3周）</p>
                                <p className="text-slate-600">已完成 ✓</p>
                              </div>
                            </div>
                            <div className="flex items-start gap-3 rounded-lg border border-emerald-200 bg-emerald-50 p-3">
                              <Clock className="mt-0.5 h-4 w-4 text-emerald-600" />
                              <div>
                                <p className="font-medium text-slate-900">阶段2：后端开发（第4-7周）</p>
                                <p className="text-slate-600">进行中 - 完成60%</p>
                              </div>
                            </div>
                            <div className="flex items-start gap-3 rounded-lg border border-slate-200 p-3">
                              <Circle className="mt-0.5 h-4 w-4 text-slate-300" />
                              <div>
                                <p className="font-medium text-slate-900">阶段3：前端开发（第6-9周）</p>
                                <p className="text-slate-600">即将开始</p>
                              </div>
                            </div>
                            <div className="flex items-start gap-3 rounded-lg border border-slate-200 p-3">
                              <Circle className="mt-0.5 h-4 w-4 text-slate-300" />
                              <div>
                                <p className="font-medium text-slate-900">阶段4：测试与发布（第10-12周）</p>
                                <p className="text-slate-600">即将进行</p>
                              </div>
                            </div>
                          </div>
                        </div>

                        {/* Footer Note */}
                        <div className="mt-12 border-t border-slate-200 pt-6">
                          <p className="text-xs text-slate-500 italic">
                            本文档是自动生成的，并实时从团队贡献中更新。最后渲染：{new Date().toLocaleString()}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </TabsContent>
              )}

              {/* Progress Management Tab - 进度管理 (仅智慧养老APP) */}
              {scenario === "default" && (
                <TabsContent value="progress" className="flex-1 m-0 overflow-y-auto">
                  <div className="flex flex-col h-full">
                    {/* Header */}
                    <div className="border-b border-slate-200 px-6 py-4 bg-white sticky top-0 z-10">
                      <div className="flex items-center justify-between">
                        <div>
                          <h3 className="text-xl font-semibold text-slate-900">产出饱和度分析</h3>
                          <p className="text-sm text-slate-500 mt-1">实时监测团队成员工作负荷与压力状态</p>
                        </div>
                        <Badge variant="outline" className="border-slate-400 text-black text-sm">
                          <div className="mr-1 h-2 w-2 rounded-full bg-emerald-500"></div>
                          团队状态良好
                        </Badge>
                      </div>
                    </div>

                    {/* Content */}
                    <div className="flex-1 bg-slate-50 p-6">
                      <div className="mx-auto max-w-5xl space-y-6">
                        {/* Team Members Progress */}
                        <div className="space-y-4">
                          {/* 古德奈特 - 队长 */}
                          <div className="rounded-lg border border-slate-200 bg-white p-6 hover:shadow-md transition-shadow">
                            <div className="flex items-start gap-4">
                              <Avatar className="h-16 w-16 ring-4 ring-emerald-100">
                                <AvatarImage src="/gdnt.jpg" />
                                <AvatarFallback className="bg-emerald-600 text-white text-lg">古</AvatarFallback>
                              </Avatar>
                              <div className="flex-1">
                                <div className="flex items-center justify-between mb-3">
                                  <div className="flex items-center gap-2">
                                    <h4 className="text-lg font-semibold text-slate-900">古德奈特</h4>
                                    <Badge className="bg-emerald-600 text-white text-xs">队长</Badge>
                                    <Badge variant="outline" className="text-xs">专家型</Badge>
                                  </div>
                                  <div className="flex items-center gap-3">
                                    <div className="flex items-center gap-2">
                                      <div className="w-8 h-8 rounded-full bg-white shadow-sm flex items-center justify-center overflow-hidden border-2 border-emerald-200">
                                        <img src="/high.png" alt="压力较小" className="w-full h-full object-cover" />
                                      </div>
                                      <span className="text-sm font-medium text-emerald-600">压力较小</span>
                                    </div>
                                  </div>
                                </div>
                                
                                {/* 任务进度 */}
                                <div className="space-y-3">
                                  <div className="flex items-center justify-between text-sm">
                                    <span className="text-slate-600">总体进度</span>
                                    <span className="font-semibold text-slate-900">75%</span>
                                  </div>
                                  <div className="h-2 w-full rounded-full bg-slate-100">
                                    <div className="h-full rounded-full" style={{ width: "75%", backgroundColor: "#e0e6f7" }}></div>
                                  </div>
                                  
                                  <div className="grid grid-cols-3 gap-3 mt-4">
                                    <div className="rounded-md bg-emerald-50 p-3">
                                      <div className="flex items-center gap-2 mb-1">
                                        <CheckCircle className="h-4 w-4 text-emerald-600" />
                                        <span className="text-xs font-medium text-emerald-900">已完成</span>
                                      </div>
                                      <p className="text-lg font-bold text-emerald-700">12</p>
                                    </div>
                                    <div className="rounded-md bg-blue-50 p-3">
                                      <div className="flex items-center gap-2 mb-1">
                                        <Clock className="h-4 w-4 text-blue-600" />
                                        <span className="text-xs font-medium text-blue-900">进行中</span>
                                      </div>
                                      <p className="text-lg font-bold text-blue-700">4</p>
                                    </div>
                                    <div className="rounded-md bg-slate-50 p-3">
                                      <div className="flex items-center gap-2 mb-1">
                                        <Circle className="h-4 w-4 text-slate-600" />
                                        <span className="text-xs font-medium text-slate-900">待处理</span>
                                      </div>
                                      <p className="text-lg font-bold text-slate-700">3</p>
                                    </div>
                                  </div>

                                  <div className="flex items-center justify-between pt-2 text-xs text-slate-500">
                                    <span>工作负荷: 30%</span>
                                    <span>预计完成: 3天后</span>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>

                          {/* 萧祷 */}
                          <div className="rounded-lg border border-slate-200 bg-white p-6 hover:shadow-md transition-shadow">
                            <div className="flex items-start gap-4">
                              <Avatar className="h-16 w-16 ring-4 ring-blue-100">
                                <AvatarImage src="/xd.jpg" />
                                <AvatarFallback className="bg-blue-600 text-white text-lg">萧</AvatarFallback>
                              </Avatar>
                              <div className="flex-1">
                                <div className="flex items-center justify-between mb-3">
                                  <div className="flex items-center gap-2">
                                    <h4 className="text-lg font-semibold text-slate-900">萧祷</h4>
                                    <Badge variant="outline" className="text-xs">新手型</Badge>
                                  </div>
                                  <div className="flex items-center gap-3">
                                    <div className="flex items-center gap-2">
                                      <div className="w-8 h-8 rounded-full bg-white shadow-sm flex items-center justify-center overflow-hidden border-2 border-amber-200">
                                        <img src="/mid.png" alt="压力适中" className="w-full h-full object-cover" />
                                      </div>
                                      <span className="text-sm font-medium text-amber-600">压力适中</span>
                                    </div>
                                  </div>
                                </div>
                                
                                {/* 任务进度 */}
                                <div className="space-y-3">
                                  <div className="flex items-center justify-between text-sm">
                                    <span className="text-slate-600">总体进度</span>
                                    <span className="font-semibold text-slate-900">45%</span>
                                  </div>
                                  <div className="h-2 w-full rounded-full bg-slate-100">
                                    <div className="h-full rounded-full" style={{ width: "45%", backgroundColor: "#e0e6f7" }}></div>
                                  </div>
                                  
                                  <div className="grid grid-cols-3 gap-3 mt-4">
                                    <div className="rounded-md bg-emerald-50 p-3">
                                      <div className="flex items-center gap-2 mb-1">
                                        <CheckCircle className="h-4 w-4 text-emerald-600" />
                                        <span className="text-xs font-medium text-emerald-900">已完成</span>
                                      </div>
                                      <p className="text-lg font-bold text-emerald-700">6</p>
                                    </div>
                                    <div className="rounded-md bg-blue-50 p-3">
                                      <div className="flex items-center gap-2 mb-1">
                                        <Clock className="h-4 w-4 text-blue-600" />
                                        <span className="text-xs font-medium text-blue-900">进行中</span>
                                      </div>
                                      <p className="text-lg font-bold text-blue-700">5</p>
                                    </div>
                                    <div className="rounded-md bg-slate-50 p-3">
                                      <div className="flex items-center gap-2 mb-1">
                                        <Circle className="h-4 w-4 text-slate-600" />
                                        <span className="text-xs font-medium text-slate-900">待处理</span>
                                      </div>
                                      <p className="text-lg font-bold text-slate-700">7</p>
                                    </div>
                                  </div>

                                  <div className="flex items-center justify-between pt-2 text-xs text-slate-500">
                                    <span>工作负荷: 35%</span>
                                    <span>预计完成: 5天后</span>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>

                          {/* 一墨乾行 */}
                          <div className="rounded-lg border-2 border-red-200 bg-white p-6 hover:shadow-md transition-shadow">
                            <div className="flex items-start gap-4">
                              <Avatar className="h-16 w-16 ring-4 ring-red-100">
                                <AvatarImage src="/ymqx.jpg" />
                                <AvatarFallback className="bg-purple-600 text-white text-lg">一</AvatarFallback>
                              </Avatar>
                              <div className="flex-1">
                                <div className="flex items-center justify-between mb-3">
                                  <div className="flex items-center gap-2">
                                    <h4 className="text-lg font-semibold text-slate-900">一墨乾行</h4>
                                    <Badge variant="outline" className="text-xs">视觉型</Badge>
                                    <Badge className="bg-red-500 text-white text-xs">需要关注</Badge>
                                  </div>
                                  <div className="flex items-center gap-3">
                                    <div className="flex items-center gap-2">
                                      <div className="w-8 h-8 rounded-full bg-white shadow-sm flex items-center justify-center overflow-hidden border-2 border-red-200">
                                        <img src="/low.png" alt="压力较大" className="w-full h-full object-cover" />
                                      </div>
                                      <span className="text-sm font-medium text-red-600">压力较大</span>
                                    </div>
                                  </div>
                                </div>
                                
                                {/* 任务进度 */}
                                <div className="space-y-3">
                                  <div className="flex items-center justify-between text-sm">
                                    <span className="text-slate-600">总体进度</span>
                                    <span className="font-semibold text-slate-900">65%</span>
                                  </div>
                                  <div className="h-2 w-full rounded-full bg-slate-100">
                                    <div className="h-full rounded-full" style={{ width: "65%", backgroundColor: "#e0e6f7" }}></div>
                                  </div>
                                  
                                  <div className="grid grid-cols-3 gap-3 mt-4">
                                    <div className="rounded-md bg-emerald-50 p-3">
                                      <div className="flex items-center gap-2 mb-1">
                                        <CheckCircle className="h-4 w-4 text-emerald-600" />
                                        <span className="text-xs font-medium text-emerald-900">已完成</span>
                                      </div>
                                      <p className="text-lg font-bold text-emerald-700">15</p>
                                    </div>
                                    <div className="rounded-md bg-blue-50 p-3">
                                      <div className="flex items-center gap-2 mb-1">
                                        <Clock className="h-4 w-4 text-blue-600" />
                                        <span className="text-xs font-medium text-blue-900">进行中</span>
                                      </div>
                                      <p className="text-lg font-bold text-blue-700">12</p>
                                    </div>
                                    <div className="rounded-md bg-slate-50 p-3">
                                      <div className="flex items-center gap-2 mb-1">
                                        <Circle className="h-4 w-4 text-slate-600" />
                                        <span className="text-xs font-medium text-slate-900">待处理</span>
                                      </div>
                                      <p className="text-lg font-bold text-slate-700">10</p>
                                    </div>
                                  </div>

                                  <div className="flex items-center justify-between pt-2 text-xs text-slate-500">
                                    <span>工作负荷: 85%</span>
                                    <span className="text-red-600 font-medium">建议减轻任务</span>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>

                        {/* Summary Card */}
                        <div className="rounded-lg border border-blue-200 bg-gradient-to-br from-blue-50 to-indigo-50 p-6">
                          <h4 className="text-lg font-semibold text-slate-900 mb-4">团队状态总结</h4>
                          <div className="grid grid-cols-3 gap-4">
                            <div className="text-center">
                              <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-white border-2 border-emerald-200 shadow-sm mb-2 overflow-hidden">
                                <img src="/high.png" alt="状态良好" className="w-full h-full object-cover" />
                              </div>
                              <p className="text-2xl font-bold text-slate-900">1人</p>
                              <p className="text-sm text-slate-600">状态良好</p>
                            </div>
                            <div className="text-center">
                              <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-white border-2 border-amber-200 shadow-sm mb-2 overflow-hidden">
                                <img src="/mid.png" alt="压力适中" className="w-full h-full object-cover" />
                              </div>
                              <p className="text-2xl font-bold text-slate-900">1人</p>
                              <p className="text-sm text-slate-600">压力适中</p>
                            </div>
                            <div className="text-center">
                              <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-white border-2 border-red-200 shadow-sm mb-2 overflow-hidden">
                                <img src="/low.png" alt="需要关注" className="w-full h-full object-cover" />
                              </div>
                              <p className="text-2xl font-bold text-slate-900">1人</p>
                              <p className="text-sm text-slate-600">需要关注</p>
                            </div>
                          </div>
                          <div className="mt-4 pt-4 border-t border-blue-200">
                            <p className="text-sm text-slate-700">
                              <strong>建议：</strong>一墨乾行当前工作负荷较重，建议队长适当调整任务分配或提供额外支持。
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </TabsContent>
              )}
            </>
          ) : (
            <div className="flex-1 flex items-center justify-center p-6">
              <p className="text-sm text-slate-400">等待小耶解析项目要求...</p>
            </div>
          )}
        </Tabs>
      </div>

      {/* Workflow Editor Modal */}
      <WorkflowEditorModal
        isOpen={isWorkflowModalOpen}
        onClose={() => setIsWorkflowModalOpen(false)}
        projectName={projectName}
        initialWorkflow={workflow}
        onWorkflowUpdate={onWorkflowUpdate}
        onSave={onWorkflowSave}
      />
    </>
  )
}
