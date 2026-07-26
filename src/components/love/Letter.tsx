import { useEffect, useState } from "react";

import { useReveal } from "./useReveal";

const LETTER = `Dear my love, I just wanted to take a moment out of my day to remind you how incredibly much I love you. Even when the miles keep us apart, you are constantly on my mind and in my heart. Every morning, waking up knowing you're in my life makes the day so much brighter. You bring a kind of warmth and happiness to my world that I never really knew before I met you. I find myself smiling at the most random times, just thinking about your laugh, the way your eyes light up when you talk about things you love, or the small, sweet habits that make you so uniquely you. I know that the distance isn't always easy, and there are days when all I want is to just reach out and hold your hand. But every second of missing you is completely worth it, because you are worth everything. You are my favorite thought, my biggest motivation, and my greatest comfort. I am so grateful to call you mine. I can't wait for the moment I finally get to see that beautiful smile in person again and hold you close. Until then, please remember that I'm cheering you on, counting down the days, and loving you endlessly from right here. Yours always, Your Love ♡`;

export function Letter() {
  const { ref, shown } = useReveal<HTMLElement>();
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!shown) return;
    const id = setInterval(() => {
      setCount((c) => {
        if (c >= LETTER.length) {
          clearInterval(id);
          return c;
        }
        return c + 2;
      });
    }, 16);
    return () => clearInterval(id);
  }, [shown]);

  return (
    <section
      ref={ref}
      className="relative z-10 flex min-h-screen w-full items-center justify-center px-6 py-24"
    >
      <div className="w-full max-w-2xl rounded-sm bg-card/70 p-10 shadow-[0_24px_70px_rgba(200,140,150,0.22)] backdrop-blur md:p-14">
        <p className="font-serif text-lg leading-relaxed text-foreground md:text-xl">
          {LETTER.slice(0, count)}
          {count < LETTER.length && (
            <span className="ml-0.5 inline-block h-5 w-px animate-pulse bg-primary align-middle" />
          )}
        </p>
      </div>
    </section>
  );
}