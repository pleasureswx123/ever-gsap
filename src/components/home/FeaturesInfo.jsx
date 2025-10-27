import {Zap, Cpu, Fingerprint, Pencil, Settings2, Sparkles, Shield, Code, Globe, TrendingUp, Lock} from 'lucide-react';
import { motion, useReducedMotion } from 'framer-motion';
import { FeatureCard } from '@/components/ui/grid-feature-cards';
import {useGSAP} from "@gsap/react";
import gsap from "gsap";

const features = [
  {
    title: '极速集成',
    icon: Zap,
    description: '一行代码即可集成,无需复杂配置,几分钟内即可为您的应用添加对话和记忆能力。',
  },
  {
    title: '企业级安全',
    icon: Shield,
    description: 'SOC 2 和 HIPAA 合规,支持 BYOK,确保您的数据安全且符合审计要求。',
  },
  {
    title: '灵活兼容',
    icon: Code,
    description: '支持 OpenAI、LangChain、CrewAI 等主流框架,Python 和 JavaScript 双语言支持。',
  },
  {
    title: '灵活部署',
    icon: Globe,
    description: '支持云端、私有云、本地部署,满足不同场景的部署需求。',
  },
  {
    title: '智能优化',
    icon: TrendingUp,
    description: '自动压缩对话历史,减少 80% 的 token 使用,大幅降低 API 调用成本。',
  },
  {
    title: '隐私保护',
    icon: Lock,
    description: '完整的可追溯性,每条记忆都有时间戳和版本控制,支持导出和审计。',
  },
];

export default function FeaturesInfo() {
  useGSAP(() => {
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: '#featuresinfo',
        start: 'top 20%',
        end: 'bottom bottom',
        scrub: true,
      },
    });
    
    // 特性卡片动画
    const cards = gsap.utils.toArray('#featuresinfo [class*="grid"] > div');
    cards.forEach((card, i) => {
      tl.fromTo(
        card,
        {
          opacity: 0,
          y: 50,
          rotateX: 45,
        },
        {
          opacity: 1,
          y: 0,
          rotateX: 0,
          duration: 1,
          ease: 'power2.out',
        },
        i * 0.15
      );
    });
  });
  return (
    <section id="featuresinfo" className="py-24 px-8 relative w-full min-h-dvh flex items-center">
      <div className="mx-auto container-custom max-w-5xl space-y-8 px-4">
        <AnimatedContainer className="mx-auto max-w-3xl text-center">
          <h2 className="text-3xl font-bold tracking-wide text-balance md:text-4xl lg:text-5xl xl:font-extrabold">
            为什么选择 EverAI
          </h2>
          <p className="text-muted-foreground mt-4 text-sm tracking-wide text-balance md:text-base">
            强大的功能,简单的集成,为您的 AI 应用提供最佳体验
          </p>
        </AnimatedContainer>

        <AnimatedContainer
          delay={0.4}
          className="grid grid-cols-1 divide-x divide-y divide-dashed border border-dashed sm:grid-cols-2 md:grid-cols-3"
        >
          {features.map((feature, i) => (
            <FeatureCard key={i} feature={feature} />
          ))}
        </AnimatedContainer>
      </div>
    </section>
  );
}

function AnimatedContainer({ className, delay = 0.1, children }) {
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    return children;
  }

  return (
    <motion.div
      initial={{ filter: 'blur(4px)', translateY: -8, opacity: 0 }}
      whileInView={{ filter: 'blur(0px)', translateY: 0, opacity: 1 }}
      viewport={{ once: true }}
      transition={{ delay, duration: 0.8 }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
