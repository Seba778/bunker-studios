import { useReducedMotion } from 'framer-motion'

// Preferencia de movimiento del sitio, en un solo lugar.
//
// - Producción: respeta la preferencia del visitante ("reducir movimiento" del sistema).
// - Desarrollo (npm run dev): muestra siempre el movimiento completo, para poder revisar el diseño
//   aunque el sistema operativo tenga las animaciones apagadas.
// - Forzar a mano en cualquier entorno (se recuerda en el navegador):
//     ?movimiento=completo · ?movimiento=reducido · ?movimiento=auto (vuelve a seguir al sistema)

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

export const forzarCompleto = eleccion ? eleccion === 'completo' : import.meta.env.DEV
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
