import { useEffect, useState } from "react";

const SINCE = new Date("2025-01-01T00:00:00Z").getTime();

function diff() {
  const ms = Math.max(0, Date.now() - SINCE);
  const seconds = Math.floor(ms / 1000);
  return {
    days: Math.floor(seconds / 86400),
    hours: Math.floor((seconds % 86400) / 3600),
    minutes: Math.floor((seconds % 3600) / 60),
    seconds: seconds % 60,
  };
}

export function Countdown({ onBack }: { onBack: () => void }) {
  const [time, setTime] = useState(diff);

  useEffect(() => {
    const id = setInterval(() => setTime(diff()), 1000);
    return () => clearInterval(id);
  }, []);

  const units = [
    { value: time.days, label: "days" },
    { value: time.hours, label: "hours" },
    { value: time.minutes, label: "minutes" },
    { value: time.seconds, label: "seconds" },
  ];

  return (
    <section className="relative z-10 flex min-h-screen w-full flex-col items-center justify-center gap-10 px-6 py-24">
      <h2 className="text-center font-serif text-3xl text-ink md:text-4xl">
        every second with you ♡
      </h2>

      <div className="flex flex-wrap justify-center gap-4">
        {units.map((unit) => (
          <div key={unit.label} className="flex flex-col items-center">
            <div className="min-w-[5rem] rounded-xl bg-card/70 px-4 py-2 text-center font-mono text-4xl font-bold tabular-nums text-accent backdrop-blur md:text-6xl">
              {String(unit.value).padStart(2, "0")}
            </div>
            <div className="mt-2 text-xs uppercase tracking-widest text-ink md:text-sm">
              {unit.label}
            </div>
          </div>
        ))}
      </div>

      <p className="max-w-xl text-center font-serif text-lg italic text-foreground md:text-xl">
        This is how long I've loved you, and I've never regretted a single second of it.
      </p>

      <button
        type="button"
        onClick={onBack}
        className="mt-8 rounded-full bg-primary px-8 py-3 text-lg font-medium text-primary-foreground shadow-[0_10px_30px_rgba(255,92,138,0.4)] transition-transform hover:scale-105 active:scale-95"
      >
        ← back
      </button>
    </section>
  );
}