import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { createBrowserRouter, RouterProvider, redirect } from 'react-router-dom';
import './index.css'
import App from './App.jsx'

import EverCall from './pages/EverCall.jsx';
import EverMem from './pages/EverMem.jsx';
import About from './pages/About.jsx';

const router = createBrowserRouter([
  {
    path: '/',
    element: <App />, // 根组件（公共布局）
    children: [
      {
        path: '/',
        loader: () => redirect('/evercall')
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
        path: 'about', // 子路由：/about
        element: <About />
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
