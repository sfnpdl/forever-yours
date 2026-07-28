import { useMemo } from "react";

import flower1 from "@/assets/flower1.png";
import flower2 from "@/assets/flower2.png";
import flower3 from "@/assets/flower3.png";
import flower4 from "@/assets/flower4.png";

const FLOWERS = [flower1, flower2, flower3, flower4];

function seeded(i: number, salt: number) {
  const x = Math.sin((i + 1) * salt) * 10000;
  return x - Math.floor(x);
}

export function FlowerRain({ count = 26, burst = false }: { count?: number; burst?: boolean }) {
  const petals = useMemo(
    () =>
      Array.from({ length: count }, (_, i) => ({
        src: FLOWERS[i % FLOWERS.length],
        left: seeded(i, 12.9898) * 100,
        size: 26 + seeded(i, 78.233) * 62,
        duration: burst ? 3.5 + seeded(i, 43.758) * 5 : 11 + seeded(i, 43.758) * 16,
        delay: burst ? seeded(i, 91.123) * 2.5 : -seeded(i, 91.123) * 22,
        drift: (seeded(i, 27.611) - 0.5) * 220,
        spin: (seeded(i, 55.31) - 0.5) * 720,
        opacity: 0.35 + seeded(i, 63.77) * 0.45,
      })),
    [count, burst],
  );

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      {petals.map((p, i) => (
        <img
          key={i}
          src={p.src}
          alt=""
          loading="lazy"
          className="absolute top-0 animate-fall select-none"
          style={{
            left: `${p.left}%`,
            width: `${p.size}px`,
            height: `${p.size}px`,
            opacity: p.opacity,
            animationDuration: `${p.duration}s`,
            animationDelay: `${p.delay}s`,
            ["--drift" as string]: `${p.drift}px`,
            ["--spin" as string]: `${p.spin}deg`,
          }}
        />
      ))}
    </div>
  );
}