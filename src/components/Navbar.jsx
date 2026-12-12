import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { contacto, menu, servicios } from '../data/site'
import '../styles/Navbar.css'

// Encabezado corporativo en dos niveles:
// - franja superior con las dos sedes y el contacto directo (solo escritorio, se pliega al bajar);
// - barra con el logotipo, la navegación a la vista ("Servicios" abre un panel con los siete),
//   la acción principal y el botón de menú, que abre todas las secciones a pantalla completa.
// La barra toma el tono del capítulo que pasa por debajo y se esconde al bajar.
function Navbar() {
  const [abierto, setAbierto] = useState(false)
  const [tinta, setTinta] = useState('dark')
  const [oculta, setOculta] = useState(false)
  const [arriba, setArriba] = useState(true)
  const { pathname } = useLocation()
  // El panel de servicios queda abierto solo en la página donde se abrió:
  // al navegar (también con atrás/adelante) se cierra solo, sin efectos.
  const [panelRuta, setPanelRuta] = useState(null)
  const panel = panelRuta === pathname
  const setPanel = (v) => setPanelRuta((prev) => ((typeof v === 'function' ? v(prev === pathname) : v) ? pathname : null))
  const panelRef = useRef(null)

  // Se esconde al bajar (deja leer sin nada encima) y vuelve en cuanto se sube.
  useEffect(() => {
    let ultimo = window.scrollY
    const alScroll = () => {
      const y = window.scrollY
      setArriba(y < 24)
      if (Math.abs(y - ultimo) < 6) return
      setOculta(y > ultimo && y > 160)
      ultimo = y
    }
    alScroll()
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
  }, [abierto])

  // Escape cierra lo que esté abierto; un clic fuera cierra el panel de servicios.
  useEffect(() => {
    if (!abierto && !panel) return
    const onKey = (e) => {
      if (e.key === 'Escape') {
        setAbierto(false)
        setPanelRuta(null)
      }
    }
    const onClick = (e) => {
      if (panel && panelRef.current && !panelRef.current.contains(e.target)) setPanelRuta(null)
    }
    window.addEventListener('keydown', onKey)
    document.addEventListener('pointerdown', onClick)
    return () => {
      window.removeEventListener('keydown', onKey)
      document.removeEventListener('pointerdown', onClick)
    }
  }, [abierto, panel])

  const cerrar = () => {
    setAbierto(false)
    setPanel(false)
  }

  const enServicio = servicios.some((s) => s.path === pathname)
  const clases = ['navbar', oculta && !abierto && !panel ? 'is-hidden' : '', arriba && !abierto ? 'is-top' : 'is-scrolled']
    .filter(Boolean)
    .join(' ')

  return (
    <header className={clases} data-ink={abierto ? 'dark' : tinta}>
      <div className="navbar-utility">
        <div className="navbar-utility-inner">
          <p className="navbar-sedes">
            <a href={contacto.mapsUrl} target="_blank" rel="noopener noreferrer">
              Oficina central · {contacto.direccion[0]}
            </a>
            <a href={contacto.mapsEstudiosUrl} target="_blank" rel="noopener noreferrer">
              Estudios · {contacto.direccionEstudios[0]}
            </a>
          </p>
          <p className="navbar-directo">
            <a href={`https://wa.me/${contacto.whatsapp}`} target="_blank" rel="noopener noreferrer">
              WhatsApp {contacto.telefonoVisible}
            </a>
            <a href={`mailto:${contacto.email}`}>{contacto.email}</a>
          </p>
        </div>
      </div>

      <div className="navbar-inner">
        <Link to="/" className="navbar-brand" onClick={cerrar} viewTransition aria-label="Bunker Agency, inicio">
          <span className="navbar-monogram" aria-hidden="true">B</span>
          <span className="navbar-lockup" aria-hidden="true">
            <span className="navbar-logo">Bunker</span>
            <span className="navbar-tagline">Creative Agency</span>
          </span>
        </Link>

        <nav className="navbar-links" aria-label="Secciones">
          <ul>
            <li className="navbar-has-panel" ref={panelRef}>
              <button
                type="button"
                className={`navbar-link${enServicio ? ' active' : ''}`}
                aria-expanded={panel}
                aria-controls="panel-servicios"
                onClick={() => setPanel((p) => !p)}
              >
                Servicios
                <span className="navbar-caret" aria-hidden="true" />
              </button>
              <div id="panel-servicios" className={`navbar-panel${panel ? ' is-open' : ''}`}>
                <ul className="navbar-panel-grid">
                  {servicios.map((s) => (
                    <li key={s.slug}>
                      <NavLink to={s.path} className="navbar-panel-item" onClick={cerrar} viewTransition>
                        <span className="navbar-panel-photo">
                          <img src={s.imagen} alt="" loading="lazy" />
                        </span>
                        <span className="navbar-panel-name">{s.nombre}</span>
                        <span className="navbar-panel-text">{s.frase}</span>
                      </NavLink>
                    </li>
                  ))}
                  <li>
                    <Link to="/contacto" className="navbar-panel-cta" onClick={cerrar} viewTransition>
                      <span className="navbar-panel-name">¿Aún no sabes cuál?</span>
                      <span className="navbar-panel-go">Hablemos de tu marca →</span>
                    </Link>
                  </li>
                </ul>
              </div>
            </li>
            <li>
              <NavLink to="/estudios" className="navbar-link" onClick={cerrar} viewTransition>Estudios</NavLink>
            </li>
            <li>
              <NavLink to="/bunker-vip" className="navbar-link" onClick={cerrar} viewTransition>Bunker VIP</NavLink>
            </li>
            <li>
              <NavLink to="/quienes-somos" className="navbar-link" onClick={cerrar} viewTransition>Quiénes somos</NavLink>
            </li>
            <li>
              <NavLink to="/contacto" className="navbar-link" onClick={cerrar} viewTransition>Contacto</NavLink>
            </li>
          </ul>
        </nav>

        <div className="navbar-actions">
          <Link to="/contacto" className="btn btn-gold navbar-cta" onClick={cerrar} viewTransition>
            Hablemos de tu marca
          </Link>
          <button
            type="button"
            className={`navbar-toggle${abierto ? ' is-open' : ''}`}
            aria-expanded={abierto}
            aria-controls="menu-principal"
            aria-label={abierto ? 'Cerrar menú' : 'Abrir menú'}
            onClick={() => {
              setPanel(false)
              setAbierto((a) => !a)
            }}
          >
            <span className="navbar-toggle-lines" aria-hidden="true">
              <span />
              <span />
            </span>
            <span className="navbar-toggle-label">{abierto ? 'Cerrar' : 'Menú'}</span>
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
