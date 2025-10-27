import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import './index.css'

import gsap from "gsap";
import { ScrollTrigger, SplitText, InertiaPlugin, ScrambleTextPlugin } from "gsap/all";

import App from './App.jsx'
import Home from './pages/Home.jsx';
import EverCall from './pages/EverCall.jsx';
import EverMem from './pages/EverMem.jsx';
import Pricing from './pages/Pricing.jsx';
import About from './pages/About.jsx';
import Cosmos from './pages/Cosmos.jsx';

gsap.registerPlugin(ScrollTrigger, SplitText, InertiaPlugin, ScrambleTextPlugin);

const router = createBrowserRouter([
  {
    path: '/',
    element: <App />, // 根组件（公共布局）
    children: [
      // {
      //   path: '/',
      //   loader: () => redirect('/evercall')
      // },
      {
        path: '/',
        element: <Home />
      },
      {
        path: 'evercall',
        element: <EverCall />
      },
      {
        path: 'evermem',
        element: <EverMem />
      },
      {
        path: 'pricing',
        element: <Pricing />
      },
      {
        path: 'about',
        element: <About />
      },
      {
        path: 'cosmos',
        element: <Cosmos />
      }
    ]
  }
]);

const mount = () => {
  createRoot(document.getElementById('root')).render(
    <StrictMode>
      <RouterProvider router={router} />
    </StrictMode>,
  )
}

if ('fonts' in document && document.fonts?.ready) {
  document.fonts.ready.then(mount).catch(mount)
} else {
  mount()
}
