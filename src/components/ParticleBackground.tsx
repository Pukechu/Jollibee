import React, { useEffect, useState } from "react";

interface Particle {
  id: number;
  x: number;
  size: number;
  color: string;
  delay: number;
  duration: number;
  rotation: number;
  type: "circle" | "star" | "rect";
}

export default function ParticleBackground() {
  const [particles, setParticles] = useState<Particle[]>([]);

  useEffect(() => {
    const colors = [
      "#D40000", // Jollibee Red
      "#FFC200", // Jollibee Yellow
      "#FFFFFF", // White
      "#FF8A00", // Warm Orange
    ];
    
    const types: ("circle" | "star" | "rect")[] = ["circle", "star", "rect"];

    const generated = Array.from({ length: 40 }).map((_, i) => ({
      id: i,
      x: Math.random() * 100, // percentage offset
      size: Math.random() * 14 + 6, // 6px to 20px
      color: colors[Math.floor(Math.random() * colors.length)],
      delay: Math.random() * 5, // up to 5s offset
      duration: Math.random() * 8 + 6, // 6s to 14s fall time
      rotation: Math.random() * 360,
      type: types[Math.floor(Math.random() * types.length)]
    }));

    setParticles(generated);
  }, []);

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
      {particles.map((p) => (
        <div
          key={p.id}
          className="absolute opacity-80"
          style={{
            left: `${p.x}%`,
            top: "-20px",
            animationName: "confetti-fall",
            animationDuration: `${p.duration}s`,
            animationTimingFunction: "linear",
            animationDelay: `${p.delay}s`,
            animationIterationCount: "infinite",
          }}
        >
          {p.type === "circle" && (
            <div
              className="rounded-full shadow-xs"
              style={{
                width: `${p.size}px`,
                height: `${p.size}px`,
                backgroundColor: p.color,
                transform: `rotate(${p.rotation}deg)`,
              }}
            />
          )}

          {p.type === "rect" && (
            <div
              className="rounded-xs shadow-xs"
              style={{
                width: `${p.size}px`,
                height: `${p.size * 1.5}px`,
                backgroundColor: p.color,
                transform: `rotate(${p.rotation}deg)`,
              }}
            />
          )}

          {p.type === "star" && (
            <svg
              viewBox="0 0 24 24"
              style={{
                width: `${p.size * 1.4}px`,
                height: `${p.size * 1.4}px`,
                fill: p.color,
                transform: `rotate(${p.rotation}deg)`,
              }}
            >
              <path d="M12 .587l3.668 7.431 8.2 1.192-5.934 5.787 1.4 8.168L12 18.896l-7.334 3.857 1.4-8.168L.132 9.21l8.2-1.192z" />
            </svg>
          )}
        </div>
      ))}
    </div>
  );
}
