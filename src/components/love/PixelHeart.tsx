const ROWS = [
  "0110110",
  "1111111",
  "1111111",
  "0111110",
  "0011100",
  "0001000",
];

export function PixelHeart({ unit = 12 }: { unit?: number }) {
  return (
    <div
      className="animate-heartbeat"
      style={{ display: "grid", gridTemplateColumns: `repeat(7, ${unit}px)` }}
      aria-hidden
    >
      {ROWS.flatMap((row, y) =>
        row.split("").map((cell, x) => (
          <span
            key={`${x}-${y}`}
            style={{
              width: unit,
              height: unit,
              backgroundColor: cell === "1" ? "var(--primary)" : "transparent",
            }}
          />
        )),
      )}
    </div>
  );
}