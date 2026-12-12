import { Link } from 'react-router-dom'
import { contacto, contactoPath, escaneoEstudio, estudios, fotos, reservasUrl } from '../data/site'
import Scene3D from '../components/Scene3D'
import { StudioScan3D } from '../three'
import PageHero from '../components/PageHero'
import SectionHead from '../components/SectionHead'
import FeatureList from '../components/FeatureList'
import OpeningWindow from '../components/OpeningWindow'
import CtaBand from '../components/CtaBand'
import RelatedServices from '../components/RelatedServices'
import MembershipCards from '../components/MembershipCards'
import Reveal from '../components/Reveal'

const espacios = [
  { titulo: 'Estudios para LIVE Shopping.', texto: 'Un lugar para presentar tus productos, conectar con tu audiencia y realizar tus transmisiones.' },
  { titulo: 'Espacios para fotografía y video.', texto: 'Crea contenido para tu marca, tus productos o tu próximo lanzamiento.' },
  { titulo: 'Renta a tu ritmo.', texto: 'Reserva por hora, bloque o jornada, según las necesidades de tu producción.' },
  { titulo: 'Membresías para seguir creando.', texto: 'Conoce nuestras opciones Silver, Gold y Diamond para quienes necesitan un espacio de forma recurrente.' },
  { titulo: 'Nuestro equipo, contigo.', texto: 'Puedes sumar apoyo técnico, producción y operación de LIVE según lo que necesite tu proyecto.' },
]

// Mientras no haya sistema de reservaciones, el botón lleva al formulario de contacto.
function BotonReserva({ variante = 'btn-gold' }) {
  if (reservasUrl) {
    return (
      <a href={reservasUrl} target="_blank" rel="noopener noreferrer" className={`btn ${variante}`}>
        Reserva tu estudio
      </a>
    )
  }
  return (
    <Link to={`${contactoPath('estudios')}&tema=reserva`} className={`btn ${variante}`}>
      Consulta disponibilidad
    </Link>
  )
}

const tieneValor = (v) => (Array.isArray(v) ? v.length > 0 : Boolean(v))

function FichaEstudio({ estudio }) {
  const filas = [
    ['Capacidad', estudio.capacidad],
    ['Características', estudio.caracteristicas],
    ['Equipo incluido', estudio.equipo],
    ['Servicios adicionales', estudio.adicionales],
    ['Tarifas y duración', estudio.tarifas],
    ['Disponibilidad y condiciones', estudio.disponibilidad],
  ].filter(([, v]) => tieneValor(v))

  return (
    <Reveal as="article" className="studio-sheet">
      {tieneValor(estudio.fotos) && (
        <div className="studio-sheet-media">
          {estudio.fotos.map((src) => (
            <img key={src} src={src} alt={estudio.nombre} loading="lazy" />
          ))}
        </div>
      )}
      <div className="studio-sheet-body">
        <h3>{estudio.nombre}</h3>
        {estudio.descripcion && <p>{estudio.descripcion}</p>}
        {estudio.video && <video src={estudio.video} controls preload="none" playsInline />}
        <dl>
          {filas.map(([etiqueta, valor]) => (
            <div key={etiqueta}>
              <dt>{etiqueta}</dt>
              <dd>
                {Array.isArray(valor) ? (
                  <ul>{valor.map((x) => <li key={x}>{x}</li>)}</ul>
                ) : (
                  valor
                )}
              </dd>
            </div>
          ))}
        </dl>
        <BotonReserva variante="btn-ghost" />
      </div>
    </Reveal>
  )
}

function Estudios() {
  return (
    <>
      <title>Estudios en Dallas · Bunker Agency</title>
      <PageHero vt="estudios" tag="Estudios" title="El espacio ya está." accent="Trae tu idea." image="/img/studio-gold.webp" actions={<BotonReserva />}>
        <p>
          Ven a grabar, tomar fotos, hacer un LIVE o darle forma a ese proyecto que tienes pendiente. Nuestros
          estudios en Dallas están pensados para que llegues y te pongas a crear.
        </p>
        <p>
          <a href={contacto.mapsEstudiosUrl} target="_blank" rel="noopener noreferrer">
            {contacto.direccionEstudios.join(', ')}
          </a>
        </p>
      </PageHero>

      <section className="section chapter-dark" data-chapter="dark">
        <div className="container">
          <FeatureList title="Encuentra tu espacio." items={espacios} fotos={[fotos.estudio, fotos.luces, fotos.set]} />
        </div>
      </section>

      <section className="section chapter-paper" data-chapter="paper">
        <div className="container">
          <SectionHead title="Conoce el espacio antes de llegar." />
          {escaneoEstudio && (
            <Scene3D
              component={StudioScan3D}
              fallback={null}
              className="scan-stage"
              permitirReducido
              url={escaneoEstudio}
            />
          )}
          {estudios.length > 0 ? (
            <div className="studio-sheets">
              {estudios.map((e) => <FichaEstudio key={e.nombre} estudio={e} />)}
            </div>
          ) : (
            <OpeningWindow src={fotos.estudio.src} alt={fotos.estudio.alt} caption="Estudio principal · Dallas" />
          )}
        </div>
      </section>

      <MembershipCards />

      <CtaBand title="Aquí hay espacio para lo que sigue." actions={<BotonReserva />} />

      <RelatedServices slugs={['tiktok-shop', 'content-creation']} />
    </>
  )
}

export default Estudios
