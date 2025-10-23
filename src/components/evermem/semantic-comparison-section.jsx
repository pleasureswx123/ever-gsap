import React from 'react';
import { ArrowRight, Database, Layers } from 'lucide-react';

export const SemanticComparisonSection = () => {
  return (
    <section id="SemanticComparisonSection" className="h-screen w-full overflow-hidden flex items-center">
      <div className="max-w-6xl mx-auto">
        {/* 主标题 */}
        <div className="text-center mb-24">
          <h2 className="text-4xl font-bold text-white mb-6">
            语义分层组合分类
          </h2>
          <p className="text-lg text-[#E0E0E0]">
            降低预处理响应时间，大幅提高精度
          </p>
        </div>

        {/* 对比区域 */}
        <div className="grid lg:grid-cols-2 gap-12 relative">
          {/* 中间箭头 */}
          <div className="hidden lg:flex absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-10">
            <div className="bg-[#1A1A1A] rounded-full p-3 border border-[#333333]">
              <ArrowRight className="w-6 h-6 text-[#93C5FD]" strokeWidth={1.5} />
            </div>
          </div>

          {/* 左侧：传统方式 */}
          <div className="bg-[#1A1A1A] rounded-lg p-8 border border-[#333333] hover:bg-[#252525] transition-colors">
            {/* 标题 */}
            <div className="flex items-center gap-3 mb-8">
              <Database className="w-5 h-5 text-[#E0E0E0]" strokeWidth={1.5} />
              <h3 className="text-2xl font-bold text-white">传统标签体系</h3>
            </div>

            {/* 描述 */}
            <div className="space-y-6 mb-8">
              <p className="text-[#E0E0E0] leading-relaxed">
                对于现今已有体系索预处理功能的记忆引擎，
                <span className="text-[#93C5FD]">普遍使用基于LLM推理的</span>
                <span className="text-[#93C5FD]">简语标签分类体系</span>
                。基于标签使用频率定义分类，类别间
                <span className="text-[#93C5FD]">有重叠</span>
                。
              </p>

              {/* 特点列表 */}
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <div className="w-1 h-1 rounded-full bg-[#93C5FD]"></div>
                  <p className="text-[#E0E0E0]">
                    <span className="text-[#93C5FD] font-semibold">几十个标签</span>
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-1 h-1 rounded-full bg-[#93C5FD]"></div>
                  <p className="text-[#E0E0E0]">
                    <span className="text-[#93C5FD] font-semibold">秒级</span>
                    响应时间
                  </p>
                </div>
              </div>
            </div>

            {/* 代码示例 */}
            <div className="bg-black rounded-lg p-4 border border-[#333333]">
              <div className="text-xs text-[#9CA3AF] mb-3">
                处理示例
              </div>
              <div className="font-mono text-sm text-[#E0E0E0] space-y-2">
                <div>
                  <span className="text-[#93C5FD]">user_query</span>=数量关于某某
                </div>
                <div>
                  <span className="text-[#93C5FD]">metadata</span>={'{'}
                  <span className="text-white">"category"</span>:
                  <span className="text-[#93C5FD]">"hobbies"</span>
                  {'}'}
                  <span className="text-[#9CA3AF]"> (3.4s)</span>
                </div>
                <div className="text-[#9CA3AF]">...</div>
                <div>
                  <span className="text-[#93C5FD]">metadata</span>={'{'}
                  <span className="text-white">"category"</span>:
                  <span className="text-[#93C5FD]">"preference"</span>
                  {'}'}
                  <span className="text-[#9CA3AF]"> (3.7s)</span>
                </div>
              </div>
            </div>
          </div>

          {/* 右侧：我们的方式 */}
          <div className="bg-[#1A1A1A] rounded-lg p-8 border border-[#93C5FD] hover:bg-[#252525] transition-colors">
            {/* 标题 */}
            <div className="flex items-center gap-3 mb-8">
              <Layers className="w-5 h-5 text-[#93C5FD]" strokeWidth={1.5} />
              <h3 className="text-2xl font-bold text-white">语义分层组合分类</h3>
            </div>

            {/* 描述 */}
            <div className="space-y-6 mb-8">
              <p className="text-[#E0E0E0] leading-relaxed">
                <span className="text-white font-semibold">EverMem</span>
                在预处理阶段，使用
                <span className="text-[#93C5FD]">小模型群</span>
                对用户query进行语义层级向纵向拆解，层级内横向分类。分类附带
                <span className="text-[#93C5FD]">量信度</span>
                ，类别间存在
                <span className="text-[#93C5FD]">亲疏和逻辑关系</span>
                ，纵向层级/横向类别分类平均，
                <span className="text-[#93C5FD]">不重不漏</span>
                。
              </p>

              {/* 特点列表 */}
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <div className="w-1 h-1 rounded-full bg-[#93C5FD]"></div>
                  <p className="text-[#E0E0E0]">
                    <span className="text-[#93C5FD] font-semibold">5×10¹⁹</span>
                    理论类别，
                    <span className="text-[#93C5FD] font-semibold">1.4×10¹⁰</span>
                    常用类别
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-1 h-1 rounded-full bg-[#93C5FD]"></div>
                  <p className="text-[#E0E0E0]">
                    <span className="text-[#93C5FD] font-semibold">15ms</span>
                    响应时间
                  </p>
                </div>
              </div>
            </div>

            {/* 代码示例 */}
            <div className="bg-black rounded-lg p-4 border border-[#333333]">
              <div className="text-xs text-[#9CA3AF] mb-3">
                处理示例
              </div>
              <div className="font-mono text-sm text-[#E0E0E0] space-y-2">
                <div>
                  <span className="text-[#93C5FD]">user_query</span>=在看关于某某
                </div>
                <div>
                  <span className="text-[#93C5FD]">metadata</span>={'{'}
                  <span className="text-white">"norItem"</span>:
                  <span className="text-[#93C5FD]">[...]</span>
                  {'}'}
                  <span className="text-[#9CA3AF]"> (11.0ms)</span>
                </div>
                <div>
                  <span className="text-[#93C5FD]">prob</span>={'{'}
                  <span className="text-white">0.737</span>
                  {'}'}
                </div>
                <div>
                  <span className="text-[#93C5FD]">relate</span>={'{'}
                  <span className="text-white">0.5</span>
                  {'}'}
                </div>
                <div>
                  <span className="text-[#93C5FD]">logic</span>={'{'}
                  <span className="text-white">0.8</span>
                  {'}'}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SemanticComparisonSection;

