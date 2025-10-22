import React, {useRef} from "react";
import LiquidEther from './LiquidEther';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import BlurText from "./BlurText";

import { cn } from "../lib/utils.js";

import {
  Layers2,
  Waves,
  MessageCircleQuestion,
  FileText,
  SquareStack,
  Bot,
} from "lucide-react";


export function FeaturesSectionWithHoverEffects() {
  const features = [
    {
      title: "P1 问句过度模版化：",
      specificPerformance: "具体表现：总是用固定的 A/B 选择句式，如 “你会 A 还是 B 呢？”，还频繁使用 “你更喜欢… 还是…” 来收尾。",
      problemCrux: "问题症结：人类真实对话不会总是二选一，这样的问句方式显得很生硬。",
      icon: <Layers2 />,
    },
    {
      title: "P2 情绪曲线不真实：",
      specificPerformance: "一直保持高兴、兴奋的状态，不会像真实人类那样有情绪波动；或者随意切换 “撒娇→理性分析→共情” 的模式。",
      problemCrux: "情绪表现不符合真实人类的特点，显得很割裂。",
      icon: <Waves />,
    },
    {
      title: "P3 强行提问驱动：",
      specificPerformance: "每一回合都要抛一个问题给用户，不管是否合适。",
      problemCrux: "人设被推成了 “采访机器人”，而非自然交流对象。",
      icon: <MessageCircleQuestion />,
    },
    {
      title: "P4 过度总结 / 自我解释：",
      specificPerformance: "经常说 “所以我的意思是…”“总结一下就是…”。",
      problemCrux: "现实中随意聊天不会一直总结，太像老师或客服。",
      icon: <FileText />,
    },
    {
      title: "P5 对话节奏机械：",
      specificPerformance: "每句话都很完整、书面化。",
      problemCrux: "缺少打断、转折、重复等自然对话特征。",
      icon: <SquareStack />,
    },
    {
      title: "P6 互动节奏僵硬：",
      specificPerformance: "每次回复都差不多长；不会出现 “嗯嗯”“好呀”“真的假的！” 等短句插话。",
      problemCrux: "像机器人对答，缺少自然交流的感觉。",
      icon: <Bot />,
    }
  ];
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3  relative z-10 py-10 max-w-7xl mx-auto">
      {features.map((feature, index) => (
        <Feature key={feature.title} {...feature} index={index}/>
      ))}
    </div>
  );
}

const Feature = ({title, specificPerformance, problemCrux, icon, index = 0}) => {
  return (
    <div
      className={cn(
        "feature-item flex flex-col lg:border-r  py-10 relative group/feature border-neutral-800",
        (index === 0 || index === 3) && "lg:border-l border-neutral-800",
        index < 3 && "lg:border-b border-neutral-800"
      )}
    >
      {index < 3 && (
        <div
          className="opacity-0 group-hover/feature:opacity-100 transition duration-200 absolute inset-0 h-full w-full bg-gradient-to-t from-neutral-800 to-transparent pointer-events-none"/>
      )}
      {index >= 3 && (
        <div
          className="opacity-0 group-hover/feature:opacity-100 transition duration-200 absolute inset-0 h-full w-full bg-gradient-to-b from-neutral-800 to-transparent pointer-events-none"/>
      )}
      <div className="mb-4 relative z-10 px-10 text-neutral-200">
        {icon}
      </div>
      <div className="text-lg font-bold mb-2 relative z-10 px-10">
        <div
          className="absolute left-0 inset-y-0 h-6 group-hover/feature:h-8 w-1 rounded-tr-full rounded-br-full bg-neutral-700 group-hover/feature:bg-blue-500 transition-all duration-200 origin-center"/>
        <span
          className="group-hover/feature:translate-x-2 transition duration-200 inline-block text-neutral-100">
          {title}
        </span>
      </div>
      <p className="text-sm text-neutral-300 relative z-10 px-10 mb-2">
        <strong>具体表现：</strong> {specificPerformance}
      </p>
      <p className="text-sm text-neutral-300 relative z-10 px-10">
        <strong>问题症结：</strong> {problemCrux}
      </p>

    </div>
  );
};


export default function EverCallLLMInfo() {
  const containerRef = useRef();

  useGSAP(() => {
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: containerRef.current,
        start: 'top top',
        // toggleActions: 'play pause reverse pause',
        pin: true,
        scrub: true,
        // markers: true,
      },
    });
    // 标题动画
    // tl.from('.workflow-title', {
    //   // opacity: 0,
    //   y: -200,
    //   duration: 2,
    //   ease: 'expo.out',
    // });
    tl.from('.feature-item', {
      opacity: 0,
      duration: 2,
      stagger: 0.2,
      ease: 'expo.out',
    });
    // tl.to('.feature-item', {
    //   // opacity: 0,
    //   y: 0,
    //   duration: 2,
    //   stagger: 0.2,
    //   ease: 'expo.out',
    // });

  }, { scope: containerRef });
  const handleAnimationComplete = () => {
    console.log('Animation completed!');
  };

  return (
    <div ref={containerRef} className="w-full h-dvh flex justify-center items-center relative">
      {/*在这里用three.js生成由一个由多个简单的长方形块组成的渐变的具有视觉冲击力的背景效果*/}
      <div className="w-full h-full absolute inset-0">
        <LiquidEther
          colors={[ '#5227FF', '#FF9FFC', '#B19EEF' ]}
          mouseForce={20}
          cursorSize={100}
          isViscous={false}
          viscous={30}
          iterationsViscous={32}
          iterationsPoisson={32}
          resolution={0.5}
          isBounce={false}
          autoDemo={true}
          autoSpeed={0.5}
          autoIntensity={2.2}
          takeoverDuration={0.25}
          autoResumeDelay={3000}
          autoRampDuration={0.6}
        />
      </div>

      <div className="w-full">
        <div className="flex justify-center items-center">
          <BlurText
            text="LLM直接进行角色扮演很出戏的情况"
            delay={150}
            animateBy="words"
            direction="top"
            onAnimationComplete={handleAnimationComplete}
            className="text-center text-4xl"
          />
        </div>

        <FeaturesSectionWithHoverEffects/>
      </div>
    </div>
  );
}

