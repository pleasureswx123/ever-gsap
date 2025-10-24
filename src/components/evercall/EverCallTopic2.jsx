import { Check } from "lucide-react";
import { Badge } from "../ui/badge";
import {useGSAP} from "@gsap/react";
import gsap from "gsap";
function Feature({
                   children,
                   reverse = false,
                   badge,
                   title,
                   description,
                   features,
                   imageSrc
                 }) {
  return (
    <div className="container mx-auto relative">
      {/* 移动端垂直布局,桌面端水平布局 */}
      <div className="w-full p-4 md:p-8 gap-6 md:gap-8  flex flex-col lg:flex-row items-center">
        {/* 文字内容区 - 移动端全宽,桌面端 2/5 */}
        <div className={`flex gap-6 md:gap-10 flex-col w-full lg:basis-2/5 ${reverse ? 'lg:order-last' : ''}`}>
          <div className="flex gap-4 flex-col">
            {badge && (
              <div className="badge-box">
                <Badge variant="outline">{badge}</Badge>
              </div>
            )}
            <div className="flex gap-2 flex-col">
              <h2 className="topic-title text-2xl md:text-3xl lg:text-5xl tracking-tighter max-w-xl text-left font-regular">
                {title}
              </h2>
              <p className="topic-description text-base md:text-lg leading-relaxed tracking-tight text-muted-foreground max-w-xl text-left">
                {description}
              </p>
            </div>
          </div>
          {/* 特性列表 - 移动端单列,平板3列,桌面端单列 */}
          <div className="grid lg:pl-6 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 items-start lg:grid-cols-1 gap-4 md:gap-6">
            {features.map((feature, index) => (
              <div key={index} className="topic-row flex flex-row gap-4 md:gap-6 items-start">
                {feature.icon || <Check className="w-4 h-4 mt-2 flex-shrink-0" />}
                <div className="flex-1 min-w-0 flex flex-col gap-1">
                  <p className="text-lg md:text-xl">{feature.title}</p>
                  <p className="text-muted-foreground text-sm">
                    {feature.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
        {/* 图片/内容区 - 移动端全宽,桌面端 3/5 */}
        <div className="rounded-md relative w-full lg:basis-3/5">
          {imageSrc && (
            <div className="relative w-full h-full flex items-center justify-center">
              <img
                src={imageSrc}
                alt='image'
                className="object-contain w-full h-full rounded-md"
              />
              {/* 倒影效果 */}
              <div className="absolute top-full left-0 w-full h-full overflow-hidden rounded-md">
                <img
                  src={imageSrc}
                  alt="image"
                  className="object-contain w-full h-full scale-y-[-1] opacity-90"
                  style={{
                    WebkitMaskImage: 'linear-gradient(to top, rgba(0,0,0,.5) 0%, transparent 5%, transparent 100%'
                  }}
                />
              </div>
            </div>
          )}
          <div className="relative w-full h-full right-con">
            {children}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function EverCallTopic2({
                                         children,
                                         reverse = false,
                                         badge = 'EverCall DialogEngine',
                                         title,
                                         description,
                                         features,
                                         imageSrc
                                       }) {
  useGSAP(() => {

    const tl10 = gsap.timeline({
      scrollTrigger: {
        trigger: '#AnalysisTopic',
        start: 'top center',
        end: 'bottom bottom',
        // toggleActions: 'play pause reverse pause',
        // pin: true,
        scrub: true,
        // markers: true,
      },
    });

    tl10.from('#AnalysisTopic .badge-box', {
      opacity: 0,
      scale: 0,
      x: -200,
      duration: 6,
      ease: 'expo.out',
    });
    tl10.from('#AnalysisTopic .topic-title', {
      opacity: 0,
      scale: 0,
      x: -200,
      duration: 6,
      ease: 'expo.out',
    });
    tl10.from('#AnalysisTopic .topic-description', {
      opacity: 0,
      scale: 0,
      x: -200,
      duration: 6,
      ease: 'expo.out',
    });
    tl10.from('#AnalysisTopic .topic-row', {
      opacity: 0,
      scale: 0,
      x: -200,
      duration: 6,
      ease: 'expo.out',
    });
    tl10.set('#AnalysisTopic .analysis-card', {
      transformOrigin: 'left top',
    })
    tl10.from('#AnalysisTopic .analysis-card', {
      opacity: 0,
      scale: 0.1,
      rotate: 360,
      duration: 2,
      ease: 'expo.out',
      stagger: 0.5
    });
    // gsap.from('#AnalysisTopic .right-con', {
    //   opacity: 1,
    //   scale: 0.5,
    //   yPercent: -100,
    //   duration: 10,
    //   ease: 'expo.out',
    //   scrollTrigger: {
    //     trigger: '#AnalysisTopic .right-con',
    //     start: 'top top',
    //     // toggleActions: 'play pause reverse pause',
    //     // pin: true,
    //     scrub: true,
    //     // markers: true,
    //   },
    // });
  })
  return (
    <div id="AnalysisTopic" className="w-full min-h-dvh relative px-8 py-24 flex items-center">
      <Feature
        reverse={reverse}
        badge={badge}
        title={title}
        description={description}
        imageSrc={imageSrc}
        features={features}
      >
        {children}
      </Feature>
    </div>
  );
}

