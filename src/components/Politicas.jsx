import { motion as Motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import '../styles/Politicas.css'
import { fadeUp, staggerContainer, staggerItem, viewportOptions } from '../utils/animations'

function Politicas() {
  return (
    <section className="pol" id="politicas">

      <div className="pol-bg">
        <div className="pol-bg-glow" />
        <div className="pol-bg-noise" />
      </div>

      <div className="pol-frame">
        <span className="polf polf-tl" /><span className="polf polf-tr" />
        <span className="polf polf-bl" /><span className="polf polf-br" />
      </div>

      <Motion.div
        className="pol-logo-wrap"
        initial={{ opacity: 0, x: 20 }}
        whileInView={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8 }}
        viewport={viewportOptions}
      >
        <p className="pol-logo">Bunker</p>
        <p className="pol-logo-sub">AGENCY · STUDIO · GROWTH PARTNER</p>
      </Motion.div>

      <div className="pol-inner">

        <Motion.div
          className="pol-header"
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOptions}
        >
          <span className="pol-tag">TRANSPARENCIA TOTAL</span>
          <h2 className="pol-titulo-main">LO QUE NECESITAS<br />SABER</h2>
          <p className="pol-intro-main">
            Operamos con total transparencia. Tu informacion y estrategia son tratadas con estricta confidencialidad.
          </p>
        </Motion.div>

        <div className="pol-grid">

          <Motion.div
            className="pol-col"
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOptions}
          >
            <Motion.h3 className="pol-col-titulo" variants={fadeUp}>
              POLITICAS DE PRIVACIDAD
            </Motion.h3>

            <Motion.ol className="pol-lista" variants={staggerContainer}>
              <Motion.li variants={staggerItem}>
                <span className="pol-lista-label">Uso de informacion</span>
                <span className="pol-lista-texto">
                  Los datos de tu marca se usan unicamente para operar el servicio. Nunca se venden ni comparten con terceros.
                </span>
              </Motion.li>
              <Motion.li variants={staggerItem}>
                <span className="pol-lista-label">Confidencialidad</span>
                <span className="pol-lista-texto">
                  Tu estrategia, guiones y resultados son 100% confidenciales. No se comparte informacion con otras marcas.
                </span>
              </Motion.li>
              <Motion.li variants={staggerItem}>
                <span className="pol-lista-label">Contenido grabado</span>
                <span className="pol-lista-texto">
                  Todo el contenido producido en Bunker es de tu propiedad exclusiva.
                </span>
              </Motion.li>
              <Motion.li variants={staggerItem}>
                <span className="pol-lista-label">Seguridad de datos</span>
                <span className="pol-lista-texto">
                  El acceso a datos internos esta restringido al equipo necesario para brindar el servicio.
                </span>
              </Motion.li>
            </Motion.ol>
          </Motion.div>

          <div className="pol-divider" />

          <Motion.div
            className="pol-col"
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOptions}
          >
            <Motion.h3 className="pol-col-titulo pol-col-titulo-white" variants={fadeUp}>
              DISCLAIMER LEGAL
            </Motion.h3>

            <Motion.p className="pol-texto" variants={fadeUp}>
              Bunker provee infraestructura profesional de live selling, soporte tecnico y asesoria estrategica.
              <strong> No garantizamos resultados especificos en ventas</strong> — los resultados dependen del producto, estrategia y ejecucion del cliente.
            </Motion.p>

            <Motion.p className="pol-responsable" variants={fadeUp}>
              Como cliente, sos responsable de:
            </Motion.p>

            <Motion.ul className="pol-bullets" variants={staggerContainer}>
              <Motion.li variants={staggerItem}>
                <strong>Cumplir con las politicas de TikTok y TikTok Shop</strong> — suspensiones por incumplimiento son responsabilidad del cliente.
              </Motion.li>
              <Motion.li variants={staggerItem}>
                Garantizar la <strong>legalidad de todos los productos</strong> segun regulaciones de FDA y FTC en USA.
              </Motion.li>
              <Motion.li variants={staggerItem}>
                El manejo de <strong>inventario, logistica y fulfillment</strong> de los pedidos generados en vivo.
              </Motion.li>
              <Motion.li variants={staggerItem}>
                Mantener los pagos al dia para conservar el acceso continuo al estudio.
              </Motion.li>
            </Motion.ul>

            <Motion.div className="pol-sello" variants={fadeUp}>
              <img
                src="/img/sellos-bunker.webp"
                loading="lazy"
                alt="Bunker — Controlled Spaces. Real Results."
                className="pol-sello-img"
              />
            </Motion.div>

          </Motion.div>

        </div>

        <Motion.div
          className="pol-cierre"
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOptions}
        >
          <div className="pol-cierre-line" />
          <p className="pol-cierre-texto">
            "Empieza en Silver, crece en Gold y en Diamond<br />
            convertis tu marca en una maquina de ventas en TikTok Live."
          </p>
          <Link to="/contacto?servicio=estudios" className="pol-cierre-cta">
            RESERVAR MI LUGAR AHORA
          </Link>
        </Motion.div>

      </div>
    </section>
  )
}

export default Politicas