import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { useGameStore } from '@/store/gameStore';
import * as THREE from 'three';

const TRACK_LENGTH = 100;
const TRACK_WIDTH = 10;

export function Track() {
  const trackRef = useRef<THREE.Group>(null);
  const { speed, gameState } = useGameStore();
  
  const offset = useRef(0);

  useFrame((_, delta) => {
    if (gameState !== 'playing') return;
    
    offset.current = (offset.current + speed * delta) % 10;
  });

  return (
    <group ref={trackRef}>
      {/* Main ground - grass */}
      <mesh position={[0, -0.5, -TRACK_LENGTH / 2 + 5]} receiveShadow>
        <boxGeometry args={[50, 1, TRACK_LENGTH + 50]} />
        <meshStandardMaterial color="#4ade80" />
      </mesh>

      {/* Track surface */}
      <mesh position={[0, -0.01, -TRACK_LENGTH / 2 + 5]} receiveShadow>
        <boxGeometry args={[TRACK_WIDTH, 0.1, TRACK_LENGTH + 50]} />
        <meshStandardMaterial color="#374151" />
      </mesh>

      {/* Lane lines */}
      {[-2.5, 2.5].map((x, i) => (
        <mesh key={i} position={[x, 0.01, -TRACK_LENGTH / 2 + 5]}>
          <boxGeometry args={[0.1, 0.05, TRACK_LENGTH + 50]} />
          <meshStandardMaterial color="#fbbf24" />
        </mesh>
      ))}

      {/* Center line markers */}
      {Array.from({ length: 20 }).map((_, i) => (
        <mesh key={`center-${i}`} position={[0, 0.01, -i * 5 - 2.5]}>
          <boxGeometry args={[0.15, 0.05, 2]} />
          <meshStandardMaterial color="#9ca3af" />
        </mesh>
      ))}

      {/* Side decorations - trees/bushes */}
      {Array.from({ length: 15 }).map((_, i) => (
        <group key={`deco-${i}`}>
          {/* Left side */}
          <mesh position={[-8, 0.5, -i * 7 - 5]} castShadow>
            <coneGeometry args={[0.8, 2, 6]} />
            <meshStandardMaterial color="#22c55e" />
          </mesh>
          <mesh position={[-8, -0.25, -i * 7 - 5]}>
            <cylinderGeometry args={[0.15, 0.2, 0.5, 8]} />
            <meshStandardMaterial color="#92400e" />
          </mesh>
          
          {/* Right side */}
          <mesh position={[8, 0.5, -i * 7 - 8]} castShadow>
            <coneGeometry args={[0.8, 2, 6]} />
            <meshStandardMaterial color="#16a34a" />
          </mesh>
          <mesh position={[8, -0.25, -i * 7 - 8]}>
            <cylinderGeometry args={[0.15, 0.2, 0.5, 8]} />
            <meshStandardMaterial color="#92400e" />
          </mesh>
        </group>
      ))}
    </group>
  );
}
