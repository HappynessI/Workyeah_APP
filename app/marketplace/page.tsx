"use client"

import { useState } from "react"
import { Search, Grid3x3, RefreshCw, Heart } from "lucide-react"
import { LeftSidebar } from "@/components/left-sidebar"
import { WorkflowPreview } from "@/components/workflow-preview"
import { WorkflowEditorModal } from "@/components/workflow-editor-modal"
import { initialProjects } from "@/lib/initial-projects"

interface WorkflowTemplate {
  id: string
  title: string
  description: string
  author: string
  authorAvatar: string
  category: string
  tags: string[]
  workflow: any // Assuming workflow data is of any type for now
  price: string // Added price property
}

export default function MarketplacePage() {
  const [activeProjectId, setActiveProjectId] = useState(initialProjects[0].id)
  const [selectedCategory, setSelectedCategory] = useState("全部")
  const [selectedPrice, setSelectedPrice] = useState("全部") // Added price filter state
  const [selectedTags, setSelectedTags] = useState<string[]>([])
  const [searchQuery, setSearchQuery] = useState("")
  const [sortBy, setSortBy] = useState("最近更新")
  const [favorites, setFavorites] = useState<Set<string>>(new Set())
  const [isWorkflowModalOpen, setIsWorkflowModalOpen] = useState(false)
  const [selectedTemplate, setSelectedTemplate] = useState<WorkflowTemplate | null>(null)

  const templates = initialProjects.map((project, index) => ({
    id: project.id,
    title: project.name,
    description:
      project.type === "IT开发"
        ? "完整的软件开发工作流，包含需求分析、UI设计、前后端开发和测试交付。"
        : project.type === "人文报告"
          ? "学术研究工作流，包含史料搜集、学术回顾、观点提炼和报告生成。"
          : "商业分析工作流，包含竞品分析、数据清洗、可视化和商业计划书撰写。",
    author: "@WorkYeah官方",
    authorAvatar: "/littleyeah.png",
    category: project.type === "IT开发" ? "软件开发" : project.type === "人文报告" ? "学术研究" : "市场营销",
    tags:
      project.type === "IT开发"
        ? ["编程", "自动化"]
        : project.type === "人文报告"
          ? ["学术", "文档生成"]
          : ["数据", "营销"],
    workflow: project.workflow,
    price: project.price || "免费", // Added price property
  }))

  const filteredTemplates = templates.filter((template) => {
    const matchesCategory = selectedCategory === "全部" || template.category === selectedCategory
    const matchesTags = selectedTags.length === 0 || selectedTags.some((tag) => template.tags.includes(tag))
    const matchesSearch =
      searchQuery === "" ||
      template.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      template.description.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesPrice = selectedPrice === "全部" || template.price === selectedPrice

    return matchesCategory && matchesTags && matchesSearch && matchesPrice
  })

  const toggleTag = (tag: string) => {
    setSelectedTags((prev) => (prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag]))
  }

  const toggleFavorite = (id: string) => {
    setFavorites((prev) => {
      const newFavorites = new Set(prev)
      if (newFavorites.has(id)) {
        newFavorites.delete(id)
      } else {
        newFavorites.add(id)
      }
      return newFavorites
    })
  }

  const handleCardClick = (template: WorkflowTemplate) => {
    setSelectedTemplate(template)
    setIsWorkflowModalOpen(true)
  }

  const handleCloseModal = () => {
    setIsWorkflowModalOpen(false)
    setSelectedTemplate(null)
  }

  return (
    <div className="flex h-screen w-full overflow-hidden" style={{ backgroundColor: '#e0e6f7' }}>
      <LeftSidebar
        projects={initialProjects}
        activeProjectId={activeProjectId}
        setActiveProjectId={setActiveProjectId}
      />

      <div className="flex flex-1 gap-2 p-2">
        {/* Left Filters Panel */}
        <div className="w-64 rounded-2xl bg-white shadow-sm overflow-hidden">
          <div className="p-4 overflow-y-auto h-full">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">筛选</h2>

            {/* Categories */}
            <div className="mb-6">
              <h3 className="text-base font-medium text-gray-700 mb-3">分类</h3>
              <div className="space-y-2">
                {["全部", "学术研究", "软件开发", "市场营销"].map((category) => (
                  <button
                    key={category}
                    onClick={() => setSelectedCategory(category)}
                    className={`flex w-full items-center gap-2 rounded-md px-3 py-2 text-base transition-colors ${
                      selectedCategory === category
                        ? "font-medium"
                        : "text-gray-700 hover:bg-gray-50"
                    }`}
                    style={selectedCategory === category ? { backgroundColor: '#e4edfc', color: '#1356f0' } : {}}
                  >
                    <div
                      className="h-2 w-2 rounded-full"
                      style={{ backgroundColor: selectedCategory === category ? '#4895ff' : '#d1d5db' }}
                    />
                    {category}
                  </button>
                ))}
              </div>
            </div>

            {/* Price Filter */}
            <div className="mb-6">
              <h3 className="text-base font-medium text-gray-700 mb-3">价格</h3>
              <div className="space-y-2">
                {["全部", "免费", "付费"].map((price) => (
                  <button
                    key={price}
                    onClick={() => setSelectedPrice(price)}
                    className={`flex w-full items-center gap-2 rounded-md px-3 py-2 text-base transition-colors ${
                      selectedPrice === price
                        ? "font-medium"
                        : "text-gray-700 hover:bg-gray-50"
                    }`}
                    style={selectedPrice === price ? { backgroundColor: '#e4edfc', color: '#1356f0' } : {}}
                  >
                    <div
                      className="h-2 w-2 rounded-full"
                      style={{ backgroundColor: selectedPrice === price ? '#4895ff' : '#d1d5db' }}
                    />
                    {price}
                  </button>
                ))}
              </div>
            </div>

            {/* Tags */}
            <div>
              <h3 className="text-base font-medium text-gray-700 mb-3">标签</h3>
              <div className="flex flex-wrap gap-2">
                {["自动化", "数据分析", "文档生成", "编程", "营销", "规划"].map((tag) => (
                  <button
                    key={tag}
                    onClick={() => toggleTag(tag)}
                    className={`rounded-full px-3 py-1 text-sm font-medium transition-colors ${
                      selectedTags.includes(tag)
                        ? "text-white"
                        : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                    }`}
                    style={selectedTags.includes(tag) ? { backgroundColor: '#4895ff' } : {}}
                  >
                    {tag}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Main Content Area */}
        <div className="flex-1 rounded-2xl bg-white shadow-sm overflow-hidden overflow-y-auto">
          {/* Header */}
          <div className="border-b border-gray-200 bg-white p-6">
            <div className="flex items-center gap-3 mb-4">
              <img src="/module.png" alt="工作流集市" className="h-14 w-14 rounded-md object-cover" />
              <h1 className="text-3xl font-bold text-gray-900">工作流集市</h1>
            </div>

            {/* Search and Sort */}
            <div className="flex gap-3">
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                <input
                  type="text"
                  placeholder="输入关键词搜索..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full rounded-md border border-gray-300 pl-10 pr-4 py-2 text-base focus:outline-none focus:ring-1"
                  style={{ borderColor: '#4895ff' }}
                />
              </div>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="rounded-md border border-gray-300 px-3 py-2 text-base focus:outline-none focus:ring-1"
                style={{ borderColor: '#4895ff' }}
              >
                <option>排序: 最近更新</option>
                <option>排序: 最受欢迎</option>
                <option>排序: 名称</option>
              </select>
              <button className="rounded-md border border-gray-300 p-2 hover:bg-gray-50">
                <Grid3x3 className="h-6 w-6 text-gray-600" />
              </button>
              <button className="rounded-md border border-gray-300 p-2 hover:bg-gray-50">
                <RefreshCw className="h-6 w-6 text-gray-600" />
              </button>
            </div>
          </div>

          {/* Template Grid */}
          <div className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {filteredTemplates.map((template) => (
                <div
                  key={template.id}
                  className="group rounded-lg border border-gray-200 bg-white overflow-hidden transition-all hover:shadow-md hover:border-gray-300"
                >
                  <div
                    className="h-64 bg-gray-50 flex items-center justify-center border-b border-gray-200 p-2 cursor-pointer"
                    onClick={() => handleCardClick(template)}
                  >
                    <WorkflowPreview nodes={template.workflow.nodes} edges={template.workflow.edges} scale={0.5} />
                  </div>

                  {/* Card Body */}
                  <div className="p-3">
                    <h3 className="text-lg font-semibold text-gray-900 mb-1.5">{template.title}</h3>
                    <p className="text-base text-gray-600 mb-3 line-clamp-2">{template.description}</p>

                    {/* Tags */}
                    <div className="flex flex-wrap gap-1.5 mb-3">
                      {template.tags.map((tag) => (
                        <span key={tag} className="rounded-full px-2 py-0.5 text-sm text-gray-700" style={{ backgroundColor: '#e4edfc' }}>
                          {tag}
                        </span>
                      ))}
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <img src={template.authorAvatar} alt={template.author} className="h-7 w-7 rounded-full object-cover" />
                        <span className="text-sm text-gray-600">{template.author}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => toggleFavorite(template.id)}
                          className={`rounded-md p-1.5 transition-colors ${
                            favorites.has(template.id)
                              ? "text-red-500 hover:bg-red-50"
                              : "text-gray-400 hover:bg-gray-100"
                          }`}
                        >
                          <Heart className={`h-5 w-5 ${favorites.has(template.id) ? "fill-current" : ""}`} />
                        </button>
                        <button 
                          className="rounded-md px-4 py-1.5 text-base font-medium text-white transition-colors hover:opacity-90"
                          style={{ backgroundColor: '#4895ff' }}
                        >
                          使用
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {filteredTemplates.length === 0 && (
              <div className="text-center py-12">
                <p className="text-base text-gray-500">没有找到匹配的工作流模板</p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Workflow Detail Modal */}
      {selectedTemplate && (
        <WorkflowEditorModal
          isOpen={isWorkflowModalOpen}
          onClose={handleCloseModal}
          projectName={selectedTemplate.title}
          initialWorkflow={selectedTemplate.workflow}
          onWorkflowUpdate={() => {}}
        />
      )}
    </div>
  )
}
