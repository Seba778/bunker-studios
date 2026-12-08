import { useState } from 'react'
import Scene3D from './Scene3D'
import { MembershipDeck3D } from '../three'
import { tarjetasMembresia } from '../data/site'

// Las tres tarjetas en 3D más su lista de planes (accesible por teclado y lector de pantalla).
// Apuntar un nombre adelanta su tarjeta; clic en la tarjeta o el nombre lleva al detalle del plan.
function MembershipDeckSection() {
  const [activo, setActivo] = useState(1)
  const elegir = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })

  const respaldo = (
    <div className="deck-fallback">
      {tarjetasMembresia.map((t) => (
        <img key={t.id} src={t.textura} alt={`Tarjeta ${t.nombre}`} loading="lazy" />
      ))}
    </div>
  )

  return (
    <div className="deck">
      <Scene3D
        component={MembershipDeck3D}
        fallback={respaldo}
        className="deck-stage"
        activo={activo}
        onActivo={setActivo}
        onElegir={elegir}
      />
      <ul className="deck-planes">
        {tarjetasMembresia.map((t, i) => (
          <li key={t.id}>
            <a
              href={`#${t.id}`}
              className={i === activo ? 'is-active' : ''}
              onPointerEnter={() => setActivo(i)}
              onFocus={() => setActivo(i)}
            >
              {t.nombre}
            </a>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default MembershipDeckSection
