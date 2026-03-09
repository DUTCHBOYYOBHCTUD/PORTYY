import { useRef, useState } from 'react'
import { useFrame } from '@react-three/fiber'

const InteractiveObject = ({ position, color, name, onClick }) => {
  const mesh = useRef()
  const [hovered, setHovered] = useState(false)

  useFrame((_, delta) => {
    if (mesh.current) {
      mesh.current.rotation.y += delta * 0.2
      mesh.current.scale.x = mesh.current.scale.y = mesh.current.scale.z = hovered ? 1.08 : 1
    }
  })

  return (
    <mesh
      ref={mesh}
      position={position}
      onPointerOver={() => setHovered(true)}
      onPointerOut={() => setHovered(false)}
      onClick={onClick}
    >
      <boxGeometry args={[0.9, 0.9, 0.9]} />
      <meshStandardMaterial emissive={hovered ? color : '#000000'} emissiveIntensity={hovered ? 1.2 : 0.25} color={color} />
    </mesh>
  )
}

export default InteractiveObject
