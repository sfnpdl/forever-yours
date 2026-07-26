import { Reveal } from "./Reveal";

const SONGS = [
  { title: "Yellow", artist: "Coldplay", note: "the one I hum when I miss you" },
  { title: "Until I Found You", artist: "Stephen Sanchez", note: "our slow dance song" },
  { title: "Iris", artist: "Goo Goo Dolls", note: "for the long calls at 2am" },
  { title: "Lover", artist: "Taylor Swift", note: "someday, first dance" },
];

export function Playlist() {
  return (
    <section className="relative z-10 flex min-h-screen w-full flex-col items-center justify-center gap-8 px-6 py-24">
      <h2 className="font-serif text-3xl text-ink md:text-4xl">our little playlist ♡</h2>
      <div className="grid w-full max-w-4xl grid-cols-1 gap-6 md:grid-cols-2">
        {SONGS.map((song) => (
          <Reveal key={song.title}>
            <article className="flex items-center gap-4 rounded-2xl bg-card/70 p-5 shadow-[0_14px_40px_rgba(200,140,150,0.2)] backdrop-blur">
              <span className="flex size-12 shrink-0 items-center justify-center rounded-full bg-primary/15 text-xl text-primary">
                ♫
              </span>
              <div>
                <h3 className="font-serif text-xl text-ink">{song.title}</h3>
                <p className="text-sm text-muted-foreground">{song.artist}</p>
                <p className="mt-1 font-serif text-sm italic text-primary">{song.note}</p>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}