import {Check} from "lucide-react";
import {cn} from "@/lib/utils";
import {useGSAP} from "@gsap/react";
import gsap from "gsap";
import {TopicDetailCard} from "../TopicDetailCard";
import DarkVeil from '../DarkVeil';

const features = [
  {
    name: "Persona 匹配",
    description: "话题和长期/短期画像的相似度，作为分数计算的核心指标之一",
    included: true,
  },
  {
    name: "上下文或时间匹配",
    description: "和当前对话上下文（进行中）或时间相关特征（沉默期）的相似度，影响分数权重",
    included: true,
  },
  {
    name: "多样性",
    description: "和最近聊过的话题保持差异，通过该维度提升分数合理性",
    included: true,
  },
  {
    name: "阶段适配",
    description: "符合当前关系阶段才得分，不符合则该维度不贡献分数",
    included: true,
  },
  {
    name: "软冷却惩罚",
    description: "刚聊过或很相似的话题会被衰减，通过惩罚机制调整最终分数",
    included: true,
  },
  {
    name: "去重/惩罚（对话进行中模式）",
    description: "避免重复上一个叶子或过于相似的叶子，仅在对话进行中模式下生效并影响分数",
    included: true,
  },
  {
    name: "同支路奖励（对话进行中模式）",
    description: "如果和上一个话题同一大方向但不是同一个叶子，会有小奖励，仅在对话进行中模式下生效",
    included: true,
  },
]

export default function EverCallTopicControl() {
  useGSAP(() => {
    const tl8 = gsap.timeline({
      scrollTrigger: {
        trigger: '#EverCallTopicControl',
        start: 'top center',
        end: 'bottom 80%',
        // toggleActions: 'play pause pause pause',
        // pin: true,
        scrub: true,
        // markers: true,
      },
    });
    tl8.set('.EverCallTopicControlLeft', {
      yPercent: -100,
      opacity: 0,
      scale: 0.5,
      duration: 0.2,
      transformOrigin: 'right top',
    });
    tl8.set('.EverCallTopicControlRight', {
      yPercent: -100,
      opacity: 0,
      scale: 0.5,
      duration: 0.2,
      transformOrigin: 'left top',
    }, '<');
    tl8.from('.EverCallTopicControlLeft', {
      yPercent: -100,
      opacity: 0,
      scale: 0.5,
      rotate: -45,
      duration: 0.2,
      ease: 'expo.out',
    }, '<');
    tl8.to('.EverCallTopicControlLeft', {
      skewY: 5,
      duration: 0.2,
      ease: 'expo.out',
    }, '<')
    tl8.from('.EverCallTopicControlRight', {
      yPercent: -100,
      opacity: 0.5,
      scale: 0.5,
      duration: 0.2,
      rotate: -180,
      ease: 'expo.out',
    }, '<');
  })
  return (
    <div id="EverCallTopicControl" className="w-full min-h-dvh relative px-8 py-24 flex items-center">
      <div className="absolute inset-0"><DarkVeil /></div>
      <div className="relative container mx-auto">
        <div className="w-full flex flex-col md:flex-row md:items-center gap-4 md:gap-8">
          <div className="EverCallTopicControlLeft  md:max-w-xl space-y-8">
            <div
              className="flex transform-gpu flex-col gap-1">
              <h3 className="text-2xl font-semibold text-white">
                发起话题情境
              </h3>
              <p className="text-white">
                在冷启动、冷场、话题疲劳、情绪突变、关系升级、收尾时，主动抛出合适话题。
              </p>
            </div>
            <div className="rounded-2xl">
              <div className="mt-6">
                <TopicDetailCard/>
              </div>
            </div>
          </div>
          <div className="EverCallTopicControlRight flex-1 rounded-lg">
            <div className="mb-6">
              <div className="flex items-baseline gap-2">
            <span className="text-4xl font-bold text-zinc-100">
              话题选取指标
            </span>
              </div>
              <p className="mt-2 text-sm text-zinc-400">
                分数由多项指标加权得到
              </p>
            </div>
            <div className="space-y-4">
              {features.map((feature) => (
                <div key={feature.name} className="flex gap-4">
                  <div
                    className={cn(
                      "mt-1 p-0.5 rounded-full transition-colors duration-200",
                      feature.included
                        ? "text-emerald-400"
                        : "text-zinc-600",
                    )}
                  >
                    <Check size={24}/>
                  </div>
                  <div>
                    <div className="text-sm font-medium text-zinc-100">
                      {feature.name}
                    </div>
                    <div className="text-sm text-zinc-400">
                      {feature.description}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
