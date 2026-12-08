import { Link } from 'react-router-dom'
import { contactoPath, fotos, programasAcademy } from '../data/site'
import PageHero from '../components/PageHero'
import SectionHead from '../components/SectionHead'
import FeatureList from '../components/FeatureList'
import Reveal from '../components/Reveal'

const formatos = ['Talleres presenciales', 'Sesiones privadas', 'Capacitaciones para empresas']

// Cada programa lleva a su página (url) o al formulario de interés con el programa indicado.
const programas = programasAcademy
  .filter((p) => p.confirmado)
  .map((p) => ({
    titulo: p.titulo,
    texto: p.texto,
    extra: (
      <div className="row-foot">
        {p.fecha && <span className="row-date">{p.fecha}</span>}
        {p.url ? (
          <a href={p.url} className="row-link">Ver programa <span aria-hidden="true">→</span></a>
        ) : (
          <Link to={`${contactoPath('academy')}&programa=${encodeURIComponent(p.titulo)}`} className="row-link">
            Me interesa <span aria-hidden="true">→</span>
          </Link>
        )}
      </div>
    ),
  }))

function Academy() {
  const cta = <Link to={contactoPath('academy')} className="btn btn-gold">Quiero aprender</Link>

  return (
    <>
      <title>Academy · Bunker Agency</title>
      <PageHero vt="academy" tag="Academy" title="Tú traes las ganas." accent="Aquí aprendemos haciendo." image="/img/studio-camera.webp" actions={cta}>
        <p>
          Queremos que entiendas las herramientas, te animes a probar y salgas con algo que puedas poner en
          práctica en tu negocio.
        </p>
      </PageHero>

      {programas.length > 0 && (
        <section className="section chapter-dark" data-chapter="dark">
          <div className="container">
            <FeatureList
              title="Aprende con nosotros."
              items={programas}
              fotos={[fotos.camara, fotos.set, fotos.estudio, fotos.luces]}
            />
          </div>
        </section>
      )}

      <section className="section chapter-paper" data-chapter="paper">
        <div className="container">
          <SectionHead title="Un espacio para preguntar, practicar y crecer." />
          <Reveal as="ul" className="chips">
            {formatos.map((f) => <li key={f} className="chip">{f}</li>)}
          </Reveal>
          <div className="btn-row">{cta}</div>
        </div>
      </section>
    </>
  )
}

export default Academy
