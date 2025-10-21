import { CheckCircle2 } from "lucide-react"
import { cn } from "../lib/utils"

const defaultBehaviors = [
  {
    title: "候选行为: 情感共鸣支持行为",
    subtitle: "情感表达型 > 回归类",
    totalScore: 58,
    dimensions: [
      { label: "恰当性", code: "A", score: "75%" },
      { label: "有效性", code: "E", score: "82%" },
      { label: "风险性", code: "R", score: "9%" },
      { label: "多样性", code: "D", score: "56%" },
    ],
  },
  {
    title: "候选行为: 开放式信息询问行为",
    subtitle: "信息交换型 > 询问类",
    totalScore: 59,
    isRecommended: true,
    dimensions: [
      { label: "恰当性", code: "A", score: "99%" },
      { label: "有效性", code: "E", score: "59%" },
      { label: "风险性", code: "R", score: "7%" },
      { label: "多样性", code: "D", score: "66%" },
    ],
    details: {
      title: "详细评估维度",
      columns: [
        [
          { label: "恰当性子维度", value: "" },
          { label: "关系阶段", value: "80%" },
          { label: "人设一致", value: "88%" },
          { label: "节奏协调", value: "50%" },
          { label: "情感对齐", value: "99%" },
        ],
        [
          { label: "有效性子维度", value: "" },
          { label: "关系目标", value: "45%" },
          { label: "信息目标", value: "33%" },
          { label: "情感支持", value: "26%" },
        ],
        [
          { label: "风险性子维度", value: "" },
          { label: "关系倒退", value: "17%" },
          { label: "负面情绪", value: "0%" },
          { label: "对话终止", value: "17%" },
        ],
      ],
    },
  },
  {
    title: "候选行为: 积极情感支持行为",
    subtitle: "关系维护型 > 支持类",
    totalScore: 58,
    dimensions: [
      { label: "恰当性", code: "A", score: "98%" },
      { label: "有效性", code: "E", score: "65%" },
      { label: "风险性", code: "R", score: "10%" },
      { label: "多样性", code: "D", score: "55%" },
    ],
  },
]

export function MESEvaluation({ className, behaviors = defaultBehaviors }) {
  return (
    <div className={cn("w-full space-y-3", className)}>
      {/* 标题 */}
      <div className="mb-4">
        <h3 className="text-lg font-semibold text-white">MES多维度评估系统 - 候选行为分析</h3>
      </div>

      {/* 行为卡片列表 */}
      {behaviors.map((behavior, index) => (
        <div
          key={index}
          className={cn(
            "rounded-lg border bg-[rgb(15,15,17)] p-4 transition-all",
            behavior.isRecommended
              ? "border-zinc-800/50 shadow-lg shadow-blue-500/10"
              : "border-zinc-800/50 hover:border-zinc-800"
          )}
        >
          {/* 卡片头部 */}
          <div className="flex items-start justify-between mb-3">
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-1">
                <h4 className="text-sm font-medium text-white">{behavior.title}</h4>
                {behavior.isRecommended && (
                  <div className="flex items-center gap-1 px-2 py-0.5 rounded-full bg-blue-500/20 border border-zinc-500/30">
                    <CheckCircle2 className="w-3 h-3 text-blue-400" />
                    <span className="text-xs font-medium text-blue-400">最佳选择</span>
                  </div>
                )}
              </div>
              <p className="text-xs text-gray-400">{behavior.subtitle}</p>
            </div>
            <div className="text-right ml-4">
              <div className="text-lg font-thin text-neutral-200">{behavior.totalScore}分</div>
              <div className="text-xs text-gray-500">综合得分</div>
            </div>
          </div>

          {/* 维度评分 */}
          <div className="grid grid-cols-4 gap-3 mb-3">
            {behavior.dimensions.map((dim, dimIndex) => (
              <div key={dimIndex} className="text-center">
                <div className="text-xs text-gray-400 mb-1">
                  {dim.label} ({dim.code})
                </div>
                <div className="text-sm font-thin text-blue-400">{dim.score}</div>
              </div>
            ))}
          </div>

          {/* 详细维度 (仅推荐项显示) */}
          {behavior.details && (
            <div className="mt-3 pt-3 border-t border-zinc-800">
              <h5 className="text-xs font-medium text-gray-300 mb-2">{behavior.details.title}</h5>
              <div className="grid grid-cols-3 gap-4">
                {behavior.details.columns.map((column, colIndex) => (
                  <div key={colIndex} className="space-y-1">
                    {column.map((metric, metricIndex) => (
                      <div
                        key={metricIndex}
                        className={cn(
                          "flex justify-between text-xs",
                          metricIndex === 0 ? "font-medium text-gray-300 mb-1" : "text-gray-400"
                        )}
                      >
                        <span>{metric.label}{metricIndex === 0 ? "" : ":"}</span>
                        {metric.value && <span className="text-blue-400 font-thin">{metric.value}</span>}
                      </div>
                    ))}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      ))}
    </div>
  )
}

