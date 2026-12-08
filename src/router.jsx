import { createBrowserRouter, Navigate } from 'react-router-dom'
import App from './App.jsx'
import Home from './pages/Home'
import QuienesSomos from './pages/QuienesSomos'
import SocialMedia from './pages/SocialMedia'
import ContentCreation from './pages/ContentCreation'
import Influencers from './pages/Influencers'
import TikTokShop from './pages/TikTokShop'
import Estudios from './pages/Estudios'
import Academy from './pages/Academy'
import BunkerVip from './pages/BunkerVip'
import Contacto from './pages/Contacto'
import { Privacidad, Terminos, NotFound } from './pages/Legal'

// Router de datos: habilita <Link viewTransition> (transiciones entre páginas) y ScrollRestoration.
export const router = createBrowserRouter([
  {
    element: <App />,
    children: [
      { index: true, element: <Home /> },
      { path: 'quienes-somos', element: <QuienesSomos /> },
      { path: 'social-media', element: <SocialMedia /> },
      { path: 'content-creation', element: <ContentCreation /> },
      { path: 'influencers-collabs', element: <Influencers /> },
      { path: 'tiktok-shop', element: <TikTokShop /> },
      { path: 'estudios', element: <Estudios /> },
      { path: 'academy', element: <Academy /> },
      { path: 'bunker-vip', element: <BunkerVip /> },
      { path: 'contacto', element: <Contacto /> },
      { path: 'privacidad', element: <Privacidad /> },
      { path: 'terminos', element: <Terminos /> },
      // Ruta anterior de la landing de TikTok Shop
      { path: 'tiktok', element: <Navigate to="/tiktok-shop" replace /> },
      { path: '*', element: <NotFound /> },
    ],
  },
])
