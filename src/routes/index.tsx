import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";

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

  function scrollTop() {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  return (
    <div className="relative min-h-screen w-full overflow-x-hidden">
      {unlocked && <FlowerRain />}

      {!unlocked ? (
        <Lockscreen onUnlock={() => setUnlocked(true)} />
      ) : (
        <main className="relative z-10 animate-fade-up">
          <h1 className="sr-only">{title}</h1>
          <Puzzle
            onSolved={() => {
              setSolved(true);
              requestAnimationFrame(() => {
                setTimeout(() => {
                  window.scrollTo({ top: window.innerHeight, behavior: "smooth" });
                }, 120);
              });
            }}
          />
          {solved && (
            <>
              <Letter />
              <Playlist />
              <Countdown onBack={scrollTop} />
            </>
          )}
        </main>
      )}
    </div>
  );
}
