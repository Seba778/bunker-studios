import { Fragment, useRef } from 'react'
import { motion as Motion, useScroll, useTransform } from 'framer-motion'
import { useMenosMovimiento } from '../utils/motionPref'

function Palabra({ progreso, rango, children }) {
  const opacity = useTransform(progreso, rango, [0.45, 1])
  return <Motion.span style={{ opacity }}>{children}</Motion.span>
}

// Una frase que se "llena de tinta" palabra por palabra mientras sube por la pantalla.
// Se puede leer desde el principio (empieza al 45%); el llenado solo marca el ritmo.
function InkFill({ text, className = '' }) {
  const ref = useRef(null)
  const reduce = useMenosMovimiento()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 85%', 'end 45%'] })

  if (reduce) {
    return <p className={`ink-fill ${className}`} ref={ref}>{text}</p>
  }

  const palabras = text.split(' ')
  return (
    <p className={`ink-fill ${className}`} ref={ref}>
      {palabras.map((p, i) => (
        <Fragment key={i}>
          <Palabra progreso={scrollYProgress} rango={[i / palabras.length, (i + 1) / palabras.length]}>{p}</Palabra>
          {i < palabras.length - 1 ? ' ' : ''}
        </Fragment>
      ))}
    </p>
  )
}

export default InkFill
