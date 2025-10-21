import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

const mount = () => {
  createRoot(document.getElementById('root')).render(
    <StrictMode>
      <App />
    </StrictMode>,
  )
}

if ('fonts' in document && document.fonts?.ready) {
  document.fonts.ready.then(mount).catch(mount)
} else {
  mount()
}
