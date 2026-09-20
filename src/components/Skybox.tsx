import { Environment } from '@react-three/drei'

export function Skybox() {
  return (
    <Environment
      background
      blur={0.03}
      files={[
        '/skybox/px.png',
        '/skybox/nx.png',
        '/skybox/py.png',
        '/skybox/ny.png',
        '/skybox/pz.png',
        '/skybox/nz.png',
      ]}
    />
  )
}