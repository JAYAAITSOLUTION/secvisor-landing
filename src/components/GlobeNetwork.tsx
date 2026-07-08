import { useRef, useMemo, useEffect } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import * as THREE from 'three'

// Traveling line data structure
interface TravelingLine {
  id: number
  alpha: number
  speed: number
  color: string
  startPoint: THREE.Vector3
  endPoint: THREE.Vector3
}

// Precompute icosahedron edge vertices
function getIcosahedronEdges(radius: number, detail: number): THREE.Vector3[] {
  const icoGeo = new THREE.IcosahedronGeometry(radius, detail)
  const edgesGeo = new THREE.EdgesGeometry(icoGeo)
  const positions = edgesGeo.attributes.position
  const points: THREE.Vector3[] = []
  for (let i = 0; i < positions.count; i++) {
    points.push(new THREE.Vector3().fromBufferAttribute(positions, i))
  }
  edgesGeo.dispose()
  icoGeo.dispose()
  return points
}

const EDGE_POINTS = getIcosahedronEdges(1, 2)
const COLORS = ['#0511F2', '#4369D9', '#F2913D']

function getRandomEdgePair(): [THREE.Vector3, THREE.Vector3] {
  const idx = Math.floor(Math.random() * (EDGE_POINTS.length / 2)) * 2
  return [EDGE_POINTS[idx], EDGE_POINTS[idx + 1]]
}

function WireframeGlobe() {
  const groupRef = useRef<THREE.Group>(null)

  const lineGeos = useMemo(() => {
    const icoGeo = new THREE.IcosahedronGeometry(1, 2)
    const edgesGeo = new THREE.EdgesGeometry(icoGeo)
    const linePositions = edgesGeo.attributes.position

    const geos: THREE.BufferGeometry[] = []
    for (let i = 0; i < linePositions.count; i += 2) {
      const geo = new THREE.BufferGeometry()
      const pts = [
        new THREE.Vector3().fromBufferAttribute(linePositions, i),
        new THREE.Vector3().fromBufferAttribute(linePositions, i + 1),
      ]
      geo.setFromPoints(pts)
      geos.push(geo)
    }

    edgesGeo.dispose()
    icoGeo.dispose()
    return geos
  }, [])

  const sphereGeo = useMemo(() => new THREE.IcosahedronGeometry(1, 3), [])

  useFrame((_, delta) => {
    if (groupRef.current) {
      groupRef.current.rotation.y += delta * 0.08
    }
  })

  return (
    <group ref={groupRef} scale={2.2} rotation={[0, 0, Math.PI / 6]}>
      {/* Inner sphere - subtle glow */}
      <mesh geometry={sphereGeo}>
        <meshBasicMaterial
          color="#0511F2"
          transparent
          opacity={0.03}
          side={THREE.BackSide}
        />
      </mesh>

      {/* Wireframe lines */}
      {lineGeos.map((geo, idx) => (
        <lineSegments key={`wire-${idx}`} geometry={geo}>
          <lineBasicMaterial color="#0511F2" transparent opacity={0.12} />
        </lineSegments>
      ))}

      {/* Traveling Data Lines */}
      <TravelingLines />
    </group>
  )
}

function TravelingLines() {
  const linesRef = useRef<TravelingLine[]>([])
  const lineIdCounter = useRef(0)
  const groupRef = useRef<THREE.Group>(null)

  // Initialize some lines
  useEffect(() => {
    const initialLines: TravelingLine[] = []
    for (let j = 0; j < 8; j++) {
      const [start, end] = getRandomEdgePair()
      initialLines.push({
        id: lineIdCounter.current++,
        alpha: Math.random(),
        speed: Math.random() * 0.008 + 0.003,
        color: COLORS[Math.floor(Math.random() * COLORS.length)],
        startPoint: start.clone(),
        endPoint: end.clone(),
      })
    }
    linesRef.current = initialLines
  }, [])

  useFrame(() => {
    // Update existing lines
    linesRef.current = linesRef.current.filter((line) => {
      line.alpha += line.speed
      if (line.alpha > 1) {
        // Respawn with new edge pair
        const [start, end] = getRandomEdgePair()
        line.alpha = 0
        line.speed = Math.random() * 0.012 + 0.004
        line.color = COLORS[Math.floor(Math.random() * COLORS.length)]
        line.startPoint.copy(start)
        line.endPoint.copy(end)
      }
      return true
    })

    // Spawn new lines probabilistically
    if (Math.random() < 0.02 && linesRef.current.length < 15) {
      const [start, end] = getRandomEdgePair()
      linesRef.current.push({
        id: lineIdCounter.current++,
        alpha: 0,
        speed: Math.random() * 0.012 + 0.004,
        color: COLORS[Math.floor(Math.random() * COLORS.length)],
        startPoint: start.clone(),
        endPoint: end.clone(),
      })
    }
  })

  return (
    <group ref={groupRef}>
      {linesRef.current.map((line) => (
        <AnimatedLine key={line.id} line={line} />
      ))}
    </group>
  )
}

function AnimatedLine({ line }: { line: TravelingLine }) {
  const geoRef = useRef<THREE.BufferGeometry>(null)

  useFrame(() => {
    if (!geoRef.current) return

    const progress = line.alpha
    const currentPos = new THREE.Vector3().lerpVectors(
      line.startPoint,
      line.endPoint,
      progress
    )

    // Create a short dash behind the head
    const tailProgress = Math.max(0, progress - 0.15)
    const tailPos = new THREE.Vector3().lerpVectors(
      line.startPoint,
      line.endPoint,
      tailProgress
    )

    const positions = new Float32Array([
      tailPos.x, tailPos.y, tailPos.z,
      currentPos.x, currentPos.y, currentPos.z,
    ])

    geoRef.current.setAttribute(
      'position',
      new THREE.BufferAttribute(positions, 3)
    )
    geoRef.current.attributes.position.needsUpdate = true
  })

  return (
    <primitive object={new THREE.Line(
      new THREE.BufferGeometry(),
      new THREE.LineBasicMaterial({
        color: line.color,
        transparent: true,
        opacity: 0.8,
      })
    )}>
      <bufferGeometry ref={geoRef} />
    </primitive>
  )
}

function Scene() {
  const groupRef = useRef<THREE.Group>(null)
  const mouseRef = useRef({ x: 0, y: 0 })
  const targetRot = useRef({ x: 0, y: 0 })

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      mouseRef.current.x = (e.clientX / window.innerWidth - 0.5) * 2
      mouseRef.current.y = (e.clientY / window.innerHeight - 0.5) * 2
    }
    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [])

  useFrame((_, delta) => {
    if (!groupRef.current) return
    targetRot.current.x = mouseRef.current.y * 0.08
    targetRot.current.y = mouseRef.current.x * 0.08

    groupRef.current.rotation.x +=
      (targetRot.current.x - groupRef.current.rotation.x) * delta * 2
    groupRef.current.rotation.y +=
      (targetRot.current.y - groupRef.current.rotation.y) * delta * 2
  })

  return (
    <group ref={groupRef}>
      <WireframeGlobe />
    </group>
  )
}

export default function GlobeNetwork() {
  return (
    <div className="w-full h-full">
      <Canvas
        camera={{ position: [0, 0, 5], fov: 50 }}
        dpr={[1, 1.5]}
        gl={{ antialias: true, alpha: true }}
      >
        <ambientLight intensity={0.5} />
        <Scene />
      </Canvas>
    </div>
  )
}
