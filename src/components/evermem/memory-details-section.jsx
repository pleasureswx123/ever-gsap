import React from 'react';
import { ArrowRight, ArrowLeft, X } from 'lucide-react';

export const MemoryDetailsSection = () => {
  const connections = [
    { direction: 'right', relation: '包含', target: 'Python', color: '#10B981' },
    { direction: 'left', relation: '开始', target: '第一行代码', color: '#10B981' },
    { direction: 'left', relation: '掌握', target: '学编程', color: '#10B981' },
    { direction: 'left', relation: '用于', target: '笔记本电脑', color: '#10B981' },
    { direction: 'right', relation: '包含', target: 'JavaScript', color: '#10B981' },
    { direction: 'left', relation: '学习', target: '编程训练', color: '#10B981' },
    { direction: 'right', relation: '应用', target: '机器学习', color: '#10B981' },
  ];

  return (
    <section id="MemoryDetailsSection" className="h-screen w-full overflow-hidden flex items-center">
      <div className="max-w-4xl mx-auto">
        {/* 主标题 */}
        <div className="mb-16">
          <h2 className="text-4xl font-bold text-white mb-12">
            Memory Details
          </h2>

          {/* Memory Details 卡片 */}
          <div className="bg-[#1A1A1A] rounded-lg border border-[#333333] p-8 relative">
            {/* 关闭按钮 */}
            <button className="absolute top-6 right-6 text-[#9CA3AF] hover:text-white transition-colors">
              <X className="w-5 h-5" strokeWidth={1.5} />
            </button>

            {/* 主要信息区域 */}
            <div className="grid md:grid-cols-3 gap-8 mb-12">
              {/* Name */}
              <div>
                <h3 className="text-sm font-medium text-[#9CA3AF] mb-2">Name</h3>
                <p className="text-xl font-bold text-white">编程技能</p>
              </div>

              {/* Type */}
              <div>
                <h3 className="text-sm font-medium text-[#9CA3AF] mb-2">Type</h3>
                <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-[#4C1D95] text-[#C4B5FD] border border-[#6D28D9]">
                  skill
                </span>
              </div>

              {/* Importance */}
              <div>
                <h3 className="text-sm font-medium text-[#9CA3AF] mb-2">Importance</h3>
                <p className="text-lg font-semibold text-[#93C5FD]">30px</p>
              </div>
            </div>

            {/* Related Connections */}
            <div>
              <h3 className="text-lg font-bold text-white mb-6">
                Related Connections ({connections.length})
              </h3>

              <div className="grid md:grid-cols-2 gap-4">
                {connections.map((connection, index) => (
                  <div
                    key={index}
                    className="flex items-center gap-3 p-4 bg-[#0F0F0F] rounded-lg border border-[#2D2D2D] hover:border-[#404040] transition-colors"
                  >
                    {/* 箭头图标 */}
                    <div className="flex-shrink-0">
                      {connection.direction === 'right' ? (
                        <ArrowRight
                          className="w-4 h-4"
                          style={{ color: connection.color }}
                          strokeWidth={2}
                        />
                      ) : (
                        <ArrowLeft
                          className="w-4 h-4"
                          style={{ color: connection.color }}
                          strokeWidth={2}
                        />
                      )}
                    </div>

                    {/* 关系和目标 */}
                    <div className="flex-1 min-w-0">
                      <span
                        className="text-sm font-medium mr-2"
                        style={{ color: connection.color }}
                      >
                        {connection.relation}
                      </span>
                      <span className="text-[#E0E0E0] text-sm">
                        {connection.target}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* 底部说明文字 */}
        <div className="text-center">
          <p className="text-[#9CA3AF] text-sm leading-relaxed max-w-2xl mx-auto">
            Memory Details 展示了记忆节点的详细信息，包括名称、类型、重要性以及与其他记忆的关联关系。
            通过可视化的连接图谱，用户可以清晰地了解知识之间的关联性和层次结构。
          </p>
        </div>
      </div>
    </section>
  );
};

export default MemoryDetailsSection;
