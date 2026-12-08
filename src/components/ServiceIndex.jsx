import { Link } from 'react-router-dom'
import { motion as Motion } from 'framer-motion'
import { servicios } from '../data/site'
import { listGroup, listItem, revealViewport } from '../utils/animations'

// Servicios como fotos con su etiqueta pegada debajo (una copia con su etiqueta colgante).
// La foto lleva un nombre de transición: al hacer clic viaja a la portada de esa página.
function ServiceIndex({ slugs }) {
  const lista = slugs ? servicios.filter((s) => slugs.includes(s.slug)) : servicios
  return (
    <Motion.ul className="sv-grid" variants={listGroup} initial="hidden" whileInView="visible" viewport={revealViewport}>
      {lista.map((s) => (
        <Motion.li key={s.slug} variants={listItem}>
          <Link to={s.path} className="sv-tile" viewTransition>
            <span className="sv-photo">
              <img src={s.imagen} alt="" loading="lazy" style={{ viewTransitionName: `svc-${s.slug}` }} />
            </span>
            <span className="sv-strip">
              <span className="sv-name">{s.nombre}</span>
              <span className="sv-text">{s.frase}</span>
            </span>
          </Link>
        </Motion.li>
      ))}
    </Motion.ul>
  )
}

export default ServiceIndex
