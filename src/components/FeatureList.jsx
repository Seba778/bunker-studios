import { motion as Motion } from 'framer-motion'
import { listItem, revealViewport, shutter, shutterImg, softFade } from '../utils/animations'
import { useMenosMovimiento } from '../utils/motionPref'

// "Celda de declaración y filas oscuras": un mosaico claro fijo a la izquierda con el título
// (y una foto), y a la derecha una fila por ítem, en dos tonos de negro alternados.
// eslint-disable-next-line no-unused-vars
function FeatureList({ items, title, fotos = [], numbered }) {
  const reduce = useMenosMovimiento()
  const foto = fotos[0]

  return (
    <div className="fl">
      <div className="tile fl-cell">
        {title && <h2 className="fl-title">{title}</h2>}
        {foto && (
          <Motion.div className="fl-photo" variants={reduce ? softFade : shutter} initial="hidden" whileInView="visible" viewport={revealViewport}>
            <Motion.img src={foto.src} alt={foto.alt} loading="lazy" variants={reduce ? undefined : shutterImg} />
          </Motion.div>
        )}
      </div>
      <ul className="fl-rows">
        {items.map((item) => (
          <Motion.li className="fl-row" key={item.titulo} variants={listItem} initial="hidden" whileInView="visible" viewport={revealViewport}>
            <h3 className="fl-row-title">{item.titulo}</h3>
            <div>
              <p className="fl-row-text">{item.texto}</p>
              {item.extra && <div className="row-extra">{item.extra}</div>}
            </div>
          </Motion.li>
        ))}
      </ul>
    </div>
  )
}

export default FeatureList
