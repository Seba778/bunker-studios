import SectionHead from './SectionHead'
import ServiceIndex from './ServiceIndex'

// Conecta páginas relacionadas (p. ej. TikTok Shop con Influencers & Collabs y Estudios),
// con el mismo índice de la Home: nombres grandes y la foto al apuntar.
function RelatedServices({ slugs, title = 'También te puede interesar.' }) {
  return (
    <section className="section chapter-dark" data-chapter="dark">
      <div className="container">
        <SectionHead title={title} />
        <ServiceIndex slugs={slugs} />
      </div>
    </section>
  )
}

export default RelatedServices
