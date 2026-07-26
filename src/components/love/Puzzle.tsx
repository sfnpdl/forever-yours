import { useRef, useState } from "react";

import puzzleImage from "@/assets/puzzle.jpg";

const SIZE = 4;
const TOTAL = SIZE * SIZE;
const START = [5, 2, 11, 0, 14, 7, 1, 9, 3, 15, 6, 12, 10, 4, 13, 8];

export function Puzzle({ onSolved }: { onSolved: () => void }) {
  const [tiles, setTiles] = useState<number[]>(START);
  const [selected, setSelected] = useState<number | null>(null);
  const [solved, setSolved] = useState(false);
  const tilesRef = useRef<number[]>(START);
  const selectedRef = useRef<number | null>(null);
  const solvedRef = useRef(false);

  function tap(index: number) {
    if (solvedRef.current) return;
    const current = selectedRef.current;
    if (current === null) {
      selectedRef.current = index;
      setSelected(index);
      return;
    }
    if (current === index) {
      selectedRef.current = null;
      setSelected(null);
      return;
    }
    const next = [...tilesRef.current];
    [next[current], next[index]] = [next[index], next[current]];
    tilesRef.current = next;
    selectedRef.current = null;
    setTiles(next);
    setSelected(null);
    if (next.every((tile, i) => tile === i)) {
      solvedRef.current = true;
      setSolved(true);
      setTimeout(onSolved, 700);
    }
  }

  return (
    <section className="relative z-10 flex min-h-screen w-full items-center justify-center px-6 py-16">
      <div className="flex flex-col items-center gap-6">
        <h2 className="text-center font-serif text-3xl text-ink md:text-4xl">
          solve our little picture ♡
        </h2>
        <p className="max-w-md text-center text-sm text-muted-foreground">
          tap two tiles to swap them. the page unlocks when the picture is complete.
        </p>

        <div className="rounded-2xl bg-card/70 p-2 shadow-[0_20px_60px_rgba(200,120,140,0.25)] backdrop-blur">
          <div
            className="grid gap-1"
            style={{ gridTemplateColumns: `repeat(${SIZE}, minmax(0, 1fr))` }}
          >
            {tiles.map((tile, index) => (
              <button
                key={index}
                type="button"
                onClick={() => tap(index)}
                aria-label={`tile ${index + 1}`}
                className={`relative size-16 overflow-hidden rounded-md transition-all active:scale-95 sm:size-20 md:size-24 ${
                  selected === index ? "ring-2 ring-primary ring-offset-2 ring-offset-card" : ""
                } ${solved ? "rounded-none" : ""}`}
                style={{
                  backgroundImage: `url(${puzzleImage})`,
                  backgroundSize: `${SIZE * 100}%`,
                  backgroundPosition: `${(tile % SIZE) * (100 / (SIZE - 1))}% ${
                    Math.floor(tile / SIZE) * (100 / (SIZE - 1))
                  }%`,
                }}
              />
            ))}
          </div>
        </div>

        <p className="h-6 font-serif text-lg text-primary">
          {solved ? "you found us ♡ keep scrolling" : `${TOTAL} pieces, one us`}
        </p>
      </div>
    </section>
  );
}