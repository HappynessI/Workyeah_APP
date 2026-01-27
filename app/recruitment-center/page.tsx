"use client"

import { useState, useEffect } from "react"
import { Search, Grid3x3, RefreshCw, Heart, Share2, Flag, MessageCircle, X, MapPin, Briefcase, DollarSign, Clock } from "lucide-react"
import { LeftSidebar } from "@/components/left-sidebar"
import { initialProjects } from "@/lib/initial-projects"
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog"

interface Recruitment {
  id: string
  title: string
  projectName: string
  description: string
  detailedDescription?: string
  author: string
  authorAvatar: string
  category: string
  tags: string[]
  location: string
  salary: string
  type: "全职" | "兼职" | "远程" | "实习"
  postedDate: string
  applicants: number
}

export default function RecruitmentCenterPage() {
  const [activeProjectId, setActiveProjectId] = useState(initialProjects[0].id)
  const [selectedCategory, setSelectedCategory] = useState("全部")
  const [selectedType, setSelectedType] = useState("全部")
  const [selectedTags, setSelectedTags] = useState<string[]>([])
  const [searchQuery, setSearchQuery] = useState("")
  const [sortBy, setSortBy] = useState("最近发布")
  const [favorites, setFavorites] = useState<Set<string>>(new Set())
  const [selectedRecruitment, setSelectedRecruitment] = useState<Recruitment | null>(null)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  const recruitments: Recruitment[] = [
    {
      id: "r1",
      title: "前端开发工程师",
      projectName: "智能客服系统",
      description: "我们正在开发一个基于AI的智能客服系统，需要一位经验丰富的前端工程师来构建用户界面。要求熟悉React、TypeScript和现代前端工具链。",
      detailedDescription: "我们正在开发一个基于AI的智能客服系统，需要一位经验丰富的前端工程师来构建用户界面。要求熟悉React、TypeScript和现代前端工具链。\n\n【岗位职责】\n• 负责智能客服系统前端页面的开发和维护\n• 与产品经理和设计师紧密合作，实现优秀的用户体验\n• 优化前端性能，确保页面流畅运行\n• 参与技术方案设计和代码评审\n\n【任职要求】\n• 3年以上前端开发经验，精通React和TypeScript\n• 熟悉Webpack、Vite等现代构建工具\n• 了解WebSocket实时通信和状态管理（Redux/Zustand）\n• 有AI产品或SaaS平台开发经验优先\n• 良好的代码规范和团队协作能力\n\n【我们提供】\n• 具有竞争力的薪资和股票期权\n• 灵活的工作时间和远程办公机会\n• 完善的技术培训和职业发展路径\n• 年度团建和健康福利",
      author: "@张明",
      authorAvatar: "张",
      category: "技术开发",
      tags: ["React", "TypeScript", "前端"],
      location: "北京",
      salary: "20k-35k",
      type: "全职",
      postedDate: "2天前",
      applicants: 23
    },
    {
      id: "r2",
      title: "UI/UX 设计师",
      projectName: "在线协作白板",
      description: "寻找有创意的UI/UX设计师，负责在线协作白板的界面设计和用户体验优化。需要具备良好的审美和用户同理心。",
      author: "@李华",
      authorAvatar: "李",
      category: "设计",
      tags: ["UI设计", "用户体验", "Figma"],
      location: "远程",
      salary: "15k-25k",
      type: "远程",
      postedDate: "5天前",
      applicants: 18
    },
    {
      id: "r3",
      title: "数据工程师",
      projectName: "数据可视化平台",
      description: "需要数据工程师协助构建数据管道和优化查询性能。要求熟悉SQL、Python和大数据处理框架。",
      author: "@王芳",
      authorAvatar: "王",
      category: "数据分析",
      tags: ["Python", "SQL", "数据处理"],
      location: "上海",
      salary: "25k-40k",
      type: "全职",
      postedDate: "1周前",
      applicants: 31
    },
    {
      id: "r4",
      title: "技术文档撰写",
      projectName: "开源博客系统",
      description: "为开源项目撰写技术文档和使用教程。适合技术写作爱好者，可以远程工作，时间灵活。",
      author: "@赵强",
      authorAvatar: "赵",
      category: "内容创作",
      tags: ["文档", "技术写作", "Markdown"],
      location: "远程",
      salary: "100-200/千字",
      type: "兼职",
      postedDate: "3天前",
      applicants: 12
    },
    {
      id: "r5",
      title: "产品经理助理",
      projectName: "任务管理工具",
      description: "协助产品经理进行需求调研、竞品分析和产品规划。适合对产品感兴趣的在校生或应届毕业生。",
      author: "@孙丽",
      authorAvatar: "孙",
      category: "产品",
      tags: ["产品", "需求分析", "规划"],
      location: "深圳",
      salary: "5k-8k",
      type: "实习",
      postedDate: "1天前",
      applicants: 45
    },
    {
      id: "r6",
      title: "嵌入式开发工程师",
      projectName: "IoT 设备管理平台",
      description: "开发物联网设备的固件和驱动程序。需要熟悉C/C++、嵌入式系统和硬件接口。有IoT项目经验优先。",
      author: "@周杰",
      authorAvatar: "周",
      category: "技术开发",
      tags: ["嵌入式", "C/C++", "IoT"],
      location: "杭州",
      salary: "18k-30k",
      type: "全职",
      postedDate: "4天前",
      applicants: 15
    },
    {
      id: "r7",
      title: "社区运营",
      projectName: "开发者社区",
      description: "负责开发者社区的日常运营，包括内容策划、活动组织和用户增长。欢迎有社区运营经验的小伙伴加入。",
      author: "@陈思",
      authorAvatar: "陈",
      category: "运营",
      tags: ["社区", "运营", "增长"],
      location: "远程",
      salary: "12k-20k",
      type: "远程",
      postedDate: "1周前",
      applicants: 27
    },
    {
      id: "r8",
      title: "后端开发实习生",
      projectName: "电商平台",
      description: "参与电商平台后端开发，学习微服务架构和分布式系统。导师一对一指导，成长空间大。",
      author: "@刘洋",
      authorAvatar: "刘",
      category: "技术开发",
      tags: ["后端", "Java", "微服务"],
      location: "成都",
      salary: "3k-5k",
      type: "实习",
      postedDate: "6天前",
      applicants: 38
    }
  ]

  const filteredRecruitments = recruitments.filter((recruitment) => {
    const matchesCategory = selectedCategory === "全部" || recruitment.category === selectedCategory
    const matchesTags = selectedTags.length === 0 || selectedTags.some((tag) => recruitment.tags.includes(tag))
    const matchesSearch =
      searchQuery === "" ||
      recruitment.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      recruitment.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      recruitment.projectName.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesType = selectedType === "全部" || recruitment.type === selectedType

    return matchesCategory && matchesTags && matchesSearch && matchesType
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

  const getTypeColor = (type: string) => {
    switch (type) {
      case "全职": return "#4895ff"
      case "兼职": return "#60a5fa"
      case "远程": return "#93c5fd"
      case "实习": return "#bfdbfe"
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
                {["全部", "技术开发", "设计", "产品", "数据分析", "内容创作", "运营"].map((category) => (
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

            {/* Type Filter */}
            <div className="mb-6">
              <h3 className="text-base font-medium text-gray-700 mb-3">工作类型</h3>
              <div className="space-y-2">
                {["全部", "全职", "兼职", "远程", "实习"].map((type) => (
                  <button
                    key={type}
                    onClick={() => setSelectedType(type)}
                    className={`flex w-full items-center gap-2 rounded-md px-3 py-2 text-base transition-colors ${
                      selectedType === type
                        ? "font-medium"
                        : "text-gray-700 hover:bg-gray-50"
                    }`}
                    style={selectedType === type ? { backgroundColor: '#e4edfc', color: '#1356f0' } : {}}
                  >
                    <div
                      className="h-2 w-2 rounded-full"
                      style={{ backgroundColor: selectedType === type ? '#4895ff' : '#d1d5db' }}
                    />
                    {type}
                  </button>
                ))}
              </div>
            </div>

            {/* Tags */}
            <div>
              <h3 className="text-base font-medium text-gray-700 mb-3">技能标签</h3>
              <div className="flex flex-wrap gap-2">
                {["React", "Python", "UI设计", "后端", "数据处理", "运营", "产品"].map((tag) => (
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
              <img src="/recruitment.png" alt="招募中心" className="h-14 w-14 rounded-md object-cover" />
              <h1 className="text-3xl font-bold text-gray-900">招募中心</h1>
            </div>

            {/* Search and Sort */}
            <div className="flex gap-3">
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                <input
                  type="text"
                  placeholder="搜索职位、项目或技能..."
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
                <option>排序: 最近发布</option>
                <option>排序: 薪资最高</option>
                <option>排序: 申请人数</option>
              </select>
              <button className="rounded-md border border-gray-300 p-2 hover:bg-gray-50">
                <Grid3x3 className="h-6 w-6 text-gray-600" />
              </button>
              <button className="rounded-md border border-gray-300 p-2 hover:bg-gray-50">
                <RefreshCw className="h-6 w-6 text-gray-600" />
              </button>
            </div>
          </div>

          {/* Recruitment List */}
          <div className="p-6">
            <div className="space-y-4">
              {filteredRecruitments.map((recruitment) => (
                <div
                  key={recruitment.id}
                  className="group rounded-lg border border-gray-200 bg-white p-5 transition-all hover:shadow-md hover:border-gray-300"
                >
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <h3 className="text-xl font-semibold text-gray-900">{recruitment.projectName} - {recruitment.title}</h3>
                        <span
                          className="px-3 py-1 rounded-full text-sm font-medium text-white"
                          style={{ backgroundColor: getTypeColor(recruitment.type) }}
                        >
                          {recruitment.type}
                        </span>
                      </div>
                      <p className="text-base text-gray-700 mb-3 line-clamp-2">{recruitment.description}</p>

                      {/* Tags */}
                      <div className="flex flex-wrap gap-2">
                        {recruitment.tags.map((tag) => (
                          <span key={tag} className="rounded-full px-3 py-1 text-sm text-gray-600 border border-gray-300">
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="flex flex-col items-end gap-3 ml-4">
                      <div className="flex items-center gap-2">
                        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gray-200 text-sm font-medium text-gray-700">
                          {recruitment.authorAvatar}
                        </div>
                        <span className="text-sm text-gray-600">{recruitment.author}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => toggleFavorite(recruitment.id)}
                          className={`rounded-md p-2 transition-colors ${
                            favorites.has(recruitment.id)
                              ? "text-red-500 hover:bg-red-50"
                              : "text-gray-400 hover:bg-gray-100"
                          }`}
                          title="收藏"
                        >
                          <Heart className={`h-5 w-5 ${favorites.has(recruitment.id) ? "fill-current" : ""}`} />
                        </button>
                        <button 
                          onClick={() => setSelectedRecruitment(recruitment)}
                          className="rounded-md px-6 py-2 text-base font-medium text-white transition-colors hover:opacity-90"
                          style={{ backgroundColor: '#4895ff' }}
                        >
                          立即加入
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {filteredRecruitments.length === 0 && (
              <div className="text-center py-12">
                <p className="text-base text-gray-500">没有找到匹配的招募信息</p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Recruitment Detail Modal */}
      <Dialog open={!!selectedRecruitment} onOpenChange={() => setSelectedRecruitment(null)}>
        <DialogContent className="!max-w-[95vw] !w-[95vw] max-h-[95vh] p-0">
          {mounted && selectedRecruitment && (
            <>
              <DialogTitle className="sr-only">{selectedRecruitment.projectName} - {selectedRecruitment.title}</DialogTitle>
              <div className="flex h-[90vh] overflow-hidden">
                {/* Left Side - Recruitment Details */}
                <div className="flex-1 overflow-y-auto p-6 space-y-6">
                  {/* Header */}
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <h2 className="text-2xl font-bold text-gray-900">
                          {selectedRecruitment.projectName} - {selectedRecruitment.title}
                        </h2>
                        <span
                          className="px-3 py-1 rounded-full text-sm font-medium text-white"
                          style={{ backgroundColor: getTypeColor(selectedRecruitment.type) }}
                        >
                          {selectedRecruitment.type}
                        </span>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gray-200 text-sm font-medium text-gray-700">
                          {selectedRecruitment.authorAvatar}
                        </div>
                        <span className="text-base text-gray-600">{selectedRecruitment.author}</span>
                      </div>
                    </div>
                  </div>

                {/* Description */}
                <div className="prose max-w-none">
                  <p className="text-base text-gray-700 whitespace-pre-line">
                    {selectedRecruitment.detailedDescription || selectedRecruitment.description}
                  </p>
                </div>

                {/* Tags */}
                <div className="flex flex-wrap gap-2">
                  {selectedRecruitment.tags.map((tag) => (
                    <span key={tag} className="rounded-full px-3 py-1.5 text-sm text-gray-600 border border-gray-300">
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Job Details */}
                <div className="flex items-center gap-6 text-base text-gray-600 border-y border-gray-200 py-4">
                  <div className="flex items-center gap-2">
                    <MapPin className="h-5 w-5" />
                    <span>{selectedRecruitment.location}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <DollarSign className="h-5 w-5" />
                    <span>{selectedRecruitment.salary}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock className="h-5 w-5" />
                    <span>{selectedRecruitment.postedDate}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Briefcase className="h-5 w-5" />
                    <span>{selectedRecruitment.applicants} 人已申请</span>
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
                    onClick={() => toggleFavorite(selectedRecruitment.id)}
                    className={`flex items-center gap-2 rounded-md px-4 py-2 text-base font-medium border transition-colors ${
                      favorites.has(selectedRecruitment.id)
                        ? "text-red-600 border-red-300 bg-red-50"
                        : "text-gray-700 border-gray-300 hover:bg-gray-50"
                    }`}
                  >
                    <Heart className={`h-5 w-5 ${favorites.has(selectedRecruitment.id) ? "fill-current" : ""}`} />
                    {favorites.has(selectedRecruitment.id) ? "已收藏" : "收藏"}
                  </button>
                </div>
              </div>

              {/* Right Side - Comments Section */}
              <div className="w-[500px] border-l border-gray-200 bg-gray-50 overflow-y-auto p-6">
                <h3 className="text-xl font-semibold text-gray-900 mb-4">评论 (8)</h3>
                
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
                    { id: 1, author: "陈浩", avatar: "陈", time: "1小时前", content: "这个职位很不错！请问对工作地点有灵活性吗？可以部分时间远程吗？", likes: 3 },
                    { id: 2, author: "林静", avatar: "林", time: "3小时前", content: "技术栈和我的背景很匹配，已经投递简历了，期待面试机会！", likes: 5 },
                    { id: 3, author: "周明", avatar: "周", time: "1天前", content: "公司文化怎么样？团队氛围如何？", likes: 7 },
                    { id: 4, author: "吴丽", avatar: "吴", time: "2天前", content: "这个项目听起来很有挑战性，正是我想要的机会！", likes: 4 },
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

