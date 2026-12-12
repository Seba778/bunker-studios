import { Link } from 'react-router-dom'
import { motion as Motion } from 'framer-motion'
import { servicios } from '../data/site'
import { listGroup, listItem, revealViewport } from '../utils/animations'

// Servicios como fotos con su etiqueta pegada debajo (una copia con su etiqueta colgante).
// La foto lleva un nombre de transición: al hacer clic viaja a la portada de esa página.
// Las columnas que sobran en la última fila las ocupa un mosaico dorado de contacto,
// así la grilla siempre cierra pareja.
function ServiceIndex({ slugs }) {
  const lista = slugs ? servicios.filter((s) => slugs.includes(s.slug)) : servicios
  const resto = 4 - (lista.length % 4)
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
      {resto < 4 && (
        <Motion.li variants={listItem} className="sv-cta-cell" style={{ '--span': resto, '--span-2': lista.length % 2 ? 1 : 2 }}>
          <Link to="/contacto" className="sv-cta" viewTransition>
            <span className="sv-cta-title">¿No sabes por dónde empezar? Hablemos.</span>
            <span className="sv-cta-go">Hablemos de tu marca <span aria-hidden="true">→</span></span>
          </Link>
        </Motion.li>
      )}
    </Motion.ul>
  )
}

export default ServiceIndex
