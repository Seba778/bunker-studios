import { Link } from 'react-router-dom'
import { contactoPath, fotos, influencers } from '../data/site'
import PageHero from '../components/PageHero'
import SectionHead from '../components/SectionHead'
import FeatureList from '../components/FeatureList'
import CtaBand from '../components/CtaBand'
import RelatedServices from '../components/RelatedServices'
import Reveal from '../components/Reveal'

const opciones = [
  { titulo: 'Colaboraciones para tu marca.', texto: 'Conectamos tu negocio con influencers y creadores que tengan afinidad con tus productos, tu audiencia y lo que quieres comunicar.' },
  { titulo: 'Campañas con influencers.', texto: 'Desarrollamos el concepto, coordinamos al talento y organizamos las publicaciones para acompañar lanzamientos, promociones y momentos importantes de tu marca.' },
  { titulo: 'Contenido con personalidad.', texto: 'Creamos videos, fotografías, reseñas y demostraciones que presentan tus productos desde la voz y el estilo de cada creador.' },
  { titulo: 'Hosts para TikTok Shop.', texto: 'Te ayudamos a encontrar talento para presentar tus productos, conversar con tu audiencia y acompañar la experiencia de compra durante tus transmisiones.' },
  { titulo: 'Live Selling y Mega LIVE.', texto: 'Sumamos influencers y hosts a tus eventos de venta en vivo para mostrar tus productos, responder preguntas y darle energía a cada momento.' },
  { titulo: 'Coordinación de principio a fin.', texto: 'Nos encargamos de alinear la idea, los entregables, las fechas y los acuerdos de colaboración para que todos trabajemos hacia el mismo objetivo.' },
]

function Influencers() {
  const cta = <Link to={contactoPath('influencers-collabs')} className="btn btn-gold">Quiero crear una colaboración</Link>

  return (
    <>
      <title>Influencers & Collabs · Bunker Agency</title>
      <PageHero vt="influencers-collabs" tag="Influencers & Collabs" title="Tu marca, con personas que conectan." image="/img/studio-real.webp" actions={cta}>
        <p>
          Hay personas que tienen una forma especial de contar historias, generar confianza y hacer que su
          comunidad se interese por algo nuevo. En Bunker conectamos tu marca con ese talento para crear
          colaboraciones que se sientan naturales y tengan una intención clara.
        </p>
        <p>
          Desde contenido para tus redes hasta una campaña o un evento de venta en vivo, te ayudamos a darle
          forma y hacerlo realidad.
        </p>
      </PageHero>

      <section className="section chapter-dark" data-chapter="dark">
        <div className="container">
          <FeatureList title="¿Qué podemos crear juntos?" items={opciones} fotos={[fotos.estudio, fotos.set, fotos.camara]} />
        </div>
      </section>

      <section className="section chapter-gold" data-chapter="gold">
        <div className="container">
          <SectionHead title="Personas con las que hemos creado.">
            <p>Cada colaboración tiene su propia energía. Estas son algunas de las personas con las que hemos trabajado:</p>
          </SectionHead>
          {/* Sin fotos autorizadas todavía, los nombres van a escala de cartel; con foto, la tarjeta la muestra. */}
          <div className={influencers.some((p) => p.foto) ? 'people' : 'names'}>
            {influencers.map((p) => (
              <Reveal as="article" className="person" key={p.nombre}>
                {p.foto && (
                  <div className="person-photo">
                    <img src={p.foto} alt={p.nombre} loading="lazy" />
                  </div>
                )}
                <h3 className="person-name">{p.nombre}</h3>
                {p.colaboraciones.length > 0 && (
                  <ul className="person-list">
                    {p.colaboraciones.map((c) => <li key={c}>{c}</li>)}
                  </ul>
                )}
              </Reveal>
            ))}
          </div>
          <p className="note">La disponibilidad del talento se consulta para cada proyecto.</p>
        </div>
      </section>

      <CtaBand title="Vamos a encontrar quién puede contar tu historia." actions={cta}>
        <p>
          Cuéntanos qué vendes, qué estás preparando y a quién quieres llegar. Nosotros te ayudamos a darle forma
          a la colaboración.
        </p>
      </CtaBand>

      <RelatedServices slugs={['content-creation', 'tiktok-shop']} />
    </>
  )
}

export default Influencers
