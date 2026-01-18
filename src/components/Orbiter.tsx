import { RapierRigidBody, RigidBody, BallCollider } from "@react-three/rapier";
import { useRef, type RefObject } from "react";
import { Vector3, ArrowHelper, type BufferGeometry, type MeshStandardMaterial } from "three";
import { SCALE_CONSTS } from "../constants";
import { useFrame,  } from "@react-three/fiber";
import { useReady } from "../hooks/useReady";
import CelestialReady, {type CelestialReadyState} from "../hooks/CelestialReady";

type OrbiterTypes = {
    geometry: BufferGeometry,
    material: MeshStandardMaterial,
    axis: [x: number, y: number, z: number],
    distanceAU: number,
    attractor: RefObject<RapierRigidBody | null>,
    orbitalPeriod: number,
    mass: number, 
    ref?: RefObject<RapierRigidBody | null> | null,
    scale?: number,
    colliderRadius?: number,
    /** Optional multiplier to tune tangential speed per-body */
    speedMultiplier?: number,
    name: keyof CelestialReadyState 
    attractorName: keyof CelestialReadyState,
    rotationAxis: Vector3
    rotationSpeed: number
}

export default function Orbiter({geometry, material, axis, distanceAU, attractor, orbitalPeriod, mass, scale=1, colliderRadius=5, speedMultiplier=1, attractorName, name, ref=null, rotationAxis, rotationSpeed}: OrbiterTypes) {
    const initialised = useRef(false);
    const internalRef = useRef<RapierRigidBody | null>(null);
    const tangentialSpeed = useRef(0);
    const initialVelocityKick = useRef(false);
    const celestialReady = useReady(CelestialReady)
    const orbiterRef = ref || internalRef;
    
    useFrame(() => {
        if (!attractor || initialised.current || !orbiterRef.current || !attractor.current) return;

        if (!celestialReady[attractorName]) {
            console.log("oops, " + attractorName + " is not ready")
            return
        };

        const attractorPos = attractor.current.translation();
        console.log("Attractor found", attractor.current.userData, attractorPos)

        orbiterRef.current.setTranslation(
            {
                x: attractorPos.x,
                y: attractorPos.y,
                z: attractorPos.z + distanceAU * SCALE_CONSTS.distance 
            },
            true)
        console.log("Planet initial position: ", orbiterRef.current.translation())

        orbiterRef.current.setAngvel(
            rotationAxis.normalize().multiplyScalar(rotationSpeed * SCALE_CONSTS.time), 
            true
        );

        CelestialReady.setBodyReady(name)
        initialised.current = true
    })

    useFrame((_, delta) => {
        if (!initialised.current || !attractor || !attractor.current || !orbiterRef.current) return;

        const attractorPos = attractor.current.translation();
        const planetPos = orbiterRef.current.translation();
        const pullVector = new Vector3().subVectors(attractorPos, planetPos);
        const pullDistance = pullVector.length()

        if (!initialVelocityKick.current) {
            
            tangentialSpeed.current = (2 * Math.PI * pullDistance / (orbitalPeriod * 31557600 / SCALE_CONSTS.time)) * speedMultiplier
            const perpVector = new Vector3(0,1,0);
            const tangentDir = new Vector3().crossVectors(pullVector, perpVector).normalize();
            const tangentialVelocity = tangentDir.clone().multiplyScalar(tangentialSpeed.current);
            const attractorVelocity = attractor.current.linvel();
            // Give the orbiter the parent's velocity so it stays bound while parent moves
            const combinedVelocity = {
                x: tangentialVelocity.x + attractorVelocity.x,
                y: tangentialVelocity.y + attractorVelocity.y,
                z: tangentialVelocity.z + attractorVelocity.z,
            };


            orbiterRef.current.setLinvel(combinedVelocity, true);


            initialVelocityKick.current = true;
            return
        }
        const massAttractor = attractor.current.mass();
        const massPlanet = orbiterRef.current.mass();

        //mv^2/r version
        // const forceMagnitude = (massPlanet * tangentialSpeed.current ** 2) / pullDistance;

        const G = (pullDistance * tangentialSpeed.current ** 2) / massAttractor
        const forceMagnitude = G * massAttractor * massPlanet / (pullDistance ** 2)
    
        const forceVector = pullVector.normalize().multiplyScalar(forceMagnitude * delta);
        orbiterRef.current.applyImpulse(forceVector, true);
    })

    return (
        <RigidBody type="dynamic" canSleep={false} ref={orbiterRef} colliders={false} angularDamping={0}>
            <mesh geometry={geometry} material={material} rotation={axis} scale={SCALE_CONSTS.bodyScale * 2 * scale}/>
            <primitive 
                object={new ArrowHelper(
                    rotationAxis.normalize(), // Direction (matches rotationAxis)
                    new Vector3(0, 0, 0),               // Origin (center of planet)
                    1000,                                 // Length (make it larger than planet radius)
                    0xff0000                            // Colour
                )} 
                />
            <BallCollider args={[colliderRadius]} mass={mass} />
        </RigidBody>
    )

}

/**Just velocity version - swap useFrame out */
// useFrame(() => {
//     if (!initialised.current || !attractor || !attractor.current || !orbiterRef.current) return;

//     const attractorPos = attractor.current.translation();
//     const planetPos = orbiterRef.current.translation();
//     const perpVector = new Vector3(0,1,0);
//     const auDistanceVector = new Vector3().subVectors(planetPos, attractorPos);

//     //Calculate standard tangential velocity
//     const scaledTangentialSpeed = 2 * Math.PI * auDistanceVector.length() / (orbitalPeriod / SCALE_CONSTS.time)

    
//     const tangentDir = new Vector3().crossVectors(perpVector, auDistanceVector).normalize();
//     const tangentialVelocity = tangentDir.clone().multiplyScalar(scaledTangentialSpeed);

//     console.log("auDistance:", auDistanceVector.length(), "auDistanceVector:",auDistanceVector, "tangentDir", tangentDir, tangentialVelocity)

//     orbiterRef.current.setLinvel(
//       { x: tangentialVelocity.x, y: tangentialVelocity.y, z: tangentialVelocity.z },
//       true
//     );
// })


