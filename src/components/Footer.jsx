import { Link } from 'react-router-dom'
import { contacto, creditosFotos, menu, redes, servicios } from '../data/site'
import '../styles/Footer.css'

// "La marca, construida en grande": cada letra de BUNKER sale de su propio bloque dorado,
// de alturas distintas y con las bases alineadas. Debajo, contacto y enlaces en mosaicos.
const bloques = [
  { l: 'b', h: 100, c: 'var(--g3)' },
  { l: 'u', h: 74, c: 'var(--g2)' },
  { l: 'n', h: 88, c: 'var(--g1)' },
  { l: 'k', h: 66, c: 'var(--g4)' },
  { l: 'e', h: 94, c: 'var(--g2)' },
  { l: 'r', h: 80, c: 'var(--g3)' },
]

function Footer() {
  const generales = menu.filter((m) => !servicios.some((s) => s.path === m.path))

  return (
    <footer className="footer board" data-chapter="dark">
      <Link to="/" className="mark" viewTransition aria-label="Bunker Agency, inicio">
        {bloques.map((b) => (
          <span key={b.l} style={{ height: `${b.h}%`, background: b.c }} aria-hidden="true">
            {b.l}
          </span>
        ))}
      </Link>

      <div className="footer-tiles">
        <div className="tile footer-contact">
          <a href={`mailto:${contacto.email}`}>{contacto.email}</a>
          <a href={`https://wa.me/${contacto.whatsapp}`} target="_blank" rel="noopener noreferrer">
            WhatsApp {contacto.telefonoVisible}
          </a>
          <a href={contacto.mapsUrl} target="_blank" rel="noopener noreferrer">
            <span className="footer-label">Oficina central</span>
            {contacto.direccion.join(', ')}
          </a>
          <a href={contacto.mapsEstudiosUrl} target="_blank" rel="noopener noreferrer">
            <span className="footer-label">Estudios</span>
            {contacto.direccionEstudios.join(', ')}
          </a>
        </div>
        <nav className="tile footer-links" aria-label="Servicios">
          {servicios.map((s) => (
            <Link key={s.path} to={s.path} viewTransition>{s.nombre}</Link>
          ))}
        </nav>
        <nav className="tile footer-links" aria-label="Bunker">
          {generales.map((m) => (
            <Link key={m.path} to={m.path} viewTransition>{m.label}</Link>
          ))}
          <Link to="/contacto" viewTransition>Contacto</Link>
          <Link to="/privacidad">Aviso de privacidad</Link>
          <Link to="/terminos">Términos y condiciones</Link>
          {redes.map((r) => (
            <a key={r.url} href={r.url} target="_blank" rel="noopener noreferrer">{r.nombre}</a>
          ))}
        </nav>
      </div>

      <div className="footer-legal-row">
        <div>
          <p>© {new Date().getFullYear()} Bunker Creative Agency · Dallas, TX</p>
          {creditosFotos.map((c) => (
            <p key={c.url}>
              Foto: <a href={c.url}>“{c.titulo}”</a> por {c.autor}, <a href={c.licenciaUrl}>{c.licencia}</a>, vía Wikimedia
              Commons.
            </p>
          ))}
        </div>
        <button type="button" className="footer-up" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
          Volver arriba
        </button>
      </div>
    </footer>
  )
}

export default Footer
