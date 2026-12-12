import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion as Motion } from 'framer-motion'
import { leadRise, listGroup, listItem, revealViewport } from '../utils/animations'
import { clientes, testimonios, proyectos, fotos } from '../data/site'
import { prefiereReducido } from '../utils/motionPref'
import BoardHero from '../components/BoardHero'
import Marquee from '../components/Marquee'
import SectionHead from '../components/SectionHead'
import ServiceIndex from '../components/ServiceIndex'
import CtaBand from '../components/CtaBand'
import Reveal from '../components/Reveal'

// El video solo se carga en pantallas grandes y con el movimiento completo.
const usarVideo = () => window.matchMedia('(min-width: 768px)').matches && !prefiereReducido()

// Cuatro columnas cortas bajo la frase de entrada (todo del documento de contenido).
const columnas = [
  { titulo: 'Dallas.', texto: 'Oficina central en 1700 Pacific Ave, Suite 1870 (Downtown) y estudios en 11117 Harry Hines Blvd, Suite 140.' },
  { titulo: 'Siete servicios.', texto: 'Social Media, Content Creation, Influencers & Collabs, TikTok Shop, Estudios, Academy y Bunker VIP.' },
  { titulo: 'Membresías.', texto: 'Silver, Gold y Diamond, para quienes necesitan un espacio de forma recurrente.' },
  { titulo: 'TikTok Shop.', texto: 'Agency Partner: de tu primera tienda a tu próximo gran LIVE.' },
]

// "Una imagen repartida en mosaicos": la foto del estudio atraviesa 24 mosaicos;
// cinco de ellos, nunca contiguos, son de color y llevan título, datos y la acción.
const COLS = 6
const ROWS = 4
const especiales = {
  0: { tipo: 'titulo', texto: 'Aquí es donde sucede.' },
  8: { tipo: 'dato', texto: 'Oficina en Downtown' },
  13: { tipo: 'dato', texto: 'Estudios en Harry Hines' },
  16: { tipo: 'dato', texto: 'LIVE, foto y video' },
  23: { tipo: 'accion', texto: 'Conoce nuestros estudios' },
}

function Mosaico({ imagen }) {
  const celdas = Array.from({ length: COLS * ROWS }, (_, i) => i)
  return (
    <Motion.div className="mosaic" variants={listGroup} initial="hidden" whileInView="visible" viewport={revealViewport}>
      {celdas.map((i) => {
        const e = especiales[i]
        const col = i % COLS
        const fila = Math.floor(i / COLS)
        if (e?.tipo === 'accion') {
          return (
            <Motion.div key={i} variants={listItem}>
              <Link to="/estudios" className="mosaic-cell mosaic-action" viewTransition>
                {e.texto} <span aria-hidden="true">→</span>
              </Link>
            </Motion.div>
          )
        }
        if (e) {
          const Tag = e.tipo === 'titulo' ? 'h2' : 'p'
          return (
            <Motion.div key={i} variants={listItem} className={`mosaic-cell mosaic-${e.tipo}`}>
              <Tag>{e.texto}</Tag>
            </Motion.div>
          )
        }
        return (
          <Motion.div
            key={i}
            variants={listItem}
            className="mosaic-cell"
            style={{
              backgroundImage: `url(${imagen})`,
              backgroundPosition: `${(col / (COLS - 1)) * 100}% ${(fila / (ROWS - 1)) * 100}%`,
            }}
            aria-hidden="true"
          />
        )
      })}
    </Motion.div>
  )
}

function Home() {
  const [video] = useState(usarVideo)

  return (
    <>
      <title>Bunker Agency · Social Media, contenido, TikTok Shop y estudios en Dallas</title>

      <BoardHero
        imagen={fotos.estudio.src}
        video={video ? '/kirk-video.mp4' : undefined}
        lateral={fotos.camara.src}
        frase="Tú tienes una visión. Vamos a darle vida."
      />

      <Marquee texto="Tú tienes una visión. Vamos a darle vida." />

      <section className="board-section" data-chapter="dark">
        <Motion.p className="lead-line" variants={leadRise} initial="hidden" whileInView="visible" viewport={revealViewport}>
          Sabemos todo lo que hay detrás de tu negocio: las ideas, los desvelos y las ganas de verlo crecer. En Bunker nos
          sumamos a esa historia para crear contenido, conectar con tu gente y abrir nuevas oportunidades para tu marca.
        </Motion.p>
        <Motion.div className="four-cols" variants={listGroup} initial="hidden" whileInView="visible" viewport={revealViewport}>
          {columnas.map((c) => (
            <Motion.p key={c.titulo} variants={listItem}>
              <strong>{c.titulo}</strong> {c.texto}
            </Motion.p>
          ))}
        </Motion.div>
        <div className="btn-row">
          <Link to="/contacto" className="btn btn-gold" viewTransition>Hablemos de tu marca</Link>
          <Link to="/quienes-somos" className="btn btn-ghost" viewTransition>Conoce Bunker</Link>
        </div>
      </section>

      <section className="board-section" data-chapter="dark">
        <SectionHead title="Hay mucho que podemos hacer juntos." />
        <ServiceIndex />
      </section>

      {(clientes.length > 0 || testimonios.length > 0) && (
        <section className="board-section" data-chapter="dark">
          <SectionHead title="Marcas que ya son parte de nuestra historia." />
          {clientes.length > 0 && (
            <Reveal as="ul" className="logos">
              {clientes.map((c) => (
                <li key={c.nombre}>
                  <img src={c.logo} alt={c.nombre} loading="lazy" />
                </li>
              ))}
            </Reveal>
          )}
          {testimonios.length > 0 && (
            <div className="testimonials">
              {testimonios.map((t) => (
                <Reveal as="article" className="testimonial" key={t.autor + t.texto.slice(0, 20)}>
                  <blockquote>“{t.texto}”</blockquote>
                  <p className="testimonial-author">
                    {t.autor}
                    {t.marca && <span> · {t.marca}</span>}
                  </p>
                </Reveal>
              ))}
            </div>
          )}
        </section>
      )}

      {proyectos.length > 0 && (
        <section className="board-section" data-chapter="dark">
          <SectionHead title="Ideas que se hicieron realidad." />
          <div className="projects">
            {proyectos.map((p) => (
              <Reveal as="article" className="project" key={p.titulo}>
                <div className="project-media">
                  {p.video ? (
                    <video src={p.video} poster={p.imagen} controls preload="none" playsInline />
                  ) : (
                    <img src={p.imagen} alt={p.titulo} loading="lazy" />
                  )}
                </div>
                <h3>{p.titulo}</h3>
                <p>{p.descripcion}</p>
                {p.resultado && <p className="project-result">{p.resultado}</p>}
              </Reveal>
            ))}
          </div>
        </section>
      )}

      <section className="board-section" data-chapter="dark" aria-label="Nuestra oficina y estudios en Dallas">
        <Mosaico imagen={fotos.estudio.src} />
      </section>

      <CtaBand
        title="Cuéntanos qué tienes en mente."
        actions={<Link to="/contacto" className="btn btn-gold" viewTransition>Hablemos</Link>}
      >
        <p>Queremos conocer tu negocio, escuchar tu idea y encontrar juntos el siguiente paso.</p>
      </CtaBand>
    </>
  )
}

export default Home
