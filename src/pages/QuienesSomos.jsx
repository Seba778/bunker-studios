import { Link } from 'react-router-dom'
import { equipo, contacto, fotos } from '../data/site'
import PageHero from '../components/PageHero'
import SectionHead from '../components/SectionHead'
import FeatureList from '../components/FeatureList'
import Reveal from '../components/Reveal'
import Shutter from '../components/Shutter'
import InkFill from '../components/InkFill'

const pasos = [
  { titulo: 'Te escuchamos.', texto: 'Conocemos tu negocio, tus retos y lo que quieres lograr.' },
  { titulo: 'Le damos forma.', texto: 'Convertimos tus objetivos en una estrategia y un plan de trabajo.' },
  { titulo: 'Lo hacemos realidad.', texto: 'Creamos, producimos y ponemos todo en marcha.' },
  { titulo: 'Seguimos aprendiendo.', texto: 'Revisamos resultados y ajustamos lo que viene.' },
]

function QuienesSomos() {
  return (
    <>
      <title>Quiénes somos · Bunker Agency</title>
      <PageHero
        tag="Quiénes somos"
        title="Nos gusta crear."
        accent="Nos mueve verte crecer."
        image="/img/studio-real.webp"
      >
        <p>
          Somos un equipo de creativos, estrategas y productores que se involucra con lo que haces.
          Preguntamos, proponemos y nos ponemos a trabajar contigo.
        </p>
        <p>
          Desde una primera idea hasta una producción completa, reunimos talento, experiencia y un espacio
          donde las cosas suceden.
        </p>
      </PageHero>

      <section className="section chapter-dark" data-chapter="dark">
        <div className="container split">
          <div>
            <SectionHead title="Tu historia también nos importa." />
            <InkFill
              className="statement"
              text="Queremos entender cómo empezaste, qué hace especial a tu marca y hacia dónde quieres llevarla. De ahí nacen las ideas y el trabajo que hacemos contigo."
            />
          </div>
          <Shutter className="split-media" src="/img/studio-camera.webp" alt="Producción en el estudio de Bunker" />
        </div>
      </section>

      <section className="section chapter-paper" data-chapter="paper">
        <div className="container">
          <FeatureList title="Así trabajamos contigo." items={pasos} fotos={[fotos.estudio, fotos.camara]} />
        </div>
      </section>

      {equipo.length > 0 && (
        <section className="section chapter-dark" data-chapter="dark">
          <div className="container">
            <SectionHead title="Conoce a las personas detrás de Bunker." />
            <div className="people">
              {equipo.map((p) => (
                <Reveal as="article" className="person" key={p.nombre}>
                  <div className="person-photo">
                    {p.foto ? <img src={p.foto} alt={p.nombre} loading="lazy" /> : <span aria-hidden="true">{p.nombre[0]}</span>}
                  </div>
                  <h3 className="person-name">{p.nombre}</h3>
                  {p.rol && <p className="person-role">{p.rol}</p>}
                  {p.bio && <p className="person-bio">{p.bio}</p>}
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="section chapter-dark" data-chapter="dark">
        <div className="container split">
          <Shutter className="split-media wide" src={fotos.dallas.src} alt={fotos.dallas.alt} />
          <div>
            <SectionHead title="Nuestra casa está en Dallas.">
              <p>
                Un lugar para reunirnos, compartir ideas, producir y trabajar en lo que sigue para tu marca.
              </p>
            </SectionHead>
            <address className="address">
              <span className="address-label">Oficina central</span>
              {contacto.direccion.map((linea) => (
                <span key={linea}>{linea}</span>
              ))}
            </address>
            <address className="address">
              <span className="address-label">Estudios</span>
              <a href={contacto.mapsEstudiosUrl} target="_blank" rel="noopener noreferrer">
                {contacto.direccionEstudios.map((linea) => (
                  <span key={linea}>{linea}</span>
                ))}
              </a>
            </address>
            <div className="btn-row">
              <Link to="/contacto" className="btn btn-gold">Hablemos de tu proyecto</Link>
              <a href={contacto.mapsUrl} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">
                Cómo llegar a la oficina
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

export default QuienesSomos
