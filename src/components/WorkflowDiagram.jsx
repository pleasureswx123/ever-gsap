import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Points, PointMaterial } from '@react-three/drei';
import * as THREE from 'three';
import CurvedLoop from './CurvedLoop';


const Stars = () => {
  const ref = useRef();
  const positions = useMemo(() => {
    const n = 4000;
    const arr = new Float32Array(n * 3);
    for (let i = 0; i < n; i++) {
      const r = Math.pow(Math.random(), 0.6) * 4.0 + 0.6;
      const t = Math.random() * Math.PI * 2;
      const p = Math.acos(2 * Math.random() - 1);
      arr[i * 3] = r * Math.sin(p) * Math.cos(t);
      arr[i * 3 + 1] = r * Math.sin(p) * Math.sin(t);
      arr[i * 3 + 2] = r * Math.cos(p);
    }
    return arr;
  }, []);
  useFrame((_, delta) => {
    if (ref.current) {
      ref.current.rotation.y += delta * 0.06;
      ref.current.rotation.x += delta * 0.02;
    }
  });
  return (
    <Points ref={ref} positions={positions} stride={3}>
      <PointMaterial transparent color="#6dd1ff" size={0.014} sizeAttenuation depthWrite={false} blending={THREE.AdditiveBlending} />
    </Points>
  );
};

const BackgroundThree = () => (
  <Canvas className="!absolute inset-0 -z-10 pointer-events-none" dpr={[1, 2]} camera={{ position: [0, 0, 2.8], fov: 60 }} gl={{ antialias: true }}>
    <color attach="background" args={['#000']} />
    <fog attach="fog" args={['#05050a', 2, 7]} />
    <Stars />
  </Canvas>
);


