import { motion as Motion } from 'framer-motion'
import { leadRise, listGroup, listItem, shutter, shutterImg, softFade } from '../utils/animations'
import { useMenosMovimiento } from '../utils/motionPref'

// Encabezado de cada página como tablero: franja con el nombre del servicio,
// mosaico con el titular del documento, la entrada y las acciones, y mosaico con la foto.
function PageHero({ tag, title, accent, image, vt, frase, children, actions }) {
  const reduce = useMenosMovimiento()
  const titulo = accent ? `${title} ${accent}` : title
  // League Spartan en minúscula ≈ 0.52em por letra: el nombre llena la franja sin cortarse.
  const tamaño = `min(220px, calc((100vw - 64px) / ${(tag.length * 0.52 + 0.4).toFixed(2)}))`

  return (
    <Motion.section className="board ph" data-chapter="dark" variants={listGroup} initial="hidden" animate="visible">
      <Motion.div className="tile bh-name ph-name" variants={listItem}>
        <p style={{ fontSize: tamaño }} aria-hidden="true">{tag.toLowerCase()}</p>
      </Motion.div>
      <div className="ph-row">
        <Motion.div className="tile ph-statement" variants={listItem}>
          <h1 className="ph-title">{titulo}</h1>
          {frase && <p className="ph-frase">{frase}</p>}
          {children && (
            <Motion.div className="ph-intro" variants={leadRise}>
              {children}
            </Motion.div>
          )}
          {actions && <div className="btn-row">{actions}</div>}
        </Motion.div>
        <Motion.div className="tile ph-photo" variants={reduce ? softFade : shutter}>
          <Motion.img
            src={image}
            alt=""
            fetchPriority="high"
            style={{ viewTransitionName: vt ? `svc-${vt}` : undefined }}
            variants={reduce ? undefined : shutterImg}
          />
        </Motion.div>
      </div>
    </Motion.section>
  )
}

export default PageHero
