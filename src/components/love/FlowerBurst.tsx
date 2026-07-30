import { useEffect, useRef } from "react";

import flower1 from "@/assets/flower1.png";
import flower2 from "@/assets/flower2.png";
import flower3 from "@/assets/flower3.png";
import flower4 from "@/assets/flower4.png";

const FLOWERS = [flower1, flower2, flower3, flower4];

type Petal = {
  el: HTMLImageElement;
  x: number;
  y: number;
  vx: number;
  vy: number;
  rot: number;
  vr: number;
  size: number;
};

const SPAWN_DURATION = 5000; // ms of continuous spawning
const SPAWN_PER_SECOND = 110;

function rand(min: number, max: number) {
  return min + Math.random() * (max - min);
}

/** rAF-driven burst of large flowers raining across the whole screen. */
export function FlowerBurst({ onDone }: { onDone?: () => void }) {
  const layerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const layer = layerRef.current;
    if (!layer) return;

    const petals: Petal[] = [];
    let raf = 0;
    let last = performance.now();
    const start = last;
    let spawnDebt = 0;

    function spawn() {
      const size = rand(130, 270);
      const el = document.createElement("img");
      el.src = FLOWERS[Math.floor(Math.random() * FLOWERS.length)];
      el.alt = "";
      el.style.cssText =
        "position:absolute;left:0;top:0;object-fit:contain;will-change:transform;pointer-events:none;user-select:none;";
      el.style.width = `${size}px`;
      el.style.height = `${size}px`;
      layer!.appendChild(el);
      petals.push({
        el,
        x: rand(-size * 0.5, window.innerWidth - size * 0.5),
        y: rand(-size - 200, -size),
        vx: rand(-70, 70),
        vy: rand(260, 460),
        rot: rand(0, 360),
        vr: rand(-70, 70),
        size,
      });
    }

    function frame(now: number) {
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      const elapsed = now - start;

      if (elapsed < SPAWN_DURATION) {
        spawnDebt += dt * SPAWN_PER_SECOND;
        while (spawnDebt >= 1) {
          spawn();
          spawnDebt -= 1;
        }
      }

      const limit = window.innerHeight + 200;
      for (let i = petals.length - 1; i >= 0; i--) {
        const p = petals[i];
        p.vy += 60 * dt;
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        p.rot += p.vr * dt;
        p.el.style.transform = `translate3d(${p.x}px, ${p.y}px, 0) rotate(${p.rot}deg)`;
        if (p.y > limit) {
          p.el.remove();
          petals.splice(i, 1);
        }
      }

      if (elapsed >= SPAWN_DURATION && petals.length === 0) {
        onDone?.();
        return;
      }
      raf = requestAnimationFrame(frame);
    }

    raf = requestAnimationFrame(frame);
    return () => {
      cancelAnimationFrame(raf);
      for (const p of petals) p.el.remove();
    };
  }, [onDone]);

  return (
    <div
      aria-hidden
      ref={layerRef}
      className="pointer-events-none fixed inset-0 z-50 overflow-hidden"
    />
  );
}