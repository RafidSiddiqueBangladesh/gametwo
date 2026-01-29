import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { useGameStore } from '@/store/gameStore';
import * as THREE from 'three';

const LANE_WIDTH = 2.5;
const JUMP_HEIGHT = 2;
const JUMP_DURATION = 0.5;

export function Player() {
  const meshRef = useRef<THREE.Group>(null);
  const { lane, isJumping, gameState, endJump } = useGameStore();
  
  const targetX = useRef(0);
  const jumpProgress = useRef(0);
  const isJumpingLocal = useRef(false);
  const bobOffset = useRef(0);

  useFrame((_, delta) => {
    if (!meshRef.current) return;
    
    // Update target position based on lane
    targetX.current = lane * LANE_WIDTH;
    
    // Smooth lane transition
    meshRef.current.position.x = THREE.MathUtils.lerp(
      meshRef.current.position.x,
      targetX.current,
      delta * 12
    );

    // Handle jump
    if (isJumping && !isJumpingLocal.current) {
      isJumpingLocal.current = true;
      jumpProgress.current = 0;
    }

    if (isJumpingLocal.current) {
      jumpProgress.current += delta / JUMP_DURATION;
      
      if (jumpProgress.current >= 1) {
        jumpProgress.current = 0;
        isJumpingLocal.current = false;
        meshRef.current.position.y = 0.5;
        endJump();
      } else {
        // Parabolic jump curve
        const jumpY = Math.sin(jumpProgress.current * Math.PI) * JUMP_HEIGHT;
        meshRef.current.position.y = 0.5 + jumpY;
      }
    }

    // Running animation bob when playing
    if (gameState === 'playing' && !isJumpingLocal.current) {
      bobOffset.current += delta * 15;
      meshRef.current.position.y = 0.5 + Math.abs(Math.sin(bobOffset.current)) * 0.1;
    }
  });

  return (
    <group ref={meshRef} position={[0, 0.5, 0]}>
      {/* Body */}
      <mesh position={[0, 0.3, 0]} castShadow>
        <capsuleGeometry args={[0.3, 0.6, 8, 16]} />
        <meshStandardMaterial color="#20b2aa" metalness={0.3} roughness={0.4} />
      </mesh>
      
      {/* Head */}
      <mesh position={[0, 1, 0]} castShadow>
        <sphereGeometry args={[0.25, 16, 16]} />
        <meshStandardMaterial color="#20b2aa" metalness={0.3} roughness={0.4} />
      </mesh>
      
      {/* Eyes */}
      <mesh position={[0.1, 1.05, 0.2]}>
        <sphereGeometry args={[0.06, 8, 8]} />
        <meshStandardMaterial color="#1a1a2e" />
      </mesh>
      <mesh position={[-0.1, 1.05, 0.2]}>
        <sphereGeometry args={[0.06, 8, 8]} />
        <meshStandardMaterial color="#1a1a2e" />
      </mesh>

      {/* Arms */}
      <mesh position={[0.4, 0.35, 0]} rotation={[0, 0, 0.3]} castShadow>
        <capsuleGeometry args={[0.1, 0.35, 4, 8]} />
        <meshStandardMaterial color="#20b2aa" metalness={0.3} roughness={0.4} />
      </mesh>
      <mesh position={[-0.4, 0.35, 0]} rotation={[0, 0, -0.3]} castShadow>
        <capsuleGeometry args={[0.1, 0.35, 4, 8]} />
        <meshStandardMaterial color="#20b2aa" metalness={0.3} roughness={0.4} />
      </mesh>
    </group>
  );
}
