import { cn } from "../lib/utils"

// 模拟数据
const analysisDimensions = [
  {
    id: "time",
    title: "时间维度分析",
    badge: "基础版",
    badgeVariant: "default",
    sections: [
      {
        title: "动态情境",
        items: ["流化与时间情境", "情境调节目标情境"]
      },
      {
        title: "核发因素",
        items: ["希望关入讨论"]
      },
      {
        title: "选择目标",
        items: ["提出开放式问题", "自我披露"]
      }
    ]
  },
  {
    id: "emotion",
    title: "情绪维度分析",
    badge: "情绪识别",
    badgeVariant: "primary",
    sections: [
      {
        title: "动态情境",
        items: ["情绪调节目标情境"]
      },
      {
        title: "核发因素",
        items: ["希望调动情绪调节目标"]
      },
      {
        title: "选择目标",
        items: ["提升心情", "减轻压力"]
      }
    ]
  },
  {
    id: "goal",
    title: "目标维度分析",
    badge: "信息明确",
    badgeVariant: "primary",
    sections: [
      {
        title: "动态情境",
        items: ["信息验证目标情境"]
      },
      {
        title: "核发因素",
        items: ["带着验证性信息"]
      },
      {
        title: "选择目标",
        items: ["巧妙输出验证信息", "减轻压力"]
      }
    ]
  },
  {
    id: "environment",
    title: "环境维度分析",
    badge: "物理环境",
    badgeVariant: "default",
    sections: [
      {
        title: "动态情境",
        items: ["隐私保护情境"]
      },
      {
        title: "核发因素",
        items: ["可以进行私密对话"]
      },
      {
        title: "选择目标",
        items: ["提升安全感或私密话题讨论"]
      }
    ]
  },
  {
    id: "cognition",
    title: "认知维度分析",
    badge: "认知倾向",
    badgeVariant: "default",
    sections: [
      {
        title: "动态情境",
        items: ["认知进行总结感知"]
      },
      {
        title: "核发因素",
        items: ["可以进行总结感知"]
      },
      {
        title: "选择目标",
        items: ["提升认知或总结感知"]
      }
    ]
  },
  {
    id: "data",
    title: "实时统计数据",
    badge: "维度分析",
    badgeVariant: "default",
    sections: [
      {
        title: "数据",
        items: ["分析次数：10", "平均置信度：77%"]
      },
      {
        title: "时间维度 情绪维度 目标维度",
        items: ["发展期", "情绪转换", "信息导向"]
      }
    ]
  }
]

function AnalysisCard({ dimension, className }) {
  return (
    <div
      className={cn(
        "bg-black analysis-card border border-zinc-700 rounded-lg p-2 hover:bg-[rgb(20,20,22)] transition-colors",
        className
      )}
    >
      {/* 标题和徽章 */}
      <div className="flex items-center justify-between mb-2">
        <h3 className="text-sm font-semibold text-white">{dimension.title}</h3>
        {dimension.badge && (
          <span
            className={cn(
              "text-xs px-1 py-0 rounded-full",
              dimension.badgeVariant === "primary"
                ? "bg-black text-neutral-300 border border-zinc-400/30"
                : "bg-black text-neutral-400 border border-zinc-400/30"
            )}
          >
            {dimension.badge}
          </span>
        )}
      </div>

      {/* 分析内容 */}
      <div className="space-y-1">
        {dimension.sections.map((section, idx) => (
          <div key={idx}>
            <h4 className="text-xs text-neutral-400 mt-1">
              {section.title}
            </h4>
            <ul className="">
              {section.items.map((item, itemIdx) => (
                <li
                  key={itemIdx}
                  className="text-xs text-white flex items-start gap-1"
                >
                  <span className="text-green-400 text-sm -mt-1">•</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  )
}


export default function AnalysisDashboard({ className, showHeader = true }) {
  return (
    <div className={cn("w-full", className)}>
      {/* 顶部标题区 */}
      {showHeader && (
        <div className="mb-1">
          <div className="flex items-center gap-2 mb-2">
            <div className="h-2 w-2 bg-green-500 rounded-full" />
            <h2 className="text-sm text-white">系统分析输出</h2>
          </div>
          <div className="space-y-1">
            <div>
              <h3 className="text-sm font-semibold text-white mb-2">推荐话题</h3>
              <div className="flex gap-1">
                <div className="flex-1 bg-black border border-zinc-800 rounded-lg p-1 hover:border-zinc-700 transition-colors cursor-pointer">
                  <p className="text-xs text-neutral-200">原生家庭对性格塑造的影响</p>
                </div>
                <div className="flex-1 bg-black border border-zinc-800 rounded-lg p-1 hover:border-zinc-700 transition-colors cursor-pointer">
                  <p className="text-xs text-neutral-200">情绪调节技能培养</p>
                </div>
              </div>
            </div>

            <div className="border border-zinc-700 bg-zinc-800 rounded-lg p-3">
              <h4 className="text-sm font-semibold text-white mb-1">分析框理过程</h4>
              <p className="text-xs text-neutral-200 leading-relaxed">
                基于五点维度综合分析，时间维度提示为友谊期，表明需要逐步建立信任关系；情绪维度显示对方处于放松状态，适合深入交流；目标维度表明双方都希望建立更深层次的联系；环境维度显示当前环境私密且舒适，有利于敞开心扉；认知负荷维度显示对方注意力集中，能够进行深度思考和讨论。综合这些因素，建议选择与个人成长相关的话题，既能满足对方的好奇心，又能促进彼此的了解和信任。
              </p>
            </div>
          </div>
        </div>
      )}

      {/* 分析维度卡片网格 */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-1">
        {analysisDimensions.map((dimension) => (
          <AnalysisCard key={dimension.id} dimension={dimension} />
        ))}
      </div>
    </div>
  )
}

