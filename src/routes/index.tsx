import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";

import { Countdown } from "@/components/love/Countdown";
import { FlowerRain } from "@/components/love/FlowerRain";
import { Letter } from "@/components/love/Letter";
import { Lockscreen } from "@/components/love/Lockscreen";
import { Playlist } from "@/components/love/Playlist";
import { Puzzle } from "@/components/love/Puzzle";

const title = "For My One and Only Love ♡";
const description =
  "A private little love letter: a passcode, a picture puzzle, our playlist, and every second I've loved you.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
    ],
  }),
  component: Index,
});

function Index() {
  const [unlocked, setUnlocked] = useState(false);
  const [solved, setSolved] = useState(false);
  const [burst, setBurst] = useState(false);
  const unlockedContentRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!unlocked) return;
    setBurst(true);
    const id = window.setTimeout(() => setBurst(false), 9000);
    return () => window.clearTimeout(id);
  }, [unlocked]);

  useEffect(() => {
    if (!solved) return;
    const scrollId = window.setTimeout(() => {
      unlockedContentRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 120);
    return () => window.clearTimeout(scrollId);
  }, [solved]);

  function scrollTop() {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  return (
    <div className="relative min-h-screen w-full overflow-x-hidden">
      {unlocked && <FlowerRain />}
      {burst && <FlowerRain count={160} burst />}

      {!unlocked ? (
        <Lockscreen onUnlock={() => setUnlocked(true)} />
      ) : (
        <main className="relative z-10 animate-fade-up">
          <h1 className="sr-only">{title}</h1>
          <Puzzle
            onSolved={() => {
              setSolved(true);
            }}
          />
          {solved && (
            <div ref={unlockedContentRef}>
              <Letter />
              <Playlist />
              <Countdown onBack={scrollTop} />
            </div>
          )}
        </main>
      )}
    </div>
  );
}
