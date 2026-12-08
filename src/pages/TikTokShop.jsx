import { Link } from 'react-router-dom'
import { contactoPath, fotos } from '../data/site'
import OpeningWindow from '../components/OpeningWindow'
import PageHero from '../components/PageHero'
import SectionHead from '../components/SectionHead'
import StepsPhone from '../components/StepsPhone'
import CtaBand from '../components/CtaBand'
import RelatedServices from '../components/RelatedServices'

const etapas = [
  { titulo: 'Abrimos tu tienda contigo.', texto: 'Te acompañamos con la documentación, el registro, la configuración inicial y el proceso de aprobación.' },
  { titulo: 'Preparamos tus productos.', texto: 'Organizamos y cargamos tu catálogo con fotografías, descripciones, precios y variantes, según el alcance contratado.' },
  { titulo: 'Te apoyamos con las aprobaciones.', texto: 'Te orientamos con la documentación para marca y categoría. Las aprobaciones corresponden a TikTok.' },
  { titulo: 'Entrenamos a tu equipo.', texto: 'Te enseñamos a moverte en Seller Center, administrar pedidos y conocer las herramientas que necesitas para operar.' },
  { titulo: 'Preparamos a tus hosts.', texto: 'Trabajamos la presentación de productos, la dinámica de venta, el uso de la consola y las buenas prácticas durante las transmisiones.' },
  { titulo: 'Creamos contenido para tu tienda.', texto: 'Producimos videos que muestran tu producto, responden preguntas y ayudan a que más personas lo descubran.' },
  { titulo: 'Conectamos con creadores.', texto: 'Buscamos y coordinamos colaboraciones que tengan sentido para tu marca y sus productos.' },
  { titulo: 'Producimos tus LIVE.', texto: 'Coordinamos la preparación técnica, los productos y la dinámica de la transmisión para que tu equipo pueda concentrarse en conectar con la audiencia.' },
  { titulo: 'Creamos tu Mega LIVE.', texto: 'Planeamos un evento especial de venta, desde el concepto y la promoción hasta la producción y operación en vivo.' },
  { titulo: 'Impulsamos tus campañas.', texto: 'Administramos publicidad para apoyar tus objetivos comerciales, con presupuesto y alcance definidos.' },
  { titulo: 'Acompañamos tu operación.', texto: 'Revisamos resultados, identificamos oportunidades y te apoyamos con incidencias y procesos de apelación. Las resoluciones dependen de la plataforma.' },
]

function TikTokShop() {
  const ctas = (
    <>
      <Link to={`${contactoPath('tiktok-shop')}&tema=tienda`} className="btn btn-gold">Quiero abrir mi tienda</Link>
      <Link to={`${contactoPath('tiktok-shop')}&tema=live`} className="btn btn-ghost">Vamos a crear un LIVE</Link>
    </>
  )

  return (
    <>
      <title>TikTok Shop Agency Partner · Bunker Agency</title>
      <PageHero vt="tiktok-shop" tag="TikTok Shop" frase="TikTok Shop Agency Partner." title="Tu producto merece que lo descubran." image="/img/studio-gold.webp" actions={ctas}>
        <p>
          Hay algo especial en ver a alguien conocer tu producto, hacer una pregunta y emocionarse por recibirlo.
          Te ayudamos a construir esa experiencia en TikTok Shop, desde los primeros pasos de tu tienda hasta la
          producción de tus LIVE.
        </p>
      </PageHero>

      <section className="section chapter-dark" data-chapter="dark">
        <div className="container">
          <SectionHead title="Vamos contigo en cada etapa." />
          <StepsPhone etapas={etapas} />
        </div>
      </section>

      <OpeningWindow src={fotos.set.src} alt={fotos.set.alt} caption="Set para transmisiones en vivo · Downtown Dallas" />

      <CtaBand title="Tu siguiente etapa puede empezar con una conversación." actions={ctas} />

      <RelatedServices slugs={['influencers-collabs', 'estudios']} />
    </>
  )
}

export default TikTokShop
