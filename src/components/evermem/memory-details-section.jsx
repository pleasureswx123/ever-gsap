import React from 'react';
import { ArrowRight, ArrowLeft, X } from 'lucide-react';
import {useGSAP} from "@gsap/react";
import gsap from "gsap";
import {SplitText} from "gsap/all";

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
  useGSAP(() => {

    const timeline5 = gsap.timeline({
      scrollTrigger: {
        trigger: '#MemoryDetailsSection',
        start: 'top center',
        end: 'bottom 80%',
        // toggleActions: 'play pause reverse pause',
        // pin: true,
        scrub: true,
        // markers: true,
      },
    });
    // MemoryDetailsSection 动画
    const mdTitleSelector = "#MemoryDetailsSection .mb-16 h2";
    const mdCardSelector = "#MemoryDetailsSection .mb-16 > div";
    const mdCloseBtnSelector = `${mdCardSelector} > button`;

    const mdInfoGrid = `${mdCardSelector} .grid.mb-12`;
    const mdInfoHeaders = `${mdInfoGrid} h3`;
    const mdNameValue = `${mdInfoGrid} > div:nth-child(1) p`;
    const mdTypeValue = `${mdInfoGrid} > div:nth-child(2) span`;
    const mdImpValue = `${mdInfoGrid} > div:nth-child(3) p`;

    const mdConnSection = `${mdCardSelector} > div:last-child`;
    const mdConnHeader = `${mdConnSection} h3`;
    const mdConnList = `${mdConnSection} .grid`;
    const mdConnItems = `${mdConnList} > div`;
    const mdConnItemOdd = `${mdConnItems}:nth-child(odd)`;
    const mdConnItemEven = `${mdConnItems}:nth-child(even)`;

    const mdBottomDesc = "#MemoryDetailsSection .text-center p";

    // 文本拆分（标题字符 / 底部说明行）
    const mdTitleSplit = SplitText.create(mdTitleSelector, { type: "chars" });
    const mdBottomDescSplit = SplitText.create(mdBottomDesc, { type: "lines" });

    timeline5
      // 标题入场
      .from(mdTitleSplit.chars, {
        opacity: 0,
        y: 60,
        duration: 1.4,
        ease: "expo.out",
        stagger: 0.02,
      }, 0)
      // 卡片整体入场
      .from(mdCardSelector, {
        opacity: 0,
        y: 60,
        scale: 0.96,
        duration: 1.2,
        ease: "expo.out",
      }, 0.15)
      // 关闭按钮弹入
      .from(mdCloseBtnSelector, {
        scale: 0,
        rotate: 180,
        transformOrigin: "center",
        duration: 0.6,
        ease: "back.out(1.7)",
      }, 0.35)
      // 基本信息标题与值
      .from(mdInfoHeaders, {
        opacity: 0,
        y: -12,
        duration: 0.6,
        ease: "power2.out",
        stagger: 0.06,
      }, 0.45)
      .from([mdNameValue, mdTypeValue, mdImpValue], {
        opacity: 0,
        y: 14,
        duration: 0.8,
        ease: "power2.out",
        stagger: 0.08,
      }, 0.55)
      // 关联关系标题与列表
      .from(mdConnHeader, {
        opacity: 0,
        y: 16,
        duration: 0.8,
        ease: "power2.out",
      }, 0.7)
      .from(mdConnItemOdd, {
        opacity: 0,
        x: -28,
        duration: 0.9,
        ease: "power2.out",
        stagger: 0.06,
      }, 0.8)
      .from(mdConnItemEven, {
        opacity: 0,
        x: 28,
        duration: 0.9,
        ease: "power2.out",
        stagger: 0.06,
      }, "<0.05")
      // 卡片高光脉冲
      .fromTo(mdCardSelector,
        { boxShadow: "0 0 0 0 rgba(147,197,253,0)" },
        { boxShadow: "0 0 24px 0 rgba(147,197,253,0.12)", duration: 0.8, ease: "power1.out" },
        ">-0.2"
      )
      // 底部说明
      .from(mdBottomDescSplit.lines, {
        opacity: 0,
        y: 14,
        duration: 0.8,
        ease: "power2.out",
        stagger: 0.06,
      }, 0.95)
  })

  return (
    <section id="MemoryDetailsSection" className="w-full min-h-dvh flex items-center px-8 py-24">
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
