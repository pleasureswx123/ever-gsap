import gsap from 'gsap';
import { ScrollTrigger, SplitText } from "gsap/all";

import Navbar from './components/Navbar.jsx'
import CosmosHero from './components/CosmosHero.jsx'
import Hero from './components/Hero.jsx'
import Intro from './components/Intro.jsx'
import WorkflowDiagram from './components/WorkflowDiagram.jsx'
import EverCallLLMInfo from './components/EverCallLLMInfo.jsx'
import Cocktails from './components/Cocktails.jsx'
import About from './components/About.jsx'
import Art from './components/Art.jsx'
import Menu from './components/Menu.jsx'
import Contact from './components/Contact.jsx'
import EverCallTopic from './components/EverCallTopic.jsx'
import EverCallTopic2 from './components/EverCallTopic2.jsx'
import TopicTree from './components/TopicTree.jsx'
import Dither from './components/Dither.jsx'
import DotGrid from './components/DotGrid.jsx'
import EverActControl from './components/EverActControl.jsx'
import AnalysisDashboard from './components/AnalysisDashboard.jsx'
import EverCallTopicControl from './components/EverCallTopicControl.jsx'
import EverActRelationalDynamics from './components/EverActRelationalDynamics.jsx'
import {useRef} from "react";
import {useGSAP} from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, SplitText);

