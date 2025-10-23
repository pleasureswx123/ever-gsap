import gsap from 'gsap';
import { useGSAP } from '@gsap/react'

const navLinks = [
  {
    id: "evercall",
    title: "EverCall",
  },
  {
    id: "evermem",
    title: "EverMem",
  },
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
            <a className="flex items-center gap-2">
              <img className="w-25" src="/images/ever/logo.png" alt="logo"/>
            </a>
            {navLinks.map((link, index) => (
              <a className="hover:text-white" key={`${link.id}-${index}`} href={`#${link.id}`}>{link.title}</a>
            ))}
          </nav>
        </div>
      </div>
    </div>
  )
}
export default Navbar
