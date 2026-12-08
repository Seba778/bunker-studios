import { motion as Motion } from 'framer-motion'
import { headGroup, leadRise, lineRise, revealViewport } from '../utils/animations'

// Encabezado de sección: el título sube desde su máscara y después llega el texto.
// `tag` ya no se muestra (sin etiquetas pequeñas sobre los títulos).
// eslint-disable-next-line no-unused-vars
function SectionHead({ tag, title, children, center = false, as = 'h2' }) {
  const Title = as === 'h1' ? 'h1' : 'h2'
  return (
    <Motion.div
      className={`section-head${center ? ' center' : ''}`}
      variants={headGroup}
      initial="hidden"
      whileInView="visible"
      viewport={revealViewport}
    >
      <Title className="section-title">
        <span className="line-mask">
          <Motion.span className="line-inner" variants={lineRise}>{title}</Motion.span>
        </span>
      </Title>
      {children && <Motion.div className="section-lead" variants={leadRise}>{children}</Motion.div>}
    </Motion.div>
  )
}

export default SectionHead
