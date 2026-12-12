import { Link } from 'react-router-dom'
import { motion as Motion } from 'framer-motion'
import { listGroup, listItem, shutter, shutterImg, softFade } from '../utils/animations'
import { useMenosMovimiento } from '../utils/motionPref'
import { servicios } from '../data/site'

// Portada de la Home como tablero (dirección C · El tablero):
// franja con el nombre cortado por los bordes, fila de accesos, y tres columnas:
// foto + datos · foto principal con la frase · tonos dorados que terminan en la acción.
const accesos = servicios.slice(0, 4)
const datos = ['Oficina en Downtown Dallas', 'Estudios en Harry Hines', `${servicios.length} servicios`, '3 membresías']

function BoardHero({ imagen, video, lateral, frase }) {
  const reduce = useMenosMovimiento()
  const medio = video ? (
    <video autoPlay muted loop playsInline preload="metadata" poster={imagen}>
      <source src={video} type="video/mp4" />
    </video>
  ) : (
    <img src={imagen} alt="Estudio principal de Bunker en Dallas" fetchPriority="high" />
  )

  return (
    <Motion.section className="board bh" data-chapter="dark" variants={listGroup} initial="hidden" animate="visible">
      <Motion.div className="tile bh-name" variants={listItem}>
        <h1>Bunker Agency</h1>
      </Motion.div>

      <nav className="bh-links" aria-label="Servicios destacados">
        {accesos.map((s) => (
          <Motion.div key={s.slug} variants={listItem}>
            <Link to={s.path} className="tile bh-link" viewTransition>
              {s.nombre}
            </Link>
          </Motion.div>
        ))}
      </nav>

      <div className="bh-main">
        <div className="bh-left">
          <Motion.div className="tile bh-photo" variants={reduce ? softFade : shutter}>
            <Motion.img src={lateral} alt="Producción en el estudio" variants={reduce ? undefined : shutterImg} />
          </Motion.div>
          <Motion.ul className="tile bh-facts" variants={listItem}>
            {datos.map((d) => (
              <li key={d}>{d}</li>
            ))}
          </Motion.ul>
        </div>

        <Motion.div className="tile bh-center" variants={reduce ? softFade : shutter}>
          <Motion.div className="bh-media" variants={reduce ? undefined : shutterImg}>
            {medio}
          </Motion.div>
          <p className="bh-statement">{frase}</p>
        </Motion.div>

        <div className="bh-rail">
          <Motion.div className="bh-seal" variants={listItem}>
            <span className="bh-seal-top">TikTok Shop</span>
            <span className="bh-seal-main">Agency Partner</span>
            <span className="bh-seal-foot">Dallas, Texas</span>
          </Motion.div>
          <Motion.div variants={listItem} className="bh-action-wrap">
            <Link to="/contacto" className="bh-action" viewTransition>
              Hablemos de tu marca <span aria-hidden="true">→</span>
            </Link>
          </Motion.div>
        </div>
      </div>
    </Motion.section>
  )
}

export default BoardHero
