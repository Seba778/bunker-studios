import { useReducedMotion } from 'framer-motion'

// Preferencia de movimiento del sitio, en un solo lugar.
//
// - Por defecto (desarrollo y producción): movimiento completo para todos, aunque el sistema
//   operativo tenga las animaciones apagadas (pedido del cliente: "que funcionen para todos").
// - Elegir a mano (se recuerda en el navegador):
//     ?movimiento=reducido · ?movimiento=auto (sigue al sistema) · ?movimiento=completo

const CLAVE = 'bunker:movimiento'

function leerEleccion() {
  try {
    const param = new URLSearchParams(window.location.search).get('movimiento')
    if (param === 'completo' || param === 'reducido') {
      window.localStorage.setItem(CLAVE, param)
      return param
    }
    if (param === 'auto') {
      window.localStorage.removeItem(CLAVE)
      return null
    }
    return window.localStorage.getItem(CLAVE)
  } catch {
    return null
  }
}

const eleccion = typeof window === 'undefined' ? null : leerEleccion()

// Por decisión del cliente, todos los visitantes ven el movimiento completo aunque su sistema
// pida "reducir movimiento"; solo ?movimiento=reducido (o =auto) lo cambia en ese navegador.
export const forzarCompleto = eleccion ? eleccion === 'completo' : true
export const forzarReducido = eleccion === 'reducido'

// Para framer-motion <MotionConfig reducedMotion=...>.
export const modoMotionConfig = forzarCompleto ? 'never' : forzarReducido ? 'always' : 'user'

// Lectura puntual (fuera de componentes).
export function prefiereReducido() {
  if (forzarCompleto) return false
  if (forzarReducido) return true
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

// Hook para componentes: reemplaza a useReducedMotion de framer-motion.
export function useMenosMovimiento() {
  const sistema = useReducedMotion()
  if (forzarCompleto) return false
  if (forzarReducido) return true
  return Boolean(sistema)
}

// Clase en <html> para que el CSS sepa cuándo ignorar la media query del sistema.
if (typeof document !== 'undefined') {
  document.documentElement.classList.toggle('movimiento-completo', forzarCompleto)
  document.documentElement.classList.toggle('movimiento-reducido', forzarReducido)
}
