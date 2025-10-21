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

gsap.registerPlugin(ScrollTrigger, SplitText);

const App = () => {
 return (
	<main>
	 <Navbar />
	 <CosmosHero />
	 <Hero />
	 <Intro />
	 <WorkflowDiagram />
	 <EverCallLLMInfo />



	 <Cocktails />
	 <About />
	 <Art />
	 <Menu />
	 <Contact />
	</main>
 )
}

export default App
