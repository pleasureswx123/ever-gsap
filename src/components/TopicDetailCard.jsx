import { Tabs, TabsList, TabsTrigger, TabsContent } from "./ui/tabs"
import { Badge } from "./ui/badge"
import { cn } from "../lib/utils"


export function TopicDetailCard({ className }) {
  return (
    <div
      className={cn(
        "w-full max-w-md rounded-2xl shadow-2xl overflow-hidden border bg-zinc-900 border-zinc-800 pb-2",
        className
      )}
    >
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-2 border-b border-zinc-800">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-orange-500" />
          <h2 className="text-sm font-semibold text-neutral-300 font-light">
            主动被动恋爱类型
          </h2>
        </div>
      </div>

      {/* Tabs */}
      <Tabs defaultValue="overview" className="w-full">
        <div className="border-b border-zinc-800">
          <TabsList className="w-full justify-start gap-1">
            <TabsTrigger
              value="overview"
              icon="🏷️"
              className="data-[state=active]:border-b-2 data-[state=active]:border-blue-500 rounded-none"
            >
              概览
            </TabsTrigger>
            <TabsTrigger
              value="metrics"
              icon="📊"
              className="data-[state=active]:border-b-2 data-[state=active]:border-blue-500 rounded-none"
            >
              指标
            </TabsTrigger>
            <TabsTrigger
              value="rules"
              icon="⚙️"
              className="data-[state=active]:border-b-2 data-[state=active]:border-blue-500 rounded-none"
            >
              规则
            </TabsTrigger>
            <TabsTrigger
              value="examples"
              icon="📄"
              className="data-[state=active]:border-b-2 data-[state=active]:border-blue-500 rounded-none"
            >
              示例
            </TabsTrigger>
            <TabsTrigger
              value="history"
              icon="🕐"
              className="data-[state=active]:border-b-2 data-[state=active]:border-blue-500 rounded-none"
            >
              历史
            </TabsTrigger>
          </TabsList>
        </div>

        {/* Content */}
        <div className="px-3 py-1">
          <TabsContent value="overview" className="space-y-2">
            {/* 基础信息 */}
            <div>
              <h3 className="text-sm font-semibold text-neutral-200 mb-4">
                基础信息
              </h3>

              {/* ID */}
              <div className="mb-4">
                <div className="text-xs font-medium text-neutral-500 mb-1">ID</div>
                <div className="text-sm text-neutral-200 font-mono bg-neutral-800 px-2 py-1 rounded">
                  leaf_level3_2_2_2_00
                </div>
              </div>

              {/* 路径 */}
              <div className="mb-4">
                <div className="text-xs font-medium text-neutral-500 mb-1">路径</div>
                <div className="text-xs text-neutral-200 leading-relaxed">
                  <span className="">level1_02</span>
                  <span className="mx-2 text-gray-300">→</span>
                  <span className="">level2_2_2</span>
                  <span className="mx-2 text-gray-300">→</span>
                  <span className="">level3_2_2_2</span>
                  <span className="mx-2 text-gray-300">→</span>
                  <span className=" font-medium">主动被动恋爱类型</span>
                </div>
              </div>

              {/* 描述 */}
              <div className="mb-4">
                <div className="text-xs font-medium text-neutral-500 mb-1">描述</div>
                <div className="text-sm text-neutral-200 leading-relaxed">
                  探讨用户的主动被动恋爱类型特征和表现
                </div>
              </div>
            </div>

            {/* 标签 */}
            <div>
              <h3 className="text-sm font-semibold text-neutral-200 mb-2">标签</h3>
              <div className="flex flex-wrap gap-2">
                <Badge
                  variant="outline"
                  className="bg-blue-50 text-blue-700 border-blue-200 px-2 py-0"
                >
                  具体话题
                </Badge>
                <Badge
                  variant="outline"
                  className="bg-blue-50 text-blue-700 border-blue-200 px-2 py-0"
                >
                  叶子节点
                </Badge>
              </div>
            </div>

            {/* 安全等级 */}
            <div>
              <div className="flex items-center justify-between pt-2 mb-2">
                <h3 className="text-sm font-semibold text-neutral-400">安全等级</h3>
                <h3 className="text-sm font-semibold text-neutral-400">优先级</h3>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Badge className="bg-yellow-100 text-yellow-800 border-yellow-200 px-1 py-0">
                    中等风险
                  </Badge>
                </div>
                <div className="flex items-center gap-2">
                  <Badge className="bg-yellow-100 text-yellow-800 border-yellow-200 px-1 py-0">
                    74%
                  </Badge>
                </div>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="metrics">
            <div className="text-sm text-gray-600">
              指标内容待补充...
            </div>
          </TabsContent>

          <TabsContent value="rules">
            <div className="text-sm text-gray-600">
              规则内容待补充...
            </div>
          </TabsContent>

          <TabsContent value="examples">
            <div className="text-sm text-gray-600">
              示例内容待补充...
            </div>
          </TabsContent>

          <TabsContent value="history">
            <div className="text-sm text-gray-600">
              历史内容待补充...
            </div>
          </TabsContent>
        </div>
      </Tabs>
    </div>
  )
}

