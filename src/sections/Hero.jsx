import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import ProfileCard from "../components/ProfileCard";
import AnimatedCounter from "../components/AnimatedCounter";
import Button from "../components/Button";
import { words } from "../constants";
import HeroExperience from "../components/models/hero_models/HeroExperience";

const Hero = () => {
  useGSAP(() => {
    gsap.fromTo(
      ".hero-text h1",
      { y: 50, opacity: 0 },
      { y: 0, opacity: 1, stagger: 0.2, duration: 1, ease: "power2.inOut" },
    );
  });

  return (
    <section id="hero" className="relative overflow-hidden">
      <div className="absolute top-0 left-0 z-10">
        <img src="/images/bg.png" alt="" />
      </div>

      <div className="relative hero-layout">
        <div className="absolute bottom-0 right-0 z-10">
          <img src="/images/bg.png" alt="" />
        </div>
        {/* LEFT: Hero Content */}
        <header className="flex flex-col justify-center border-2 border-white-50 w-full xl:w-[60%] md:px-20 px-5">
          {" "}
          <div className="flex flex-col gap-7">
            <div className="hero-text">
              <h1>
                Developing
                <span className="slide">
                  <span className="wrapper">
                    {words.map((word, index) => (
                      <span
                        key={index}
                        className="flex items-center md:gap-3 gap-1 pb-2"
                      >
                        <img
                          src={word.imgPath}
                          alt="person"
                          className="xl:size-12 md:size-10 size-7 md:p-2 p-1 rounded-full bg-white-50"
                        />
                        <span>{word.text}</span>
                      </span>
                    ))}
                  </span>
                </span>
              </h1>
              <h1>into Real Solutions</h1>
              <h1>One Project at a Time</h1>
            </div>
            <p className="text-white-50 md:text-xl relative z-10 pointer-events-none">
              It's Malitha, Computer Science undergraduate at the University of
              Ruhuna,
              <br />
              passionate about Full Stack Development and Software Engineering.
            </p>

            <Button
              text="Explore My Projects"
              className="md:w-80 md:h-16 w-60 h-12"
              id="counter"
            />
          </div>
        </header>

        {/* RIGHT: 3D Particles + Profile Card */}
        <div className="relative border-amber-200 border-2 flex justify-center items-center w-[40%] min-h-[500px]">
          {/* Background 3D Particles */}
          <div className="absolute inset-0 z-0">
            <HeroExperience />
          </div>

          {/* Foreground Profile Card */}
          <div className="relative border-2 border-white-50 z-10 flex items-center justify-center w-full">
            <ProfileCard
              name="Malitha Pabasara"
              title="Computer Science Undergraduate"
              handle="malitha"
              status="Available"
              contactText="Contact"
              avatarUrl="/images/profile.png"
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
              onContactClick={() => {
                window.location.href = "mailto:your-email@example.com";
              }}
            />
          </div>
        </div>
      </div>

      <AnimatedCounter />
    </section>
  );
};

export default Hero;
