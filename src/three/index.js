import { lazy } from 'react'

// Las escenas 3D se cargan aparte (three.js no entra en el paquete principal).
export const MembershipDeck3D = lazy(() => import('./MembershipDeck.jsx'))
export const LivePhone3D = lazy(() => import('./LivePhone.jsx'))
export const StudioScan3D = lazy(() => import('./StudioScan.jsx'))
