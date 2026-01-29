import { Canvas } from '@react-three/fiber';
import { OrbitControls, PerspectiveCamera, Environment, Sky } from '@react-three/drei';
import { Player } from './Player';
import { Track } from './Track';
import { Obstacles } from './Obstacles';
import { GameLogic } from './GameLogic';
import { Suspense } from 'react';

function Scene() {
  return (
    <>
      {/* Camera */}
      <PerspectiveCamera makeDefault position={[0, 4, 8]} fov={60} />
      
      {/* Lighting */}
      <ambientLight intensity={0.6} />
      <directionalLight
        position={[10, 20, 10]}
        intensity={1.2}
        castShadow
        shadow-mapSize={[2048, 2048]}
        shadow-camera-far={100}
        shadow-camera-left={-20}
        shadow-camera-right={20}
        shadow-camera-top={20}
        shadow-camera-bottom={-20}
      />
      
      {/* Sky */}
      <Sky sunPosition={[100, 20, 100]} turbidity={0.5} rayleigh={0.5} />
      
      {/* Game elements */}
      <Player />
      <Track />
      <Obstacles />
      
      {/* Fog for depth */}
      <fog attach="fog" args={['#87ceeb', 30, 100]} />
    </>
  );
}

export function GameScene() {
  return (
    <div className="absolute inset-0">
      <Canvas shadows>
        <Suspense fallback={null}>
          <Scene />
        </Suspense>
      </Canvas>
      <GameLogic />
    </div>
  );
}
