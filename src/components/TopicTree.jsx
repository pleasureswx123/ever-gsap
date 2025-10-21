import { useState } from "react"
import { ChevronRight, ChevronDown, Folder, FolderOpen, FileText } from "lucide-react"
import { cn } from "../lib/utils"

// 模拟数据
const topicTreeData = [
  {
    id: "1",
    name: "个人特质",
    type: "folder",
    description: "个人特质相关的所有话题分类",
    priority: 9,
    children: [
      {
        id: "1-1",
        name: "性格类型",
        type: "folder",
        description: "性格基型相关的各种话题",
        priority: 8,
        children: [
          {
            id: "1-1-1",
            name: "社交倾向",
            type: "folder",
            priority: 7,
            children: [
              { id: "1-1-1-1", name: "内外向度测量", type: "leaf", priority: 8 },
              { id: "1-1-1-2", name: "社交舒适度", type: "leaf", priority: 8 },
              { id: "1-1-1-3", name: "聚会表现类型", type: "leaf", priority: 6 },
              { id: "1-1-1-4", name: "陌生人聊天舒适度", type: "leaf", priority: 6 },
              { id: "1-1-1-5", name: "独处喜好时间分配", type: "leaf", priority: 10 },
            ]
          },
          {
            id: "1-1-2",
            name: "决策风格",
            type: "folder",
            priority: 7,
            children: [
              { id: "1-1-2-1", name: "理性感性倾向好", type: "leaf", priority: 8 },
              { id: "1-1-2-2", name: "冲动谨慎度程度", type: "leaf", priority: 8 },
              { id: "1-1-2-3", name: "做选择的纠结程度", type: "leaf", priority: 7 },
              { id: "1-1-2-4", name: "决策速度偏好", type: "leaf", priority: 7 },
              { id: "1-1-2-5", name: "后悔反思频率", type: "leaf", priority: 10 },
            ]
          },
          {
            id: "1-1-3",
            name: "情绪特征",
            type: "folder",
            priority: 7,
            children: [
              { id: "1-1-3-1", name: "乐观悲观倾向", type: "leaf", priority: 9 },
            ]
          }
        ]
      }
    ]
  }
]

function TreeNode({ node, level, expandedNodes, onToggle }) {
  const isExpanded = expandedNodes.has(node.id)
  const hasChildren = node.children && node.children.length > 0
  const isLeaf = node.type === "leaf"

  // 根据节点名称判断圆点颜色
  const getDotColor = () => {
    const greenNodes = [
      "内外向度测量", "理性感性倾向好", "冲动谨慎度程度",
      "做选择的纠结程度", "乐观悲观倾向", "个人特质",
      "性格类型", "社交倾向", "决策风格", "情绪特征"
    ]
    return greenNodes.includes(node.name) ? "bg-green-500" : "bg-orange-500"
  }

  // 获取分类标签
  const getCategoryLabel = () => {
    if (level === 0) return "主分类"
    if (level === 1) return "二级分类"
    if (level === 2) return "三级分类"
    return null
  }

  return (
    <div>
      <div
        className={cn(
          "flex items-center gap-2 py-2 px-3 hover:bg-gray-800/30 cursor-pointer transition-colors group",
          level === 0 && "border-t border-gray-800/50"
        )}
        style={{ paddingLeft: `${level * 24 + 8}px` }}
        onClick={() => hasChildren && onToggle(node.id)}
      >
        {/* 展开/折叠图标 */}
        <div className="w-4 h-4 flex items-center justify-center flex-shrink-0">
          {hasChildren && (
            <button className="text-gray-500 hover:text-gray-300 transition-colors">
              {isExpanded ? (
                <ChevronDown className="w-3.5 h-3.5" />
              ) : (
                <ChevronRight className="w-3.5 h-3.5" />
              )}
            </button>
          )}
        </div>

        {/* 文件夹/文件图标 */}
        <div className="w-4 h-4 flex items-center justify-center flex-shrink-0">
          {isLeaf ? (
            <FileText className="w-3.5 h-3.5 text-gray-500" />
          ) : isExpanded ? (
            <FolderOpen className="w-3.5 h-3.5 text-yellow-600" />
          ) : (
            <Folder className="w-3.5 h-3.5 text-yellow-600" />
          )}
        </div>

        {/* 状态圆点 */}
        <div className="flex items-center justify-center flex-shrink-0 ml-0.5">
          <div className={cn("w-2 h-2 rounded-full", getDotColor())} />
        </div>

        {/* 节点名称 */}
        <span className="text-sm text-gray-300 flex-1 min-w-0 truncate ml-1">
          {node.name}
        </span>

        {/* 右侧信息区 */}
        <div className="flex items-center gap-2.5 flex-shrink-0 ml-auto">
          {/* 分类标签 */}
          {!isLeaf && getCategoryLabel() && (
            <span className="text-xs text-blue-400">
              {getCategoryLabel()}
            </span>
          )}

          {/* 叶子节点的标签 */}
          {isLeaf && (
            <div className="flex items-center gap-2">
              <span className="text-xs text-blue-400">具体话题</span>
              <span className="text-xs text-blue-400">叶子节点</span>
            </div>
          )}

          {/* 圆点分隔符 */}
          {node.priority && (
            <span className="text-gray-600 text-xs">•</span>
          )}

          {/* 优先级 */}
          {node.priority && (
            <span className="text-xs text-yellow-600 font-medium min-w-[1.75rem] text-right">
              P{node.priority}
            </span>
          )}
        </div>
      </div>

      {/* 子节点 */}
      {hasChildren && isExpanded && (
        <div>
          {node.children.map((child) => (
            <TreeNode
              key={child.id}
              node={child}
              level={level + 1}
              expandedNodes={expandedNodes}
              onToggle={onToggle}
            />
          ))}
        </div>
      )}
    </div>
  )
}

export default function TopicTree({ className, showStats = true }) {
  const [expandedNodes, setExpandedNodes] = useState(
    new Set(["1", "1-1", "1-1-1", "1-1-2"])
  )

  const handleToggle = (id) => {
    setExpandedNodes((prev) => {
      const next = new Set(prev)
      if (next.has(id)) {
        next.delete(id)
      } else {
        next.add(id)
      }
      return next
    })
  }

  return (
    <div className={cn("w-full", className)}>
      {/* 统计信息 */}
      {showStats && (
        <div className="mb-6">
          <h2 className="text-2xl font-bold mb-2 text-white">话题树</h2>
          <div className="flex items-center gap-4 text-sm text-gray-400">
            <span>658 节点</span>
            <span>•</span>
            <span>504 话题</span>
            <span>•</span>
            <span>5 分类</span>
          </div>
        </div>
      )}

      {/* 树形列表 */}
      <div className="bg-[rgb(15,15,17)] border border-gray-800 rounded-lg overflow-hidden">
        {topicTreeData.map((node) => (
          <TreeNode
            key={node.id}
            node={node}
            level={0}
            expandedNodes={expandedNodes}
            onToggle={handleToggle}
          />
        ))}
      </div>
    </div>
  )
}

