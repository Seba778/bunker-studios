import { useSearchParams } from 'react-router-dom'
import { motion as Motion } from 'framer-motion'
import { contacto, fotos, opcionesServicio, programasAcademy } from '../data/site'
import { headGroup, leadRise, lineRise } from '../utils/animations'
import ContactForm from '../components/ContactForm'
import Reveal from '../components/Reveal'
import Shutter from '../components/Shutter'

// Mensajes iniciales según el botón desde el que llega la persona (?tema=...).
const temas = {
  tienda: 'Quiero abrir mi tienda en TikTok Shop.',
  live: 'Quiero crear un LIVE.',
  reserva: 'Quiero consultar la disponibilidad de los estudios.',
  demo: 'Me gustaría solicitar una demostración de Bunker VIP.',
}

// El lugar donde te esperamos: una tira con el estudio y la entrada.
const tira = [fotos.entrada, fotos.estudio, fotos.set, fotos.camara]

function Contacto() {
  const [params] = useSearchParams()

  const servicioParam = params.get('servicio')
  const servicio = opcionesServicio.some((o) => o.value === servicioParam) ? servicioParam : ''
  const tema = params.get('tema')
  const programa = programasAcademy.find((p) => p.titulo === params.get('programa'))
  const mensaje = programa
    ? `Me interesa el programa: ${programa.titulo}.`
    : tema && Object.hasOwn(temas, tema)
      ? temas[tema]
      : ''

  return (
    <>
      <title>Contacto · Bunker Agency</title>
      <section className="section page-top chapter-dark" data-chapter="dark">
        <div className="container contact-layout">
          <Motion.div className="contact-intro" variants={headGroup} initial="hidden" animate="visible">
            <h1 className="section-title">
              <span className="line-mask">
                <Motion.span className="line-inner" variants={lineRise}>Cuéntanos qué tienes en mente.</Motion.span>
              </span>
            </h1>
            <Motion.p className="section-lead" variants={leadRise}>
              Queremos conocer tu negocio, escuchar tu idea y encontrar juntos el siguiente paso.
            </Motion.p>
            <Motion.ul className="contact-info" variants={leadRise}>
              <li>
                <a href={`https://wa.me/${contacto.whatsapp}`} target="_blank" rel="noopener noreferrer">
                  WhatsApp {contacto.telefonoVisible}
                </a>
              </li>
              <li>
                <a href={`mailto:${contacto.email}`}>{contacto.email}</a>
              </li>
              <li>
                <a href={contacto.mapsUrl} target="_blank" rel="noopener noreferrer">
                  Oficina central: {contacto.direccion.join(', ')}
                </a>
              </li>
              <li>
                <a href={contacto.mapsEstudiosUrl} target="_blank" rel="noopener noreferrer">
                  Estudios: {contacto.direccionEstudios.join(', ')}
                </a>
              </li>
            </Motion.ul>
          </Motion.div>

          <Reveal className="contact-form-wrap">
            {/* key: si cambia el servicio en la URL, el formulario se reinicia con la nueva selección */}
            <ContactForm key={params.toString()} servicioInicial={servicio} mensajeInicial={mensaje} />
          </Reveal>
        </div>

        <div className="container contact-strip" aria-label="Nuestros estudios en Dallas">
          {tira.map((f) => (
            <Shutter key={f.src} className="contact-strip-photo" src={f.src} alt={f.alt} />
          ))}
        </div>
      </section>
    </>
  )
}

export default Contacto
