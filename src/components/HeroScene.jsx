import { useEffect, useMemo, useRef } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import {
  CanvasTexture, EquirectangularReflectionMapping, MathUtils,
  SRGBColorSpace, Vector2, WebGLRenderer,
} from 'three'

// A small panoramic studio map gives the polished edges long softbox reflections.
function studioMap() {
  const canvas = document.createElement('canvas')
  canvas.width = 512
  canvas.height = 256
  const ctx = canvas.getContext('2d')
  const sky = ctx.createLinearGradient(0, 0, 0, 256)
  sky.addColorStop(0, '#adc9fa')
  sky.addColorStop(.35, '#22395e')
  sky.addColorStop(.52, '#040812')
  sky.addColorStop(.78, '#17243c')
  sky.addColorStop(1, '#070b14')
  ctx.fillStyle = sky
  ctx.fillRect(0, 0, 512, 256)
  for (const [x, y, w, h, color] of [
    [5, 55, 150, 16, '#d5edff'], [192, 20, 78, 55, '#ffffff'],
    [330, 70, 32, 132, '#3987ff'], [375, 50, 11, 140, '#e3faff'],
    [105, 85, 30, 90, '#ffffff'], [153, 98, 6, 85, '#39d5e8'],
    [415, 135, 70, 9, '#a6ddff'], [180, 198, 120, 7, '#739bff'],
  ]) {
    ctx.fillStyle = color
    ctx.fillRect(x, y, w, h)
  }
  const map = new CanvasTexture(canvas)
  map.mapping = EquirectangularReflectionMapping
  map.colorSpace = SRGBColorSpace
  return map
}

// Revolve a closed cross section with narrow bevels on both lips.
function profile(radius, height) {
  const r = radius
  const h = height / 2
  const inner = r - .135
  return [
    [r-.02, -h], [r-.005, -h+.006], [r, -h+.02],
    [r, h-.02], [r-.005, h-.006], [r-.02, h],
    [inner+.018, h], [inner, h-.016], [inner, -h+.016],
    [inner+.018, -h], [r-.02, -h],
  ].map(([x,y]) => new Vector2(x,y))
}

const bands = [
  // Height above the core, radius, thickness, tilt and signed radians per second.
  [-1.33, .51, .09, .125, .64],
  [-1.04, 1.01, .15, .074, -.49],
  [-.61, 1.37, .225, .072, .39],
  [-.105, 1.54, .29, .064, -.32],
  [.42, 1.46, .25, .077, .43],
  [.91, 1.16, .19, .084, -.54],
  [1.28, .68, .135, .112, .69],
].map(([y, radius, height, tilt, speed]) => ({
  y, radius, height, tilt, speed, shape: profile(radius, height),
}))

