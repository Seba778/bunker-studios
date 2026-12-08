import { Link } from 'react-router-dom'
import { contactoPath, fotos } from '../data/site'
import PageHero from '../components/PageHero'
import SectionHead from '../components/SectionHead'
import FeatureList from '../components/FeatureList'
import CtaBand from '../components/CtaBand'
import RelatedServices from '../components/RelatedServices'

const producciones = [
  { titulo: 'Fotografía de producto.', texto: 'Para que cada detalle tenga su momento. Creamos imágenes para tiendas en línea, catálogos, redes sociales y campañas.' },
  { titulo: 'Fotografía de marca y lifestyle.', texto: 'Mostramos las personas, los espacios y las experiencias que hacen que tu marca se sienta real.' },
  { titulo: 'Reels, TikToks y videos cortos.', texto: 'Contenido con personalidad, ritmo y una idea clara detrás.' },
  { titulo: 'Videos de campaña.', texto: 'Desarrollamos producciones para lanzamientos, anuncios y momentos importantes de tu negocio.' },
  { titulo: 'Contenido con creadores.', texto: 'Llevamos tu producto a manos de personas que saben contar historias, con colaboraciones y derechos de uso definidos para cada proyecto.' },
  { titulo: 'Guiones y dirección creativa.', texto: 'Te ayudamos a encontrar qué decir, cómo decirlo y cómo llevarlo a cámara.' },
  { titulo: 'Edición y animación.', texto: 'Trabajamos el ritmo, el color, el sonido, los subtítulos y los detalles que completan cada pieza.' },
  { titulo: 'Contenido para e-commerce.', texto: 'Creamos fotografías y videos que ayudan a conocer tu producto, entender sus características y verlo en uso.' },
  { titulo: 'Cobertura de eventos.', texto: 'Capturamos los momentos, las personas y la energía para que lo que se vivió siga conectando después.' },
]

function ContentCreation() {
  const cta = <Link to={contactoPath('content-creation')} className="btn btn-gold">Tengo una idea</Link>

  return (
    <>
      <title>Content Creation · Bunker Agency</title>
      <PageHero vt="content-creation" tag="Content Creation" title="Eso que imaginas, vamos a crearlo." image="/img/studio-camera.webp" actions={cta}>
        <p>
          Una foto puede hacer que alguien se detenga. Un video puede despertar una idea, una emoción o las ganas
          de conocer tu marca. Nos encanta encontrar esa manera de mostrar lo que haces.
        </p>
      </PageHero>

      <section className="section chapter-dark" data-chapter="dark">
        <div className="container">
          <FeatureList title="De la idea a la última toma." items={producciones} fotos={[fotos.camara, fotos.luces, fotos.estudio, fotos.set, fotos.entrada]} />
        </div>
      </section>

      <CtaBand title="Cuéntanos esa idea que no te has sacado de la cabeza." actions={cta}>
        <p>Puedes trabajar con nosotros por proyecto o crear contenido de forma recurrente.</p>
      </CtaBand>

      <RelatedServices slugs={['influencers-collabs']} />
    </>
  )
}

export default ContentCreation
