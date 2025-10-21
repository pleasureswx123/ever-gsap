import { Shield, Settings } from "lucide-react"
import { cn } from "../lib/utils"

export function BehaviorOptimization({ className }) {
  return (
    <div className={cn("w-full bg-[rgb(15,15,17)] rounded-2xl border border-zinc-900 p-2", className)}>
      {/* 顶部标题区 */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-blue-500/20 to-purple-500/20 border border-blue-500/30 flex items-center justify-center">
            <Shield className="w-5 h-5 text-blue-400" />
          </div>
          <div>
            <h3 className="text-base text-neutral-200">行为流程优化</h3>
            <p className="text-xs text-neutral-400">根据上下文选择最合适的对话行为</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <span className="px-3 py-1 rounded-full text-xs font-medium bg-purple-500/20 text-purple-400 border border-purple-500/30">
            行为
          </span>
          <span className="px-3 py-1 rounded-full text-xs font-medium bg-orange-500/20 text-orange-400 border border-orange-500/30">
            P2
          </span>
          <button className="p-2 hover:bg-gray-800/50 rounded-lg transition-colors">
            <Settings className="w-4 h-4 text-gray-400" />
          </button>
        </div>
      </div>

      {/* 主要内容区 */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-1">
        {/* 触发条件 */}
        <div className="space-y-2">
          <h4 className="text-sm font-semibold text-gray-300 flex items-center gap-2">
            <div className="w-1.5 h-1.5 rounded-full bg-blue-400" />
            触发条件
          </h4>
          <div className="space-y-1">
            <div className="flex items-start gap-3 p-2 rounded-lg bg-[rgb(20,20,22)] border border-zinc-800/50 hover:border-zinc-800 transition-colors">
              <div className="w-2 h-2 rounded-full bg-blue-400 mt-1.5 flex-shrink-0" />
              <div className="flex-1">
                <p className="text-sm text-gray-300">用户情绪</p>
              </div>
            </div>
            <div className="flex items-start gap-3 p-2 rounded-lg bg-[rgb(20,20,22)] border border-zinc-800/50 hover:border-zinc-800 transition-colors">
              <div className="w-2 h-2 rounded-full bg-blue-400 mt-1.5 flex-shrink-0" />
              <div className="flex-1">
                <p className="text-sm text-gray-300">参与程度</p>
              </div>
            </div>
            <div className="flex items-start gap-3 p-2 rounded-lg bg-[rgb(20,20,22)] border border-zinc-800/50 hover:border-zinc-800 transition-colors">
              <div className="w-2 h-2 rounded-full bg-blue-400 mt-1.5 flex-shrink-0" />
              <div className="flex-1">
                <p className="text-sm text-gray-300">话题热度</p>
              </div>
            </div>
            <div className="flex items-start gap-3 p-2 rounded-lg bg-[rgb(20,20,22)] border border-zinc-800/50 hover:border-zinc-800 transition-colors">
              <div className="w-2 h-2 rounded-full bg-blue-400 mt-1.5 flex-shrink-0" />
              <div className="flex-1">
                <p className="text-sm text-gray-300">关系阶段</p>
              </div>
            </div>
          </div>
        </div>

        {/* 执行动作 */}
        <div className="space-y-2">
          <h4 className="text-sm font-semibold text-gray-300 flex items-center gap-2">
            <div className="w-1.5 h-1.5 rounded-full bg-green-400" />
            执行动作
          </h4>
          <div className="space-y-1">
            <div className="flex items-start gap-3 p-2 rounded-lg bg-[rgb(20,20,22)] border border-zinc-800/50 hover:border-zinc-800 transition-colors">
              <div className="w-2 h-2 rounded-full bg-green-400 mt-1.5 flex-shrink-0" />
              <div className="flex-1">
                <p className="text-sm text-gray-300">选择行为</p>
              </div>
            </div>
            <div className="flex items-start gap-3 p-2 rounded-lg bg-[rgb(20,20,22)] border border-zinc-800/50 hover:border-zinc-800 transition-colors">
              <div className="w-2 h-2 rounded-full bg-green-400 mt-1.5 flex-shrink-0" />
              <div className="flex-1">
                <p className="text-sm text-gray-300">调整强度</p>
              </div>
            </div>
            <div className="flex items-start gap-3 p-2 rounded-lg bg-[rgb(20,20,22)] border border-zinc-800/50 hover:border-zinc-800 transition-colors">
              <div className="w-2 h-2 rounded-full bg-green-400 mt-1.5 flex-shrink-0" />
              <div className="flex-1">
                <p className="text-sm text-gray-300">优化连词</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 底部统计 */}
      <div className="mt-2 pt-2 border-t border-zinc-900">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div>
              <p className="text-xs text-gray-500">触发次数</p>
              <p className="text-xs font-thin text-white">234</p>
            </div>
            <div className="w-px h-5 bg-gray-800" />
            <div>
              <p className="text-xs text-gray-500">成功率</p>
              <p className="text-xs font-thin text-green-400">89.0%</p>
            </div>
          </div>
          <div className="text-right">
            <p className="text-xs text-gray-500">最后触发</p>
            <p className="text-xs text-gray-400">2分钟前</p>
          </div>
        </div>
      </div>
    </div>
  )
}

