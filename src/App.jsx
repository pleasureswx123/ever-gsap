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
import EverCallTopicControl from './components/EverCallTopicControl.jsx'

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
		<EverCallTopicControl />



	 <Cocktails />
	 <About />
	 <Art />
	 <Menu />
	 <Contact />
	</main>
 )
}

export default App
