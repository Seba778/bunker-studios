import { Link } from 'react-router-dom'
import { capturasVip, contactoPath } from '../data/site'
import PageHero from '../components/PageHero'
import SectionHead from '../components/SectionHead'
import FeatureList from '../components/FeatureList'
import CtaBand from '../components/CtaBand'
import Reveal from '../components/Reveal'

const funciones = [
  { titulo: 'Todas tus conversaciones, en un solo lugar.', texto: 'Reúne llamadas, SMS y mensajes de tus plataformas conectadas, sin tener que saltar de una aplicación a otra.' },
  { titulo: 'Tus vendedores con el contexto completo.', texto: 'Tu equipo puede consultar los leads, revisar conversaciones y conocer el historial de cada cliente para continuar la atención.' },
  { titulo: 'Cada oportunidad con seguimiento.', texto: 'Organiza tus prospectos, asigna responsables y conoce en qué etapa se encuentra cada conversación y cuál es el siguiente paso.' },
  { titulo: 'Tu operación en tiempo real.', texto: 'Monitorea la actividad de tu equipo y escucha las llamadas de tus vendedores para conocer cómo atienden e identificar oportunidades de mejora.' },
  { titulo: 'El trabajo de tu equipo, a la vista.', texto: 'Revisa cuántas llamadas hizo cada vendedor, cuántos mensajes envió y qué seguimiento está dando a sus clientes.' },
  { titulo: 'Resultados que puedes entender.', texto: 'Analiza qué está generando cada vendedor y dónde necesita apoyo tu equipo para avanzar.' },
]

function BunkerVip() {
  const cta = (
    <Link to={`${contactoPath('bunker-vip')}&tema=demo`} className="btn btn-gold">Quiero conocer Bunker VIP</Link>
  )

  return (
    <>
      <title>Bunker VIP · CRM para tu equipo de ventas</title>
      <PageHero vt="bunker-vip" tag="Bunker VIP" title="Detrás de cada mensaje, hay una oportunidad." image="/img/hero-bg.webp" actions={cta}>
        <p>
          Alguien pregunta por tu producto, te escribe por redes o llama para conocer más. Bunker VIP te ayuda a
          darle seguimiento a esa conversación y acompañarla hasta la venta.
        </p>
        <p>
          Creamos un CRM especializado para el área de ventas de tu empresa, donde tus vendedores encuentran todo
          lo que necesitan en un solo lugar y tú puedes ver lo que está pasando en tiempo real.
        </p>
      </PageHero>

      <section className="section chapter-dark" data-chapter="dark">
        <div className="container">
          <FeatureList title="Todo conectado. Tu equipo en acción. Tú al tanto." items={funciones} fotos={[]} />
        </div>
      </section>

      {capturasVip.length > 0 && (
        <section className="section chapter-paper" data-chapter="paper">
          <div className="container">
            <Reveal className="shots">
              {capturasVip.map((c) => (
                <figure key={c.src}>
                  <img src={c.src} alt={c.alt} loading="lazy" />
                  {c.alt && <figcaption>{c.alt}</figcaption>}
                </figure>
              ))}
            </Reveal>
          </div>
        </section>
      )}

      <section className="section chapter-gold" data-chapter="gold">
        <div className="container">
          <SectionHead title="Más claridad para ti." center>
            <p>
              <strong>Más herramientas para tu equipo.</strong>
            </p>
            <p>
              Bunker VIP reúne las conversaciones y la actividad comercial de tu negocio para que puedas acompañar a
              tus vendedores y tomar decisiones con información a la mano.
            </p>
          </SectionHead>
        </div>
      </section>

      <CtaBand title="Hagamos que cada oportunidad cuente." actions={cta}>
        <p>Tú has trabajado para atraer clientes.</p>
      </CtaBand>
    </>
  )
}

export default BunkerVip
