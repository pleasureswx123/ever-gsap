import {CardSpotlight} from "@/components/ui/card-spotlight";
import { SparklesCore } from "@/components/ui/sparkles"
import {motion} from "framer-motion";
import {Brain, MessageSquare} from "lucide-react";
import React from "react";
import {useGSAP} from "@gsap/react";
import gsap from "gsap";
import {SplitText} from "gsap/all";

const products = [
  {
    name: "EverCall",
    title: "对话引擎 - 让 AI 真正理解对话",
    description: "融合语言学与心理学原理,让数字人拥有鲜活的人设、自然的节奏与逐步演化的关系。解决大语言模型角色扮演时的出戏问题,让对话更真实、更吸引人。",
    icon: MessageSquare,
    color: "from-blue-500 to-cyan-500",
    features: [
      "话题控制 - 实时识别话题,智能选取,主动发起",
      "节拍控制 - 多维度分析(时间、情绪、目标、环境)",
      "言语行为控制 - 主动发起、重复、反问、追问、打断",
      "关系动力学 - EMA 算法平滑处理,非线性时间衰减",
    ],
    href: "/evercall",
  },
  {
    name: "EverMem",
    title: "记忆引擎 - 极致低延迟的长期记忆",
    description: "专为数字人实时交互打造,具有领先的检索精度和响应速度。打破传统记忆引擎'越多越慢、越多越糊'的限制,为实时交互场景带来清晰、快速的长期记忆。",
    icon: Brain,
    color: "from-purple-500 to-pink-500",
    features: [
      "语义分层分类 - 15ms 响应,5×10¹⁹ 理论类别",
      "自适应增强 - 动态调整检索逻辑,微妙语义分辨",
      "图谱增强 - 零成本构建,UPDATE 而非 ADD",
      "规整记忆档案 - 可视化图谱,完整可追溯",
    ],
    href: "/evermem",
  },
];

export default function Product() {
  useGSAP(() => {
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: '#products',
        start: 'top 20%',
        end: 'bottom bottom',
        scrub: true,
      },
    });
    
    // 标题动画
    tl.fromTo(
      '#products h2',
      {
        opacity: 0,
        y: 30,
        scale: 0.95,
      },
      {
        opacity: 1,
        y: 0,
        scale: 1,
        duration: 0.8,
        ease: 'power2.out',
      },
      0
    );
    
    // Sparkles 背景动画
    tl.fromTo(
      '#products [class*="h-40"]',
      {
        opacity: 0,
        scale: 0.8,
      },
      {
        opacity: 1,
        scale: 1,
        duration: 1,
        ease: 'power2.out',
      },
      0.2
    );
    
    // 产品卡片动画
    const cards = gsap.utils.toArray('#products [class*="grid"] > div');
    cards.forEach((card, i) => {
      tl.fromTo(
        card,
        {
          opacity: 0,
          y: 60,
          rotateY: -20,
        },
        {
          opacity: 1,
          y: 0,
          rotateY: 0,
          duration: 1,
          ease: 'power2.out',
        },
        0.4 + i * 0.2
      );
    });
  });
  return (
    <section id="products" className="py-24 px-8 relative w-full min-h-dvh flex items-center">
      <div className="container mx-auto">

        {/* Section Header */}
        <motion.div
          className="text-center mb-16 grayscale"
        >
          <h2
            className="text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl mb-4">
            <span className="bg-gradient-to-b  from-white via-gray-200 via-50% to-gray-400 to-60% bg-clip-text text-transparent">EverCall And EverMem</span>
          </h2>
          <div className="w-full h-40 relative -mb-36">
            {/* Gradients */}
            <div
              className="absolute inset-x-20 top-0 bg-gradient-to-r from-transparent via-indigo-500 to-transparent h-[2px] w-3/4 blur-sm"/>
            <div
              className="absolute inset-x-20 top-0 bg-gradient-to-r from-transparent via-indigo-500 to-transparent h-px w-3/4"/>
            <div
              className="absolute inset-x-60 top-0 bg-gradient-to-r from-transparent via-sky-500 to-transparent h-[5px] w-1/4 blur-sm"/>
            <div
              className="absolute inset-x-60 top-0 bg-gradient-to-r from-transparent via-sky-500 to-transparent h-px w-1/4"/>

            {/* Core component */}
            <SparklesCore
              background="transparent"
              minSize={0.4}
              maxSize={1}
              particleDensity={1200}
              className="w-full h-full"
              particleColor="#FFFFFF"
            />

            {/* Radial Gradient to prevent sharp edges */}
            {/*<div className="absolute inset-0 w-full h-full bg-black [mask-image:radial-gradient(350px_200px_at_top,transparent_20%,white)]"></div>*/}
          </div>
          {/*<p className="text-xl text-gray-200 max-w-2xl mx-auto relative">
            两个强大的引擎，为您的 AI 应用提供完整的对话和记忆解决方案
          </p>*/}
        </motion.div>

        {/* Products Grid */}
        <div className="grid md:grid-cols-2 gap-8">
          {products.map((product) => (
            <CardSpotlight>
              <p className="text-2xl font-bold relative z-20 mt-2 text-white">
                {product.name}
              </p>
              <div className="text-neutral-200 mt-4 relative z-20">
                <div className="text-xl text-neutral-300">{product.title}</div>
                <ul className="list-none  mt-2 space-y-2">
                  {product.features.map((feature) => (
                    <Step title={feature}/>
                  ))}
                </ul>
              </div>
              <p className="text-neutral-300 mt-4 relative z-20 text-sm">
                {product.description}
              </p>
            </CardSpotlight>
          ))}
        </div>
      </div>
    </section>
  );
}

const Step = ({title}) => {
  return (
    <li className="flex gap-2 items-start">
      <CheckIcon/>
      <p className="text-white">{title}</p>
    </li>
  );
};

const CheckIcon = () => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="currentColor"
      className="h-4 w-4 text-blue-500 mt-1 flex-shrink-0"
    >
      <path stroke="none" d="M0 0h24v24H0z" fill="none"/>
      <path
        d="M12 2c-.218 0 -.432 .002 -.642 .005l-.616 .017l-.299 .013l-.579 .034l-.553 .046c-4.785 .464 -6.732 2.411 -7.196 7.196l-.046 .553l-.034 .579c-.005 .098 -.01 .198 -.013 .299l-.017 .616l-.004 .318l-.001 .324c0 .218 .002 .432 .005 .642l.017 .616l.013 .299l.034 .579l.046 .553c.464 4.785 2.411 6.732 7.196 7.196l.553 .046l.579 .034c.098 .005 .198 .01 .299 .013l.616 .017l.642 .005l.642 -.005l.616 -.017l.299 -.013l.579 -.034l.553 -.046c4.785 -.464 6.732 -2.411 7.196 -7.196l.046 -.553l.034 -.579c.005 -.098 .01 -.198 .013 -.299l.017 -.616l.005 -.642l-.005 -.642l-.017 -.616l-.013 -.299l-.034 -.579l-.046 -.553c-.464 -4.785 -2.411 -6.732 -7.196 -7.196l-.553 -.046l-.579 -.034a28.058 28.058 0 0 0 -.299 -.013l-.616 -.017l-.318 -.004l-.324 -.001zm2.293 7.293a1 1 0 0 1 1.497 1.32l-.083 .094l-4 4a1 1 0 0 1 -1.32 .083l-.094 -.083l-2 -2a1 1 0 0 1 1.32 -1.497l.094 .083l1.293 1.292l3.293 -3.292z"
        fill="currentColor"
        strokeWidth="0"
      />
    </svg>
  );
};


