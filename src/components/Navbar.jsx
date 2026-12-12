import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { contacto, menu } from '../data/site'
import '../styles/Navbar.css'

// Barra simple: marca, acción principal y "Menú", que abre las 9 secciones a pantalla completa.
// La barra toma el color del capítulo que pasa por debajo (negro, papel o dorado).
function Navbar() {
  const [abierto, setAbierto] = useState(false)
  const [tinta, setTinta] = useState('dark')
  const [oculta, setOculta] = useState(false)
  const { pathname } = useLocation()

  // Se esconde al bajar (deja leer sin nada encima) y vuelve en cuanto se sube.
  useEffect(() => {
    let ultimo = window.scrollY
    const alScroll = () => {
      const y = window.scrollY
      if (Math.abs(y - ultimo) < 6) return
      setOculta(y > ultimo && y > 160)
      ultimo = y
    }
    window.addEventListener('scroll', alScroll, { passive: true })
    return () => window.removeEventListener('scroll', alScroll)
  }, [])

  useEffect(() => {
    let io
    const id = requestAnimationFrame(() => {
      const banda = 36 // mitad de la barra
      io = new IntersectionObserver(
        (entries) => {
          for (const e of entries) {
            if (e.isIntersecting) setTinta(e.target.dataset.chapter || 'dark')
          }
        },
        { rootMargin: `-${banda}px 0px -${Math.max(0, window.innerHeight - banda - 1)}px 0px` },
      )
      document.querySelectorAll('main section, main > div > section, footer').forEach((s) => io.observe(s))
    })
    return () => {
      cancelAnimationFrame(id)
      io?.disconnect()
    }
  }, [pathname])

  useEffect(() => {
    document.body.style.overflow = abierto ? 'hidden' : ''
    window.dispatchEvent(new CustomEvent('bunker:menu', { detail: abierto }))
    if (!abierto) return
    const onKey = (e) => e.key === 'Escape' && setAbierto(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [abierto])

  const cerrar = () => setAbierto(false)

  return (
    <header className={`navbar${oculta && !abierto ? ' is-hidden' : ''}`} data-ink={abierto ? 'dark' : tinta}>
      <div className="navbar-inner">
        <Link to="/" className="navbar-logo" onClick={cerrar} viewTransition>
          Bunker Agency
        </Link>
        <div className="navbar-actions">
          <Link to="/contacto" className="btn btn-gold navbar-cta" onClick={cerrar} viewTransition>
            Hablemos de tu marca
          </Link>
          <button
            type="button"
            className="navbar-toggle"
            aria-expanded={abierto}
            aria-controls="menu-principal"
            onClick={() => setAbierto((a) => !a)}
          >
            {abierto ? 'Cerrar' : 'Menú'}
          </button>
        </div>
      </div>

      <nav id="menu-principal" className={`navbar-menu${abierto ? ' is-open' : ''}`} aria-label="Principal" data-lenis-prevent>
        <ul className="navbar-menu-list">
          {menu.map((item) => (
            <li key={item.path}>
              <NavLink to={item.path} end={item.path === '/'} onClick={cerrar} viewTransition>
                {item.label}
              </NavLink>
            </li>
          ))}
        </ul>
        <div className="navbar-menu-foot">
          <a href={`mailto:${contacto.email}`}>{contacto.email}</a>
          <a href={`https://wa.me/${contacto.whatsapp}`} target="_blank" rel="noopener noreferrer">
            WhatsApp {contacto.telefonoVisible}
          </a>
          <span>Oficina central: {contacto.direccion.join(', ')}</span>
          <span>Estudios: {contacto.direccionEstudios.join(', ')}</span>
        </div>
      </nav>
    </header>
  )
}

export default Navbar
