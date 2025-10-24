
import React, {useState} from "react"
import { cn } from "@/lib/utils"
import { RelationshipScoreTracker } from "../RelationshipScoreTracker";
import { ScoreCalculationPanel } from "../ScoreCalculationPanel";
import {useGSAP} from "@gsap/react";
import gsap from "gsap";

export default function EverActRelationalDynamics() {
  const [currentFeature, setCurrentFeature] = useState(0)
  const features = [
    {
      step: 'Step 1',
      title: '基于 EMA 算法的关系分值平滑处理',
      content: '采用 EMA 算法（指数移动平均算法）对关系分值进行平滑处理，避免分值因短期交互波动出现骤升骤降，确保关系变化的连续性与稳定性。',
    },
    {
      step: 'Step 2',
      title: '针对无交流场景的非线性钟形衰减模型设计',
      content: '设计非线性钟形衰减模型处理无交流场景：关系分值会随无交流时间自然衰减，其中「朋友期」衰减速度最快，「陌生期」与「知己期」衰减速度较慢，贴合不同阶段关系的情感黏性特征。',
    },
  ]

  const { contextSafe } = useGSAP(() => {
    const tl9 = gsap.timeline({
      scrollTrigger: {
        trigger: '#EverActRelationalDynamics',
        start: 'top center',
        end: 'bottom 80%',
        // toggleActions: 'play pause pause pause',
        // pin: true,
        scrub: true,
        // markers: true,
      },
    });
    tl9.set('#EverActRelationalDynamics .EverActRelationalDynamicsLeft', {
      transformOrigin: 'right top',
    })
    tl9.set('#EverActRelationalDynamics .EverActRelationalDynamicsRight', {
      transformOrigin: 'left top',
    })
    tl9.from('#EverActRelationalDynamics .EverActRelationalDynamicsLeft', {
      scaleX: -1,
      opacity: 0,
      duration: 2,
      ease: 'expo.out',
    })
    tl9.from('#EverActRelationalDynamics .EverActRelationalDynamicsRight', {
      scaleX: -1,
      opacity: 0,
      duration: 2,
      ease: 'expo.out',
    })
  })

  const onClickRight = contextSafe(() => {
    gsap.from('#EverActRelationalDynamics .EverActRelationalDynamicsRight', {
      scaleX: -1,
      opacity: 0,
      duration: 2,
      ease: 'expo.out',
    })
    gsap.to('#EverActRelationalDynamics .EverActRelationalDynamicsRight', {
      scaleX: 1,
      opacity: 1,
      duration: 2,
      ease: 'expo.out',
    })
  })
  // 手动切换功能
  const handleFeatureClick = (index) => {
    setCurrentFeature(index)
    onClickRight();
  }

  return (
    <div id="EverActRelationalDynamics" className="w-full min-h-dvh flex items-center  px-8 py-24">
      <div className="container mx-auto">
        <div className="flex flex-col md:flex-row md:items-center gap-4 md:gap-8">
          <div className="EverActRelationalDynamicsLeft md:max-w-xl space-y-8 flex items-center">
            <div>
              <h2 className="text-2xl md:text-3xl lg:text-5xl tracking-tighter max-w-xl text-left font-regular mb-4">
                关系动力学算法
              </h2>
              <p
                className="text-base md:text-lg leading-relaxed tracking-tight text-muted-foreground max-w-xl text-left mb-4">
                核心功能为实时更新关系分值，通过科学模型平衡分值变化的稳定性与合理性，适配不同关系阶段的动态特征：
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
          <div className="EverActRelationalDynamicsRight flex-1 rounded-lg">
            {/* 行为流程优化组件 */}
            {currentFeature === 0 && (<RelationshipScoreTracker/>)}
            {currentFeature === 1 && (<ScoreCalculationPanel/>)}
          </div>
        </div>
      </div>
    </div>
  )
}
