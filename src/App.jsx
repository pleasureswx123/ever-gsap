import { Link, Outlet } from 'react-router-dom';
import Navbar from './components/Navbar.jsx'
import Footer from "./components/Footer.jsx";
import gsap from "gsap";
import {ScrollTrigger, SplitText} from "gsap/all";

function App() {

	gsap.registerPlugin(ScrollTrigger, SplitText);

	return (
		<>
			<Navbar/>
			<div className="fixed h-full min-h-dvh inset-0 size-full bg-[url('/images/noise.png')]"/>
			<main className="relative w-full min-h-dvh overflow-x-hidden">
				<Outlet />
			</main>
			<Footer/>
			{/*<div className="app">*/}
			{/*	<nav>*/}
			{/*		<Link to="/home" style={{ marginRight: '16px' }}>首页</Link>*/}
			{/*		<Link to="/about">关于页</Link>*/}
			{/*	</nav>*/}
			{/*	<main style={{marginTop: '20px'}}>*/}
			{/*		<Outlet />*/}
			{/*	</main>*/}
			{/*	<Footer />*/}
			{/*</div>*/}
		</>
	);
}
export default App;
