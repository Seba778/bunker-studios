import { useEffect, useRef, useState } from 'react'
import Scene3D from './Scene3D'
import { LivePhone3D } from '../three'
import { clipLive } from '../data/site'

// Las etapas pasan a un lado mientras el teléfono 3D queda fijo y cambia de pose.
// La etapa que cruza el centro de la pantalla se ilumina y el contador dice dónde vas.
function StepsPhone({ etapas }) {
  const [activo, setActivo] = useState(0)
  const items = useRef([])

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActivo(Number(e.target.dataset.i))
      },
      { rootMargin: '-45% 0px -45% 0px' },
    )
    items.current.forEach((el) => el && io.observe(el))
    return () => io.disconnect()
  }, [])

  const respaldo = (
    <div className="phone-fallback">
      <img src="/img/studio-real.webp" alt="" loading="lazy" />
    </div>
  )

  return (
    <div className="steps">
      <div className="steps-media">
        <Scene3D component={LivePhone3D} fallback={respaldo} className="steps-stage" paso={activo} clip={clipLive} />
        <p className="steps-count">
          {activo + 1} de {etapas.length}
        </p>
      </div>
      <ol className="steps-list">
        {etapas.map((e, i) => (
          <li
            key={e.titulo}
            data-i={i}
            ref={(el) => {
              items.current[i] = el
            }}
            className={`steps-item${i === activo ? ' is-active' : ''}`}
          >
            <h3 className="steps-title">{e.titulo}</h3>
            <p className="steps-text">{e.texto}</p>
          </li>
        ))}
      </ol>
    </div>
  )
}

export default StepsPhone
