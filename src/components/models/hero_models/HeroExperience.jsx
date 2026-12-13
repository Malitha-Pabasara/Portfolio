import { Canvas } from "@react-three/fiber";

import Particles from "./Particles";

const HeroExperience = () => {
  return (
    <Canvas camera={{ position: [0, 0, 15], fov: 45 }}>
      <Particles count={100} />
    </Canvas>
  );
};

export default HeroExperience;
