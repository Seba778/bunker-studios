import { Component, Suspense, useRef } from 'react'
import { useInView } from 'framer-motion'
import { useMenosMovimiento } from '../utils/motionPref'

let webgl
function soportaWebGL() {
  if (webgl === undefined) {
    try {
      const c = document.createElement('canvas')
      webgl = Boolean(c.getContext('webgl2') || c.getContext('webgl'))
    } catch {
      webgl = false
    }
  }
  return webgl
}

// Si la escena falla (sin WebGL, modelo roto), se muestra el respaldo en lugar de romper la página.
class Respaldo extends Component {
  state = { error: false }
  static getDerivedStateFromError() {
    return { error: true }
  }
  render() {
    return this.state.error ? this.props.fallback : this.props.children
  }
}

// Monta una escena 3D (lazy) solo cuando está cerca de la pantalla y el navegador puede;
// antes, o sin WebGL, muestra `fallback`. Con "reducir movimiento" la escena se muestra igual
// (cada escena quita su movimiento automático y solo responde al cursor), salvo `permitirReducido={false}`.
function Scene3D({ component, fallback, className, permitirReducido = true, ...props }) {
  const Escena = component
  const ref = useRef(null)
  const cerca = useInView(ref, { once: true, margin: '400px' })
  const reduce = useMenosMovimiento()
  const puede = (permitirReducido || !reduce) && soportaWebGL()

  return (
    <div ref={ref} className={className}>
      {puede && cerca ? (
        <Respaldo fallback={fallback}>
          <Suspense fallback={fallback}>
            <Escena {...props} />
          </Suspense>
        </Respaldo>
      ) : (
        fallback
      )}
    </div>
  )
}

export default Scene3D
