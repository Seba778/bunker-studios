import { useRef } from 'react'
import { motion as Motion, useScroll, useTransform } from 'framer-motion'
import { useMenosMovimiento } from '../utils/motionPref'
import { useMedia } from '../utils/useMedia'

// La foto empieza como una ventana al centro de un escenario fijo y se abre a pantalla
// completa en aproximadamente una pantalla de scroll. Con movimiento reducido es una foto a lo ancho.
function OpeningWindow({ src, alt, caption }) {
  const ref = useRef(null)
  const reduce = useMenosMovimiento()
  const angosto = useMedia('(max-width: 700px)')
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] })

  const iy = angosto ? 18 : 20
  const ix = angosto ? 8 : 28
  const clipPath = useTransform(scrollYProgress, [0, 0.75], [`inset(${iy}% ${ix}% ${iy}% ${ix}%)`, 'inset(0% 0% 0% 0%)'])
  const scale = useTransform(scrollYProgress, [0, 0.75], [1.15, 1])

  if (reduce) {
    return (
      <figure className="opening is-static">
        <img src={src} alt={alt} loading="lazy" />
        {caption && <figcaption className="opening-caption">{caption}</figcaption>}
      </figure>
    )
  }

  return (
    <section className="opening" ref={ref} aria-label={alt}>
      <div className="opening-stage">
        <Motion.div className="opening-window" style={{ clipPath }}>
          <Motion.img src={src} alt={alt} loading="lazy" style={{ scale }} />
        </Motion.div>
        {caption && <p className="opening-caption">{caption}</p>}
      </div>
    </section>
  )
}

export default OpeningWindow
