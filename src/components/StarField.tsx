import { useRef, useMemo } from 'react'
import { Points, PointMaterial } from '@react-three/drei'
import * as THREE from 'three'
import { SCALE_CONSTS } from '../constants'

export default function StarField({ count = 5000 }) {
  const pointsRef = useRef<THREE.Points>(null)

  const positions = useMemo(() => {
    const positions = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) {
      // Spread stars in a large sphere around the origin
      positions[i * 3] = (Math.random() - 0.5) * 100 * SCALE_CONSTS.distance
      positions[i * 3 + 1] = (Math.random() - 0.5) * 100 * SCALE_CONSTS.distance
      positions[i * 3 + 2] = (Math.random() - 0.5) * 100 * SCALE_CONSTS.distance
    }
    return positions
  }, [count])

  return (
    <Points ref={pointsRef} positions={positions}>
      <PointMaterial
        transparent
        color="#ffffff"
        size={2}
        sizeAttenuation={true}
        depthWrite={false}
      />
    </Points>
  )
}
