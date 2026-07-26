import { useRef, useState } from "react";

import { PixelHeart } from "./PixelHeart";

const PASSCODE = "0000";

export function Lockscreen({ onUnlock }: { onUnlock: () => void }) {
  const [entry, setEntry] = useState("");
  const [wrong, setWrong] = useState(false);
  const entryRef = useRef("");

  function press(digit: string) {
    if (entryRef.current.length >= 4) return;
    const next = entryRef.current + digit;
    entryRef.current = next;
    setEntry(next);
    if (next.length === 4) {
      if (next === PASSCODE) {
        setTimeout(onUnlock, 320);
      } else {
        setWrong(true);
        setTimeout(() => {
          setWrong(false);
          entryRef.current = "";
          setEntry("");
        }, 500);
      }
    }
  }

  function backspace() {
    entryRef.current = entryRef.current.slice(0, -1);
    setEntry(entryRef.current);
  }

  return (
    <main className="relative z-10 flex min-h-screen flex-col items-center justify-center gap-8 px-6">
      <h1 className="sr-only">A private letter for my one and only love</h1>
      <PixelHeart />

      <div className={`flex gap-3 ${wrong ? "animate-shake" : ""}`}>
        {[0, 1, 2, 3].map((i) => (
          <span
            key={i}
            className={`size-2.5 rounded-full transition-all duration-200 ${
              i < entry.length ? "scale-125 bg-primary" : "bg-muted-foreground/40"
            }`}
          />
        ))}
      </div>

      <div className="grid grid-cols-3 gap-4">
        {["1", "2", "3", "4", "5", "6", "7", "8", "9"].map((d) => (
          <Key key={d} label={d} onClick={() => press(d)} />
        ))}
        <span />
        <Key label="0" onClick={() => press("0")} />
        <Key label="⌫" small onClick={() => setEntry((e) => e.slice(0, -1))} />
      </div>
    </main>
  );
}

function Key({
  label,
  onClick,
  small,
}: {
  label: string;
  onClick: () => void;
  small?: boolean;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label === "⌫" ? "delete" : label}
      className={`flex size-16 items-center justify-center rounded-full bg-card text-ink shadow-[0_8px_20px_rgba(190,140,120,0.25)] transition-all hover:bg-card/80 active:scale-90 ${
        small ? "text-lg" : "font-serif text-2xl"
      }`}
    >
      {label}
    </button>
  );
}