const WorkflowDiagram = () => {
  const containerRef = useRef();

  // 工作流程数据
  const workflowSteps = [
    // 第一行
    [
      { id: 1, title: '话题感知', status: '耗时', time: '99ms', state: '完成', color: 'green' },
      { id: 2, title: '话题选择', status: '耗时', time: '173ms', state: '完成', color: 'green' },
      { id: 3, title: '节拍控制', status: '耗时', time: '81ms', state: '完成', color: 'green' },
      { id: 4, title: '行为策略', status: '耗时', time: '144ms', state: '完成', color: 'green' },
    ],
    // 第二行
    [
      { id: 5, title: '关系管理', status: '耗时', time: '82ms', state: '完成', color: 'green' },
      { id: 6, title: '提示器由', status: '耗时', time: '191ms', state: '完成', color: 'green' },
      { id: 7, title: 'Doubao LLM', status: '耗时', time: '140ms', state: '完成', color: 'green' },
      { id: 8, title: '安全检查', status: '耗时', time: '100ms', state: '完成', color: 'green' },
    ],
    // 第三行
    [
      { id: 9, title: '质劳检测', status: '等待中', time: '', state: '等待', color: 'gray' },
      { id: 10, title: '重排序', status: '等待中', time: '', state: '等待', color: 'gray' },
      { id: 11, title: '输出', status: '耗时', time: '59ms', state: '完成', color: 'green' },
    ],
  ];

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
    tl.from('.workflow-title', {
      // opacity: 0,
      y: -200,
      duration: 2,
      ease: 'expo.out',
    });
    tl.add("workflow")
    // 节点依次出现动画
    tl.from('.workflow-container', {
      opacity: 0,
      // skewY: 60,
      skewX: 60,
      transformOrigin: 'center center',
      duration: 2,
      ease: 'expo.out',
    });
    tl.to('.workflow-container', {
      opacity: 1,
      // skewY: 0,
      skewX: 0,
      transformOrigin: 'center center',
      duration: 2,
      ease: 'expo.out',
    });
    tl.to('.workflow-node', {
      opacity: 1,
      scale: 1,
      duration: 5,
      stagger: 0.2,
      ease: 'expo.out',
    }, 'workflow');

    // 连接线动画
    // tl.from('.workflow-line', {
    //   scaleX: 0,
    //   transformOrigin: 'left center',
    //   duration: 0.4,
    //   stagger: 0.1,
    //   ease: 'power2.out',
    // }, '-=1');
    //
    // tl.from('.workflow-vertical-line', {
    //   scaleY: 0,
    //   transformOrigin: 'top center',
    //   duration: 0.4,
    //   stagger: 0.1,
    //   ease: 'power2.out',
    // }, '-=1');

    // 状态指示器脉冲动画
    gsap.to('.status-dot-green', {
      scale: 1.2,
      opacity: 0.6,
      duration: 2,
      repeat: -1,
      yoyo: true,
      ease: 'power1.inOut',
      stagger: 0.2
    });

  }, { scope: containerRef });

  return (
    <section
      ref={containerRef}
      id="workflow"
      className="relative h-dvh w-full bg-black"
    >
      {/* 噪点背景 */}
      <div className="noisy" />
      {/*在这里增加一个用three生成的简单背景，让背景具有视觉上的冲击力*/}
      <BackgroundThree />

      <div className="relative z-10 container mx-auto p-5 flex flex-col gap-10 items-center justify-center h-full w-full">
        {/* 标题 */}
        <div className="text-center mb-4 md:mb-8">
          <h2 className="workflow-title text-4xl md:text-6xl text-gradient mb-6 leading-none">
            对话分析引擎让 ✦ AI ✦ 成为情感陪伴者
          </h2>
          <p className="workflow-title text-center font-modern-negra text-lg md:text-xl text-gray-400 text-gradient">
            我们的对话分析引擎融合语言学与心理学原理，助力数字人实现更具温度的陪伴，从工具进阶为真正的情感陪伴者
          </p>
        </div>

        {/* 流程图容器 */}
        <div
          className="workflow-container max-w-6xl relative mx-auto bg-gradient-to-br from-zinc-300 from-10% via-zinc-500 via-30% to-zinc-500 to-90% p-4 rounded-3xl">
          <div className="noisy"/>
          {/* 第一行 */}
          <div className="relative mb-12 md:mb-16">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 md:gap-8">
              {workflowSteps[0].map((step, index) => (
                <div key={step.id} className="relative">
                  {/* 节点卡片 */}
                  <div
                    className="workflow-node relative bg-zinc-900/50 backdrop-blur-sm rounded-2xl p-6 transition-all duration-300">
                    {/* 状态指示器 */}
                    <div className="flex items-center gap-2 mb-4">
                      <div
                        className={`w-2 h-2 rounded-full ${step.color === 'green' ? 'bg-green-500 status-dot-green' : 'bg-gray-500'}`}/>
                      <span className="text-base font-sans text-white">{step.title}</span>
                    </div>

                    {/* 信息 */}
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between items-center">
                        <span className="text-white">{step.status}</span>
                        <span className="text-white font-medium">{step.time}</span>
                      </div>
                      <div className="text-gray-100">{step.state}</div>
                    </div>
                  </div>

                  {/* 水平连接线 */}
                  {index < workflowSteps[0].length - 1 && (
                    <div
                      className="workflow-line hidden md:block absolute top-1/2 -right-4 w-8 h-0.5 bg-gradient-to-r from-zinc-700 to-zinc-800"/>
                  )}
                </div>
              ))}
            </div>

            {/* 垂直连接线到第二行 */}
            <div
              className="workflow-vertical-line hidden md:block absolute left-1/2 -translate-x-1/2 bottom-0 translate-y-full w-0.5 h-12 bg-gradient-to-b from-zinc-700 to-zinc-800"/>
          </div>

          {/* 第二行 */}
          <div className="relative mb-12 md:mb-16">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 md:gap-8">
              {workflowSteps[1].map((step, index) => (
                <div key={step.id} className="relative">
                  {/* 节点卡片 */}
                  <div
                    className="workflow-node relative bg-zinc-900/50 backdrop-blur-sm rounded-2xl p-6 transition-all duration-300">
                    {/* 状态指示器 */}
                    <div className="flex items-center gap-2 mb-4">
                      <div
                        className={`w-2 h-2 rounded-full ${step.color === 'green' ? 'bg-green-500 status-dot-green' : 'bg-gray-500'}`}/>
                      <span className="text-base font-sans text-white">{step.title}</span>
                    </div>

                    {/* 信息 */}
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between items-center">
                        <span className="text-white">{step.status}</span>
                        <span className="text-white font-medium">{step.time}</span>
                      </div>
                      <div className="text-gray-100">{step.state}</div>
                    </div>
                  </div>

                  {/* 水平连接线 */}
                  {index < workflowSteps[1].length - 1 && (
                    <div
                      className="workflow-line hidden md:block absolute top-1/2 -right-4 w-8 h-0.5 bg-gradient-to-r from-zinc-700 to-zinc-800"/>
                  )}
                </div>
              ))}
            </div>

            {/* 垂直连接线到第三行 */}
            <div
              className="workflow-vertical-line hidden md:block absolute left-1/2 -translate-x-1/2 bottom-0 translate-y-full w-0.5 h-12 bg-gradient-to-b from-zinc-700 to-zinc-800"/>
          </div>

          {/* 第三行 */}
          <div className="relative">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 max-w-4xl mx-auto">
              {workflowSteps[2].map((step, index) => (
                <div key={step.id} className="relative">
                  {/* 节点卡片 */}
                  <div
                    className="workflow-node relative bg-zinc-900/50 backdrop-blur-sm rounded-2xl p-6 transition-all duration-300">
                    {/* 状态指示器 */}
                    <div className="flex items-center gap-2 mb-4">
                      <div
                        className={`w-2 h-2 rounded-full ${step.color === 'green' ? 'bg-green-500 status-dot-green' : 'bg-gray-500'}`}/>
                      <span className="text-base font-sans text-white">{step.title}</span>
                    </div>

                    {/* 信息 */}
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between items-center">
                        <span className="text-white">{step.status}</span>
                        {step.time && <span className="text-white font-medium">{step.time}</span>}
                      </div>
                      <div className="text-gray-100">{step.state}</div>
                    </div>
                  </div>

                  {/* 水平连接线 */}
                  {index < workflowSteps[2].length - 1 && (
                    <div
                      className="workflow-line hidden md:block absolute top-1/2 -right-4 w-8 h-0.5 bg-gradient-to-r from-zinc-700 to-zinc-800"/>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default WorkflowDiagram;

