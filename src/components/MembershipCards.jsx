import { motion as Motion } from 'framer-motion'
import '../styles/MembershipCards.css'
import MembershipDeckSection from './MembershipDeckSection'
import SectionHead from './SectionHead'
import { headGroup, leadRise, lineRise, listGroup, listItem, revealViewport } from '../utils/animations'

// Membresías Silver, Gold y Diamond. Cada plan es un capítulo de color:
// Silver sobre papel, Gold sobre dorado, Diamond sobre negro.
const capitulo = { silver: 'paper', gold: 'gold', diamond: 'dark' }

const planUrls = {
  silver: 'https://bunkercreativeagency.com?msopen=/member/plans/hvtojbydjb',
  gold: 'https://bunkercreativeagency.com?msopen=/member/plans/rxjeeiddai',
  diamond: 'https://bunkercreativeagency.com?msopen=/member/plans/k7h8splcq2',
}

function Lista({ titulo, items }) {
  return (
    <div className="plan-block">
      <h4 className="plan-block-title">{titulo}</h4>
      <Motion.ul className="plan-list" variants={listGroup} initial="hidden" whileInView="visible" viewport={revealViewport}>
        {items.map((item) => {
          const texto = typeof item === 'string' ? item : item.texto
          return (
            <Motion.li key={texto} variants={listItem} className={item.bold ? 'is-strong' : undefined}>
              {texto}
            </Motion.li>
          )
        })}
      </Motion.ul>
    </div>
  )
}

function PlanCard({ plan }) {
  const tinta = capitulo[plan.tipo]
  return (
    <section className={`plan chapter-${tinta}`} id={plan.tipo} data-chapter={tinta}>
      <div className="container plan-grid">
        <Motion.div className="plan-main" variants={headGroup} initial="hidden" whileInView="visible" viewport={revealViewport}>
          <h3 className="plan-name">
            <span className="line-mask">
              <Motion.span className="line-inner" variants={lineRise}>{plan.nombre}</Motion.span>
            </span>
          </h3>
          <Motion.p className="plan-sub" variants={leadRise}>{plan.subtitulo}</Motion.p>
          <Motion.p className="plan-price" variants={leadRise}>
            <span className="plan-price-num">{plan.precio}</span> <span className="plan-price-per">{plan.periodo}</span>
          </Motion.p>
          <Motion.p className="plan-terms" variants={leadRise}>Compromiso mínimo 3 meses · Pago mensual adelantado</Motion.p>
          <Motion.div className="btn-row" variants={leadRise}>
            <a href={planUrls[plan.tipo]} target="_blank" rel="noopener noreferrer" className="btn btn-gold">
              Solicitar este plan
            </a>
          </Motion.div>
          <Motion.dl className="plan-figures" variants={leadRise}>
            <div>
              <dt>Horas al mes</dt>
              <dd>{plan.horas}</dd>
            </div>
            <div>
              <dt>Micrófono{plan.mics !== '1' ? 's' : ''}</dt>
              <dd>{plan.mics}</dd>
            </div>
            <div>
              <dt>Soporte</dt>
              <dd>{plan.soporte}</dd>
            </div>
          </Motion.dl>
        </Motion.div>

        <div className="plan-detail">
          <p className="plan-desc">{plan.descripcion}</p>
          <Lista titulo="Incluye" items={plan.incluye} />
          {plan.backdrop && <Lista titulo="Backdrop personalizado" items={plan.backdrop} />}
          {plan.bonus && <Lista titulo="Bonus" items={plan.bonus} />}
          <div className="plan-block">
            <h4 className="plan-block-title">Ideal para</h4>
            <p>{plan.paraQuien}</p>
          </div>
        </div>
      </div>
    </section>
  )
}

