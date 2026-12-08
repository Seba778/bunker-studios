import { useEffect, useMemo, useRef, useState } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { Environment, Lightformer, useTexture } from '@react-three/drei'
import { useInView } from 'framer-motion'
import { useMenosMovimiento } from '../utils/motionPref'
import * as THREE from 'three'
import { damp, fitUVs, roundedRect } from './shapes'

// Medidas del teléfono (unidades de escena) y de su pantalla.
const PW = 1.5
const PH = 3.1
const PR = 0.24
const PD = 0.14
const SW = 1.38
const SH = 2.98
const SR = 0.18

// Una pose por etapa: el teléfono gira un poco en cada paso del recorrido.
const POSES = [
  [0.08, -0.55, 0.04],
  [0.04, -0.35, 0.02],
  [0, -0.15, 0],
  [-0.04, 0.1, -0.02],
  [-0.06, 0.3, -0.03],
  [-0.02, 0.5, 0],
  [0.04, 0.3, 0.03],
  [0.06, 0.05, 0.02],
  [0.02, -0.2, 0],
  [-0.04, -0.4, -0.02],
  [0, -0.1, 0],
]

// Recorta una textura a la proporción de la pantalla, como object-fit: cover.
function cubrir(t, aspectoImagen) {
  const sa = SW / SH
  if (aspectoImagen > sa) {
    t.repeat.set(sa / aspectoImagen, 1)
    t.offset.set((1 - sa / aspectoImagen) / 2, 0)
  } else {
    t.repeat.set(1, aspectoImagen / sa)
    t.offset.set(0, (1 - aspectoImagen / sa) / 2)
  }
}

// Video en la pantalla, recortado a la proporción de la pantalla.
function usePantalla(clip, reproducir) {
  const [{ video, textura }] = useState(() => {
    const v = document.createElement('video')
    v.src = clip
    v.muted = true
    v.loop = true
    v.playsInline = true
    v.setAttribute('playsinline', '')
    v.preload = 'auto'
    const t = new THREE.VideoTexture(v)
    t.colorSpace = THREE.SRGBColorSpace
    v.addEventListener('loadedmetadata', () => cubrir(t, v.videoWidth / v.videoHeight))
    return { video: v, textura: t }
  })

  useEffect(() => {
    if (reproducir) video.play().catch(() => {})
    else video.pause()
    return () => video.pause()
  }, [reproducir, video])

  return { video, textura }
}

function Telefono({ paso, clip, poster, reproducir, quieto }) {
  const ref = useRef(null)
  const pantallaMat = useRef(null)
  const { video, textura } = usePantalla(clip, reproducir)
  // Imagen fija en la pantalla mientras el video no está listo (o si el navegador no puede reproducirlo).
  const fija = useTexture(poster, (t) => {
    t.colorSpace = THREE.SRGBColorSpace
    cubrir(t, t.image.width / t.image.height)
  })

  const cuerpo = useMemo(() => {
    const g = new THREE.ExtrudeGeometry(roundedRect(PW, PH, PR), {
      depth: PD,
      bevelEnabled: true,
      bevelThickness: 0.02,
      bevelSize: 0.02,
      bevelSegments: 3,
      curveSegments: 16,
    })
    g.translate(0, 0, -PD / 2)
    return g
  }, [])
  const pantalla = useMemo(() => fitUVs(new THREE.ShapeGeometry(roundedRect(SW, SH, SR), 16), SW, SH), [])
  const isla = useMemo(() => new THREE.ShapeGeometry(roundedRect(0.42, 0.11, 0.055), 8), [])

  useFrame((state, dt) => {
    const mat = pantallaMat.current
    if (mat) {
      const mapa = video.readyState >= 2 && !video.paused ? textura : fija
      if (mat.map !== mapa) {
        mat.map = mapa
        mat.needsUpdate = true
      }
    }
    const g = ref.current
    if (!g) return
    const [rx, ry, rz] = POSES[Math.min(paso, POSES.length - 1)]
    const t = state.clock.elapsedTime
    g.rotation.x = damp(g.rotation.x, rx - state.pointer.y * 0.12, 4, dt)
    g.rotation.y = damp(g.rotation.y, ry + state.pointer.x * 0.2, 4, dt)
    g.rotation.z = damp(g.rotation.z, rz, 4, dt)
    g.position.y = damp(g.position.y, quieto ? 0 : Math.sin(t * 0.8) * 0.04, 4, dt)
  })

  const frente = PD / 2 + 0.021
  return (
    <group ref={ref}>
      <mesh geometry={cuerpo}>
        <meshStandardMaterial color="#2a2a2a" metalness={0.9} roughness={0.22} />
      </mesh>
      {/* botones laterales */}
      <mesh position={[PW / 2 + 0.02, 0.6, 0]}>
        <boxGeometry args={[0.03, 0.42, 0.06]} />
        <meshStandardMaterial color="#1c1c1c" metalness={0.9} roughness={0.3} />
      </mesh>
      <mesh position={[-PW / 2 - 0.02, 0.75, 0]}>
        <boxGeometry args={[0.03, 0.22, 0.06]} />
        <meshStandardMaterial color="#1c1c1c" metalness={0.9} roughness={0.3} />
      </mesh>
      <mesh geometry={pantalla} position={[0, 0, frente]}>
        <meshBasicMaterial ref={pantallaMat} map={fija} toneMapped={false} />
      </mesh>
      <mesh geometry={isla} position={[0, SH / 2 - 0.16, frente + 0.001]}>
        <meshBasicMaterial color="#000000" />
      </mesh>
    </group>
  )
}

function Ajuste({ children }) {
  const alto = useThree((s) => s.viewport.height)
  return <group scale={Math.min(1, alto / 3.9)}>{children}</group>
}

// Teléfono con un video en la pantalla; su pose cambia con cada etapa (`paso`).
function LivePhone({ paso = 0, clip, poster = '/img/studio-real.webp' }) {
  const ref = useRef(null)
  const visible = useInView(ref, { margin: '100px' })
  // Con "reducir movimiento": sin flotación ni video automático (la pantalla muestra la foto).
  const quieto = useMenosMovimiento()

  return (
    <div ref={ref} className="three-canvas" aria-hidden="true">
      <Canvas dpr={[1, 1.75]} camera={{ position: [0, 0, 7.5], fov: 30 }} frameloop={visible ? 'always' : 'never'}>
        <ambientLight intensity={0.5} />
        <directionalLight position={[2, 4, 5]} intensity={1} />
        {/* luz de contorno dorada desde atrás: separa el borde del teléfono del fondo negro */}
        <directionalLight position={[-3, 2, -4]} intensity={3} color="#c9a84c" />
        <Environment resolution={256}>
          <Lightformer form="rect" intensity={4} position={[0, 4, 3]} scale={[6, 1, 1]} color="#fff3d6" />
          <Lightformer form="rect" intensity={3} position={[-4, 0, 3]} rotation-y={Math.PI / 3} scale={[2, 6, 1]} color="#c9a84c" />
          <Lightformer form="rect" intensity={3} position={[4, 0, 1]} rotation-y={-Math.PI / 2} scale={[2, 8, 1]} color="#ffffff" />
        </Environment>
        <Ajuste>
          <Telefono paso={paso} clip={clip} poster={poster} reproducir={visible && !quieto} quieto={quieto} />
        </Ajuste>
      </Canvas>
    </div>
  )
}

export default LivePhone
