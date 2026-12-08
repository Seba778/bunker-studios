import { Link } from 'react-router-dom'
import { contacto } from '../data/site'
import Condiciones from '../components/Condiciones'
import Politicas from '../components/Politicas'

export function Privacidad() {
  return (
    <>
      <title>Aviso de privacidad · Bunker Agency</title>
      <section className="section page-top">
        <div className="container legal">
          <h1 className="section-title">Aviso de privacidad</h1>

          <h2>Quiénes somos</h2>
          <p>
            Bunker Creative Agency, con domicilio en {contacto.direccion.join(', ')}, es responsable del uso de los
            datos personales que nos compartes a través de este sitio.
          </p>

          <h2>Qué datos recopilamos</h2>
          <p>
            Los datos que nos envías en el formulario de contacto o por nuestros canales de atención: nombre, empresa
            o marca, correo electrónico, teléfono, servicio de interés y la información que nos compartas sobre tu
            proyecto.
          </p>

          <h2>Para qué los usamos</h2>
          <p>
            Para responder tu mensaje, preparar propuestas, dar seguimiento a tu solicitud y, si trabajamos juntos,
            operar los servicios contratados.
          </p>

          <h2>Con quién los compartimos</h2>
          <p>
            No vendemos ni compartimos tus datos con terceros para fines comerciales. Solo los procesan los
            proveedores que nos ayudan a operar este sitio y nuestras comunicaciones, y únicamente para ese fin.
          </p>

          <h2>Confidencialidad</h2>
          <p>
            La información de tu marca, tu estrategia y tus resultados se tratan de forma confidencial y el acceso
            está restringido al equipo necesario para brindarte el servicio.
          </p>

          <h2>Tus opciones</h2>
          <p>
            Puedes pedirnos acceder, corregir o eliminar tus datos escribiendo a{' '}
            <a href={`mailto:${contacto.email}`}>{contacto.email}</a>.
          </p>

          <p className="note">Última actualización: noviembre de 2026.</p>
        </div>
      </section>
    </>
  )
}

export function Terminos() {
  return (
    <>
      <title>Términos y condiciones · Bunker Agency</title>
      <div className="page-top">
        <Condiciones />
        <Politicas />
      </div>
    </>
  )
}

export function NotFound() {
  return (
    <>
      <title>Página no encontrada · Bunker Agency</title>
      <section className="section page-top">
        <div className="container legal">
          <h1 className="section-title">No encontramos esta página.</h1>
          <div className="btn-row">
            <Link to="/" className="btn btn-gold">Volver al inicio</Link>
          </div>
        </div>
      </section>
    </>
  )
}
