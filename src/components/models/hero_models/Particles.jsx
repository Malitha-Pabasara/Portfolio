import { useEffect, useRef } from "react";

const Particles = ({ count = 200 }) => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    let width = 0;
    let height = 0;
    let frameId;
    let last = performance.now();

    const resize = () => {
      const dpr = window.devicePixelRatio || 1;
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    // One glowing silver dot, drawn once and reused for every star
    const sprite = document.createElement("canvas");
    sprite.width = sprite.height = 64;
    const sctx = sprite.getContext("2d");
    const gradient = sctx.createRadialGradient(32, 32, 0, 32, 32, 32);
    gradient.addColorStop(0, "rgba(255,255,255,1)");
    gradient.addColorStop(0.2, "rgba(235,240,250,1)");
    gradient.addColorStop(0.35, "rgba(192,204,224,0.45)");
    gradient.addColorStop(1, "rgba(192,204,224,0)");
    sctx.fillStyle = gradient;
    sctx.fillRect(0, 0, 64, 64);

    // depth: 0 = far (small, slow, dim), 1 = near (big, fast, bright)
    const stars = Array.from({ length: count }, () => {
      const depth = Math.pow(Math.random(), 2); // more far stars than near
      return {
        x: Math.random(),
        y: Math.random(),
        depth,
        radius: 0.3 + depth * 1.2,
        speed: 10 + depth * 30, // pixels per second
        phase: Math.random() * Math.PI * 2,
        twinkleSpeed: 1 + Math.random() * 3,
      };
    });

    const draw = (now) => {
      const delta = Math.min((now - last) / 1000, 0.05);
      last = now;

      ctx.clearRect(0, 0, width, height);
      ctx.globalCompositeOperation = "lighter";

      for (const s of stars) {
        s.y += (s.speed * delta) / (height || 1);
        if (s.y > 1.02) {
          s.y = -0.02;
          s.x = Math.random();
        }

        const wave =
          (Math.sin((now / 1000) * s.twinkleSpeed + s.phase) + 1) / 2;
        const flash = Math.pow(wave, 6);
        const size = s.radius * 6 * (1 + flash * 0.35); // includes the glow

        ctx.globalAlpha = Math.min(1, 0.35 + s.depth * 0.3 + flash * 0.65);
        ctx.drawImage(
          sprite,
          s.x * width - size / 2,
          s.y * height - size / 2,
          size,
          size,
        );
      }

      frameId = requestAnimationFrame(draw);
    };

    resize();
    const observer = new ResizeObserver(resize);
    observer.observe(canvas);
    frameId = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(frameId);
      observer.disconnect();
    };
  }, [count]);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: "absolute",
        inset: 0,
        width: "100%",
        height: "100%",
        pointerEvents: "none",
      }}
    />
  );
};

export default Particles;
