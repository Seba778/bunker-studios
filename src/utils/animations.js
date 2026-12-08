export const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }
  }
}

export const fadeIn = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { duration: 1, ease: 'easeOut' }
  }
}

export const fadeLeft = {
  hidden: { opacity: 0, x: -50 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }
  }
}

export const fadeRight = {
  hidden: { opacity: 0, x: 50 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }
  }
}

export const staggerContainer = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.2
    }
  }
}

export const staggerItem = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: 'easeOut' }
  }
}

export const scaleIn = {
  hidden: { opacity: 0, scale: 0.92 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }
  }
}

export const viewportOptions = {
  once: true,
  margin: '-80px'
}

// --- Capa de movimiento (curvas y duraciones de la skill design-taste-frontend) ---

export const ease = {
  out: [0.22, 1, 0.36, 1], // entradas cortas y UI
  expo: [0.16, 1, 0.3, 1], // reveals largos, líneas que suben
  inOut: [0.76, 0, 0.24, 1], // cortinas y cosas que viajan
  soft: [0.33, 1, 0.68, 1], // escala lenta en fotos
}

// Se dispara cuando el borde superior entra al ~88% de la pantalla, una sola vez.
export const revealViewport = { once: true, margin: '0px 0px -12% 0px' }

// Títulos: cada línea sube desde detrás de su máscara.
export const lineGroup = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.09, delayChildren: 0.1 } },
}
// La opacidad hace que con "reducir movimiento" (framer omite el desplazamiento) el título igual aparezca con un fundido.
export const lineRise = {
  hidden: { y: '105%', opacity: 0 },
  visible: { y: '0%', opacity: 1, transition: { duration: 0.9, ease: ease.expo, opacity: { duration: 0.5 } } },
}

// Versión suave para "reducir movimiento": solo fundido, sin recortes ni escalas.
export const softFade = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.8, ease: 'easeOut' } },
}

// Encabezado de sección: título, después el texto.
export const headGroup = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08 } },
}
export const leadRise = {
  hidden: { opacity: 0, y: 16 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: ease.out } },
}

// Listas: fila por fila.
export const listGroup = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.07 } },
}
export const listItem = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: ease.expo } },
}

// Fotos: se abren como un obturador mientras la imagen se asienta.
export const shutter = {
  hidden: { clipPath: 'inset(0% 0% 100% 0%)' },
  visible: { clipPath: 'inset(0% 0% 0% 0%)', transition: { duration: 1.1, ease: ease.inOut } },
}
export const shutterImg = {
  hidden: { scale: 1.12 },
  visible: { scale: 1, transition: { duration: 1.5, ease: ease.soft } },
}