const App = () => {
	const Bg1= () => {
		return (
			// <Dither
			// 	waveColor={[0.5, 0.5, 0.5]}
			// 	disableAnimation={false}
			// 	enableMouseInteraction={true}
			// 	mouseRadius={0.3}
			// 	colorNum={4}
			// 	waveAmplitude={0.3}
			// 	waveFrequency={3}
			// 	waveSpeed={0.05}
			// />
		<DotGrid
			dotSize={5}
			gap={15}
			baseColor="#1a1a1a"
			activeColor="#5227FF"
			proximity={120}
			shockRadius={250}
			shockStrength={5}
			resistance={750}
			returnDuration={1.5}
		/>
		)
	}

	const containerRef = useRef();

	const { contextSafe } = useGSAP(() => {

		ScrollTrigger.defaults({
			toggleActions: 'restart pause reverse pause',
			// pinSpacing: false,
		});

		const TopicTreeTopicTl = gsap.timeline({
			scrollTrigger: {
				trigger: '#TopicTreeTopic',
				start: 'top top',
				// toggleActions: 'play pause reverse pause',
				pin: true,
				scrub: true,
				// markers: true,
			},
		});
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
		// gsap.from('#TopicTreeTopic .right-con', {
		// 	opacity: 1,
		// 	scale: 0.5,
		// 	yPercent: -100,
		// 	duration: 10,
		// 	ease: 'expo.out',
		// 	scrollTrigger: {
		// 		trigger: '#TopicTreeTopic .right-con',
		// 		start: 'top top',
		// 		// toggleActions: 'play pause reverse pause',
		// 		// pin: true,
		// 		scrub: true,
		// 		// markers: true,
		// 	},
		// });

		const AnalysisDashboardTopicTl = gsap.timeline({
			scrollTrigger: {
				trigger: '#AnalysisDashboardTopic',
				start: 'top top',
				// toggleActions: 'play pause reverse pause',
				pin: true,
				scrub: true,
				// markers: true,
			},
		});

		AnalysisDashboardTopicTl.from('#AnalysisDashboardTopic .badge-box', {
			opacity: 0,
			scale: 0,
			x: -200,
			duration: 6,
			ease: 'expo.out',
		});
		AnalysisDashboardTopicTl.from('#AnalysisDashboardTopic .topic-title', {
			opacity: 0,
			scale: 0,
			x: -200,
			duration: 6,
			ease: 'expo.out',
		});
		AnalysisDashboardTopicTl.from('#AnalysisDashboardTopic .topic-description', {
			opacity: 0,
			scale: 0,
			x: -200,
			duration: 6,
			ease: 'expo.out',
		});
		AnalysisDashboardTopicTl.from('#AnalysisDashboardTopic .topic-row', {
			opacity: 0,
			scale: 0,
			x: -200,
			duration: 6,
			ease: 'expo.out',
		});
		AnalysisDashboardTopicTl.set('#AnalysisDashboardTopic .analysis-card', {
			transformOrigin: 'left top',
		})
		AnalysisDashboardTopicTl.from('#AnalysisDashboardTopic .analysis-card', {
			opacity: 0,
			scale: 0.1,
			rotate: 360,
			duration: 2,
			ease: 'expo.out',
			stagger: 0.2
		});
		// gsap.from('#AnalysisDashboardTopic .right-con', {
		// 	opacity: 1,
		// 	scale: 0.5,
		// 	yPercent: -100,
		// 	duration: 10,
		// 	ease: 'expo.out',
		// 	scrollTrigger: {
		// 		trigger: '#AnalysisDashboardTopic .right-con',
		// 		start: 'top top',
		// 		// toggleActions: 'play pause reverse pause',
		// 		// pin: true,
		// 		scrub: true,
		// 		// markers: true,
		// 	},
		// });

		const EverActControlTl = gsap.timeline({
			scrollTrigger: {
				trigger: '#EverActControl',
				start: 'top top',
				// toggleActions: 'play pause reverse pause',
				pin: true,
				scrub: true,
				// markers: true,
			},
		});
		EverActControlTl.from('.EverActControlLeft', {
			opacity: 0,
			scale: 0,
			duration: 6,
			ease: 'expo.out',
		});
		EverActControlTl.from('.EverActControlRight', {
			opacity: 0,
			scale: 0,
			duration: 6,
			ease: 'expo.out',
		});

		const tl = gsap.timeline({
			scrollTrigger: {
				trigger: '#EverCallTopicControl',
				start: 'top top',
				// toggleActions: 'play pause pause pause',
				pin: true,
				scrub: true,
				// markers: true,
			},
		});
		tl.set('.EverCallTopicControlLeft', {
			yPercent: -100,
			opacity: 0,
			scale: 0.5,
			transformOrigin: 'right top',
		});
		tl.set('.EverCallTopicControlRight', {
			yPercent: -100,
			opacity: 0,
			scale: 0.5,
			transformOrigin: 'left top',
		});
		tl.from('.EverCallTopicControlLeft', {
			yPercent: -100,
			opacity: 0,
			scale: 0.5,
			rotate: -45,
			duration: 6,
			ease: 'expo.out',
		});
		tl.to('.EverCallTopicControlLeft', {
			skewY: 5,
			duration: 2,
			ease: 'expo.out',
		})
		tl.from('.EverCallTopicControlRight', {
			yPercent: -100,
			opacity: 0.5,
			scale: 0.5,
			rotate: -180,
			duration: 6,
			ease: 'expo.out',
		});
		// transform: scaleX(-1);
		// transform-origin: left top;

		const EverActRelationalDynamicsTl = gsap.timeline({
			scrollTrigger: {
				trigger: '#EverActRelationalDynamics',
				start: 'top top',
				// toggleActions: 'play pause pause pause',
				pin: true,
				scrub: true,
				// markers: true,
			},
		});
		EverActRelationalDynamicsTl.set('.EverActRelationalDynamicsLeft', {
			transformOrigin: 'right top',
		})
		EverActRelationalDynamicsTl.set('.EverActRelationalDynamicsRight', {
			transformOrigin: 'left top',
		})
		EverActRelationalDynamicsTl.from('.EverActRelationalDynamicsLeft', {
			scaleX: -1,
			opacity: 0,
			duration: 2,
			ease: 'expo.out',
		})
		EverActRelationalDynamicsTl.from('.EverActRelationalDynamicsRight', {
			scaleX: -1,
			opacity: 0,
			duration: 2,
			ease: 'expo.out',
		})
	}, { scope: containerRef });

	const onClickEverActRelationalDynamicsRight = contextSafe(() => {
		gsap.from('.EverActRelationalDynamicsRight', {
			scaleX: -1,
			opacity: 0,
			duration: 2,
			ease: 'expo.out',
		})
		gsap.to('.EverActRelationalDynamicsRight', {
			scaleX: 1,
			opacity: 1,
			duration: 2,
			ease: 'expo.out',
		})
	})
	const onClickEverActControlRight = contextSafe(() => {
		gsap.from('.EverActControlRight', {
			opacity: 0,
			scale: 0,
			duration: 6,
			ease: 'expo.out',
		});
		gsap.to('.EverActControlRight', {
			opacity: 1,
			scale: 1,
			duration: 6,
			ease: 'expo.out',
		});
	})
 return (
	<main ref={containerRef} className="relative w-full overflow-x-hidden bg-black">
		<div className="absolute inset-0 size-full bg-[url('/images/noise.png')]" />
		{/*<div className="absolute inset-0"><Bg1></Bg1></div>*/}
		<div className="relative z-[1]">
			<Navbar />
			<CosmosHero />
			<Hero />
			<Intro />

			<WorkflowDiagram />
			<EverCallLLMInfo />
			<EverActControl onClickRight={onClickEverActControlRight} />

			<EverCallTopicControl />
			<EverActRelationalDynamics onClickRight={onClickEverActRelationalDynamicsRight} />

			<EverCallTopic
				badge="Topic Control"
				title="话题控制"
				description="让对话围绕核心主题有序开展,避免偏离与散漫。"
				features={[{
					title: "话题感知",
					description: "小模型实时识别话题,并持续感知是否发生偏移。"
				}, {
					title: "话题选取",
					description: "实时给出新话题的建议,话题树基于 Z 世代热门话题。"
				}]}
			>
				{/*  话题树组件 */}
				<div className="">
					<TopicTree/>
				</div>
			</EverCallTopic>
			{/*<EverCallTopic2*/}
			{/*	reverse*/}
			{/*	badge="Rhythm Control"*/}
			{/*	title="节拍控制"*/}
			{/*	description="对对话节奏进行精准把控，提升交流的顺畅与自然感。"*/}
			{/*	features={[{*/}
			{/*		title: "不止基于文本内容",*/}
			{/*		description: "在分析对话节拍的过程中，会结合小模型群基于对话文本内容的分析和用户语音输入时的语速、语气、音量变化。"*/}
			{/*	}, {*/}
			{/*		title: "多维度节拍分析",*/}
			{/*		description: "从时间、情绪、目标、环境、认知负荷等维度做出实时分析，为行为控制和话题选择提供参考。"*/}
			{/*	}]}*/}
			{/*>*/}
			{/*	/!* 分析控制台组件 *!/*/}
			{/*	<div className="mt-8 max-w-7xl mx-auto">*/}
			{/*		<AnalysisDashboard/>*/}
			{/*	</div>*/}
			{/*</EverCallTopic2>*/}

		</div>


	 {/*<Cocktails />*/}
	 {/*<About />*/}
	 {/*<Art />*/}
	 {/*<Menu />*/}
	 {/*<Contact />*/}
	</main>
 )
}

export default App
