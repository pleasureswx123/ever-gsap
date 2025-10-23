import React from 'react';
import { Network, Sparkles, Star, RefreshCw } from 'lucide-react';
import { KnowledgeGraph } from './knowledge-graph';

export const GraphEnhancementSection = () => {
  return (
    <section id="GraphEnhancementSection" className="w-full min-h-dvh flex items-center px-8 py-24">
      <div className="max-w-5xl mx-auto">
        {/* 主标题 */}
        <div className="col-center mb-10">
          <h2 className="text-4xl font-bold text-white mb-6">
            图谱增强
          </h2>
        </div>
        <div className="space-y-8">
          {/* 图谱结构 */}
          <div className="bg-[#1A1A1A] rounded-lg p-6 border border-[#333333] hover:bg-[#252525] transition-colors">
            <div className="flex items-start gap-4">
              <div
                className="flex-shrink-0 w-10 h-10 rounded-lg bg-[#1A1A1A] border border-[#333333] flex items-center justify-center">
                <Network className="w-5 h-5 text-[#93C5FD]" strokeWidth={1.5}/>
              </div>
              <div className="flex-1">
                <h3 className="text-lg font-bold text-white mb-3">
                  图谱结构
                </h3>
                <p className="text-[#E0E0E0] leading-relaxed mb-3">
                  在不打破既有的前提记忆库结构的基础上，
                  <span className="text-[#93C5FD]">节点是实体</span>，
                  连线是
                  <span className="text-[#93C5FD]">实体之间的关系</span>
                  的方向的
                  <span className="text-[#93C5FD]">关系</span>。
                </p>
                <p className="text-[#9CA3AF]">
                  为用户提供更多种作能力
                </p>
              </div>
            </div>
          </div>

          {/* 图谱的意义 */}
          <div className="bg-[#1A1A1A] rounded-lg p-6 border border-[#333333] hover:bg-[#252525] transition-colors">
            <div className="flex items-start gap-4">
              <div
                className="flex-shrink-0 w-10 h-10 rounded-lg bg-[#1A1A1A] border border-[#333333] flex items-center justify-center">
                <Sparkles className="w-5 h-5 text-[#93C5FD]" strokeWidth={1.5}/>
              </div>
              <div className="flex-1">
                <h3 className="text-lg font-bold text-white mb-3">
                  图谱的意义
                </h3>
                <p className="text-[#E0E0E0] leading-relaxed">
                  传统的记忆库只能查到直接相关的信息，而图谱可以
                  <span className="text-[#93C5FD]">联想和发散</span>，
                  以及
                  <span className="text-[#93C5FD]">指代消解</span>
                  （我=王明，同事=张三老王）。
                </p>
              </div>
            </div>
          </div>

          {/* 几乎零成本的图谱构建 */}
          <div className="bg-[#1A1A1A] rounded-lg p-6 border border-[#333333] hover:bg-[#252525] transition-colors">
            <div className="flex items-start gap-4">
              <div
                className="flex-shrink-0 w-10 h-10 rounded-lg bg-[#1A1A1A] border border-[#333333] flex items-center justify-center">
                <Star className="w-5 h-5 text-[#93C5FD]" strokeWidth={1.5}/>
              </div>
              <div className="flex-1">
                <h3 className="text-lg font-bold text-white mb-3">
                  几乎零成本的图谱构建
                </h3>
                <p className="text-[#E0E0E0] leading-relaxed">
                  EverMem尚分层组合分类有效取出了记忆的
                  <span className="text-[#93C5FD]">实体和关系</span>，
                  据此构建图谱素的
                  <span className="text-[#93C5FD]">LLM推理</span>
                  变成
                  <span className="text-[#93C5FD]">小模型分类</span>
                  秒级的工作。
                </p>
              </div>
            </div>
          </div>

          {/* UPDATE, Not ADD */}
          <div className="bg-[#1A1A1A] rounded-lg p-6 border border-[#333333] hover:bg-[#252525] transition-colors">
            <div className="flex items-start gap-4">
              <div
                className="flex-shrink-0 w-10 h-10 rounded-lg bg-[#1A1A1A] border border-[#333333] flex items-center justify-center">
                <RefreshCw className="w-5 h-5 text-[#93C5FD]" strokeWidth={1.5}/>
              </div>
              <div className="flex-1">
                <h3 className="text-lg font-bold text-white mb-3">
                  UPDATE, Not ADD
                </h3>
                <p className="text-[#E0E0E0] leading-relaxed">
                  当新的记忆内容发现了既有的记忆内容，会
                  <span className="text-[#93C5FD]">定时触发UPDATE而不是ADD</span>，
                  从而保证记忆库的规整和可持续发展。
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
export default GraphEnhancementSection;

