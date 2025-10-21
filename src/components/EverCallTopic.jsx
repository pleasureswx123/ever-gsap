import { Check } from "lucide-react";
import { Badge } from "./ui/badge";
import {useRef} from "react";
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
    <div className="w-full h-full flex items-center justify-center relative">
      <div className="w-full max-w-7xl mx-auto">
        {/* 移动端垂直布局,桌面端水平布局 */}
        <div className=" p-4 md:p-8 gap-6 md:gap-8 items-center justify-between flex flex-col lg:flex-row">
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
    </div>
  );
}

export default function EverCallTopic({
                         children, BgComponent,
                         reverse = false,
                         badge = 'EverCall DialogEngine',
                         title,
                         description,
                         features,
                         imageSrc
                       }) {
  const Bg = BgComponent || null;

  const containerRef = useRef();

  useGSAP(() => {
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: containerRef.current,
        start: 'top top',
        // toggleActions: 'play pause reverse pause',
        pin: true,
        scrub: true,
        markers: true,
      },
    });
    // 标题动画
    tl.from('.badge-box', {
      opacity: 0,
      scale: 0,
      x: -200,
      duration: 6,
      ease: 'expo.out',
    });
    tl.from('.topic-title', {
      opacity: 0,
      scale: 0,
      x: -200,
      duration: 6,
      ease: 'expo.out',
    });
    tl.from('.topic-description', {
      opacity: 0,
      scale: 0,
      x: -200,
      duration: 6,
      ease: 'expo.out',
    });
    tl.from('.topic-row', {
      opacity: 0,
      scale: 0,
      x: -200,
      duration: 6,
      ease: 'expo.out',
    });
    gsap.from('.right-con', {
      opacity: 1,
      scale: 0.5,
      y: -600,
      duration: 10,
      ease: 'expo.out',
      scrollTrigger: {
        trigger: '.right-con',
        start: 'top top',
        // toggleActions: 'play pause reverse pause',
        // pin: true,
        scrub: true,
        // markers: true,
      },
    });


  }, { scope: containerRef });
  return (
    <div ref={containerRef} className="w-full h-dvh flex items-center relative">
      {Bg && (<div className="absolute inset-0"><Bg/></div>)}
      <div className="w-full max-w-7xl mx-auto">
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
    </div>
  );
}

