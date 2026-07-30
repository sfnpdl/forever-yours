import bgFlower from "@/assets/bg-flower.png.asset.json";

const flower1 = bgFlower.url;
const flower2 = bgFlower.url;
const flower3 = bgFlower.url;
const flower4 = bgFlower.url;

type Bloom = {
  src: string;
  style: React.CSSProperties;
};

const blooms: Bloom[] = [
  { src: flower1, style: { top: "-4%", left: "-6%", width: "38vmin", opacity: 0.5, filter: "blur(1px)" } },
  { src: flower3, style: { top: "2%", left: "14%", width: "22vmin", opacity: 0.75 } },
  { src: flower2, style: { top: "-2%", right: "-8%", width: "42vmin", opacity: 0.4, filter: "blur(2px)" } },
  { src: flower4, style: { top: "16%", left: "4%", width: "16vmin", opacity: 0.55, filter: "blur(1px)" } },
  { src: flower2, style: { top: "24%", right: "8%", width: "20vmin", opacity: 0.45 } },
  { src: flower1, style: { top: "46%", left: "-10%", width: "34vmin", opacity: 0.3, filter: "blur(3px)" } },
  { src: flower3, style: { top: "58%", right: "-6%", width: "30vmin", opacity: 0.35, filter: "blur(2px)" } },
  { src: flower4, style: { bottom: "6%", left: "18%", width: "24vmin", opacity: 0.3, filter: "blur(2px)" } },
  { src: flower2, style: { bottom: "-6%", right: "12%", width: "36vmin", opacity: 0.32, filter: "blur(3px)" } },
  { src: flower1, style: { bottom: "-4%", left: "-8%", width: "32vmin", opacity: 0.28, filter: "blur(3px)" } },
];

export function FlowerBackdrop() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(120% 80% at 50% 0%, oklch(0.985 0.012 350) 0%, oklch(0.955 0.028 350) 45%, oklch(0.93 0.045 355) 100%)",
        }}
      />
      {blooms.map((bloom, i) => (
        <img
          key={i}
          src={bloom.src}
          alt=""
          loading="lazy"
          className="absolute select-none"
          style={{ ...bloom.style, transform: `rotate(${(i * 37) % 360}deg)` }}
        />
      ))}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(70% 55% at 50% 45%, oklch(0.99 0.008 350 / 0.88) 0%, oklch(0.99 0.008 350 / 0.5) 55%, transparent 100%)",
        }}
      />
    </div>
  );
}