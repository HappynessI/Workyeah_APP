"use client"

import React from "react"

import { useState, useRef } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import {
  FileText,
  Folder,
  Users,
  ListTodo,
  Code,
  Presentation,
  Upload,
  ImageIcon,
  Sparkles,
  RefreshCw,
  X,
  File,
  CheckCircle,
} from "lucide-react"
import type { Scenario } from "@/app/page"
import { Palette, Sheet, Archive, Video } from "lucide-react"
import { Button } from "@/components/ui/button"

type ViewMode = "member" | "task"

interface AssetFolder {
  id: string
  name: string
  count: number
  icon: "avatar" | "task"
  avatarColor?: string
  avatarInitials?: string
}

interface Asset {
  id: string
  name: string
  type: string
  icon: any
  color: string
}

interface Member {
  id: string
  name: string
  avatar: string
  color: string
  initials: string
  files: number
}

interface SmartAssetsPanelProps {
  scenario?: Scenario
}

export function SmartAssetsPanel({ scenario = "default" }: SmartAssetsPanelProps) {
  const [viewMode, setViewMode] = useState<ViewMode>("member")
  const [expandedFolder, setExpandedFolder] = useState<string | null>(null)
  const [isConverted, setIsConverted] = useState(false)
  const [isUploadModalOpen, setIsUploadModalOpen] = useState(false)
  const [selectedFiles, setSelectedFiles] = useState<File[]>([])
  const [uploadSuccess, setUploadSuccess] = useState(false)
  const fileInputRef = useRef<HTMLInputElement>(null)
  
  // 动态文件列表状态 - 存储古德奈特的文件（初始2个文件）
  const [gudeFiles, setGudeFiles] = useState<Asset[]>([
    { id: "1", name: "需求文档.pdf", type: "PDF 文档", icon: FileText, color: "" },
    { id: "2", name: "UI设计稿.sketch", type: "设计文件", icon: Palette, color: "" },
  ])

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      setSelectedFiles(Array.from(e.target.files))
      setUploadSuccess(false)
    }
  }

  const handleUpload = () => {
    // 直接添加一个虚假文件，不管用户是否选择了文件
      setUploadSuccess(true)
    
    const newFile: Asset = {
      id: `file-${Date.now()}`,
      name: `上传文件_${new Date().toLocaleTimeString('zh-CN', { hour: '2-digit', minute: '2-digit', second: '2-digit' })}.pdf`,
      type: "PDF 文档",
      icon: FileText,
      color: ""
    }
    
    // 将新文件添加到古德奈特的文件列表
    setGudeFiles(prev => [...prev, newFile])
    
    // 确保切换到"按成员"视图模式
    setViewMode("member")
    
    // 自动展开古德奈特的文件夹
    setExpandedFolder("member1")
    
      setTimeout(() => {
        setIsUploadModalOpen(false)
        setSelectedFiles([])
        setUploadSuccess(false)
      }, 1500)
  }

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    if (e.dataTransfer.files) {
      setSelectedFiles(Array.from(e.dataTransfer.files))
      setUploadSuccess(false)
    }
  }

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault()
  }

  const convertFileName = (fileName: string): string => {
    if (!isConverted) return fileName

    if (fileName.endsWith(".md") || fileName.endsWith(".pdf")) {
      return fileName.replace(/\.(md|pdf)$/, ".docx")
    }
    return fileName
  }

  const getFolders = (): AssetFolder[] => {
    if (viewMode === "member") {
      if (scenario === "history") {
        return [
          {
            id: "member1",
            name: "古德奈特",
            count: 2,
            icon: "avatar",
            avatarColor: "bg-emerald-600",
            avatarInitials: "古",
          },
          { id: "member2", name: "萧祷", count: 2, icon: "avatar", avatarColor: "bg-blue-600", avatarInitials: "萧" },
          { id: "member3", name: "一墨乾行", count: 4, icon: "avatar", avatarColor: "bg-purple-600", avatarInitials: "一" },
        ]
      } else if (scenario === "business") {
        return [
          {
            id: "member1",
            name: "古德奈特",
            count: 2,
            icon: "avatar",
            avatarColor: "bg-emerald-600",
            avatarInitials: "古",
          },
          { id: "member2", name: "萧祷", count: 2, icon: "avatar", avatarColor: "bg-blue-600", avatarInitials: "萧" },
          { id: "member3", name: "一墨乾行", count: 2, icon: "avatar", avatarColor: "bg-purple-600", avatarInitials: "一" },
        ]
      } else {
        return [
          {
            id: "member1",
            name: "古德奈特",
            count: gudeFiles.length, // 动态文件数量
            icon: "avatar",
            avatarColor: "bg-emerald-600",
            avatarInitials: "古",
          },
          { id: "member2", name: "萧祷", count: 3, icon: "avatar", avatarColor: "bg-blue-600", avatarInitials: "萧" },
          { id: "member3", name: "一墨乾行", count: 5, icon: "avatar", avatarColor: "bg-purple-600", avatarInitials: "一" },
        ]
      }
    } else {
      if (scenario === "history") {
        return [
          { id: "task1", name: "1. 数据收集", count: 2, icon: "task" },
          { id: "task2", name: "2. 数据分析", count: 2, icon: "task" },
          { id: "task3", name: "3. 报告撰写", count: 2, icon: "task" },
        ]
      } else if (scenario === "business") {
        return [
          { id: "task1", name: "1. 财务分析", count: 2, icon: "task" },
          { id: "task2", name: "2. 竞品分析", count: 2, icon: "task" },
          { id: "task3", name: "3. 营销策略", count: 2, icon: "task" },
        ]
      } else {
        return [
          { id: "task1", name: "1. 界面设计", count: 4, icon: "task" },
          { id: "task2", name: "2. 后端开发", count: 2, icon: "task" },
          { id: "task3", name: "3. 功能测试", count: 2, icon: "task" },
        ]
      }
    }
  }

  const getAssets = (folderId: string): Asset[] => {
    if (scenario === "default") {
      if (viewMode === "member") {
        if (folderId === "member1") {
          // 返回动态文件列表
          return gudeFiles
        } else if (folderId === "member2") {
          return [
            { id: "5", name: "前端组件库.zip", type: "代码", icon: Code, color: "" },
            { id: "6", name: "API接口文档.md", type: "文档", icon: FileText, color: "" },
            { id: "7", name: "数据库架构图.png", type: "图片", icon: ImageIcon, color: "" },
          ]
        } else if (folderId === "member3") {
          return [
            { id: "8", name: "测试用例清单.xlsx", type: "表格", icon: Sheet, color: "" },
            { id: "9", name: "需求分析报告.docx", type: "文档", icon: FileText, color: "" },
            { id: "10", name: "项目进度表.xlsx", type: "表格", icon: Sheet, color: "" },
            { id: "11", name: "功能演示视频.mp4", type: "视频", icon: Video, color: "" },
            { id: "12", name: "用户反馈汇总.pdf", type: "文档", icon: FileText, color: "" },
          ]
        }
      } else {
        if (folderId === "task1") {
          return [
            { id: "13", name: "界面设计稿v1.sketch", type: "设计文件", icon: Palette, color: "" },
            { id: "14", name: "界面设计稿v2.sketch", type: "设计文件", icon: Palette, color: "" },
            { id: "15", name: "老年人色彩方案.pdf", type: "文档", icon: FileText, color: "" },
          ]
        } else if (folderId === "task2") {
          return [
            { id: "16", name: "后端API代码.zip", type: "代码", icon: Code, color: "" },
            { id: "17", name: "数据库设计文档.md", type: "文档", icon: FileText, color: "" },
          ]
        } else if (folderId === "task3") {
          return [
            { id: "18", name: "功能测试报告.xlsx", type: "表格", icon: Sheet, color: "" },
            { id: "19", name: "已知问题清单.docx", type: "文档", icon: FileText, color: "" },
          ]
        }
      }
    } else if (scenario === "history") {
      if (viewMode === "member") {
        if (folderId === "member1") {
          return [
            { id: "h1", name: "历史背景资料.docx", type: "文档", icon: FileText, color: "" },
            { id: "h2", name: "重要事件时间线.xlsx", type: "表格", icon: Sheet, color: "" },
          ]
        } else if (folderId === "member2") {
          return [
            { id: "h3", name: "历史人物传记.pdf", type: "文档", icon: FileText, color: "" },
            { id: "h4", name: "辛亥革命图片集.zip", type: "压缩包", icon: Archive, color: "" },
          ]
        } else if (folderId === "member3") {
          return [
            { id: "h5", name: "历史影响分析.docx", type: "文档", icon: FileText, color: "" },
            { id: "h6", name: "参考文献列表.pdf", type: "文档", icon: FileText, color: "" },
          ]
        }
      } else {
        if (folderId === "task1") {
          return [
            { id: "h7", name: "清末历史背景.docx", type: "文档", icon: FileText, color: "" },
            { id: "h8", name: "社会矛盾分析.pdf", type: "文档", icon: FileText, color: "" },
          ]
        } else if (folderId === "task2") {
          return [
            { id: "h9", name: "武昌起义过程.docx", type: "文档", icon: FileText, color: "" },
            { id: "h10", name: "革命人物照片.zip", type: "压缩包", icon: Archive, color: "" },
          ]
        } else if (folderId === "task3") {
          return [
            { id: "h11", name: "历史影响评估.docx", type: "文档", icon: FileText, color: "" },
            { id: "h12", name: "现代意义分析.pdf", type: "文档", icon: FileText, color: "" },
          ]
        }
      }
    } else if (scenario === "business") {
      if (viewMode === "member") {
        if (folderId === "member1") {
          return [
            { id: "b1", name: "财务数据分析.xlsx", type: "表格", icon: Sheet, color: "" },
            { id: "b2", name: "市场调研报告.docx", type: "文档", icon: FileText, color: "" },
          ]
        } else if (folderId === "member2") {
          return [
            { id: "b3", name: "竞品分析PPT.pptx", type: "演示文稿", icon: Presentation, color: "" },
            { id: "b4", name: "营销数据图表.xlsx", type: "表格", icon: Sheet, color: "" },
          ]
        } else if (folderId === "member3") {
          return [
            { id: "b5", name: "SWOT分析矩阵.pdf", type: "文档", icon: FileText, color: "" },
            { id: "b6", name: "战略建议书.docx", type: "文档", icon: FileText, color: "" },
          ]
        }
      } else {
        if (folderId === "task1") {
          return [
            { id: "b7", name: "原始财务数据.xlsx", type: "表格", icon: Sheet, color: "" },
            { id: "b8", name: "数据清洗脚本.py", type: "代码", icon: Code, color: "" },
          ]
        } else if (folderId === "task2") {
          return [
            { id: "b9", name: "SWOT分析表.xlsx", type: "表格", icon: Sheet, color: "" },
            { id: "b10", name: "优劣势对比图.png", type: "图片", icon: ImageIcon, color: "" },
          ]
        } else if (folderId === "task3") {
          return [
            { id: "b11", name: "营销策略方案.pptx", type: "演示文稿", icon: Presentation, color: "" },
            { id: "b12", name: "预算分配表.xlsx", type: "表格", icon: Sheet, color: "" },
          ]
        }
      }
    }
    return []
  }

  const folders = getFolders()

  return (
    <div className="flex h-full flex-col bg-white">
      <div className="flex-1 overflow-y-auto">
        {/* Task Files Section */}
        <div className="border-b border-slate-200 p-6">
          <div className="mb-4 flex items-center justify-between">
            <h3 className="text-xl font-semibold text-slate-900">任务文件区</h3>
            <div className="flex items-center gap-3">
              {/* Segmented Control */}
              <div className="relative flex h-8 w-56 items-center rounded-full bg-gray-100 p-0.5">
                <motion.div
                  className="absolute h-7 rounded-full bg-white shadow-sm"
                  initial={false}
                  animate={{
                    left: viewMode === "member" ? "0.125rem" : "50%",
                    right: viewMode === "member" ? "50%" : "0.125rem",
                  }}
                  transition={{
                    type: "spring",
                    stiffness: 300,
                    damping: 30,
                  }}
                />
                <button
                  onClick={() => {
                    setViewMode("member")
                    setExpandedFolder(null)
                  }}
                  className={`relative z-10 flex h-7 flex-1 items-center justify-center gap-1.5 rounded-full text-base font-medium transition-colors ${
                    viewMode === "member" ? "text-slate-900" : "text-slate-500"
                  }`}
                >
                  <Users className="h-3.5 w-3.5" />
                  按成员
                </button>
                <button
                  onClick={() => {
                    setViewMode("task")
                    setExpandedFolder(null)
                  }}
                  className={`relative z-10 flex h-7 flex-1 items-center justify-center gap-1.5 rounded-full text-base font-medium transition-colors ${
                    viewMode === "task" ? "text-slate-900" : "text-slate-500"
                  }`}
                >
                  <ListTodo className="h-3.5 w-3.5" />
                  按任务
                </button>
              </div>

              <div className="flex items-center gap-2">
                <button 
                  onClick={() => setIsUploadModalOpen(true)}
                  className="flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-base font-medium text-slate-700 transition-colors hover:bg-slate-50"
                >
                  <Upload className="h-5 w-5" />
                  上传
                </button>
                <button
                  onClick={() => setIsConverted(!isConverted)}
                  className="flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-base font-medium text-slate-700 transition-colors hover:bg-slate-50"
                >
                  <RefreshCw className={`h-5 w-5 ${isConverted ? "text-emerald-600" : ""}`} />
                  转换
                </button>
              </div>
            </div>
          </div>

          {/* Folder List */}
          <div className="space-y-3">
            {folders.map((folder) => (
              <div key={folder.id}>
                <button
                  onClick={() => setExpandedFolder(expandedFolder === folder.id ? null : folder.id)}
                  className="flex w-full items-center gap-3 rounded-xl border border-slate-200 bg-white p-4 transition-all hover:border-slate-400 hover:bg-slate-50 hover:shadow-sm"
                >
                  {folder.icon === "avatar" ? (
                    <Avatar className="h-10 w-10">
                      <AvatarImage src={
                        folder.avatarInitials === "古" ? "/gdnt.jpg" :
                        folder.avatarInitials === "萧" ? "/xd.jpg" :
                        "/ymqx.jpg"
                      } />
                      <AvatarFallback className={`${folder.avatarColor} text-white`}>
                        {folder.avatarInitials}
                      </AvatarFallback>
                    </Avatar>
                  ) : (
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg" style={{ backgroundColor: '#e4edfc' }}>
                      <ListTodo className="h-6 w-6" style={{ color: '#4895ff' }} />
                    </div>
                  )}
                  <div className="flex-1 text-left">
                    <p className="text-lg font-semibold text-slate-900">{folder.name}</p>
                    <p className="text-base text-slate-500">{folder.count} 个文件</p>
                  </div>
                  <Folder className="h-5 w-5 text-slate-400" />
                </button>

                {/* Expanded Files */}
                <AnimatePresence>
                  {expandedFolder === folder.id && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.2 }}
                      className="overflow-hidden"
                    >
                      <div className="ml-6 mt-2 space-y-2 border-l-2 border-slate-400 pl-4">
                        {getAssets(folder.id).map((asset) => {
                          const IconComponent = asset.icon
                          return (
                            <div
                              key={asset.id}
                              className="flex items-center gap-3 rounded-lg border border-slate-100 bg-white p-3 hover:bg-slate-50"
                            >
                              <div className="flex h-8 w-8 flex-shrink-0 items-center justify-center">
                                <IconComponent className="h-5 w-5 text-slate-900" />
                              </div>
                              <div className="min-w-0 flex-1">
                                <p className="truncate text-lg font-medium text-slate-900">
                                  {convertFileName(asset.name)}
                                </p>
                                <p className="text-base text-slate-500">{asset.type}</p>
                              </div>
                            </div>
                          )
                        })}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>
        </div>

        {/* Project Requirements Section */}
        <div className="p-6">
          <div className="mb-4 flex items-center justify-between">
            <h3 className="text-xl font-semibold text-slate-900">项目要求</h3>
            <div className="flex items-center gap-2">
              <button 
                onClick={() => setIsUploadModalOpen(true)}
                className="flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-base font-medium text-slate-700 transition-colors hover:bg-slate-50"
              >
                <Upload className="h-5 w-5" />
                上传
              </button>
              <button
                onClick={() => setIsConverted(!isConverted)}
                className="flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-base font-medium text-slate-700 transition-colors hover:bg-slate-50"
              >
                <RefreshCw className={`h-5 w-5 ${isConverted ? "text-emerald-600" : ""}`} />
                转换
              </button>
            </div>
          </div>

          <div className="space-y-3">
            {scenario === "default" && (
              <div className="rounded-xl border border-slate-200 bg-white p-4 hover:border-slate-400 hover:shadow-sm transition-all">
                <div className="flex items-center gap-3 mb-3">
                  <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center">
                    <FileText className="h-8 w-8 text-red-600" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-lg font-semibold text-slate-900 truncate">产品需求文档.pdf</p>
                    <p className="text-base text-slate-500">由 队长 上传 • 2天前</p>
                  </div>
                  <button className="rounded-lg border border-slate-400 bg-transparent px-3 py-1.5 text-base font-medium text-black hover:bg-slate-50 transition-colors">
                    查看详情
                  </button>
                </div>

                <div className="border-t border-slate-100 pt-3">
                  <div className="flex items-start gap-2 mb-2">
                    <Sparkles className="h-5 w-5 flex-shrink-0 mt-0.5" style={{ color: '#4895ff' }} />
                    <span className="text-lg font-medium text-black">小耶已解析洞察</span>
                  </div>
                  <ul className="space-y-1.5 ml-6">
                    <li className="text-lg text-slate-700 flex items-start gap-2">
                      <span className="font-bold" style={{ color: '#4895ff' }}>•</span>
                      <span>目标用户：60岁以上老年人</span>
                    </li>
                    <li className="text-lg text-slate-700 flex items-start gap-2">
                      <span className="font-bold" style={{ color: '#4895ff' }}>•</span>
                      <span>必须支持iOS和Android</span>
                    </li>
                    <li className="text-lg text-slate-700 flex items-start gap-2">
                      <span className="font-bold" style={{ color: '#4895ff' }}>•</span>
                      <span>需要通过无障碍测试</span>
                    </li>
                    <li className="text-lg text-slate-700 flex items-start gap-2">
                      <span className="font-bold" style={{ color: '#4895ff' }}>•</span>
                      <span>预算：$50,000</span>
                    </li>
                  </ul>
                </div>
              </div>
            )}

            {scenario === "history" && (
              <div className="rounded-xl border border-slate-200 bg-white p-4 hover:border-slate-400 hover:shadow-sm transition-all">
                <div className="flex items-center gap-3 mb-3">
                  <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center">
                    <FileText className="h-8 w-8 text-red-600" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-lg font-semibold text-slate-900 truncate">近代史课程作业要求.pdf</p>
                    <p className="text-base text-slate-500">由 古德奈特 上传 • 3天前</p>
                  </div>
                  <button className="rounded-lg border border-slate-400 bg-transparent px-3 py-1.5 text-base font-medium text-black hover:bg-slate-50 transition-colors">
                    查看详情
                  </button>
                </div>

                <div className="border-t border-slate-100 pt-3">
                  <div className="flex items-start gap-2 mb-2">
                    <Sparkles className="h-5 w-5 flex-shrink-0 mt-0.5" style={{ color: '#4895ff' }} />
                    <span className="text-lg font-medium text-black">小耶已解析洞察</span>
                  </div>
                  <ul className="space-y-1.5 ml-6">
                    <li className="text-lg text-slate-700 flex items-start gap-2">
                      <span className="font-bold" style={{ color: '#4895ff' }}>•</span>
                      <span>论文主题：辛亥革命历史背景与影响分析</span>
                    </li>
                    <li className="text-lg text-slate-700 flex items-start gap-2">
                      <span className="font-bold" style={{ color: '#4895ff' }}>•</span>
                      <span>字数要求：3000字以上</span>
                    </li>
                    <li className="text-lg text-slate-700 flex items-start gap-2">
                      <span className="font-bold" style={{ color: '#4895ff' }}>•</span>
                      <span>引用文献：不少于10篇学术资料</span>
                    </li>
                    <li className="text-lg text-slate-700 flex items-start gap-2">
                      <span className="font-bold" style={{ color: '#4895ff' }}>•</span>
                      <span>截止时间：下周五晚23:59</span>
                    </li>
                  </ul>
                </div>
              </div>
            )}

            {scenario === "business" && (
              <>
                <div className="rounded-xl border border-slate-200 bg-white p-4 hover:border-slate-400 hover:shadow-sm transition-all">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center">
                      <FileText className="h-8 w-8 text-blue-600" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-lg font-semibold text-slate-900 truncate">市场分析任务书.docx</p>
                      <p className="text-base text-slate-500">由 古德奈特 上传 • 2天前</p>
                    </div>
                    <button className="rounded-lg bg-emerald-50 px-3 py-1.5 text-sm font-medium text-emerald-700 hover:bg-emerald-100 transition-colors">
                      查看详情
                    </button>
                  </div>

                  <div className="border-t border-slate-100 pt-3">
                    <div className="flex items-start gap-2 mb-2">
                      <Sparkles className="h-5 w-5 flex-shrink-0 mt-0.5" style={{ color: '#4895ff' }} />
                      <span className="text-lg font-medium text-black">小耶已解析洞察</span>
                    </div>
                    <ul className="space-y-1.5 ml-6">
                      <li className="text-lg text-slate-700 flex items-start gap-2">
                        <span className="font-bold" style={{ color: '#4895ff' }}>•</span>
                        <span>分析周期：Q3季度（7-9月）</span>
                      </li>
                      <li className="text-lg text-slate-700 flex items-start gap-2">
                        <span className="font-bold" style={{ color: '#4895ff' }}>•</span>
                        <span>核心内容：财务指标分析 + SWOT战略评估</span>
                      </li>
                      <li className="text-lg text-slate-700 flex items-start gap-2">
                        <span className="font-bold" style={{ color: '#4895ff' }}>•</span>
                        <span>交付格式：PPT汇报（15-20页）</span>
                      </li>
                      <li className="text-lg text-slate-700 flex items-start gap-2">
                        <span className="font-bold" style={{ color: '#4895ff' }}>•</span>
                        <span>附件要求：Excel详细数据分析表</span>
                      </li>
                    </ul>
                  </div>
                </div>
              </>
            )}
          </div>
        </div>
      </div>

      {/* Upload Modal */}
      <AnimatePresence>
        {isUploadModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/50"
            onClick={() => {
              setIsUploadModalOpen(false)
              setSelectedFiles([])
              setUploadSuccess(false)
            }}
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-2xl"
            >
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold text-slate-900">上传文件</h2>
                <button
                  onClick={() => {
                    setIsUploadModalOpen(false)
                    setSelectedFiles([])
                    setUploadSuccess(false)
                  }}
                  className="rounded-full p-1 hover:bg-slate-100 transition-colors"
                >
                  <X className="h-5 w-5 text-slate-500" />
                </button>
              </div>

              {/* Upload Area */}
              <div
                onDrop={handleDrop}
                onDragOver={handleDragOver}
                onClick={() => fileInputRef.current?.click()}
                className="border-2 border-dashed rounded-xl p-8 text-center cursor-pointer transition-colors hover:border-[#4895ff] hover:bg-[#e4edfc]/30"
                style={{ borderColor: selectedFiles.length > 0 ? '#4895ff' : '#e2e8f0' }}
              >
                <input
                  ref={fileInputRef}
                  type="file"
                  multiple
                  onChange={handleFileSelect}
                  className="hidden"
                  accept=".pdf,.doc,.docx,.xls,.xlsx,.ppt,.pptx,.txt,.md,.png,.jpg,.jpeg,.gif,.zip,.rar"
                />
                <Upload className="h-12 w-12 mx-auto mb-4" style={{ color: '#4895ff' }} />
                <p className="text-lg font-medium text-slate-900 mb-2">
                  点击或拖拽文件到此处上传
                </p>
                <p className="text-sm text-slate-500">
                  支持 PDF、Word、Excel、PPT、图片、压缩包等格式
                </p>
              </div>

              {/* Selected Files List */}
              {selectedFiles.length > 0 && (
                <div className="mt-4 space-y-2 max-h-40 overflow-y-auto">
                  {selectedFiles.map((file, index) => (
                    <div
                      key={index}
                      className="flex items-center gap-3 rounded-lg border border-slate-200 bg-slate-50 p-3"
                    >
                      <File className="h-5 w-5 text-slate-600" />
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-slate-900 truncate">{file.name}</p>
                        <p className="text-xs text-slate-500">
                          {(file.size / 1024).toFixed(1)} KB
                        </p>
                      </div>
                      {uploadSuccess && (
                        <CheckCircle className="h-5 w-5" style={{ color: '#4895ff' }} />
                      )}
                    </div>
                  ))}
                </div>
              )}

              {/* Upload Success Message */}
              {uploadSuccess && (
                <div className="mt-4 flex items-center gap-2 text-sm font-medium" style={{ color: '#4895ff' }}>
                  <CheckCircle className="h-4 w-4" />
                  <span>上传成功!</span>
                </div>
              )}

              {/* Actions */}
              <div className="mt-6 flex justify-end gap-3">
                <Button
                  variant="outline"
                  onClick={() => {
                    setIsUploadModalOpen(false)
                    setSelectedFiles([])
                    setUploadSuccess(false)
                  }}
                  className="bg-transparent"
                >
                  取消
                </Button>
                <Button
                  onClick={handleUpload}
                  disabled={uploadSuccess}
                  className="text-white"
                  style={{ backgroundColor: '#4895ff' }}
                >
                  上传
                </Button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
