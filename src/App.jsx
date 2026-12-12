import { useEffect } from 'react'
import { Outlet, ScrollRestoration } from 'react-router-dom'
import { MotionConfig } from 'framer-motion'
import Lenis from 'lenis'
import { modoMotionConfig, prefiereReducido } from './utils/motionPref'
import 'lenis/dist/lenis.css'
import './styles/variables.css'
import './styles/Ui.css'
import './styles/Pages.css'
import './styles/Motion.css'
import './styles/Scenes.css'
import './styles/Board.css'
import './styles/Luxe.css'
import Navbar from './components/Navbar'
import Footer from './components/Footer'

// Scroll con peso (Lenis) solo con mouse y sin "reducir movimiento"; en táctil queda el scroll nativo.
function useScrollConPeso() {
  useEffect(() => {
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches || prefiereReducido()) return
    const lenis = new Lenis({ lerp: 0.12, anchors: true })
    let id = requestAnimationFrame(function paso(t) {
      lenis.raf(t)
      id = requestAnimationFrame(paso)
    })
    // El menú a pantalla completa frena el scroll de la página mientras está abierto.
    const alMenu = (e) => (e.detail ? lenis.stop() : lenis.start())
    window.addEventListener('bunker:menu', alMenu)
    return () => {
      cancelAnimationFrame(id)
      window.removeEventListener('bunker:menu', alMenu)
      lenis.destroy()
    }
  }, [])
}

// Layout común a todas las rutas (definidas en router.jsx).
// reducedMotion: lo decide utils/motionPref (completo en desarrollo; en producción respeta al visitante).
function App() {
  useScrollConPeso()
  return (
    <MotionConfig reducedMotion={modoMotionConfig}>
      <ScrollRestoration />
      <a href="#contenido" className="skip-link">Saltar al contenido</a>
      <Navbar />
      <main id="contenido">
        <Outlet />
      </main>
      <Footer />
    </MotionConfig>
  )
}

export default App
