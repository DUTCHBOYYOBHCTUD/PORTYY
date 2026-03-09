import { Canvas } from '@react-three/fiber'
import { OrbitControls, Stars, Float, Text } from '@react-three/drei'
import InteractiveObject from '../components/InteractiveObject'

const objectMap = [
  { key: 'projects', label: 'Desk/Terminal', pos: [-2.5, 0.5, 0], color: '#00f7ff' },
  { key: 'education', label: 'Bookshelf', pos: [-0.8, 0.5, -1.2], color: '#9a4dff' },
  { key: 'certifications', label: 'Cert Wall', pos: [1.2, 0.5, -1], color: '#ff2bd6' },
  { key: 'skills', label: 'Tool Wall', pos: [2.8, 0.5, 0.2], color: '#00ff9c' },
  { key: 'vision', label: 'Window', pos: [0, 0.7, 1.6], color: '#00f7ff' },
  { key: 'contact', label: 'Comm Device', pos: [0, 0.4, -2.2], color: '#ff2bd6' }
]

const ApartmentScene = ({ onSelect }) => (
  <Canvas camera={{ position: [0, 2.5, 6], fov: 52 }}>
    <color attach="background" args={['#0a0a0f']} />
    <fog attach="fog" args={['#0a0a0f', 4, 15]} />
    <ambientLight intensity={0.3} />
    <pointLight color="#00f7ff" position={[2, 4, 3]} intensity={28} />
    <pointLight color="#ff2bd6" position={[-3, 3, -2]} intensity={16} />

    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.01, 0]}>
      <planeGeometry args={[20, 20]} />
      <meshStandardMaterial color="#11111b" />
    </mesh>

    {objectMap.map((obj) => (
      <Float key={obj.key} speed={2} floatIntensity={0.2}>
        <group>
          <InteractiveObject position={obj.pos} color={obj.color} onClick={() => onSelect(obj.key)} />
          <Text fontSize={0.2} position={[obj.pos[0], obj.pos[1] + 0.8, obj.pos[2]]} color={obj.color}>
            {obj.label}
          </Text>
        </group>
      </Float>
    ))}

    <Stars radius={50} depth={18} count={800} factor={3} fade speed={1} />
    <OrbitControls enablePan={false} minDistance={3} maxDistance={9} />
  </Canvas>
)

export default ApartmentScene
