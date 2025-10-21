import { cn } from "../lib/utils"

export function StatePerceptionLayer({ className }) {
  return (
    <div className={cn("w-full bg-[rgb(15,15,17)] rounded-xl border border-zinc-800 p-4", className)}>
      {/* 标题 */}
      <h3 className="text-base font-semibold text-white mb-4">状态感知层 (State Perception Layer)</h3>

      {/* 用户语言输入 */}
      <div className="mb-4 p-3 rounded-lg bg-[rgb(20,20,22)] border border-zinc-800">
        <div className="flex items-start justify-between mb-2">
          <div className="flex-1">
            <p className="text-xs text-gray-400 mb-1">用户语言输入</p>
            <p className="text-sm text-gray-200">"为什么我总是遇到这样倒霉事？"</p>
          </div>
          <div className="ml-4">
            <p className="text-xs text-blue-400 mb-1">声学特征分析</p>
            <div className="flex gap-3 text-xs">
              <div className="text-center">
                <div className="text-gray-400">语速</div>
                <div className="text-blue-400 font-thin">fast</div>
              </div>
              <div className="text-center">
                <div className="text-gray-400">音调</div>
                <div className="text-blue-400 font-thin">high</div>
              </div>
              <div className="text-center">
                <div className="text-gray-400">情绪识别</div>
                <div className="text-blue-400 font-thin">愤怒挫败</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 六个模型卡片 - 2行3列 */}
      <div className="grid grid-cols-3 gap-3">
        {/* 用户画像模型 */}
        <div className="p-3 rounded-lg bg-[rgb(20,20,22)] border border-zinc-800">
          <h4 className="text-sm font-thin text-white mb-2">用户画像模型</h4>
          <div className="space-y-1.5 text-xs">
            <div className="text-gray-400">动态特征</div>
            <div className="flex justify-between">
              <span className="text-gray-300">当前情绪:</span>
              <span className="text-blue-400 font-thin">愤怒挫败</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-300">疲劳度:</span>
              <span className="text-green-400 font-thin">98%</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-300">参与度:</span>
              <span className="text-green-400 font-thin">72%</span>
            </div>
            <div className="text-gray-400 mt-2">性格模型</div>
            <div className="text-gray-300">内向型思考者</div>
          </div>
        </div>

        {/* 关系阶段模型 */}
        <div className="p-3 rounded-lg bg-[rgb(20,20,22)] border border-zinc-800">
          <h4 className="text-sm font-thin text-white mb-2">关系阶段模型</h4>
          <div className="space-y-1.5 text-xs">
            <div className="inline-block px-2 py-0.5 rounded bg-blue-500/20 border border-blue-500/30 text-blue-400 text-xs mb-2">
              朋友期
            </div>
            <div className="flex justify-between">
              <span className="text-gray-300">亲密度评分:</span>
              <span className="text-blue-400 font-thin">64.3</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-300">共同记忆:</span>
              <span className="text-gray-400">19 条</span>
            </div>
          </div>
        </div>

        {/* 角色人设模型 */}
        <div className="p-3 rounded-lg bg-[rgb(20,20,22)] border border-zinc-800">
          <h4 className="text-sm font-thin text-white mb-2">角色人设模型</h4>
          <div className="space-y-1.5 text-xs">
            <div className="text-gray-400">性格特质</div>
            <div className="flex flex-wrap gap-1.5 mb-2">
              <span className="px-2 py-0.5 rounded bg-blue-500/20 text-blue-400 text-xs">温柔</span>
              <span className="px-2 py-0.5 rounded bg-blue-500/20 text-blue-400 text-xs">耐心</span>
              <span className="px-2 py-0.5 rounded bg-blue-500/20 text-blue-400 text-xs">善解人意</span>
              <span className="px-2 py-0.5 rounded bg-blue-500/20 text-blue-400 text-xs">专业</span>
            </div>
            <div className="text-gray-400">语言风格</div>
            <div className="text-gray-300">温暖而专业的陪伴式表达</div>
          </div>
        </div>

        {/* 对话上下文模型 */}
        <div className="p-3 rounded-lg bg-[rgb(20,20,22)] border border-zinc-800">
          <h4 className="text-sm font-thin text-white mb-2">对话上下文模型</h4>
          <div className="space-y-1.5 text-xs">
            <div className="text-gray-300">当前话题</div>
            <div className="text-gray-400 mb-2">工作压力与情感支持</div>
            <div className="text-gray-300">实体链接</div>
            <div className="flex flex-wrap gap-1.5">
              <span className="px-2 py-0.5 rounded bg-gray-700/50 text-gray-300 text-xs">工作</span>
              <span className="px-2 py-0.5 rounded bg-gray-700/50 text-gray-300 text-xs">老板</span>
              <span className="px-2 py-0.5 rounded bg-gray-700/50 text-gray-300 text-xs">批评</span>
              <span className="px-2 py-0.5 rounded bg-gray-700/50 text-gray-300 text-xs">情绪</span>
            </div>
          </div>
        </div>

        {/* 对话节拍模型 */}
        <div className="p-3 rounded-lg bg-[rgb(20,20,22)] border border-zinc-800">
          <h4 className="text-sm font-thin text-white mb-2">对话节拍模型</h4>
          <div className="space-y-1.5 text-xs">
            <div className="flex justify-between">
              <span className="text-gray-300">话轮时间:</span>
              <span className="text-gray-400">4.91s</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-300">话速匹配:</span>
              <span className="text-gray-400">6%</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-300">韵律同步:</span>
              <span className="text-gray-400">19%</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-300">节拍状态:</span>
              <span className="text-blue-400 font-thin">深入</span>
            </div>
          </div>
        </div>

        {/* 动态权重配置 */}
        <div className="p-3 rounded-lg bg-[rgb(20,20,22)] border border-zinc-800">
          <h4 className="text-sm font-thin text-white mb-2">动态权重配置</h4>
          <div className="space-y-1.5 text-xs">
            <div className="flex justify-between">
              <span className="text-gray-300">恰当性 (w_A):</span>
              <span className="text-blue-400 font-thin">0.3</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-300">有效性 (w_E):</span>
              <span className="text-blue-400 font-thin">0.35</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-300">风险性 (w_R):</span>
              <span className="text-orange-400 font-thin">0.2</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-300">多样性 (w_D):</span>
              <span className="text-blue-400 font-thin">0.15</span>
            </div>
            <div className="text-gray-400 text-xs mt-2">权重根据场景动态调整</div>
          </div>
        </div>
      </div>
    </div>
  )
}

