import { motion as Motion } from 'framer-motion'
import { listGroup, listItem, revealViewport } from '../utils/animations'

// "El mosaico de la acción": una fila del tablero con un mosaico dorado ancho al centro
// (título, texto y acción) y dos mosaicos angostos a los lados que salen de la pantalla.
// eslint-disable-next-line no-unused-vars
function CtaBand({ title, children, actions, chapter }) {
  return (
    <Motion.section className="cta-row" data-chapter="dark" variants={listGroup} initial="hidden" whileInView="visible" viewport={revealViewport}>
      <Motion.div className="tile cta-side" variants={listItem} />
      <Motion.div className="tile cta-main" variants={listItem}>
        <h2 className="cta-title">{title}</h2>
        {children && <div className="cta-text">{children}</div>}
        <div className="btn-row">{actions}</div>
      </Motion.div>
      <Motion.div className="tile cta-side" variants={listItem} />
    </Motion.section>
  )
}

export default CtaBand
