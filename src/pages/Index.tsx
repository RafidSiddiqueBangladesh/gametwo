import { GameScene } from '@/components/game/GameScene';
import { GameUI } from '@/components/game/GameUI';

const Index = () => {
  return (
    <div className="relative w-full h-screen overflow-hidden bg-gradient-to-b from-[hsl(200,85%,70%)] to-[hsl(200,90%,85%)]">
      <GameScene />
      <GameUI />
    </div>
  );
};

export default Index;
