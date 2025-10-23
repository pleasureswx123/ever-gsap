import {useRef} from "react";
import {useGSAP} from "@gsap/react";
import gsap from 'gsap';
import { ScrollTrigger, SplitText } from "gsap/all";

import Navbar from '../components/evercall/Navbar.jsx'
import Hero from '../components/evercall/Hero.jsx'
import WorkflowDiagram from '../components/evercall/WorkflowDiagram.jsx'
import EverCallLLMInfo from '../components/evercall/EverCallLLMInfo.jsx'
import EverCallTopic2 from '../components/evercall/EverCallTopic2.jsx'
import EverActControl from '../components/evercall/EverActControl.jsx'
import AnalysisDashboard from '../components/evercall/AnalysisDashboard.jsx'
import EverCallTopicControl from '../components/evercall/EverCallTopicControl.jsx'
import EverActRelationalDynamics from '../components/evercall/EverActRelationalDynamics.jsx'
import EverCallTopicPanel from '../components/evercall/EverCallTopicPanel.jsx'

gsap.registerPlugin(ScrollTrigger, SplitText);

const EverCall = () => {

  const containerRef = useRef();

  const { contextSafe } = useGSAP(() => {

    ScrollTrigger.defaults({
      toggleActions: 'restart pause reverse pause',
      anticipatePin: 1,
      // pinSpacing: false,
    });
    // 第一部分
    const tl1 = gsap.timeline({
      scrollTrigger: {
        trigger: '#evercall',
        start: 'top top',
        end: 'bottom 10%',
        // toggleActions: 'play pause reverse pause',
        pin: true,
        scrub: true,
        // markers: true,
      },
    });
    tl1.from('#evercall .cosmos-hr-el', {
      opacity: 0,
      duration: 1,
      ease: 'none',
    });
    // 第二部分
    const tl2 = gsap.timeline({
      scrollTrigger: {
        trigger: "#evermem",
        start: 'top top',
        end: 'bottom 10%',
        // toggleActions: 'play pause reverse pause',
        pin: true,
        scrub: true,
        // markers: true,
      },
    });
    tl2.from('#evermem .canvas-el', {
      opacity: 0,
      duration: 1,
      ease: 'none',
    });
    // 第三部分
    const tl3 = gsap.timeline({
      scrollTrigger: {
        trigger: '#intro',
        start: 'top top',
        end: 'bottom 10%',
        // toggleActions: 'play pause reverse pause',
        pin: true,
        scrub: true,
        // markers: true,
      },
    });
    // 创建 Badge 动画
    tl3.from("#intro .intro-badge", {
      opacity: 0,
      x: 1000,
      scale: 0.1,
      duration: 2,
      // ease: "expo.in",
      // delay: 0.2,
      stagger: 0.05,
    }, 0)
    // 创建标题动画 - 字符级别
    const titleSplit = SplitText.create("#intro .intro-title", {
      type: "chars",
    })
    tl3.from(titleSplit.chars, {
      opacity: 0,
      x: -500,
      y: -500,
      scale: 0.1,
      duration: 2,
      // ease: "back.out",
      stagger: 0.03,
      delay: 0.4,
    }, 1)
    // gsap.set(".intro-subtitle", { opacity: 1 });
    const introSubtitleSplit = SplitText.create("#intro .intro-subtitle", {
      type: "lines"
    });
    tl3.from(introSubtitleSplit.lines, {
      opacity: 0,
      x: 200,
      y: 200,
      duration: 4,
      ease: "expo.out",
      stagger: 0.2
    }, 2)
    // 创建统计数据动画
    tl3.from("#intro .intro-stat", {
      opacity: 0,
      yPercent: 50,
      duration: 4,
      ease: "power2.out",
      stagger: 0.2
    }, 3)
    // 第四部分
    const tl4 = gsap.timeline({
      scrollTrigger: {
        trigger: '#workflow',
        start: 'top top',
        // toggleActions: 'play pause reverse pause',
        pin: true,
        scrub: true,
        // markers: true,
      },
    });
    // 标题动画
    tl4.from('#workflow .workflow-title', {
      opacity: 0.5,
      scale: 0.5,
      y: -200,
      duration: 2,
      ease: 'expo.out',
    });
    tl4.add("workflow")
    // 节点依次出现动画
    tl4.from('#workflow .workflow-container', {
      opacity: 0,
      // skewY: 60,
      skewX: 60,
      transformOrigin: 'center center',
      duration: 2,
      ease: 'expo.out',
    });
    tl4.to('#workflow .workflow-container', {
      opacity: 1,
      // skewY: 0,
      skewX: 0,
      transformOrigin: 'center center',
      duration: 2,
      ease: 'expo.out',
    });
    tl4.to('#workflow .workflow-node', {
      opacity: 1,
      scale: 1,
      duration: 5,
      stagger: 0.2,
      ease: 'expo.out',
    }, 'workflow');
    // 状态指示器脉冲动画
    gsap.to('#workflow .status-dot-green', {
      scale: 1.2,
      opacity: 0.6,
      duration: 2,
      repeat: -1,
      yoyo: true,
      ease: 'power1.inOut',
      stagger: 0.2
    });
    // 第五部分
    const tl5 = gsap.timeline({
      scrollTrigger: {
        trigger: '#llminfo',
        start: 'top top',
        // toggleActions: 'play pause reverse pause',
        pin: true,
        scrub: true,
        // markers: true,
      },
    });
    tl5.from('#llminfo .feature-item', {
      opacity: 0,
      duration: 2,
      stagger: 0.2,
      ease: 'expo.out',
    });
    // 第六部分
    const tl6 = gsap.timeline({
      scrollTrigger: {
        trigger: '#EverActControl',
        start: 'top top',
        // toggleActions: 'play pause reverse pause',
        pin: true,
        scrub: true,
        // markers: true,
      },
    });
    tl6.from('#EverActControl .EverActControlLeft', {
      opacity: 0,
      scale: 0,
      duration: 6,
      ease: 'expo.out',
    });
    tl6.from('#EverActControl .EverActControlRight', {
      opacity: 0,
      scale: 0,
      duration: 6,
      ease: 'expo.out',
    });
    // 第七部分
    const tl7 = gsap.timeline({
      scrollTrigger: {
        trigger: '#topicPanel',
        start: 'top top',
        // end: 'bottom bottom',
        // toggleActions: 'play pause reverse pause',
        pin: true,
        scrub: true,
        invalidateOnRefresh: true,
        markers: true,
      },
    });
    tl7.from('#topicPanel .right-con', {
      opacity: 0.5,
      duration: 2,
      ease: 'expo.out'
    });
    tl7.from('#topicPanel .badge-box', {
      opacity: 0,
      scale: 0,
      duration: 6,
      ease: 'expo.out',
    });
    tl7.from('#topicPanel .topic-title', {
      opacity: 0,
      scale: 0,
      x: -200,
      duration: 6,
      ease: 'expo.out',
    });
    tl7.from('#topicPanel .topic-description', {
      opacity: 0,
      scale: 0,
      x: -200,
      duration: 6,
      ease: 'expo.out',
    });
    tl7.from('#topicPanel .topic-row', {
      opacity: 0,
      scale: 0,
      x: -200,
      duration: 6,
      ease: 'expo.out',
    });
    // 第八部分
    const tl8 = gsap.timeline({
      scrollTrigger: {
        trigger: '#EverCallTopicControl',
        start: 'top top',
        // toggleActions: 'play pause pause pause',
        pin: true,
        scrub: true,
        // markers: true,
      },
    });
    tl8.set('#EverCallTopicControl .EverCallTopicControlLeft', {
      yPercent: -100,
      opacity: 0,
      scale: 0.5,
      transformOrigin: 'right top',
    });
    tl8.set('#EverCallTopicControl .EverCallTopicControlRight', {
      yPercent: -100,
      opacity: 0,
      scale: 0.5,
      transformOrigin: 'left top',
    });
    tl8.from('#EverCallTopicControl .EverCallTopicControlLeft', {
      yPercent: -100,
      opacity: 0,
      scale: 0.5,
      rotate: -45,
      duration: 6,
      ease: 'expo.out',
    });
    tl8.to('#EverCallTopicControl .EverCallTopicControlLeft', {
      skewY: 5,
      duration: 2,
      ease: 'expo.out',
    })
    tl8.from('#EverCallTopicControl .EverCallTopicControlRight', {
      yPercent: -100,
      opacity: 0.5,
      scale: 0.5,
      rotate: -180,
      duration: 6,
      ease: 'expo.out',
    });
    // 第九部分
    const tl9 = gsap.timeline({
      scrollTrigger: {
        trigger: '#EverActRelationalDynamics',
        start: 'top top',
        // toggleActions: 'play pause pause pause',
        pin: true,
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
    // 第十部分
    const tl10 = gsap.timeline({
      scrollTrigger: {
        trigger: '#AnalysisTopic',
        start: 'top top',
        // toggleActions: 'play pause reverse pause',
        pin: true,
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
      stagger: 0.2
    });
    gsap.from('#AnalysisTopic .right-con', {
      opacity: 1,
      scale: 0.5,
      yPercent: -100,
      duration: 10,
      ease: 'expo.out',
      scrollTrigger: {
        trigger: '#AnalysisTopic .right-con',
        start: 'top top',
        // toggleActions: 'play pause reverse pause',
        // pin: true,
        scrub: true,
        // markers: true,
      },
    });
  }, { scope: containerRef });

  const onClickEverActRelationalDynamicsRight = contextSafe(() => {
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
  const onClickEverActControlRight = contextSafe(() => {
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
  return (
    <main ref={containerRef} className="relative w-full min-h-dvh overflow-x-hidden bg-black">
      <div className="absolute h-full w-full inset-0 size-full bg-[url('/images/noise.png')]" />
      <div className="relative w-full h-full z-[1]">
        <Navbar />
        <Hero />
        <WorkflowDiagram />
        <EverCallLLMInfo />

        <EverActControl onClickRight={onClickEverActControlRight} />
        <EverCallTopicPanel />
        <EverCallTopicControl />
        <EverActRelationalDynamics onClickRight={onClickEverActRelationalDynamicsRight} />
        <EverCallTopic2
          reverse
          badge="Rhythm Control"
          title="节拍控制"
          description="对对话节奏进行精准把控，提升交流的顺畅与自然感。"
          features={[{
            title: "不止基于文本内容",
            description: "在分析对话节拍的过程中，会结合小模型群基于对话文本内容的分析和用户语音输入时的语速、语气、音量变化。"
          }, {
            title: "多维度节拍分析",
            description: "从时间、情绪、目标、环境、认知负荷等维度做出实时分析，为行为控制和话题选择提供参考。"
          }]}
        >
          {/* 分析控制台组件 */}
          <div className="mt-8 max-w-7xl mx-auto">
            <AnalysisDashboard/>
          </div>
        </EverCallTopic2>
      </div>
    </main>
  )
}

export default EverCall
