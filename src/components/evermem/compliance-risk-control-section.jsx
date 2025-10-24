import React from 'react';
import { Shield, Settings, FileText, Lock, UserCheck, Database, BarChart3 } from 'lucide-react';
import {useGSAP} from "@gsap/react";
import gsap from "gsap";
import {SplitText} from "gsap/all";

export const ComplianceRiskControlSection = () => {
  const features = [
    {
      icon: Shield,
      title: '数据合规与安全机制',
      description: '遵循《网络安全法》《数据安全法》《个人信息保护法》，支持国内主流云厂商部署，提供数据加密、访问控制与全链路审计，确保企业级数据安全。',
    },
    {
      icon: Settings,
      title: '内容边界管理',
      description: '内置过滤与审查机制，支持敏感话题识别与人工复核，避免越权访问用户与不当记忆存储，确保应用安全稳定。',
    },
    {
      icon: FileText,
      title: '模型透明与风控',
      description: 'EverMem 记忆引擎可解释性和可追溯性，所有记忆写入、检索、表征过程可追踪监控，满足企业与监管计需求。',
    },
  ];

  const complianceActions = [
    {
      icon: FileText,
      label: '执行《数据安全与合规指南》',
      color: '#93C5FD',
    },
    {
      icon: UserCheck,
      label: '敏感话题支持人工复核',
      color: '#0F766E',
    },
    {
      icon: Lock,
      label: '用户数据全程加密与权限隔离',
      color: '#93C5FD',
    },
    {
      icon: BarChart3,
      label: '提供审计日志与合规报表',
      color: '#0F766E',
    },
  ];

  useGSAP(() => {

    const timeline6 = gsap.timeline({
      scrollTrigger: {
        trigger: '#ComplianceRiskControlSection',
        start: 'top center',
        end: 'bottom 80%',
        // toggleActions: 'play pause reverse pause',
        // pin: true,
        scrub: true,
        // markers: true,
      },
    });
    // ComplianceRiskControlSection 动画
    const crcTitleSelector = "#ComplianceRiskControlSection .mb-12 h2";

    const crcLeftCard1 = '.left-card-1';
    const crcLeftCard2 = '.left-card-2';
    const crcLeftCard3 = '.left-card-3';

    const crcRightAction1 = '.right-card-1';
    const crcRightAction2 = '.right-card-2';
    const crcRightAction3 = '.right-card-3';
    const crcRightAction4 = '.right-card-4';

    // 左侧卡片内部元素
    const crcLeftIconWrap = (card) => `${card} .flex.items-start > div:first-child`;
    const crcLeftIcon = (card) => `${crcLeftIconWrap(card)} svg`;
    const crcLeftHeader = (card) => `${card} h3`;
    const crcLeftDesc = (card) => `${card} p`;

    // 右侧操作内部元素
    const crcRightIconWrap = (item) => `${item} .flex.items-center > div:first-child`;
    const crcRightIcon = (item) => `${crcRightIconWrap(item)} svg`;
    const crcRightLabel = (item) => `${item} p`;

    // 标题字符拆分
    const crcTitleSplit = SplitText.create(crcTitleSelector, { type: "chars" });

    timeline6
      // 顶部标题
      .from(crcTitleSplit.chars, {
        opacity: 0,
        y: 60,
        duration: 1.4,
        ease: "expo.out",
        stagger: 0.02,
      }, 0)
      // 左侧功能卡片 1
      .from(crcLeftCard1, {
        opacity: 0,
        x: -150,
        rotateX: -8,
        transformPerspective: 800,
        transformOrigin: "left top",
        duration: 1.1,
        ease: "expo.out",
      }, 0.2)
      .from(crcLeftIconWrap(crcLeftCard1), {
        scale: 0,
        rotate: -30,
        duration: 0.8,
        ease: "back.out(1.7)",
      }, "<0.05")
      .from(crcLeftIcon(crcLeftCard1), {
        rotate: -90,
        duration: 0.7,
        ease: "back.out(1.7)",
      }, "<")
      .from(crcLeftHeader(crcLeftCard1), {
        opacity: 0,
        y: 14,
        duration: 0.7,
        ease: "power2.out",
      }, "<0.05")
      .from(crcLeftDesc(crcLeftCard1), {
        opacity: 0,
        y: 16,
        duration: 0.9,
        ease: "power2.out",
      }, "<0.05")
      .fromTo(crcLeftCard1,
        { boxShadow: "0 0 0 0 rgba(147,197,253,0)" },
        { boxShadow: "0 0 22px 0 rgba(147,197,253,0.12)", duration: 0.8, ease: "power1.out" },
        ">-0.2"
      )
      // 左侧功能卡片 2
      .from(crcLeftCard2, {
        opacity: 0,
        x: -140,
        rotateX: -6,
        transformPerspective: 800,
        transformOrigin: "left top",
        duration: 1.1,
        ease: "expo.out",
      }, ">-0.2")
      .from(crcLeftIconWrap(crcLeftCard2), {
        scale: 0,
        rotate: -20,
        duration: 0.8,
        ease: "back.out(1.7)",
      }, "<0.05")
      .from(crcLeftHeader(crcLeftCard2), {
        opacity: 0,
        y: 14,
        duration: 0.7,
        ease: "power2.out",
      }, "<0.05")
      .from(crcLeftDesc(crcLeftCard2), {
        opacity: 0,
        y: 16,
        duration: 0.9,
        ease: "power2.out",
      }, "<0.05")
      .fromTo(crcLeftCard2,
        { boxShadow: "0 0 0 0 rgba(147,197,253,0)" },
        { boxShadow: "0 0 22px 0 rgba(147,197,253,0.12)", duration: 0.8, ease: "power1.out" },
        ">-0.2"
      )
      // 左侧功能卡片 3
      .from(crcLeftCard3, {
        opacity: 0,
        x: -140,
        rotateX: -6,
        transformPerspective: 800,
        transformOrigin: "left top",
        duration: 1.1,
        ease: "expo.out",
      }, ">-0.2")
      .from(crcLeftIconWrap(crcLeftCard3), {
        scale: 0,
        rotate: -20,
        duration: 0.8,
        ease: "back.out(1.7)",
      }, "<0.05")
      .from(crcLeftHeader(crcLeftCard3), {
        opacity: 0,
        y: 14,
        duration: 0.7,
        ease: "power2.out",
      }, "<0.05")
      .from(crcLeftDesc(crcLeftCard3), {
        opacity: 0,
        y: 16,
        duration: 0.9,
        ease: "power2.out",
      }, "<0.05")
      .fromTo(crcLeftCard3,
        { boxShadow: "0 0 0 0 rgba(147,197,253,0)" },
        { boxShadow: "0 0 24px 0 rgba(147,197,253,0.16)", duration: 0.9, ease: "power1.out" },
        ">-0.2"
      )
      // 右侧合规操作 1
      .from(crcRightAction1, {
        opacity: 0,
        x: 160,
        rotateY: 10,
        transformPerspective: 900,
        transformOrigin: "right center",
        duration: 1.1,
        ease: "expo.out",
      }, 0.25)
      .from(crcRightIconWrap(crcRightAction1), {
        scale: 0,
        rotate: 45,
        duration: 0.7,
        ease: "back.out(1.7)",
      }, "<0.05")
      .from(crcRightIcon(crcRightAction1), {
        rotate: 180,
        duration: 0.7,
        ease: "back.out(1.7)",
      }, "<")
      .from(crcRightLabel(crcRightAction1), {
        opacity: 0,
        y: 12,
        duration: 0.6,
        ease: "power2.out",
      }, "<0.05")
      .fromTo(crcRightAction1,
        { boxShadow: "0 0 0 0 rgba(147,197,253,0)" },
        { boxShadow: "0 0 20px 0 rgba(147,197,253,0.12)", duration: 0.8, ease: "power1.out" },
        ">-0.2"
      )
      // 右侧合规操作 2
      .from(crcRightAction2, {
        opacity: 0,
        x: 160,
        rotateY: 8,
        transformPerspective: 900,
        transformOrigin: "right center",
        duration: 1.0,
        ease: "expo.out",
      }, ">-0.2")
      .from(crcRightIconWrap(crcRightAction2), {
        scale: 0,
        rotate: 45,
        duration: 0.7,
        ease: "back.out(1.7)",
      }, "<0.05")
      .from(crcRightLabel(crcRightAction2), {
        opacity: 0,
        y: 12,
        duration: 0.6,
        ease: "power2.out",
      }, "<0.05")
      // 右侧合规操作 3
      .from(crcRightAction3, {
        opacity: 0,
        x: 160,
        rotateY: 8,
        transformPerspective: 900,
        transformOrigin: "right center",
        duration: 1.0,
        ease: "expo.out",
      }, ">-0.2")
      .from(crcRightIconWrap(crcRightAction3), {
        scale: 0,
        rotate: 45,
        duration: 0.7,
        ease: "back.out(1.7)",
      }, "<0.05")
      .from(crcRightLabel(crcRightAction3), {
        opacity: 0,
        y: 12,
        duration: 0.6,
        ease: "power2.out",
      }, "<0.05")
      // 右侧合规操作 4
      .from(crcRightAction4, {
        opacity: 0,
        x: 160,
        rotateY: 8,
        transformPerspective: 900,
        transformOrigin: "right center",
        duration: 1.0,
        ease: "expo.out",
      }, ">-0.2")
      .from(crcRightIconWrap(crcRightAction4), {
        scale: 0,
        rotate: 45,
        duration: 0.7,
        ease: "back.out(1.7)",
      }, "<0.05")
      .from(crcRightLabel(crcRightAction4), {
        opacity: 0,
        y: 12,
        duration: 0.6,
        ease: "power2.out",
      }, "<0.05");
  })

  return (
    <section id="ComplianceRiskControlSection" className="w-full min-h-dvh flex items-center px-8 py-24">
      <div className="container mx-auto">
        {/* 主标题 */}
        <div className="col-center mb-10">
          <h2 className="text-4xl font-bold text-white mb-6">
            合规与风控
          </h2>
        </div>

        {/* 主要内容区域 */}
        <div className="grid lg:grid-cols-2 gap-12">
          {/* 左侧：三个功能模块 */}
          <div className="space-y-8">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <div
                  key={index}
                  className={`left-card-${index + 1} bg-[#1A1A1A] rounded-lg p-6 border border-[#333333] hover:bg-[#252525] transition-colors`}
                >
                  <div className="flex items-start gap-4">
                    <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-[#1A1A1A] border border-[#333333] flex items-center justify-center">
                      <Icon className="w-5 h-5 text-[#93C5FD]" strokeWidth={1.5} />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-lg font-bold text-white mb-3">
                        {feature.title}
                      </h3>
                      <p className="text-[#E0E0E0] leading-relaxed">
                        {feature.description}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* 右侧：合规操作按钮 */}
          <div className="space-y-6">
            {complianceActions.map((action, index) => {
              const Icon = action.icon;
              return (
                <div
                  key={index}
                  className={`right-card-${index + 1} bg-[#1A1A1A] rounded-lg p-6 border border-[#333333] hover:bg-[#252525] transition-colors cursor-pointer group`}
                  style={{
                    borderLeftColor: action.color,
                    borderLeftWidth: '4px',
                  }}
                >
                  <div className="flex items-center gap-4">
                    <div
                      className="flex-shrink-0 w-10 h-10 rounded-lg flex items-center justify-center"
                      style={{ backgroundColor: `${action.color}20` }}
                    >
                      <Icon
                        className="w-5 h-5"
                        style={{ color: action.color }}
                        strokeWidth={1.5}
                      />
                    </div>
                    <div className="flex-1">
                      <p className="text-[#E0E0E0] font-medium group-hover:text-white transition-colors">
                        {action.label}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ComplianceRiskControlSection;
