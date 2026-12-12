import { useState } from 'react'
import { contacto, opcionesServicio } from '../data/site'
import '../styles/ContactForm.css'

const CONFIRMACION = 'Gracias por escribirnos. Ya recibimos tu mensaje y pronto nos pondremos en contacto contigo.'

// Formulario de contacto. Con VITE_CONTACT_ENDPOINT configurado envía un POST JSON;
// sin endpoint abre el correo del visitante con el mensaje ya redactado.
function ContactForm({ servicioInicial = '', mensajeInicial = '' }) {
  const [datos, setDatos] = useState({
    nombre: '',
    empresa: '',
    email: '',
    telefono: '',
    servicio: servicioInicial,
    mensaje: mensajeInicial,
  })
  const [estado, setEstado] = useState('idle') // idle | enviando | enviado | correo | error

  const actualizar = (e) => setDatos((d) => ({ ...d, [e.target.name]: e.target.value }))
  const servicioLabel = opcionesServicio.find((o) => o.value === datos.servicio)?.label || datos.servicio
  const asunto = `Nuevo proyecto · ${servicioLabel}`

  async function enviar(e) {
    e.preventDefault()
    if (e.currentTarget.elements._gotcha.value) return // campo trampa para bots

    if (!contacto.formEndpoint) {
      const cuerpo = [
        `Nombre: ${datos.nombre}`,
        `Empresa o marca: ${datos.empresa}`,
        `Correo: ${datos.email}`,
        `Teléfono: ${datos.telefono}`,
        `Servicio de interés: ${servicioLabel}`,
        '',
        datos.mensaje,
      ].join('\n')
      window.location.href = `mailto:${contacto.email}?subject=${encodeURIComponent(asunto)}&body=${encodeURIComponent(cuerpo)}`
      setEstado('correo')
      return
    }

    setEstado('enviando')
    try {
      const res = await fetch(contacto.formEndpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          ...datos,
          servicio: servicioLabel,
          pagina: window.location.href,
          _subject: asunto,
          _replyto: datos.email, // "Responder" en el correo va directo al cliente
          _template: 'table',
          _captcha: 'false',
        }),
      })
      if (!res.ok) throw new Error(`HTTP ${res.status}`)
      // FormSubmit responde 200 con success "false" mientras el formulario no está activado
      const json = await res.json().catch(() => ({}))
      if (json.success === 'false' || json.success === false) throw new Error(json.message || 'no enviado')
      setEstado('enviado')
    } catch {
      setEstado('error')
    }
  }

  const alternativas = (
    <p className="cform-alt">
      También puedes escribirnos por{' '}
      <a href={`https://wa.me/${contacto.whatsapp}`} target="_blank" rel="noopener noreferrer">WhatsApp</a>{' '}
      o a <a href={`mailto:${contacto.email}`}>{contacto.email}</a>.
    </p>
  )

  if (estado === 'enviado') {
    return (
      <div className="cform-done" role="status">
        <p className="cform-done-title">{CONFIRMACION}</p>
      </div>
    )
  }

  if (estado === 'correo') {
    return (
      <div className="cform-done" role="status">
        <p className="cform-done-title">Tu mensaje está listo en tu aplicación de correo. Solo falta que lo envíes.</p>
        {alternativas}
      </div>
    )
  }

  return (
    <form className="cform" onSubmit={enviar}>
      <div className="cform-row">
        <label className="cform-field">
          <span>Nombre</span>
          <input name="nombre" value={datos.nombre} onChange={actualizar} autoComplete="name" required />
        </label>
        <label className="cform-field">
          <span>Empresa o marca</span>
          <input name="empresa" value={datos.empresa} onChange={actualizar} autoComplete="organization" />
        </label>
      </div>

      <div className="cform-row">
        <label className="cform-field">
          <span>Correo electrónico</span>
          <input type="email" name="email" value={datos.email} onChange={actualizar} autoComplete="email" required />
        </label>
        <label className="cform-field">
          <span>Teléfono</span>
          <input type="tel" name="telefono" value={datos.telefono} onChange={actualizar} autoComplete="tel" />
        </label>
      </div>

      <label className="cform-field">
        <span>Servicio de interés</span>
        <select name="servicio" value={datos.servicio} onChange={actualizar} required>
          <option value="" disabled>Elige una opción</option>
          {opcionesServicio.map((o) => (
            <option key={o.value} value={o.value}>{o.label}</option>
          ))}
        </select>
      </label>

      <label className="cform-field">
        <span>Cuéntanos un poco sobre tu proyecto</span>
        <textarea name="mensaje" rows={5} value={datos.mensaje} onChange={actualizar} required />
      </label>

      <input type="text" name="_gotcha" tabIndex={-1} autoComplete="off" className="cform-trap" aria-hidden="true" />

      {estado === 'error' && (
        <div className="cform-error" role="alert">
          <p>No pudimos enviar tu mensaje. Intenta de nuevo en un momento.</p>
          {alternativas}
        </div>
      )}

      <button type="submit" className="btn btn-gold cform-submit" disabled={estado === 'enviando'}>
        {estado === 'enviando' ? 'Enviando…' : 'Enviar mi proyecto'}
      </button>
    </form>
  )
}

export default ContactForm
