
import React, {useState} from "react"
import { cn } from "@/lib/utils"
import { BehaviorOptimization } from "../BehaviorOptimization"
import { MESEvaluation } from "../MESEvaluation"
import { StatePerceptionLayer } from "../StatePerceptionLayer"
import { FeaturesSectionWithHoverEffects } from "../FeaturesSectionWithHoverEffects";
import {useGSAP} from "@gsap/react";
import gsap from "gsap";

export default function EverActControl() {
  const [currentFeature, setCurrentFeature] = useState(0)
  const features = [
    {
      step: 'Step 1',
      title: '通过实时路由提示词的方式',
      content: '大大增加了对话方式多样性解决了大模型的模版化问句/固定的表达结构/固定回答长等度问题，打破一问一答，让数字人也能主动发起对话，重复，反问，追问，甚至偶尔打断用户',
    },
    {
      step: 'Step 2',
      title: '还包含策略行为',
      content: '当话题感知引擎感知到话题偏移时触发策略分析。',
    },
  ]

  const { contextSafe } = useGSAP(() => {
    const tl6 = gsap.timeline({
      scrollTrigger: {
        trigger: '#EverActControl',
        start: 'top 70%',
        end: 'bottom 80%',
        // toggleActions: 'play pause reverse pause',
        // pin: true,
        scrub: true,
        // markers: true,
      },
    });
    tl6.from('#EverActControl .EverActControlLeft', {
      opacity: 0,
      scale: 0,
      duration: 0.2,
      // ease: 'expo.out',
    });
    tl6.from('#EverActControl .EverActControlRight', {
      opacity: 0,
      scale: 0,
      duration: 0.2,
      // ease: 'expo.out',
    });
  })

  const onClickRight = contextSafe(() => {
    gsap.from('#EverActControl .EverActControlRight', {
      opacity: 0,
      scale: 0,
      duration: 6,
      ease: 'expo.out',
    });
    gsap.to('#EverActControl .EverActControlRight', {
      opacity: 1,
      scale: 1,
      duration: 6,
      ease: 'expo.out',
    });
  })
  // 手动切换功能
  const handleFeatureClick = (index) => {
    setCurrentFeature(index)
    onClickRight && onClickRight();
  }

  return (
    <div id="EverActControl" className="w-full min-h-dvh px-8 py-24 flex items-center">
      <div className="container mx-auto flex flex-col md:flex-row items-center">
        <div className="EverActControlLeft md:max-w-xl space-y-8 flex items-center">
          <div>
            <h2 className="text-2xl md:text-3xl lg:text-5xl tracking-tighter max-w-xl text-left font-regular mb-4">
              语言行为控制
            </h2>
            <p
              className="text-base md:text-lg leading-relaxed tracking-tight text-muted-foreground max-w-xl text-left mb-4">
              实时路由提多样性，策略分析控话题向
            </p>
            {features.map((feature, index) => (
              <div
                key={index}
                onClick={() => handleFeatureClick(index)}
                className={cn(
                  "flex items-center gap-6 cursor-pointer transition-all border-zinc-50/50 bg-black border-l-2",
                  "hover:bg-muted/50 rounded-lg p-4"
                )}
              >
                <div
                  className={cn(
                    "w-8 h-8 md:w-10 md:h-10 rounded-full flex items-center justify-center border-2 flex-shrink-0",
                    index === currentFeature
                      ? "  text-green-500 scale-110"
                      : "bg-muted border-muted-foreground",
                  )}
                >
                  {index <= currentFeature ? (
                    <span className="text-lg font-bold">✓</span>
                  ) : (
                    <span className="text-lg font-semibold">{index + 1}</span>
                  )}
                </div>

                <div className="flex-1">
                  <h3 className="text-lg md:text-xl font-semibold mb-2">
                    {feature.title || feature.step}
                  </h3>
                  <p className="text-sm md:text-base text-muted-foreground text-neutral-200">
                    {feature.content}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="EverActControlRight md:flex-1 rounded-lg">
          {/* 行为流程优化组件 */}
          {currentFeature === 0 && (
            <div className="flex items-center justify-center p-4">
              <div
                className="grid [grid-template-areas:'stack'] place-items-center opacity-100 animate-in fade-in-0 duration-700">
                <div className="relative overflow-hidden flex scale-75 w-full skew-y-[4deg] select-none flex-col justify-between rounded-xl border-2 bg-muted/70 backdrop-blur-sm px-4 py-0 transition-all duration-700 after:absolute after:-right-1 after:top-[-5%] after:h-[110%] after:w-[20rem] after:bg-gradient-to-l after:from-background after:to-transparent after:content-[''] hover:border-white/20 hover:bg-muted [&>*]:flex [&>*]:items-center [&>*]:gap-2
                  [grid-area:stack] hover:-translate-y-10 before:absolute before:z-50 after:z-50 before:w-[100%] before:outline-1 before:rounded-xl before:outline-border before:h-[100%] before:content-[''] before:bg-blend-overlay before:bg-background/50 grayscale-[100%] hover:before:opacity-0 before:transition-opacity before:duration:700 hover:grayscale-0 before:left-0 before:top-0">
                  <div><FeaturesSectionWithHoverEffects/></div>
                </div>
                <div className="relative flex h-auto w-full skew-y-[4deg] select-none flex-col justify-between rounded-xl border-2 bg-muted/70 backdrop-blur-sm px-4 py-3 transition-all duration-700 after:absolute after:-right-1 after:top-[-5%] after:h-[110%] after:w-[20rem] after:bg-gradient-to-l after:from-background after:to-transparent after:content-[''] hover:border-white/20 hover:bg-muted [&>*]:flex [&>*]:items-center [&>*]:gap-2
                  [grid-area:stack] translate-x-16 translate-y-10 hover:-translate-y-1 before:absolute before:w-[100%] before:outline-1 before:rounded-xl before:outline-border before:h-[100%] before:content-[''] before:bg-blend-overlay before:bg-background/0 grayscale-[100%] hover:before:opacity-0 before:transition-opacity before:duration:700 hover:grayscale-0 before:left-0 before:top-0">
                  <div><BehaviorOptimization/></div>
                </div>
              </div>
            </div>
          )}
          {currentFeature === 1 && (
            <div
              className="w-full grid [grid-template-areas:'stack'] place-items-center opacity-100 animate-in fade-in-0 duration-700">
              <div className="relative flex h-auto w-full skew-y-[4deg] select-none flex-col justify-between rounded-xl border-2 bg-muted/70 backdrop-blur-sm px-4 py-3 transition-all duration-700 after:absolute after:-right-1 after:top-[-5%] after:h-[110%] after:w-[20rem] after:bg-gradient-to-l after:from-background after:to-transparent after:content-[''] hover:border-white/20 hover:bg-muted [&>*]:flex [&>*]:items-center [&>*]:gap-2
                  [grid-area:stack] hover:-translate-y-10 before:absolute before:w-[100%] before:outline-1 before:rounded-xl before:outline-border before:h-[100%] before:content-[''] before:bg-blend-overlay before:bg-background/50 grayscale-[100%] hover:before:opacity-0 before:transition-opacity before:duration:700 hover:grayscale-0 before:left-0 before:top-0">
                <div><MESEvaluation/></div>
              </div>
              <div className="relative flex h-auto w-full skew-y-[4deg] select-none flex-col justify-between rounded-xl border-2 bg-muted/70 backdrop-blur-sm px-4 py-3 transition-all duration-700 after:absolute after:-right-1 after:top-[-5%] after:h-[110%] after:w-[20rem] after:bg-gradient-to-l after:from-background after:to-transparent after:content-[''] hover:border-white/20 hover:bg-muted [&>*]:flex [&>*]:items-center [&>*]:gap-2
                  [grid-area:stack] translate-x-16 translate-y-10 hover:-translate-y-1 before:absolute before:w-[100%] before:outline-1 before:rounded-xl before:outline-border before:h-[100%] before:content-[''] before:bg-blend-overlay before:bg-background/0 grayscale-[100%] hover:before:opacity-0 before:transition-opacity before:duration:700 hover:grayscale-0 before:left-0 before:top-0">
                <div><StatePerceptionLayer/></div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
