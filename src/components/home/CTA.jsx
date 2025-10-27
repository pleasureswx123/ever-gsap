import { motion } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";

export default function CTA() {
  useGSAP(() => {
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: '#cta',
        start: 'top 20%',
        end: 'bottom bottom',
        scrub: true,
      },
    });
    
    // 徽章动画
    tl.fromTo(
      '#cta [class*="Badge"]',
      {
        opacity: 0,
        scale: 0.8,
        y: -10,
      },
      {
        opacity: 1,
        scale: 1,
        y: 0,
        duration: 0.6,
        ease: 'back.out',
      },
      0
    );
    
    // 标题动画
    tl.fromTo(
      '#cta h2',
      {
        opacity: 0,
        y: 30,
      },
      {
        opacity: 1,
        y: 0,
        duration: 0.8,
        ease: 'power2.out',
      },
      0.1
    );
    
    // 描述文本动画
    tl.fromTo(
      '#cta p:first-of-type',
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
      0.2
    );
    
    // 按钮动画
    const buttons = gsap.utils.toArray('#cta button');
    buttons.forEach((btn, i) => {
      tl.fromTo(
        btn,
        {
          opacity: 0,
          scale: 0.8,
          y: 20,
        },
        {
          opacity: 1,
          scale: 1,
          y: 0,
          duration: 0.6,
          ease: 'back.out',
        },
        0.3 + i * 0.1
      );
    });
    
    // 统计卡片动画
    const stats = gsap.utils.toArray('#cta [class*="grid"] > div');
    stats.forEach((stat, i) => {
      tl.fromTo(
        stat,
        {
          opacity: 0,
          y: 30,
          scale: 0.9,
        },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.7,
          ease: 'power2.out',
        },
        0.5 + i * 0.12
      );
    });
  });
  return (
    <section id="cta" className="py-24 px-8 relative overflow-hidden min-h-dvh flex items-center grayscale">
      {/* Background Effects */}
      <div className="absolute inset-0">
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-indigo-500/10 rounded-full blur-3xl" />
      </div>

      <div className="container-custom mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="max-w-4xl mx-auto text-center"
        >
          {/* Badge */}
          <Badge variant="default" className="mb-8">
            <Sparkles className="w-3.5 h-3.5" />
            立即开始,免费试用
          </Badge>

          {/* Heading */}
          <h2 className="text-2xl md:text-5xl font-semibold mb-6 tracking-tight leading-tight">
            给您的 AI 一个记忆和个性
          </h2>

          {/* Description */}
          <p className="text-base md:text-lg text-gray-400 mb-12 leading-relaxed">
            融合语言学与心理学,让 AI 从工具变成真正的情感陪伴者
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button size="lg" variant="default" className="group h-auto px-4 py-2 text-base font-medium">
              开始使用
              <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
            </Button>
            <Button size="lg" variant="outline" className=" h-auto px-4 py-2 text-base font-medium">
              查看定价
            </Button>
          </div>

          {/* Stats */}
          <div className="mt-16 grid grid-cols-2 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="text-2xl md:text-3xl text-white mb-2">
                免费开始
              </div>
              <div className="text-gray-400 text-sm">无需信用卡</div>
            </div>
            <div className="text-center">
              <div className="text-2xl md:text-3xl text-white mb-2">
                5 分钟
              </div>
              <div className="text-gray-400 text-sm">快速集成</div>
            </div>
            <div className="text-center col-span-2 md:col-span-1">
              <div className="text-2xl md:text-3xl text-white mb-2">
                24/7
              </div>
              <div className="text-gray-400 text-sm">技术支持</div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

