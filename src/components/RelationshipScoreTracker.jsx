import { cn } from "../lib/utils"
export function RelationshipScoreTracker({ className }) {
  const scoreData = [
    { label: "变化前 Raw", value: "64.6" },
    { label: "事件影响 Δ", value: "+1.1", isChange: true, isPositive: true },
    { label: "变化后 Raw", value: "65.7" },
    { label: "平滑后 Final", value: "66" },
  ]

  const executionHistory = [
    {
      quote: "你这记得我上次说的那件事吗？",
      time: "23:54:49",
      timestamp: "昨天前",
      score: "66",
      tags: [
        { text: "积极互动回应", change: "(+1.5)" },
        { text: "提供高效情感支持", change: "(+2)" },
      ],
    },
    {
      quote: "我觉得你不太理解我的感受",
      time: "23:54:33",
      timestamp: "昨天前",
      score: "14.9",
      tags: [
        { text: "深度自我披露", change: "(+2.5)" },
        { text: "提供高效情感支持", change: "(+2)" },
      ],
    },
  ]

  return (
    <div className={cn("w-full bg-[rgb(15,15,17)] rounded-xl border border-gray-800 p-4", className)}>
      {/* 标题 */}
      <h3 className="text-base font-semibold text-white mb-4">关系分值变化追踪</h3>

      {/* 本次分值变化详情 */}
      <div className="mb-4">
        <h4 className="text-sm text-blue-400 mb-3">本次分值变化详情</h4>
        <div className="grid grid-cols-4 gap-3">
          {scoreData.map((item, index) => (
            <div key={index} className="text-center">
              <div className="text-xs text-gray-400 mb-1">{item.label}</div>
              <div
                className={cn(
                  "text-lg font-semibold",
                  item.isChange
                    ? item.isPositive
                      ? "text-blue-400"
                      : "text-red-400"
                    : index === scoreData.length - 1
                      ? "text-white"
                      : "text-gray-300"
                )}
              >
                {item.value}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 算法执行历史 */}
      <div>
        <h4 className="text-sm font-medium text-white mb-3">算法执行历史</h4>
        <div className="space-y-3">
          {executionHistory.map((record, index) => (
            <div
              key={index}
              className="p-3 rounded-lg bg-[rgb(20,20,22)] border border-gray-800 hover:border-gray-700 transition-colors"
            >
              {/* 引用和分数 */}
              <div className="flex items-start justify-between mb-2">
                <div className="flex-1">
                  <p className="text-sm text-gray-200 mb-1">{record.quote}</p>
                  <p className="text-xs text-gray-500">
                    {record.time} | {record.timestamp}
                  </p>
                </div>
                <div className="ml-4 text-right flex-shrink-0">
                  <div className="text-xl font-bold text-blue-400">{record.score}</div>
                  <div className="text-xs text-gray-400">最新值</div>
                </div>
              </div>

              {/* 标签 */}
              <div className="flex flex-wrap gap-2">
                {record.tags.map((tag, tagIndex) => (
                  <div
                    key={tagIndex}
                    className="inline-flex items-center gap-1 px-2 py-1 rounded bg-blue-500/20 border border-blue-500/30"
                  >
                    <span className="text-xs text-blue-400">{tag.text}</span>
                    <span className="text-xs text-blue-300 font-medium">{tag.change}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

