import { useRef, useEffect } from 'react';
import { useFrame } from '@react-three/fiber';
import { useGameStore, Lane } from '@/store/gameStore';
import * as THREE from 'three';

const LANE_WIDTH = 2.5;
const SPAWN_DISTANCE = -80;
const DESPAWN_DISTANCE = 10;
const SPAWN_INTERVAL = 1.5;

interface ObstacleProps {
  id: string;
  lane: Lane;
  initialZ: number;
}

function Obstacle({ id, lane, initialZ }: ObstacleProps) {
  const meshRef = useRef<THREE.Group>(null);
  const { speed, gameState, removeObstacle, lane: playerLane, isJumping, endGame } = useGameStore();
  const positionZ = useRef(initialZ);

  useFrame((_, delta) => {
    if (!meshRef.current || gameState !== 'playing') return;

    // Move obstacle towards player
    positionZ.current += speed * delta;
    meshRef.current.position.z = positionZ.current;

    // Check collision
    if (positionZ.current > -2 && positionZ.current < 2) {
      if (lane === playerLane && !isJumping) {
        endGame();
      }
    }

    // Remove if past player
    if (positionZ.current > DESPAWN_DISTANCE) {
      removeObstacle(id);
    }
  });

  const x = lane * LANE_WIDTH;

  return (
    <group ref={meshRef} position={[x, 0, initialZ]}>
      {/* Main obstacle body */}
      <mesh position={[0, 0.6, 0]} castShadow>
        <boxGeometry args={[1.2, 1.2, 0.8]} />
        <meshStandardMaterial color="#ef4444" metalness={0.2} roughness={0.6} />
      </mesh>
      
      {/* Warning stripe */}
      <mesh position={[0, 0.6, 0.41]}>
        <boxGeometry args={[1.2, 0.3, 0.02]} />
        <meshStandardMaterial color="#fbbf24" />
      </mesh>
      
      {/* Top light */}
      <mesh position={[0, 1.35, 0]}>
        <sphereGeometry args={[0.15, 8, 8]} />
        <meshStandardMaterial color="#fef08a" emissive="#fef08a" emissiveIntensity={0.5} />
      </mesh>
    </group>
  );
}

export function Obstacles() {
  const { obstacles, addObstacle, gameState, distance } = useGameStore();
  const lastSpawnDistance = useRef(0);
  const obstacleIdRef = useRef(0);

  useEffect(() => {
    if (gameState === 'playing') {
      lastSpawnDistance.current = 0;
      obstacleIdRef.current = 0;
    }
  }, [gameState]);

  useFrame(() => {
    if (gameState !== 'playing') return;

    // Spawn new obstacles based on distance
    if (distance - lastSpawnDistance.current > SPAWN_INTERVAL * 15) {
      lastSpawnDistance.current = distance;
      
      // Random lane
      const lanes: Lane[] = [-1, 0, 1];
      const randomLane = lanes[Math.floor(Math.random() * lanes.length)];
      
      // Sometimes spawn two obstacles
      const spawnTwo = Math.random() > 0.7;
      
      addObstacle({
        id: `obstacle-${obstacleIdRef.current++}`,
        lane: randomLane,
        z: SPAWN_DISTANCE,
      });
      
      if (spawnTwo) {
        const remainingLanes = lanes.filter(l => l !== randomLane);
        const secondLane = remainingLanes[Math.floor(Math.random() * remainingLanes.length)];
        addObstacle({
          id: `obstacle-${obstacleIdRef.current++}`,
          lane: secondLane,
          z: SPAWN_DISTANCE,
        });
      }
    }
  });

  return (
    <>
      {obstacles.map((obstacle) => (
        <Obstacle
          key={obstacle.id}
          id={obstacle.id}
          lane={obstacle.lane}
          initialZ={obstacle.z}
        />
      ))}
    </>
  );
}
