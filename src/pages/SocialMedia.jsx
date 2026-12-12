import { Link } from 'react-router-dom'
import { motion as Motion } from 'framer-motion'
import { contactoPath, fotosSocial } from '../data/site'
import { listGroup, listItem, revealViewport } from '../utils/animations'
import PageHero from '../components/PageHero'
import SectionHead from '../components/SectionHead'
import FeatureList from '../components/FeatureList'
import CtaBand from '../components/CtaBand'

const servicios = [
  { titulo: 'Encontramos tu voz.', texto: 'Conocemos tu marca, tu audiencia y tus objetivos para definir qué contar y cómo hacerlo.' },
  { titulo: 'Planeamos tu contenido.', texto: 'Convertimos ideas, novedades, promociones y fechas importantes en un calendario con intención.' },
  { titulo: 'Diseñamos y escribimos.', texto: 'Creamos publicaciones, carruseles, historias y textos que reflejan la personalidad de tu marca.' },
  { titulo: 'Gestionamos tus redes.', texto: 'Organizamos, programamos y publicamos el contenido en las plataformas que trabajemos contigo.' },
  { titulo: 'Acompañamos a tu comunidad.', texto: 'Atendemos comentarios y mensajes dentro de los horarios y alcances acordados, cuidando la voz de tu negocio.' },
  { titulo: 'Impulsamos tus campañas.', texto: 'Creamos y administramos anuncios para acercarte a las personas que quieres alcanzar. La inversión publicitaria se cotiza por separado.' },
  { titulo: 'Aprendemos de los resultados.', texto: 'Revisamos qué conecta, cómo responde tu audiencia y qué podemos mejorar.' },
]

function SocialMedia() {
  const cta = <Link to={contactoPath('social-media')} className="btn btn-gold">Démosle vida a tus redes</Link>

  return (
    <>
      <title>Social Media · Bunker Agency</title>
      <PageHero vt="social-media" tag="Social Media" title="Tu marca tiene mucho que contar." image={fotosSocial[0].src} actions={cta}>
        <p>
          Le damos forma a todo eso que quieres compartir para que tus redes se sientan como tú y le den a la
          gente una razón para quedarse.
        </p>
      </PageHero>

      <section className="section chapter-dark" data-chapter="dark">
        <div className="container">
          <FeatureList title="¿Qué hacemos contigo?" items={servicios} fotos={[fotosSocial[1]]} />
        </div>
      </section>

      <section className="board-section" data-chapter="dark">
        <SectionHead title="Contenido que da ganas de quedarse." />
        <Motion.ul className="shots" variants={listGroup} initial="hidden" whileInView="visible" viewport={revealViewport}>
          {fotosSocial.slice(2).map((f) => (
            <Motion.li className="tile shot" key={f.src} variants={listItem}>
              <img src={f.src} alt={f.alt} loading="lazy" />
            </Motion.li>
          ))}
        </Motion.ul>
      </section>

      <CtaBand title="Hagamos que tus redes se sientan como tu marca." actions={cta} />
    </>
  )
}

export default SocialMedia
