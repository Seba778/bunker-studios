import { Link } from 'react-router-dom'
import { contacto, creditosFotos, menu, redes, servicios } from '../data/site'
import '../styles/Footer.css'

// Cierre: el nombre de la casa a todo el ancho, en oro, y debajo contacto y enlaces.

function Footer() {
  const generales = menu.filter((m) => !servicios.some((s) => s.path === m.path))

  return (
    <footer className="footer board" data-chapter="dark">
      <Link to="/" className="mark-lux" viewTransition aria-label="Bunker Agency, inicio">
        <span className="mark-lux-name" aria-hidden="true">Bunker</span>
        <span className="mark-lux-sub" aria-hidden="true">Creative Agency · Dallas</span>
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
