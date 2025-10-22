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
import TopicTree from './components/TopicTree.jsx'
import Dither from './components/Dither.jsx'
import DotGrid from './components/DotGrid.jsx'
import EverActControl from './components/EverActControl.jsx'
import AnalysisDashboard from './components/AnalysisDashboard.jsx'
import EverCallTopicControl from './components/EverCallTopicControl.jsx'
import EverActRelationalDynamics from './components/EverActRelationalDynamics.jsx'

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
 return (
	<main>
	 <Navbar />
	 <CosmosHero />
	 <Hero />
	 <Intro />
	 <WorkflowDiagram />
	 <EverCallLLMInfo />
		<EverCallTopic
			badge="Topic Control"
			BgComponent={Bg1}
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
			<div className="mt-8 max-w-xl mx-auto">
				<TopicTree/>
			</div>
		</EverCallTopic>
		<EverActControl />
		<EverCallTopic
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
		</EverCallTopic>
		<EverCallTopicControl />
		<EverActRelationalDynamics />



	 <Cocktails />
	 <About />
	 <Art />
	 <Menu />
	 <Contact />
	</main>
 )
}

export default App
