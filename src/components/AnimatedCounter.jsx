import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import { counterItems } from "../constants";

gsap.registerPlugin(ScrollTrigger);

const AnimatedCounter = () => {
  const counterRef = useRef(null);
  const countersRef = useRef([]);

  useGSAP(
    () => {
      countersRef.current.forEach((counter) => {
        if (!counter) return;

        const numberElement = counter.querySelector(".counter-number");

        if (!numberElement) return;

        gsap.fromTo(
          numberElement,
          {
            opacity: 0,
            y: 20,
          },
          {
            opacity: 1,
            y: 0,
            duration: 1,
            ease: "power2.out",
            scrollTrigger: {
              trigger: counterRef.current,
              start: "top 80%",
              once: true,
            },
          },
        );
      });
    },
    { scope: counterRef },
  );

  return (
    <div id="counter" ref={counterRef} className="padding-x-lg xl:mt-0 mt-32">
      <div className="mx-auto grid-4-cols">
        {counterItems.map((item, index) => (
          <div
            key={index}
            ref={(element) => (countersRef.current[index] = element)}
            className="
              group
              relative
              overflow-hidden
              flex
              flex-col
              justify-center
              min-h-[210px]
              p-8
              md:p-10
              rounded-2xl
              bg-white/[0.03]
              backdrop-blur-xl
              border
              border-white/[0.08]
              shadow-[0_8px_32px_rgba(0,0,0,0.2)]
              transition-all
              duration-500
              ease-out
              hover:-translate-y-2
              hover:bg-white/[0.06]
              hover:border-violet-950/30
              hover:shadow-[0_15px_40px_rgba(34,211,238,0.08)]
            "
          >
            {/* Background Glow */}
            <div
              className="
                absolute
                -top-20
                -right-20
                size-40
                rounded-full
                bg-violet-400/10
                blur-[70px]
                opacity-0
                transition-opacity
                duration-500
                group-hover:opacity-100
              "
            />

            {/* Card Content */}
            <div className="relative z-10">
              {/* Main Text */}
              <div
                className="
                  counter-number
                  text-white
                  text-4xl
                  md:text-5xl
                  font-bold
                  tracking-tight
                  mb-3
                  transition-colors
                  duration-300
                  group-hover:text-violet-400
                "
              >
                {item.value}
              </div>

              {/* Sub Text */}
              <p className="text-blue-50/70 text-sm md:text-base font-medium tracking-wide">
                {item.label}
              </p>
            </div>

            {/* Bottom Gradient Line */}
            <div
              className="
                absolute
                bottom-0
                left-0
                h-[2px]
                w-0
                bg-gradient-to-r
                from-violet-400
                via-violet-950
                to-transparent
                transition-all
                duration-700
                group-hover:w-full
              "
            />
          </div>
        ))}
      </div>
    </div>
  );
};

export default AnimatedCounter;
