import React from 'react';
import { ArrowRight, Database, Layers } from 'lucide-react';
import {useGSAP} from "@gsap/react";
import gsap from "gsap";
import {SplitText} from "gsap/all";

export const SemanticComparisonSection = () => {
  useGSAP(() => {
    const timeline2 = gsap.timeline({
      scrollTrigger: {
        trigger: '#SemanticComparisonSection',
        start: 'top center',
        end: 'bottom 70%',
        // toggleActions: 'play pause reverse pause',
        // pin: true,
        scrub: true,
        // markers: true,
      },
    });
    // SemanticComparisonSection 动画
    const scTitleSelector = "#SemanticComparisonSection .text-center h2";
    const scSubtitleSelector = "#SemanticComparisonSection .text-center p";
    const scArrowSelector = "#SemanticComparisonSection .grid > .absolute";
    const scLeftCardSelector = "#SemanticComparisonSection .grid > div:nth-child(2)";
    const scRightCardSelector = "#SemanticComparisonSection .grid > div:nth-child(3)";

    // 左/右卡片内元素
    const scLeftHeader = `${scLeftCardSelector} .flex.items-center`;
    const scLeftDescLines = `${scLeftCardSelector} .space-y-6 p`;
    const scLeftBullets = `${scLeftCardSelector} .space-y-4 > div`;
    const scLeftCodeTitle = `${scLeftCardSelector} .bg-black .text-xs`;
    const scLeftCodeLines = `${scLeftCardSelector} .font-mono > div`;

    const scRightHeader = `${scRightCardSelector} .flex.items-center`;
    const scRightDescLines = `${scRightCardSelector} .space-y-6 p`;
    const scRightBullets = `${scRightCardSelector} .space-y-4 > div`;
    const scRightCodeTitle = `${scRightCardSelector} .bg-black .text-xs`;
    const scRightCodeLines = `${scRightCardSelector} .font-mono > div`;

    // 文本拆分（标题字符/副标题行）
    const scTitleSplit = SplitText.create(scTitleSelector, { type: "chars" });
    const scSubtitleSplit = SplitText.create(scSubtitleSelector, { type: "lines" });

    timeline2
      // 顶部标题/副标题
      .from(scTitleSplit.chars, {
        opacity: 0,
        y: 60,
        duration: 1.6,
        ease: "expo.out",
        stagger: 0.02,
      }, 0)
      .from(scSubtitleSplit.lines, {
        opacity: 0,
        y: 30,
        duration: 1.2,
        ease: "power2.out",
        stagger: 0.1,
      }, 0.2)
      // 左右卡片对向进入 + 中间箭头标识
      .from(scLeftCardSelector, {
        opacity: 0,
        x: -150,
        skewX: 8,
        duration: 1.6,
        ease: "expo.out",
      }, 0.3)
      .from(scRightCardSelector, {
        opacity: 0,
        x: 150,
        skewX: -8,
        duration: 1.6,
        ease: "expo.out",
      }, 0.35)
      .from(scArrowSelector, {
        opacity: 0,
        scale: 0,
        rotate: 90,
        duration: 1.2,
        ease: "back.out(1.7)",
      }, 0.5)
      // 左卡片细节
      .from(scLeftHeader, {
        opacity: 0,
        y: -20,
        duration: 0.8,
        ease: "power2.out",
      }, 0.6)
      .from(scLeftDescLines, {
        opacity: 0,
        y: 20,
        duration: 1,
        ease: "power2.out",
        stagger: 0.08,
      }, 0.7)
      .from(scLeftBullets, {
        opacity: 0,
        x: -20,
        duration: 0.8,
        ease: "power2.out",
        stagger: 0.1,
      }, 0.9)
      .from(scLeftCodeTitle, {
        opacity: 0,
        y: 10,
        duration: 0.6,
        ease: "power2.out",
      }, 1.0)
      .from(scLeftCodeLines, {
        opacity: 0,
        x: -10,
        duration: 0.8,
        ease: "power2.out",
        stagger: 0.06,
      }, 1.05)
      // 右卡片细节
      .from(scRightHeader, {
        opacity: 0,
        y: -20,
        duration: 0.8,
        ease: "power2.out",
      }, 0.6)
      .from(scRightDescLines, {
        opacity: 0,
        y: 20,
        duration: 1,
        ease: "power2.out",
        stagger: 0.08,
      }, 0.75)
      .from(scRightBullets, {
        opacity: 0,
        x: 20,
        duration: 0.8,
        ease: "power2.out",
        stagger: 0.1,
      }, 0.9)
      .from(scRightCodeTitle, {
        opacity: 0,
        y: 10,
        duration: 0.6,
        ease: "power2.out",
      }, 1.0)
      .from(scRightCodeLines, {
        opacity: 0,
        x: 10,
        duration: 0.8,
        ease: "power2.out",
        stagger: 0.06,
      }, 1.05)
  })
  return (
    <section id="SemanticComparisonSection" className="w-full min-h-dvh relative flex items-center px-8 py-24">
      <div className="container mx-auto">
        {/* 主标题 */}
        <div className="col-center mb-10">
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

