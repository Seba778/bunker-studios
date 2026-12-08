import { useSyncExternalStore } from 'react'

// true mientras la media query se cumpla (se actualiza al cambiar el tamaño de la ventana).
export function useMedia(query) {
  return useSyncExternalStore(
    (onChange) => {
      const mq = window.matchMedia(query)
      mq.addEventListener('change', onChange)
      return () => mq.removeEventListener('change', onChange)
    },
    () => window.matchMedia(query).matches,
    () => false,
  )
}
