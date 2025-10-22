import PanelContainer from './PanelContainer.jsx'
import TopicTree from './TopicTree.jsx'
import {Check} from "lucide-react";
import {Badge} from "./ui/badge";
import {useRef} from "react";
import {useGSAP} from "@gsap/react";
import gsap from "gsap";

export default function EverCallTopic() {
  const features = [{
    title: "话题感知",
    description: "小模型实时识别话题,并持续感知是否发生偏移。"
  }, {
    title: "话题选取",
    description: "实时给出新话题的建议,话题树基于 Z 世代热门话题。"
  }]
  const renderRightPanel = (
    <div className="right-con">
      <TopicTree/>
    </div>
  )
  const renderLeftPanel = (
    <>
      <div className="w-full flex gap-4 flex-col">
        <div className="badge-box">
          <Badge variant="outline">Topic Control</Badge>
        </div>
        <div className="flex gap-2 flex-col">
          <h2
            className="topic-title text-2xl md:text-3xl lg:text-5xl tracking-tighter max-w-xl text-left font-regular">
            话题控制
          </h2>
          <p
            className="topic-description text-base md:text-lg leading-relaxed tracking-tight text-muted-foreground max-w-xl text-left mb-6">
            让对话围绕核心主题有序开展,避免偏离与散漫。
          </p>
        </div>
      </div>
      {features.map((feature, index) => (
        <div key={index} className="topic-row flex flex-row gap-4 items-start mb-4">
          <Check className="w-4 h-4 mt-2 flex-shrink-0"/>
          <div className="flex-1 min-w-0 flex flex-col gap-2">
            <p className="text-lg md:text-xl">{feature.title}</p>
            <p className="text-muted-foreground text-sm">
              {feature.description}
            </p>
          </div>
        </div>
      ))}
    </>
  )

  const containerRef = useRef();

  useGSAP(() => {
    const TopicTreeTopicTl = gsap.timeline({
      scrollTrigger: {
        trigger: containerRef.current,
        start: 'top top',
        // end: 'bottom bottom',
        // toggleActions: 'play pause reverse pause',
        pin: true,
        scrub: true,
        invalidateOnRefresh: true,
        markers: true,
      },
    });
    // TopicTreeTopicTl.from('#TopicTreeTopic .right-con', {
    //   opacity: 0.5,
    //   duration: 2,
    //   ease: 'expo.out'
    // });
    TopicTreeTopicTl.from('#TopicTreeTopic .badge-box', {
      opacity: 0,
      scale: 0,
      duration: 6,
      ease: 'expo.out',
    });
    TopicTreeTopicTl.from('#TopicTreeTopic .topic-title', {
      opacity: 0,
      scale: 0,
      x: -200,
      duration: 6,
      ease: 'expo.out',
    });
    TopicTreeTopicTl.from('#TopicTreeTopic .topic-description', {
      opacity: 0,
      scale: 0,
      x: -200,
      duration: 6,
      ease: 'expo.out',
    });
    TopicTreeTopicTl.from('#TopicTreeTopic .topic-row', {
      opacity: 0,
      scale: 0,
      x: -200,
      duration: 6,
      ease: 'expo.out',
    });
  }, {scope: containerRef});
  return (
    <div ref={containerRef} className="panel-container w-full h-dvh overflow-hidden">
      <PanelContainer
        idName='TopicTreeTopic'
        leftPanel={renderLeftPanel}
        rightPanel={renderRightPanel}
      />
    </div>
  );
}

