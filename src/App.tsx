import './App.css'
import { Canvas } from '@react-three/fiber'
import { useRef } from "react";
import { Skybox } from "./components/Skybox";
import Spaceship from "./components/Spaceship";
import FollowCamera from "./components/FollowCamera";
import StarField from "./components/StarField";
import Solarsystem from "./components/Solarsystem";
import { Mesh } from "three";
import { Physics } from '@react-three/rapier';



function App() {
  const shipRef = useRef<Mesh>(null);

  return (
    <Canvas>
      <ambientLight intensity={0.2} />
      <directionalLight position={[10, 10, 10]} />
      <Skybox/>
      <Physics gravity={[0,0,0]} debug>
        <Solarsystem/>
        {/* <StarField count={5000} /> */}
        <Spaceship ref={shipRef} scale={0.001}/>
        <FollowCamera offset={[0,0.01,-0.05]}/>
      </Physics>
    </Canvas>
  )
}

export default App
