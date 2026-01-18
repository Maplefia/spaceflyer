import { PerspectiveCamera } from '@react-three/drei'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { useRef } from 'react'

type Props = {
    offset?: [number, number, number]
    targetName?: string
}

export default function FollowCamera({ offset = [0, 10, -50], targetName = 'Ship' }: Props) {

    const cameraRef = useRef<THREE.PerspectiveCamera>(null);
    const { scene } = useThree();
    const shipRef = useRef<THREE.Object3D | null>(null);

    useFrame(() => {
        // Find ship by name if we haven't yet
        if (!shipRef.current && scene) {
            const found = scene.getObjectByName(targetName);
            if (found) shipRef.current = found;
        }

        if(!shipRef.current || !cameraRef.current) return;
        const target = shipRef.current;
        const camera = cameraRef.current;

        const relativeOffset = new THREE.Vector3(...offset);
        relativeOffset.applyQuaternion(target.quaternion)

        const desiredPosition = target.position.clone().add(relativeOffset)
        camera.position.lerp(desiredPosition, 1)
        camera.lookAt(target.position)
    })

    return (
        <PerspectiveCamera ref={cameraRef} makeDefault fov={75} near={0.001} far={10000}/>
    )
}