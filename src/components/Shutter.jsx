import { motion as Motion } from 'framer-motion'
import { useMenosMovimiento } from '../utils/motionPref'
import { revealViewport, shutter, shutterImg, softFade } from '../utils/animations'

// Foto que se abre como un obturador al entrar en pantalla (la imagen se asienta desde 1.12).
// Con "reducir movimiento" aparece con un fundido.
function Shutter({ src, alt, className = '' }) {
  const reduce = useMenosMovimiento()
  return (
    <Motion.div
      className={className}
      variants={reduce ? softFade : shutter}
      initial="hidden"
      whileInView="visible"
      viewport={revealViewport}
    >
      <Motion.img src={src} alt={alt} loading="lazy" variants={reduce ? undefined : shutterImg} />
    </Motion.div>
  )
}

export default Shutter
