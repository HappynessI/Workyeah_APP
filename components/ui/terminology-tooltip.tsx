"use client"

import type React from "react"

import { HelpCircle } from "lucide-react"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"

const definitions: Record<string, string> = {
  "UX flow": "用户体验流程 - 用户在应用中完成任务所经过的路径",
  accessibility: "无障碍设计 - 让残障人士也能轻松使用应用的设计实践",
  "data persistence": "数据持久化 - 将数据永久保存，即使关闭应用后数据依然存在",
  "error handling": "错误处理 - 管理和响应程序问题或意外情况的代码",
  robustness: "稳定性 - 软件处理错误和意外输入而不崩溃的能力",
  closure: "闭包 - 一个函数能记住其周围上下文中的变量的编程概念",
  EBITDA: "息税折旧摊销前利润 - 简单来说就是公司核心业务赚了多少钱，不考虑贷款利息、税收和设备折旧等成本。",
  Revenue: "营收 - 公司从销售中获得的总金额，还没有减去任何成本。可以理解为总收入。",
  "R&D": "研发 - 研究与开发部门，负责创造新产品和改进现有产品。这是创新发生的地方。",
  一级文献:
    "原始史料，指历史事件发生时期直接留下的第一手资料，如公文、档案、当事人日记、回忆录等，具有最高的史料价值。与之对应的是二级文献（后人整理的史料）。",
  史料考证: "历史研究方法，通过对比分析、交叉验证等手段来鉴别史料的真伪、准确性和可靠性，是历史论文写作的基础功夫。",
  时代背景: "历史事件发生时的社会、政治、经济、文化环境，理解时代背景是分析历史事件成因和影响的关键。",
  历史分期: "将历史发展过程划分为若干阶段的方法，有助于把握历史发展的阶段性特征和演变规律。",
  用户画像: "基于真实用户数据构建的目标用户模型，包括人口统计特征、行为习惯、消费偏好等，用于精准定位目标客户群体。",
  KOL: "Key Opinion Leader（关键意见领袖） - 在特定领域具有影响力的人物，能够通过社交媒体等渠道影响大量用户的购买决策。",
  ROI: "Return on Investment（投资回报率） - 衡量营销活动效果的关键指标，计算公式为（收益-成本）/成本×100%。",
  私域流量: "企业自己拥有、可反复触达的用户群体，如微信公众号粉丝、社群成员等，相对于需要付费购买的公域流量成本更低。",
  转化漏斗: "用户从接触产品到最终购买的完整路径分析模型，形似漏斗，每一层都会有用户流失，帮助定位优化关键环节。",
  "A/B测试": "对比测试方法，将用户随机分成两组，分别展示不同版本的页面或功能，通过数据对比找出效果更好的方案。",
  落地页: "Landing Page - 用户点击广告或链接后到达的第一个页面，专门设计用于引导用户完成特定行为（如注册、购买）。",
  跳出率: "用户访问网站后只浏览一个页面就离开的比例，跳出率越高说明页面内容或用户体验存在问题。",
  复购率: "客户重复购买的比例，是衡量用户忠诚度和产品满意度的重要指标，复购率高说明产品粘性强。",
}

interface TerminologyTooltipProps {
  term: string
  children?: React.ReactNode
}

export function TerminologyTooltip({ term, children }: TerminologyTooltipProps) {
  const definition = definitions[term] || "Technical term"

  return (
    <TooltipProvider>
      <Tooltip>
        <TooltipTrigger asChild>
          <span className="group inline-flex items-center gap-0.5 border-b border-dashed border-slate-900 text-slate-900 cursor-help">
            {children || term}
            <HelpCircle className="inline h-3 w-3 text-slate-600 opacity-60 group-hover:opacity-100" />
          </span>
        </TooltipTrigger>
        <TooltipContent className="max-w-xs bg-slate-900 text-white">
          <p className="font-medium mb-1">{term}</p>
          <p className="text-sm text-slate-300">{definition}</p>
        </TooltipContent>
      </Tooltip>
    </TooltipProvider>
  )
}
