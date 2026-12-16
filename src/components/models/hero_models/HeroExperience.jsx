import Particles from "./Particles";

const HeroExperience = () => {
  return (
    <div
      style={{
        position: "relative",
        width: "100%",
        height: "100vh",
      }}
    >
      <Particles count={100} />
    </div>
  );
};

export default HeroExperience;
