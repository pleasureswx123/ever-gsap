import React from 'react';
import { ArrowRight, Database, Sparkles } from 'lucide-react';
import {useGSAP} from "@gsap/react";
import gsap from "gsap";
import {SplitText} from "gsap/all";

export const AdaptiveAlgorithmSection = () => {
  useGSAP(() => {
    const timeline3 = gsap.timeline({
      scrollTrigger: {
        trigger: '#AdaptiveAlgorithmSection',
        start: 'top center',
        end: 'bottom 70%',
        // toggleActions: 'play pause reverse pause',
        // pin: true,
        scrub: true,
        // markers: true,
      },
    });
    // AdaptiveAlgorithmSection 动画
    const aaTitleSelector = "#AdaptiveAlgorithmSection .text-center h2";
    const aaSubtitleSelector = "#AdaptiveAlgorithmSection .text-center p";
    const aaArrowSelector = "#AdaptiveAlgorithmSection .grid > .absolute";
    const aaLeftCardSelector = "#AdaptiveAlgorithmSection .grid > div:nth-child(2)";
    const aaRightCardSelector = "#AdaptiveAlgorithmSection .grid > div:nth-child(3)";

    // 左/右卡片内元素
    const aaLeftHeader = `${aaLeftCardSelector} .flex.items-center`;
    const aaLeftDescLines = `${aaLeftCardSelector} .space-y-6.mb-8 p`;
    const aaLeftBulletItems = `${aaLeftCardSelector} .bg-black .space-y-6 > div`;

    const aaRightHeader = `${aaRightCardSelector} .flex.items-center`;
    const aaRightHeaderIcon = `${aaRightHeader} svg`;
    const aaRightDescLines = `${aaRightCardSelector} .space-y-6.mb-8 p`;
    const aaRightBulletItems = `${aaRightCardSelector} .bg-black .space-y-6 > div`;

    // 文本拆分（标题字符/副标题行）
    const aaTitleSplit = SplitText.create(aaTitleSelector, { type: "chars" });
    const aaSubtitleSplit = SplitText.create(aaSubtitleSelector, { type: "lines" });

    timeline3
      // 顶部标题/副标题
      .from(aaTitleSplit.chars, {
        opacity: 0,
        y: 60,
        duration: 1.6,
        ease: "expo.out",
        stagger: 0.02,
      }, 0)
      .from(aaSubtitleSplit.lines, {
        opacity: 0,
        y: 30,
        duration: 1.2,
        ease: "power2.out",
        stagger: 0.08,
      }, 0.2)
      // 卡片对向进入 + 箭头徽章
      .from(aaLeftCardSelector, {
        opacity: 0,
        x: -160,
        skewX: 10,
        duration: 1.6,
        ease: "expo.out",
      }, 0.35)
      .from(aaRightCardSelector, {
        opacity: 0,
        x: 160,
        skewX: -10,
        duration: 1.6,
        ease: "expo.out",
      }, 0.4)
      .from(aaArrowSelector, {
        opacity: 0,
        scale: 0,
        rotate: -90,
        duration: 1.2,
        ease: "back.out(1.7)",
      }, 0.55)
      // 左卡片细节
      .from(aaLeftHeader, {
        opacity: 0,
        y: -16,
        duration: 0.8,
        ease: "power2.out",
      }, 0.6)
      .from(aaLeftDescLines, {
        opacity: 0,
        y: 18,
        duration: 1,
        ease: "power2.out",
        stagger: 0.08,
      }, 0.7)
      .from(aaLeftBulletItems, {
        opacity: 0,
        x: -24,
        duration: 0.9,
        ease: "power2.out",
        stagger: 0.12,
      }, 0.9)
      // 右卡片细节
      .from(aaRightHeader, {
        opacity: 0,
        y: -16,
        duration: 0.8,
        ease: "power2.out",
      }, 0.6)
      .from(aaRightDescLines, {
        opacity: 0,
        y: 18,
        duration: 1,
        ease: "power2.out",
        stagger: 0.08,
      }, 0.75)
      .from(aaRightBulletItems, {
        opacity: 0,
        x: 24,
        duration: 0.9,
        ease: "power2.out",
        stagger: 0.12,
      }, 0.95)
      // 右卡片强化高光（强调“增强”）
      .fromTo(aaRightCardSelector,
        { boxShadow: "0 0 0 0 rgba(147,197,253,0)" },
        { boxShadow: "0 0 32px 0 rgba(147,197,253,0.18)", duration: 1, ease: "power1.out" },
        1.0
      )
      .from(aaRightHeaderIcon, {
        rotate: 180,
        scale: 0.8,
        transformOrigin: "center",
        duration: 0.8,
        ease: "back.out(1.7)",
      }, 0.9)
  })
  return (
    <section id="AdaptiveAlgorithmSection" className="w-full min-h-dvh relative flex items-center px-8 py-24">
      <div className="container mx-auto">
        {/* 主标题 */}
        <div className="col-center mb-10">
          <h2 className="text-4xl font-bold text-white mb-6">
            自适应增强算法
          </h2>
          <p className="text-lg text-[#E0E0E0]">
            基于预处理，自动动态调整的检索方式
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