const planes = [
  {
    nivel: 'BUNKER',
    nombre: 'SILVER ACCESS',
    subtitulo: 'Empieza a vender en TikTok Live como un profesional',
    descripcion: 'El punto de entrada perfecto para marcas y emprendedores que quieren dejar atrás los lives caseros y dar el salto a un entorno profesional. Ideal para validar tu producto y tu presencia en TikTok Live sin una inversión enorme.',
    precio: '$699',
    periodo: 'USD / mes',
    paraQuien: 'Emprendedores que están comenzando en TikTok Live, marcas nuevas que quieren validar su producto en el mercado hispano de USA, o creadores que necesitan mejorar su producción para crecer más rápido.',
    tipo: 'silver',
    horas: '8',
    mics: '1',
    soporte: 'Básico',
    incluye: [
      { texto: '8 horas mensuales de estudio profesional' },
      { texto: 'Setup plug & play — llegás y transmitís' },
      { texto: 'Backdrops estándar de la línea Búnker' },
      { texto: 'Iluminación profesional incluida' },
      { texto: '1 micrófono de calidad broadcast' },
      { texto: 'Soporte técnico al inicio de cada live', bold: true },
    ],
    bonus: null,
    backdrop: null,
  },
  {
    nivel: 'BUNKER',
    nombre: 'GOLD PERFORMANCE',
    subtitulo: 'Escala tus ventas con estructura, soporte y estrategia',
    descripcion: 'Para marcas que ya probaron TikTok Live y quieren llevarlo al siguiente nivel. Con más horas, mayor flexibilidad y soporte durante toda la transmisión, este plan está diseñado para crecer de manera consistente y profesional.',
    precio: '$1.499',
    periodo: 'USD / mes',
    paraQuien: 'Marcas activas que ya generan ventas en TikTok Live y necesitan más horas, mejor producción y asesoría para optimizar su estrategia. También para negocios que quieren escalar a múltiples lives semanales.',
    tipo: 'gold',
    horas: '20',
    mics: '2',
    soporte: 'Full live',
    incluye: [
      { texto: '20 horas mensuales — hasta 5 lives por semana' },
      { texto: 'Prioridad en agenda y horarios prime de TikTok' },
      { texto: 'Setup adaptable según el producto de cada sesión' },
      { texto: 'Backdrops variados que refuerzan tu marca' },
      { texto: 'Iluminación ajustable por tipo de producto' },
      { texto: '2 micrófonos — ideal para lives con invitados', bold: true },
      { texto: 'Soporte técnico completo durante la transmisión' },
      { texto: 'Asistencia básica de producción en cada sesión' },
    ],
    bonus: ['1 sesión mensual de asesoría estratégica en live selling — estructura de guión, hooks de ventas y análisis de métricas.'],
    backdrop: null,
  },
  {
    nivel: 'BUNKER',
    nombre: 'DIAMOND AUTHORITY',
    subtitulo: 'La infraestructura completa para dominar TikTok Live',
    descripcion: 'El plan más completo de Bunker. Para marcas que entienden que TikTok Live es un canal de ventas serio y quieren tratarlo como tal. Producción broadcast completa, backdrop personalizado con tu identidad de marca y acceso prioritario total al estudio.',
    precio: '$2.999',
    periodo: 'USD / mes',
    paraQuien: 'Marcas consolidadas que quieren hacer de TikTok Live su canal de ventas principal. Empresas con líneas de productos diversas, equipos de ventas y la visión de posicionarse como referentes en su categoría en el mercado hispano de USA.',
    tipo: 'diamond',
    horas: '40',
    mics: '2-3',
    soporte: '24/7',
    incluye: [
      { texto: '40 horas mensuales — casi lives diarios' },
      { texto: 'Acceso prioritario total al estudio' },
      { texto: 'Producción completa — camarógrafos, técnicos, dirección' },
      { texto: 'Dirección de live: estructura de guión, hooks y timing de ofertas' },
      { texto: 'Setup multicámara para transmisiones de alto impacto', bold: true },
      { texto: '2-3 micrófonos según formato del live' },
      { texto: 'Soporte técnico full — antes, durante y después' },
    ],
    backdrop: ['Backdrop con colores de tu marca', 'Logo integrado en escena', 'Estética visual premium y exclusiva para tu marca'],
    bonus: ['2 sesiones mensuales de asesoría estratégica: análisis de performance, optimización de guiones y estrategia de crecimiento en TikTok Shop.'],
  },
]

function MembershipCards() {
  return (
    <div className="membership" id="membership">
      <section className="section chapter-dark membership-intro" data-chapter="dark">
        <div className="container">
          <SectionHead title="Tres niveles. Un solo objetivo: vender más.">
            <p>
              Cada plan incluye acceso a infraestructura profesional de live selling en Estados Unidos, operada en
              español para el mercado hispano. Todos los planes requieren un compromiso mínimo de 3 meses.
            </p>
          </SectionHead>
        </div>
        <MembershipDeckSection />
      </section>

      {planes.map((plan) => (
        <PlanCard key={plan.nombre} plan={plan} />
      ))}
    </div>
  )
}

export default MembershipCards
