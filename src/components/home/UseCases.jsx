import { motion } from "framer-motion";
import { useState } from "react";
import { Stethoscope, GraduationCap, ShoppingCart, Headphones, TrendingUp } from "lucide-react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";

const useCases = [
  {
    id: "healthcare",
    icon: Stethoscope,
    title: "医疗健康",
    description: "智能患者护理助手",
    details: "记住患者病史、过敏史和治疗偏好,提供个性化的医疗护理,每次就诊都能改善服务质量。",
    features: [
      "患者病史追踪",
      "用药提醒",
      "个性化治疗建议",
      "隐私合规保护",
    ],
  },
  {
    id: "education",
    icon: GraduationCap,
    title: "教育培训",
    description: "根据每个学生的学习节奏和风格进行调整,记住最有效的学习方法,将一刀切的教育转变为个性化学习。",
    features: [
      "学习进度跟踪",
      "个性化课程推荐",
      "知识点掌握分析",
      "学习效果评估",
    ],
  },
  {
    id: "ecommerce",
    icon: ShoppingCart,
    title: "电子商务",
    description: "智能购物助手",
    details: "记住用户偏好、购买历史和浏览行为,提供精准的产品推荐,提升转化率和客户满意度。",
    features: [
      "个性化推荐",
      "购物偏好记忆",
      "智能客服",
      "订单追踪",
    ],
  },
  {
    id: "support",
    icon: Headphones,
    title: "客户服务",
    description: "智能客服系统",
    details: "记住每次客户互动,提供连贯的服务体验,减少重复询问,提升客户满意度。",
    features: [
      "对话历史记录",
      "问题智能分类",
      "自动工单生成",
      "满意度分析",
    ],
  },
  {
    id: "sales",
    icon: TrendingUp,
    title: "销售 CRM",
    description: "销售助手",
    details: "跟踪每次互动、异议和里程碑,确保销售代表在每个接触点都能即时回忆关键信息。",
    features: [
      "客户互动追踪",
      "销售机会管理",
      "智能跟进提醒",
      "业绩分析",
    ],
  },
];

export default function UseCases() {
  const [activeCase, setActiveCase] = useState(useCases[0].id);
  const active = useCases.find((uc) => uc.id === activeCase) || useCases[0];

  useGSAP(() => {
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: '#usecases',
        start: 'top 20%',
        end: 'bottom bottom',
        scrub: true,
      },
    });
    
    // 标题和描述动画
    tl.fromTo(
      '#usecases > div > div:first-child',
      {
        opacity: 0,
        y: 20,
      },
      {
        opacity: 1,
        y: 0,
        duration: 0.8,
        ease: 'power2.out',
      },
      0
    );
    
    // 标签按钮错开进入
    const buttons = gsap.utils.toArray('#usecases button');
    buttons.forEach((btn, i) => {
      tl.fromTo(
        btn,
        {
          opacity: 0,
          scale: 0.8,
          y: 10,
        },
        {
          opacity: 1,
          scale: 1,
          y: 0,
          duration: 0.6,
          ease: 'back.out',
        },
        0.2 + i * 0.08
      );
    });
    
    // 内容区域动画
    tl.fromTo(
      '#usecases [class*="border"]',
      {
        opacity: 0,
        y: 40,
        scale: 0.95,
      },
      {
        opacity: 1,
        y: 0,
        scale: 1,
        duration: 1,
        ease: 'power2.out',
      },
      0.6
    );
  });
  return (
    <section id="usecases" className="py-24 px-8 relative w-full min-h-dvh flex items-center grayscale">
      <div className="mx-auto container-custom max-w-5xl">
        {/* Section Header */}
        <motion.div
          initial={{opacity: 0, y: 20}}
          whileInView={{opacity: 1, y: 0}}
          viewport={{once: true}}
          transition={{duration: 0.4, ease: [0.12, 0.23, 0.5, 1]}}
          className="text-center mb-16"
        >
          <h2 className="text-3xl font-bold tracking-wide text-balance md:text-4xl lg:text-5xl xl:font-extrabold">
            AI 记忆适应您的领域
          </h2>
          <p className="text-muted-foreground mt-4 text-sm tracking-wide text-balance md:text-base">
            EverAI 帮助 AI 记住重要的事情
          </p>
        </motion.div>

        {/* Use Cases Tabs */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {useCases.map((useCase) => (
            <motion.button
              key={useCase.id}
              whileHover={{scale: 1.02}}
              whileTap={{scale: 0.98}}
              onClick={() => setActiveCase(useCase.id)}
              className={`flex drop-shadow-[0_-35px_35px_rgba(255,255,255,0.3)] items-center space-x-2 px-4 py-1 rounded-full font-medium transition-colors duration-1000 ease-in-out ${
                activeCase === useCase.id
                  ? "bg-white/80 text-black"
                  : "bg-neutral-950 text-gray-300"
              }`}
            >
              <useCase.icon className="w-5 h-5" />
              <span>{useCase.title}</span>
            </motion.button>
          ))}
        </div>

        {/* Active Use Case Content */}
        <motion.div
          key={activeCase}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className=" border border-zinc-800 bg-black  rounded-2xl p-4 md:p-8"
        >
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-flex rounded-xl bg-primary/10 mb-6">
                <active.icon className="text-foreground/75 size-10" strokeWidth={1} aria-hidden />
              </div>
              <h3 className="text-3xl mb-4">{active.description}</h3>
              <p className="text-xl text-gray-300 mb-8 font-light">{active.details}</p>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className=" py-3 text-blue-500 rounded-lg font-semibold transition-colors"
              >
                探索 {active.title} 解决方案
              </motion.button>
            </div>
            <div className="space-y-4">
              {active.features.map((feature, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.3, delay: index * 0.1 }}
                  className="flex items-center space-x-3 p-4 bg-white/5 rounded-lg backdrop-blur-sm"
                >
                  <div className="w-2 h-2 rounded-full bg-primary" />
                  <span className="text-gray-200">{feature}</span>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

