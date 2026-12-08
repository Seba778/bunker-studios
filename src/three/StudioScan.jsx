import { Suspense, useRef, useState } from 'react'
import { Canvas } from '@react-three/fiber'
import { Bounds, Center, OrbitControls, Splat, useGLTF } from '@react-three/drei'
import { useInView } from 'framer-motion'
import { useMenosMovimiento } from '../utils/motionPref'

function Modelo({ url }) {
  const { scene } = useGLTF(url)
  return <primitive object={scene} />
}

// Recorrido 3D del estudio a partir de un escaneo (.glb/.gltf de Polycam, o .splat de Luma).
// Gira solo y despacio hasta que la persona lo toma; arrastrar o flechas para girar.
function StudioScan({ url }) {
  const ref = useRef(null)
  const visible = useInView(ref, { margin: '100px' })
  const reduce = useMenosMovimiento()
  const [girando, setGirando] = useState(!reduce)
  const esSplat = /\.splat(\?|$)/i.test(url)

  return (
    <div ref={ref} className="three-canvas scan-canvas" tabIndex={0} aria-label="Vista 3D del estudio. Arrastra o usa las flechas para girarla.">
      <Canvas dpr={[1, 1.75]} camera={{ position: [4, 2.5, 6], fov: 45 }} frameloop={visible ? 'always' : 'never'}>
        <ambientLight intensity={0.9} />
        <directionalLight position={[5, 8, 5]} intensity={1.2} />
        <Suspense fallback={null}>
          {esSplat ? (
            <Splat src={url} />
          ) : (
            <Bounds fit clip observe margin={1.15}>
              <Center>
                <Modelo url={url} />
              </Center>
            </Bounds>
          )}
        </Suspense>
        <OrbitControls
          makeDefault
          autoRotate={girando}
          autoRotateSpeed={0.5}
          enablePan={false}
          enableDamping
          maxPolarAngle={Math.PI / 2.05}
          keyEvents
          onStart={() => setGirando(false)}
        />
      </Canvas>
    </div>
  )
}

export default StudioScan
