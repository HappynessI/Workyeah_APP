"use client"

import { useState, useEffect } from "react"
import { Search, Grid3x3, RefreshCw, Heart, Star, Eye, GitFork, Share2, Flag, MessageCircle, X } from "lucide-react"
import { LeftSidebar } from "@/components/left-sidebar"
import { initialProjects } from "@/lib/initial-projects"
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog"

interface ProjectShowcase {
  id: string
  title: string
  description: string
  detailedDescription?: string
  author: string
  authorAvatar: string
  category: string
  tags: string[]
  stars: number
  views: number
  forks: number
  status: "进行中" | "已完成" | "招募中"
}

export default function ProjectsShowcasePage() {
  const [activeProjectId, setActiveProjectId] = useState(initialProjects[0].id)
  const [selectedCategory, setSelectedCategory] = useState("全部")
  const [selectedStatus, setSelectedStatus] = useState("全部")
  const [selectedTags, setSelectedTags] = useState<string[]>([])
  const [searchQuery, setSearchQuery] = useState("")
  const [sortBy, setSortBy] = useState("最近更新")
  const [favorites, setFavorites] = useState<Set<string>>(new Set())
  const [selectedProject, setSelectedProject] = useState<ProjectShowcase | null>(null)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  const showcaseProjects: ProjectShowcase[] = [
    {
      id: "sp1",
      title: "智能客服系统",
      description: "基于大语言模型的智能客服系统，支持多轮对话、意图识别和知识库问答。已部署到生产环境，服务10万+用户。",
      detailedDescription: "基于大语言模型的智能客服系统，支持多轮对话、意图识别和知识库问答。已部署到生产环境，服务10万+用户。\n\n【项目亮点】\n• 采用最新的GPT-4架构，对话理解准确率达95%以上\n• 支持多语言对话，覆盖中英日韩等8种语言\n• 智能工单系统，自动分类和转接复杂问题\n• 7×24小时全天候服务，响应时间小于1秒\n\n【技术栈】\nPython, FastAPI, Redis, PostgreSQL, Docker, Kubernetes\n\n【应用场景】\n已成功应用于电商、金融、教育等多个行业，日均处理对话量超过50万条，客户满意度提升40%，人工客服成本降低60%。",
      author: "@张明",
      authorAvatar: "张",
      category: "AI应用",
      tags: ["AI", "客服", "NLP"],
      stars: 234,
      views: 1250,
      forks: 45,
      coverImage: "#4895ff",
      status: "已完成"
    },
    {
      id: "sp2",
      title: "在线协作白板",
      description: "实时协作的在线白板工具，支持多人同时编辑、画图、添加便签和导出PDF。适合远程团队使用。",
      author: "@李华",
      authorAvatar: "李",
      category: "协作工具",
      tags: ["协作", "实时", "画图"],
      stars: 567,
      views: 3420,
      forks: 89,
      coverImage: "#10b981",
      status: "进行中"
    },
    {
      id: "sp3",
      title: "数据可视化平台",
      description: "企业级数据可视化平台，支持多种图表类型、自定义仪表板和实时数据更新。易于集成到现有系统。",
      author: "@王芳",
      authorAvatar: "王",
      category: "数据分析",
      tags: ["可视化", "数据", "仪表板"],
      stars: 892,
      views: 5680,
      forks: 156,
      coverImage: "#f59e0b",
      status: "已完成"
    },
    {
      id: "sp4",
      title: "开源博客系统",
      description: "现代化的博客系统，支持Markdown编辑、标签分类、评论系统和SEO优化。部署简单，性能优秀。",
      author: "@赵强",
      authorAvatar: "赵",
      category: "内容管理",
      tags: ["博客", "CMS", "Markdown"],
      stars: 445,
      views: 2890,
      forks: 123,
      coverImage: "#8b5cf6",
      status: "招募中"
    },
    {
      id: "sp5",
      title: "任务管理工具",
      description: "团队任务管理和项目协作工具，支持看板视图、甘特图、时间追踪和团队协作。提升团队效率。",
      author: "@孙丽",
      authorAvatar: "孙",
      category: "项目管理",
      tags: ["任务", "协作", "看板"],
      stars: 678,
      views: 4120,
      forks: 98,
      coverImage: "#ec4899",
      status: "进行中"
    },
    {
      id: "sp6",
      title: "IoT 设备管理平台",
      description: "物联网设备管理平台，支持设备监控、远程控制、数据采集和告警通知。适用于智能家居和工业物联网。",
      author: "@周杰",
      authorAvatar: "周",
      category: "物联网",
      tags: ["IoT", "监控", "设备"],
      stars: 321,
      views: 1980,
      forks: 67,
      coverImage: "#06b6d4",
      status: "招募中"
    }
  ]

  const filteredProjects = showcaseProjects.filter((project) => {
    const matchesCategory = selectedCategory === "全部" || project.category === selectedCategory
    const matchesTags = selectedTags.length === 0 || selectedTags.some((tag) => project.tags.includes(tag))
    const matchesSearch =
      searchQuery === "" ||
      project.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      project.description.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesStatus = selectedStatus === "全部" || project.status === selectedStatus

    return matchesCategory && matchesTags && matchesSearch && matchesStatus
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

  const getStatusColor = (status: string) => {
    switch (status) {
      case "已完成": return "#60a5fa"
      case "进行中": return "#4895ff"
      case "招募中": return "#93c5fd"
      default: return "#6b7280"
    }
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
                {["全部", "AI应用", "协作工具", "数据分析", "内容管理", "项目管理", "物联网"].map((category) => (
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

            {/* Status Filter */}
            <div className="mb-6">
              <h3 className="text-base font-medium text-gray-700 mb-3">状态</h3>
              <div className="space-y-2">
                {["全部", "进行中", "已完成", "招募中"].map((status) => (
                  <button
                    key={status}
                    onClick={() => setSelectedStatus(status)}
                    className={`flex w-full items-center gap-2 rounded-md px-3 py-2 text-base transition-colors ${
                      selectedStatus === status
                        ? "font-medium"
                        : "text-gray-700 hover:bg-gray-50"
                    }`}
                    style={selectedStatus === status ? { backgroundColor: '#e4edfc', color: '#1356f0' } : {}}
                  >
                    <div
                      className="h-2 w-2 rounded-full"
                      style={{ backgroundColor: selectedStatus === status ? '#4895ff' : '#d1d5db' }}
                    />
                    {status}
                  </button>
                ))}
              </div>
            </div>

            {/* Tags */}
            <div>
              <h3 className="text-base font-medium text-gray-700 mb-3">标签</h3>
              <div className="flex flex-wrap gap-2">
                {["AI", "协作", "可视化", "博客", "任务", "IoT", "实时", "数据"].map((tag) => (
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
              <img src="/presentation.png" alt="项目展示" className="h-14 w-14 rounded-md object-cover" />
              <h1 className="text-3xl font-bold text-gray-900">项目展示</h1>
            </div>

            {/* Search and Sort */}
            <div className="flex gap-3">
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                <input
                  type="text"
                  placeholder="搜索项目..."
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
                <option>排序: Star最多</option>
              </select>
              <button className="rounded-md border border-gray-300 p-2 hover:bg-gray-50">
                <Grid3x3 className="h-6 w-6 text-gray-600" />
              </button>
              <button className="rounded-md border border-gray-300 p-2 hover:bg-gray-50">
                <RefreshCw className="h-6 w-6 text-gray-600" />
              </button>
            </div>
          </div>

          {/* Project Grid */}
          <div className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {filteredProjects.map((project) => (
                <div
                  key={project.id}
                  className="group rounded-lg border border-gray-200 bg-white transition-all hover:shadow-md hover:border-gray-300"
                >
                  {/* Card Body */}
                  <div className="p-5">
                    <div className="flex items-start justify-between mb-2">
                      <h3 className="text-lg font-semibold text-gray-900 flex-1">{project.title}</h3>
                      <span
                        className="px-2 py-1 rounded-full text-xs font-medium text-white flex-shrink-0"
                        style={{ backgroundColor: getStatusColor(project.status) }}
                      >
                        {project.status}
                      </span>
                    </div>

                    <p className="text-base text-gray-600 mb-3 line-clamp-2">{project.description}</p>

                    {/* Tags */}
                    <div className="flex flex-wrap gap-1.5 mb-3">
                      {project.tags.map((tag) => (
                        <span key={tag} className="rounded-full px-2 py-0.5 text-sm text-gray-600 border border-gray-300">
                          {tag}
                        </span>
                      ))}
                    </div>

                    {/* Stats */}
                    <div className="flex items-center gap-4 mb-3 text-sm text-gray-600">
                      <div className="flex items-center gap-1">
                        <Star className="h-4 w-4" />
                        <span>{project.stars}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Eye className="h-4 w-4" />
                        <span>{project.views}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <GitFork className="h-4 w-4" />
                        <span>{project.forks}</span>
                      </div>
                    </div>

                    <div className="flex items-center justify-between border-t border-gray-100 pt-3">
                      <div className="flex items-center gap-2">
                        <div className="flex h-7 w-7 items-center justify-center rounded-full bg-gray-200 text-sm font-medium text-gray-700">
                          {project.authorAvatar}
                        </div>
                        <span className="text-sm text-gray-600">{project.author}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => toggleFavorite(project.id)}
                          className={`rounded-md p-1.5 transition-colors ${
                            favorites.has(project.id)
                              ? "text-red-500 hover:bg-red-50"
                              : "text-gray-400 hover:bg-gray-100"
                          }`}
                          title="收藏"
                        >
                          <Heart className={`h-5 w-5 ${favorites.has(project.id) ? "fill-current" : ""}`} />
                        </button>
                        <button 
                          onClick={() => setSelectedProject(project)}
                          className="rounded-md px-4 py-1.5 text-base font-medium text-white transition-colors hover:opacity-90"
                          style={{ backgroundColor: '#4895ff' }}
                        >
                          查看详情
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {filteredProjects.length === 0 && (
              <div className="text-center py-12">
                <p className="text-base text-gray-500">没有找到匹配的项目</p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Project Detail Modal */}
      <Dialog open={!!selectedProject} onOpenChange={() => setSelectedProject(null)}>
        <DialogContent className="!max-w-[95vw] !w-[95vw] max-h-[95vh] p-0">
          {mounted && selectedProject && (
            <>
              <DialogTitle className="sr-only">{selectedProject.title}</DialogTitle>
              <div className="flex h-[90vh] overflow-hidden">
                {/* Left Side - Project Details */}
                <div className="flex-1 overflow-y-auto p-6 space-y-6">
                  {/* Header */}
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <h2 className="text-2xl font-bold text-gray-900">{selectedProject.title}</h2>
                        <span
                          className="px-3 py-1 rounded-full text-sm font-medium text-white"
                          style={{ backgroundColor: getStatusColor(selectedProject.status) }}
                        >
                          {selectedProject.status}
                        </span>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gray-200 text-sm font-medium text-gray-700">
                          {selectedProject.authorAvatar}
                        </div>
                        <span className="text-base text-gray-600">{selectedProject.author}</span>
                      </div>
                    </div>
                  </div>

                {/* Description */}
                <div className="prose max-w-none">
                  <p className="text-base text-gray-700 whitespace-pre-line">
                    {selectedProject.detailedDescription || selectedProject.description}
                  </p>
                </div>

                {/* Tags */}
                <div className="flex flex-wrap gap-2">
                  {selectedProject.tags.map((tag) => (
                    <span key={tag} className="rounded-full px-3 py-1.5 text-sm text-gray-600 border border-gray-300">
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Stats */}
                <div className="flex items-center gap-6 text-base text-gray-600 border-y border-gray-200 py-4">
                  <div className="flex items-center gap-2">
                    <Star className="h-5 w-5" />
                    <span>{selectedProject.stars} Stars</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Eye className="h-5 w-5" />
                    <span>{selectedProject.views} 浏览</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <GitFork className="h-5 w-5" />
                    <span>{selectedProject.forks} Forks</span>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex items-center gap-3">
                  <button
                    className="flex items-center gap-2 rounded-md px-4 py-2 text-base font-medium text-gray-700 border border-gray-300 hover:bg-gray-50 transition-colors"
                  >
                    <Share2 className="h-5 w-5" />
                    分享
                  </button>
                  <button
                    className="flex items-center gap-2 rounded-md px-4 py-2 text-base font-medium text-gray-700 border border-gray-300 hover:bg-gray-50 transition-colors"
                  >
                    <MessageCircle className="h-5 w-5" />
                    评论
                  </button>
                  <button
                    className="flex items-center gap-2 rounded-md px-4 py-2 text-base font-medium text-orange-600 border border-orange-300 hover:bg-orange-50 transition-colors"
                  >
                    <Flag className="h-5 w-5" />
                    举报
                  </button>
                  <button
                    onClick={() => toggleFavorite(selectedProject.id)}
                    className={`flex items-center gap-2 rounded-md px-4 py-2 text-base font-medium border transition-colors ${
                      favorites.has(selectedProject.id)
                        ? "text-red-600 border-red-300 bg-red-50"
                        : "text-gray-700 border-gray-300 hover:bg-gray-50"
                    }`}
                  >
                    <Heart className={`h-5 w-5 ${favorites.has(selectedProject.id) ? "fill-current" : ""}`} />
                    {favorites.has(selectedProject.id) ? "已收藏" : "收藏"}
                  </button>
                </div>
              </div>

              {/* Right Side - Comments Section */}
              <div className="w-[500px] border-l border-gray-200 bg-gray-50 overflow-y-auto p-6">
                <h3 className="text-xl font-semibold text-gray-900 mb-4">评论 (12)</h3>
                
                {/* Comment Input */}
                <div className="mb-6">
                  <textarea
                    placeholder="写下你的评论..."
                    className="w-full rounded-lg border border-gray-300 px-4 py-3 text-base focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none bg-white"
                    rows={3}
                  />
                  <div className="flex justify-end mt-2">
                    <button 
                      className="rounded-md px-6 py-2 text-base font-medium text-white transition-colors hover:opacity-90"
                      style={{ backgroundColor: '#4895ff' }}
                    >
                      发表评论
                    </button>
                  </div>
                </div>

                {/* Comments List */}
                <div className="space-y-4">
                  {[
                    { id: 1, author: "李明", avatar: "李", time: "2小时前", content: "这个项目太棒了！我们公司正在寻找类似的解决方案，已经Fork了准备深入研究。", likes: 8 },
                    { id: 2, author: "王芳", avatar: "王", time: "5小时前", content: "技术栈很现代，代码质量也很高。请问有部署文档吗？", likes: 5 },
                    { id: 3, author: "张强", avatar: "张", time: "1天前", content: "界面设计很棒，用户体验很好。希望能加入更多的自定义配置选项。", likes: 12 },
                    { id: 4, author: "刘洋", avatar: "刘", time: "2天前", content: "已经在生产环境使用了，运行很稳定，感谢作者的贡献！", likes: 15 },
                  ].map((comment) => (
                    <div key={comment.id} className="flex gap-3 p-4 rounded-lg bg-white hover:shadow-sm">
                      <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gray-200 text-sm font-medium text-gray-700 flex-shrink-0">
                        {comment.avatar}
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <span className="font-medium text-gray-900">{comment.author}</span>
                          <span className="text-sm text-gray-500">{comment.time}</span>
                        </div>
                        <p className="text-base text-gray-700 mb-2">{comment.content}</p>
                        <div className="flex items-center gap-4 text-sm text-gray-500">
                          <button className="flex items-center gap-1 hover:text-blue-500 transition-colors">
                            <Heart className="h-4 w-4" />
                            <span>{comment.likes}</span>
                          </button>
                          <button className="hover:text-blue-500 transition-colors">回复</button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  )
}

