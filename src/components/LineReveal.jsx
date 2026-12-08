import { motion as Motion } from 'framer-motion'
import { lineGroup, lineRise, revealViewport } from '../utils/animations'

const tags = { h1: Motion.h1, h2: Motion.h2, p: Motion.p }

// Título cuyas líneas suben desde detrás de su máscara.
// `lines`: las líneas tal como se escriben; cada una puede volver a partirse en pantallas chicas.
// `onLoad`: anima al montar (portadas); si no, al entrar en pantalla.
function LineReveal({ as = 'h2', lines, className, accentFrom = Infinity, onLoad = false }) {
  const Tag = tags[as]
  const trigger = onLoad ? { animate: 'visible' } : { whileInView: 'visible', viewport: revealViewport }

  return (
    <Tag className={className} variants={lineGroup} initial="hidden" {...trigger}>
      {lines.map((line, i) => (
        <span className="line-mask" key={line}>
          <Motion.span className="line-inner" variants={lineRise}>
            {i >= accentFrom ? <em>{line}</em> : line}
          </Motion.span>
        </span>
      ))}
    </Tag>
  )
}

export default LineReveal
