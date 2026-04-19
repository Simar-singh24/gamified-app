import { useEffect, useRef } from "react";

export default function TubesCursor() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current!;
    const ctx = canvas.getContext("2d")!;

    let width = window.innerWidth;
    let height = window.innerHeight;

    canvas.width = width;
    canvas.height = height;

    const points: { x: number; y: number; life: number }[] = [];

    const colors = ["#00D9FF", "#A855F7", "#BFFF00"];

    const handleMove = (e: PointerEvent) => {
      points.push({
        x: e.clientX,
        y: e.clientY,
        life: 0,
      });

      if (points.length > 60) {
        points.shift();
      }
    };

    window.addEventListener("pointermove", handleMove);

    const draw = () => {
      ctx.clearRect(0, 0, width, height);

      ctx.globalCompositeOperation = "lighter";

      points.forEach((p, i) => {
        const age = p.life / 60;
        const alpha = 1 - age;

        colors.forEach((color, index) => {
          ctx.beginPath();
          ctx.arc(
            p.x,
            p.y,
            8 + index * 4 - age * 8,
            0,
            Math.PI * 2
          );

          ctx.fillStyle = color;
          ctx.globalAlpha = alpha * 0.6;

          ctx.shadowBlur = 30;
          ctx.shadowColor = color;

          ctx.fill();
        });

        p.life++;
      });

      for (let i = points.length - 1; i >= 0; i--) {
        if (points[i].life > 60) {
          points.splice(i, 1);
        }
      }

      requestAnimationFrame(draw);
    };

    draw();

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width;
      canvas.height = height;
    };

    window.addEventListener("resize", resize);

    return () => {
      window.removeEventListener("pointermove", handleMove);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-[9999]"
      style={{ mixBlendMode: "screen" }}
    />
  );
}