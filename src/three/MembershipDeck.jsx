import { useMemo, useRef } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { Environment, Lightformer, useTexture } from '@react-three/drei'
import { useInView } from 'framer-motion'
import { useMenosMovimiento } from '../utils/motionPref'
import * as THREE from 'three'
import { tarjetasMembresia } from '../data/site'
import { damp, fitUVs, roundedRect } from './shapes'

// Proporción real de la tarjeta (8.5 × 5.5 cm).
const W = 3.2
const H = W * (5.5 / 8.5)
const R = 0.16
const D = 0.035
const SEPARACION = 2.05

function Tarjeta({ plan, i, activo, onActivo, onElegir, quieto }) {
  const ref = useRef(null)
  const textura = useTexture(plan.textura, (t) => {
    t.colorSpace = THREE.SRGBColorSpace
    t.anisotropy = 8
  })

  const geometria = useMemo(() => {
    const g = new THREE.ExtrudeGeometry(roundedRect(W, H, R), { depth: D, bevelEnabled: false, curveSegments: 12 })
    g.translate(0, 0, -D / 2)
    return fitUVs(g, W, H)
  }, [])

  const centro = i - 1 // -1, 0, 1
  const base = { x: centro * SEPARACION, z: centro === 0 ? 0.35 : 0, rotY: -centro * 0.32, rotZ: -centro * 0.06 }

  useFrame((state, dt) => {
    const g = ref.current
    if (!g) return
    const elegida = activo === i
    const t = state.clock.elapsedTime
    g.position.x = damp(g.position.x, base.x, 6, dt)
    const flotar = quieto ? 0 : Math.sin(t * 0.7 + i * 1.3) * 0.05
    g.position.y = damp(g.position.y, (elegida ? 0.28 : 0) + flotar, 6, dt)
    g.position.z = damp(g.position.z, base.z + (elegida ? 0.7 : 0), 6, dt)
    g.rotation.y = damp(g.rotation.y, base.rotY + state.pointer.x * 0.35, 5, dt)
    g.rotation.x = damp(g.rotation.x, -state.pointer.y * 0.2, 5, dt)
    g.rotation.z = damp(g.rotation.z, elegida ? 0 : base.rotZ, 5, dt)
  })

  return (
    <group
      ref={ref}
      position={[base.x, 0, base.z]}
      onPointerOver={(e) => {
        e.stopPropagation()
        onActivo(i)
        document.body.style.cursor = 'pointer'
      }}
      onPointerOut={() => {
        document.body.style.cursor = ''
      }}
      onClick={(e) => {
        e.stopPropagation()
        onElegir(plan.id)
      }}
    >
      <mesh geometry={geometria}>
        {/* material-0: caras (el arte de la tarjeta) · material-1: canto metálico */}
        <meshPhysicalMaterial attach="material-0" map={textura} metalness={0.55} roughness={0.3} clearcoat={1} clearcoatRoughness={0.12} />
        <meshStandardMaterial attach="material-1" color={plan.canto} metalness={1} roughness={0.25} />
      </mesh>
    </group>
  )
}

function Mazo(props) {
  const ancho = useThree((s) => s.viewport.width)
  const escala = Math.min(1, ancho / 7.8)
  return (
    <group scale={escala}>
      {tarjetasMembresia.map((plan, i) => (
        <Tarjeta key={plan.id} plan={plan} i={i} {...props} />
      ))}
    </group>
  )
}

// Las tres tarjetas de membresía como objetos: reflejo metálico que sigue al cursor;
// la elegida se adelanta. Al hacer clic se va al detalle del plan.
function MembershipDeck({ activo, onActivo, onElegir }) {
  const ref = useRef(null)
  const visible = useInView(ref, { margin: '100px' })
  const quieto = useMenosMovimiento() // sin flotación automática; solo responde al cursor

  return (
    <div ref={ref} className="three-canvas" aria-hidden="true">
      <Canvas
        dpr={[1, 1.75]}
        camera={{ position: [0, 0, 7], fov: 35 }}
        frameloop={visible ? 'always' : 'never'}
        onPointerLeave={() => {
          document.body.style.cursor = ''
        }}
      >
        <ambientLight intensity={0.35} />
        <directionalLight position={[3, 4, 5]} intensity={1.1} />
        <Environment resolution={256}>
          <Lightformer form="rect" intensity={3} position={[0, 3, 4]} scale={[8, 1.5, 1]} color="#fff3d6" />
          <Lightformer form="rect" intensity={2} position={[-5, 0, 2]} rotation-y={Math.PI / 2} scale={[6, 2, 1]} />
          <Lightformer form="ring" intensity={2.5} position={[4, -1, 3]} scale={2} color="#c9a84c" />
        </Environment>
        <Mazo activo={activo} onActivo={onActivo} onElegir={onElegir} quieto={quieto} />
      </Canvas>
    </div>
  )
}

export default MembershipDeck
