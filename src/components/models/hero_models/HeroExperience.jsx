import { Canvas } from "@react-three/fiber";

import Particles from "./Particles";
import ProfileCard from "../../ProfileCard";

const HeroExperience = () => {
  return (
    <div className="relative border-2 border-amber-300 w-full h-[500px] flex items-center justify-center">
      {/* 3D Particle Background */}
      <div className="absolute inset-0 z-0">
        <Canvas
          camera={{
            position: [0, 0, 15],
            fov: 45,
          }}
          dpr={[1, 1.5]}
          gl={{
            alpha: true,
            antialias: false,
            powerPreference: "low-power",
          }}
        >
          <Particles count={180} />
        </Canvas>
      </div>

      {/* Profile Card Foreground */}
      <div className=" border-2 border-white-50 z-10 flex items-center justify-center w-full">
        <ProfileCard
          name="Javi A. Torres"
          title="Software Engineer"
          handle="javicodes"
          status="Online"
          contactText="Contact"
          avatarUrl="/path/to/portrait.png"
          iconUrl="/images/iconpattern.png"
          holo={0.8}
          glare={0.5}
          tiltStrength={12}
          parallax={8}
          radius={16}
          enableTilt
          intro
          showUserInfo
          enableMobileTilt={false}
          theme="dark"
          onContactClick={() => console.log("Contact clicked")}
        />
      </div>
    </div>
  );
};

export default HeroExperience;
