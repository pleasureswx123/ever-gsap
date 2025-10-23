import React from 'react';
import { ArrowRight, Database, Sparkles } from 'lucide-react';

export const AdaptiveAlgorithmSection = () => {
  return (
    <section id="AdaptiveAlgorithmSection" className="h-screen w-full overflow-hidden flex items-center">
      <div className="max-w-6xl mx-auto">
        {/* 主标题 */}
        <div className="text-center mb-24">
          <h2 className="text-4xl font-bold text-white mb-6">
            自适应增强算法
          </h2>
          <p className="text-lg text-[#E0E0E0]">
            基于预处理，自动动态调整的检索方式
          </p>
        </div>

        {/* 对比区域 */}
        <div className="grid lg:grid-cols-2 gap-12 relative mb-24">
          {/* 中间箭头 */}
          <div className="hidden lg:flex absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-10">
            <div className="bg-[#1A1A1A] rounded-full p-3 border border-[#333333]">
              <ArrowRight className="w-6 h-6 text-[#93C5FD]" strokeWidth={1.5} />
            </div>
          </div>

          {/* 左侧：传统检索 */}
          <div className="bg-[#1A1A1A] rounded-lg p-8 border border-[#333333] hover:bg-[#252525] transition-colors">
            {/* 标题 */}
            <div className="flex items-center gap-3 mb-8">
              <Database className="w-5 h-5 text-[#E0E0E0]" strokeWidth={1.5} />
              <h3 className="text-2xl font-bold text-white">传统检索</h3>
            </div>

            {/* 描述 */}
            <div className="space-y-6 mb-8">
              <p className="text-[#E0E0E0] leading-relaxed">
                现今的记忆引擎普遍采用
                <span className="text-[#93C5FD]">固定的</span>
                <span className="text-[#93C5FD]">向量相似度比对</span>
                +
                <span className="text-[#93C5FD]">标签匹配</span>
                的方式进行记忆检索。
              </p>

              <p className="text-[#9CA3AF] leading-relaxed">
                高权重的向量相似度比对会导致噪声对检索精度造成很大影响。
              </p>
            </div>

            {/* 特点列表 */}
            <div className="bg-black rounded-lg p-6 border border-[#333333]">
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-1 h-1 rounded-full bg-[#93C5FD] mt-2"></div>
                  <div>
                    <p className="text-white font-semibold mb-2">固定权重</p>
                    <p className="text-[#9CA3AF]">向量相似度和标签匹配权重固定</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-1 h-1 rounded-full bg-[#93C5FD] mt-2"></div>
                  <div>
                    <p className="text-white font-semibold mb-2">噪声影响大</p>
                    <p className="text-[#9CA3AF]">高权重向量相似度易受噪声干扰</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-1 h-1 rounded-full bg-[#93C5FD] mt-2"></div>
                  <div>
                    <p className="text-white font-semibold mb-2">缺乏适应性</p>
                    <p className="text-[#9CA3AF]">无法根据查询特征动态调整</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* 右侧：自适应增强检索 */}
          <div className="bg-[#1A1A1A] rounded-lg p-8 border border-[#93C5FD] hover:bg-[#252525] transition-colors">
            {/* 标题 */}
            <div className="flex items-center gap-3 mb-8">
              <Sparkles className="w-5 h-5 text-[#93C5FD]" strokeWidth={1.5} />
              <h3 className="text-2xl font-bold text-white">自适应增强检索</h3>
            </div>

            {/* 描述 */}
            <div className="space-y-6 mb-8">
              <p className="text-[#E0E0E0] leading-relaxed">
                <span className="text-white font-semibold">EverMem</span>
                在预处理阶段对query进行重写，同时会根据分类置信度对噪声进行分析，
                再据此
                <span className="text-[#93C5FD]">动态调整</span>
                记忆检索逻辑，
                结合
                <span className="text-[#93C5FD]">向量相似度</span>
                +
                <span className="text-[#93C5FD]">分层组合分类</span>
                +
                <span className="text-[#93C5FD]">传统标签</span>
                +
                <span className="text-[#93C5FD]">图增强</span>
              </p>
            </div>

            {/* 特点列表 */}
            <div className="bg-black rounded-lg p-6 border border-[#333333]">
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-1 h-1 rounded-full bg-[#93C5FD] mt-2"></div>
                  <div>
                    <p className="text-white font-semibold mb-2">智能权重调整</p>
                    <p className="text-[#9CA3AF]">基于置信度动态调整各检索维度权重</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-1 h-1 rounded-full bg-[#93C5FD] mt-2"></div>
                  <div>
                    <p className="text-white font-semibold mb-2">多维度融合</p>
                    <p className="text-[#9CA3AF]">向量+分层分类+标签+图关系综合检索</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-1 h-1 rounded-full bg-[#93C5FD] mt-2"></div>
                  <div>
                    <p className="text-white font-semibold mb-2">抗噪声能力强</p>
                    <p className="text-[#9CA3AF]">预处理阶段识别并降低噪声影响</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AdaptiveAlgorithmSection;

