import { cn } from "../lib/utils"

export function ScoreCalculationPanel({ className }) {
  return (
    <div className={cn("w-full space-y-2", className)}>
      <div className="flex flex-col lg:flex-row gap-4">
        {/* 分值计算过程 */}
        <div className="flex-1 bg-[rgb(15,15,17)] rounded-xl border border-gray-800 p-2">
          <h3 className="text-base font-semibold text-white mb-2">分值计算过程</h3>

          {/* 分值卡片 */}
          <div className="grid grid-cols-2 gap-3 mb-4">
            {/* RawScore */}
            <div className="p-1 rounded-lg bg-[rgb(20,20,22)] border border-gray-800 text-center">
              <div className="text-xs text-gray-400 mb-1">RawScore</div>
              <div className="text-xs font-bold text-blue-400 mb-1">65.7</div>
              <div className="text-xs text-green-400">+1.1</div>
            </div>

            {/* SmoothedScore */}
            <div className="p-1 rounded-lg bg-blue-500/10 border border-blue-500/30 text-center">
              <div className="text-xs text-gray-400 mb-1">SmoothedScore</div>
              <div className="text-xs font-bold text-blue-400 mb-1">66</div>
              <div className="text-xs text-gray-400">α = 0.37</div>
            </div>
          </div>

          {/* 指数移动平均平滑 */}
          <div className="mb-4">
            <h4 className="text-sm font-medium text-white mb-2">指数移动平均平滑</h4>
            <p className="text-xs text-gray-400 leading-relaxed">
              采用EMA算法及对话进行平滑处理，确保关系变化的连续性
            </p>
          </div>

          {/* 动态权重调整 */}
          <div>
            <h4 className="text-sm font-medium text-white mb-2">动态权重调整</h4>
            <div className="space-y-1.5 text-xs">
              <div className="flex justify-between">
                <span className="text-gray-400">积极互动回应:</span>
                <span className="text-blue-400">+1</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">提供高效情感支持:</span>
                <span className="text-blue-400">×1.2</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">忘记重要记忆:</span>
                <span className="text-orange-400">×0.8</span>
              </div>
            </div>
          </div>
        </div>

        {/* 关系状态追踪 */}
        <div className="flex-1 bg-[rgb(15,15,17)] rounded-xl border border-gray-800 p-2">
          <h3 className="text-base font-semibold text-white mb-2">关系状态追踪</h3>

          {/* 当前关系阶段 */}
          <div className="mb-4 p-3 rounded-lg bg-[rgb(20,20,22)] border border-gray-800">
            <div className="text-xs text-gray-400 mb-2">当前关系阶段</div>
            <div className="inline-block px-3 py-1 rounded-full bg-blue-500/20 border border-blue-500/30 text-blue-400 text-sm font-medium mb-2">
              陌生期
            </div>
            <div className="text-xs text-gray-400">基础值(Raw): 66</div>
          </div>

          {/* 阶段迁移机制 */}
          <div className="mb-4">
            <h4 className="text-sm text-blue-400 mb-2">阶段迁移机制</h4>
            <div className="space-y-1.5 text-xs">
              <div className="text-gray-300">双阈值设定:</div>
              <div className="flex justify-between">
                <span className="text-gray-400">迁移阈值:</span>
                <span className="text-gray-300">进行中 1/3</span>
              </div>
            </div>
          </div>

          {/* 边界效应处理 */}
          <div>
            <h4 className="text-sm text-blue-400 mb-2">边界效应处理</h4>
            <div className="text-xs text-gray-300">正常运转 标准算法流程</div>
          </div>
        </div>
      </div>

      {/* 时间衰减机制 */}
      <div className="bg-[rgb(15,15,17)] rounded-xl border border-gray-800 p-2">
        <h3 className="text-base font-semibold text-white mb-2">时间衰减机制</h3>

        <div className="grid grid-cols-3 gap-3">
          {/* 时间参数 */}
          <div>
            <h4 className="text-xs text-gray-400 mb-1">时间参数</h4>
            <div className="space-y-1.5 text-xs">
              <div className="flex justify-between">
                <span className="text-gray-400">距离上次交互:</span>
                <span className="text-gray-300">38.9小时</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">衰减触发:</span>
                <span className="text-gray-300">已触发</span>
              </div>
            </div>
          </div>

          {/* 衰减计算 */}
          <div>
            <h4 className="text-xs text-gray-400 mb-1">衰减计算</h4>
            <div className="space-y-1.5 text-xs">
              <div className="flex justify-between">
                <span className="text-gray-400">衰减率:</span>
                <span className="text-gray-300">0.109</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">衰减量:</span>
                <span className="text-orange-400">-1.63</span>
              </div>
            </div>
          </div>

          {/* 衰减机制 */}
          <div>
            <h4 className="text-xs text-gray-400 mb-1">衰减机制</h4>
            <div className="text-[10px] text-gray-400 leading-relaxed">
              采用非线性钟形衰减模型，阶段前期衰减慢，阶段中期衰减快，阶段后期衰减慢
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

