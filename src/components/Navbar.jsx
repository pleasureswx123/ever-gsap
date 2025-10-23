import gsap from 'gsap';
import { useGSAP } from '@gsap/react'
import { Link } from 'react-router-dom';

const navLinks = [
	{
		id: "",
		title: "Home",
	},
	{
		id: "evercall",
		title: "EverCall",
	},
	{
		id: "evermem",
		title: "EverMem",
	},
	{
		id: "pricing",
		title: "Pricing",
	},
	{
		id: "about",
		title: "About",
	}
];

const Navbar = () => {
 useGSAP(() => {
	const navTween = gsap.timeline({
	 scrollTrigger: {
		trigger: '.nav-container',
		start: 'bottom top'
	 }
	});

	navTween.fromTo('.nav-container', { backgroundColor: 'transparent' }, {
	 backgroundColor: '#00000050',
	 backdropFilter: 'blur(10px)',
	 duration: 1,
	 ease: 'power1.inOut'
	});
 })

 return (
	<div className="nav-container">
		<div className="nav-content">
			{/*<a href="#hero" className="flex items-center gap-2">*/}
			{/*	<img src="/images/ever/logo.png" alt="logo"/>*/}
			{/*</a>*/}
			<div className="nav-box">
				<nav>
					<Link className="flex items-center gap-2" to="/">
						<img className="w-25" src="/images/ever/logo.png" alt="logo"/>
					</Link>
					{navLinks.map((link, index) => (
						<Link className="hover:text-white" key={`${link.id}-${index}`} to={`/${link.id}`}>{link.title}</Link>
					))}
				</nav>
			</div>
		</div>
	</div>
 )
}
export default Navbar