function Sculpture({ pointer, reduced, onReady, onFailure }) {
  const group = useRef()
  const orbits = useRef([])
  const keyLight = useRef()
  const dust = useRef()
  const time = useRef(0)
  const gl = useThree(state => state.gl)
  const compact = useThree(state => state.size.width <= 430)
  const map = useMemo(studioMap, [])
  const particles = useMemo(() => {
    const positions = new Float32Array((compact ? 42 : 108) * 3)
    for (let i = 0; i < positions.length; i++) positions[i] = (Math.random() - .5) * 5
    return positions
  }, [compact])

  useEffect(() => {
    const canvas = gl.domElement
    canvas.addEventListener('webglcontextlost', onFailure)
    return () => {
      canvas.removeEventListener('webglcontextlost', onFailure)
      map.dispose()
    }
  }, [gl, map, onFailure])

  useFrame((_, delta) => {
    const dt = Math.min(delta, .12)
    if (!time.current) onReady()
    time.current += dt * (reduced ? .3 : 1)
    const t = time.current
    const object = group.current
    const { x, y } = reduced ? { x: 0, y: 0 } : pointer.current
    // Move the soft highlight with the pointer so the bevels read as metal.
    const light = keyLight.current.position
    light.x = MathUtils.damp(light.x, -1.55 + x * .48, 4, dt)
    light.y = MathUtils.damp(light.y, .68 - y * .38, 4, dt)
    object.rotation.x = MathUtils.damp(object.rotation.x, .39 + .23 * Math.sin(t * .8) + y * .15, 4, dt)
    object.rotation.z = MathUtils.damp(object.rotation.z, -.59 + .32 * Math.sin(t * .65) + x * .19, 4, dt)
    object.rotation.y = .35 * Math.sin(t * .56)
    object.position.y = .055 * Math.sin(t * .85)
    // Each pivot is at the core. Spin the tilted axis so the ring itself
    // changes orientation, even when the highlight is behind the sphere.
    for (let i = 0; i < bands.length; i++) {
      const { speed, tilt } = bands[i]
      orbits.current[i].rotation.set(tilt, t * speed * 2.2 + i * 2.4, 0, 'YXZ')
    }
    dust.current.rotation.y = t * .027
    dust.current.rotation.z = t * .016
  })

  return (
    <>
      <directionalLight position={[3, 6, 4]} intensity={2.2} />
      <pointLight ref={keyLight} position={[-1.55, .68, 1.4]} color="#63ccff" intensity={9} />
      <pointLight position={[1.6, -.5, -.6]} color="#195fff" intensity={7} />
      <group ref={group} rotation={[.35, 0, -.59]}>
        <mesh>
          <sphereGeometry args={[.94, compact ? 36 : 64, compact ? 24 : 40]} />
          <meshPhysicalMaterial color="#122a50" metalness={.74} roughness={.13}
            clearcoat={1} clearcoatRoughness={.06} envMap={map} envMapIntensity={1.7} />
        </mesh>
        {bands.map(({ y, radius, height, shape }, index) => (
          <group key={y} ref={pivot => { orbits.current[index] = pivot }}>
            <group position={[0, y, 0]}>
              <mesh>
                <latheGeometry args={[shape, compact ? 80 : 128]} />
                <meshStandardMaterial color="#abc2e2" envMap={map} envMapIntensity={2.25}
                  metalness={.96} roughness={.185} />
              </mesh>
              <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, height / 2, 0]}>
                <torusGeometry args={[radius - .02, .008, 6, compact ? 64 : 96]} />
                <meshBasicMaterial color={index === 3 || index === 5 ? '#53deff' : '#87a3c5'} />
              </mesh>
              {/* Opposing inlays keep the spin visible on both sides of the core. */}
              <mesh>
                <cylinderGeometry args={[radius + .003, radius + .003, height * .26, 14, 1, true, 0, .65]} />
                <meshBasicMaterial color="#63e7ff" />
              </mesh>
              <mesh rotation={[0, Math.PI, 0]}>
                <cylinderGeometry args={[radius + .003, radius + .003, height * .26, 9, 1, true, 0, .4]} />
                <meshBasicMaterial color="#82baff" />
              </mesh>
            </group>
          </group>
        ))}
      </group>
      <points ref={dust}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[particles, 3]} />
        </bufferGeometry>
        <pointsMaterial color="#87cdff" transparent opacity={.55} size={.015} depthWrite={false} />
      </points>
    </>
  )
}

// Fiber releases the context on unmount, including after a GPU reset.
function createRenderer(canvas) {
  const renderer = new WebGLRenderer({ canvas, alpha: true, antialias: true })
  const release = renderer.forceContextLoss.bind(renderer)
  renderer.forceContextLoss = () => {
    if (!renderer.getContext().isContextLost()) release()
  }
  return renderer
}

export default function HeroScene({ active, ...props }) {
  return (
    <Canvas aria-hidden="true" camera={{ position: [0, 0, 6], fov: 38 }} dpr={[1, 1.25]}
      gl={createRenderer} frameloop={active ? 'always' : 'never'}>
      <Sculpture {...props} />
    </Canvas>
  )
}
