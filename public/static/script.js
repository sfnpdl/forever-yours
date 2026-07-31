/* ============================================================
   For My One and Only Love — vanilla JS version
   ============================================================ */

const PASSCODE = "0000";
const FLOWERS = [
  "./assets/flower1.png",
  "./assets/flower2.png",
  "./assets/flower3.png",
  "./assets/flower4.png",
];
const BG_FLOWER = "./assets/bg-flower.png";

const rand = (min, max) => min + Math.random() * (max - min);

/* ---------- background blooms ---------- */
const BLOOMS = [
  { top: "-4%", left: "-6%", width: "38vmin", opacity: 0.5, filter: "blur(1px)" },
  { top: "2%", left: "14%", width: "22vmin", opacity: 0.75 },
  { top: "-2%", right: "-8%", width: "42vmin", opacity: 0.4, filter: "blur(2px)" },
  { top: "16%", left: "4%", width: "16vmin", opacity: 0.55, filter: "blur(1px)" },
  { top: "24%", right: "8%", width: "20vmin", opacity: 0.45 },
  { top: "46%", left: "-10%", width: "34vmin", opacity: 0.3, filter: "blur(3px)" },
  { top: "58%", right: "-6%", width: "30vmin", opacity: 0.35, filter: "blur(2px)" },
  { bottom: "6%", left: "18%", width: "24vmin", opacity: 0.3, filter: "blur(2px)" },
  { bottom: "-6%", right: "12%", width: "36vmin", opacity: 0.32, filter: "blur(3px)" },
  { bottom: "-4%", left: "-8%", width: "32vmin", opacity: 0.28, filter: "blur(3px)" },
];

function renderBackdrop() {
  const layer = document.getElementById("blooms");
  BLOOMS.forEach((b, i) => {
    const img = document.createElement("img");
    img.src = BG_FLOWER;
    img.alt = "";
    img.loading = "lazy";
    Object.assign(img.style, b, { transform: `rotate(${(i * 37) % 360}deg)` });
    layer.appendChild(img);
  });
}

/* ---------- pixel heart ---------- */
const HEART_ROWS = ["0110110", "1111111", "1111111", "0111110", "0011100", "0001000"];

function renderHeart(unit = 12) {
  const grid = document.getElementById("pixelHeart");
  grid.style.gridTemplateColumns = `repeat(7, ${unit}px)`;
  HEART_ROWS.forEach((row) => {
    row.split("").forEach((cell) => {
      const cellEl = document.createElement("span");
      cellEl.style.width = `${unit}px`;
      cellEl.style.height = `${unit}px`;
      cellEl.style.backgroundColor = cell === "1" ? "var(--primary)" : "transparent";
      grid.appendChild(cellEl);
    });
  });
}

/* ---------- gentle flower rain ---------- */
function seeded(i, salt) {
  const x = Math.sin((i + 1) * salt) * 10000;
  return x - Math.floor(x);
}

function renderRain(count = 26) {
  const layer = document.getElementById("rain");
  layer.classList.remove("hidden");
  if (layer.childElementCount) return;
  for (let i = 0; i < count; i++) {
    const img = document.createElement("img");
    img.src = FLOWERS[i % FLOWERS.length];
    img.alt = "";
    img.loading = "lazy";
    const size = 42 + seeded(i, 78.233) * 78;
    img.style.left = `${((i + seeded(i, 12.9898)) / count) * 104 - 2}%`;
    img.style.width = `${size}px`;
    img.style.height = `${size}px`;
    img.style.opacity = String(0.35 + seeded(i, 63.77) * 0.45);
    img.style.animationDuration = `${11 + seeded(i, 43.758) * 16}s`;
    img.style.animationDelay = `${-seeded(i, 91.123) * 22}s`;
    img.style.setProperty("--drift", `${(seeded(i, 27.611) - 0.5) * 220}px`);
    img.style.setProperty("--spin", `${(seeded(i, 55.31) - 0.5) * 720}deg`);
    layer.appendChild(img);
  }
}

/* ---------- physics flower burst ---------- */
const SPAWN_DURATION = 5000;
const SPAWN_PER_SECOND = 110;

function startBurst() {
  const layer = document.getElementById("burst");
  const petals = [];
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
    layer.appendChild(el);
    petals.push({
      el,
      x: rand(-size * 0.5, window.innerWidth - size * 0.5),
      y: rand(-size - 200, -size),
      vx: rand(-70, 70),
      vy: rand(260, 460),
      rot: rand(0, 360),
      vr: rand(-70, 70),
    });
  }

  function frame(now) {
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

    if (elapsed >= SPAWN_DURATION && petals.length === 0) return;
    requestAnimationFrame(frame);
  }

  requestAnimationFrame(frame);
}

/* ---------- lockscreen ---------- */
let entry = "";

function paintDots() {
  const dots = document.querySelectorAll("#dots span");
  dots.forEach((dot, i) => dot.classList.toggle("on", i < entry.length));
}

function press(digit) {
  if (entry.length >= 4) return;
  entry += digit;
  paintDots();
  if (entry.length !== 4) return;

  if (entry === PASSCODE) {
    setTimeout(unlock, 320);
  } else {
    const dots = document.getElementById("dots");
    dots.classList.add("shake");
    setTimeout(() => {
      dots.classList.remove("shake");
      entry = "";
      paintDots();
    }, 500);
  }
}

function unlock() {
  document.getElementById("lockscreen").classList.add("hidden");
  document.getElementById("unlocked").classList.remove("hidden");
  renderRain();
  startBurst();
}

/* ---------- puzzle ---------- */
const SIZE = 4;
const START = [5, 2, 11, 0, 14, 7, 1, 9, 3, 15, 6, 12, 10, 4, 13, 8];
let tiles = [...START];
let selected = null;
let solved = false;

function renderPuzzle() {
  const grid = document.getElementById("puzzle");
  grid.innerHTML = "";
  tiles.forEach((tile, index) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.setAttribute("aria-label", `tile ${index + 1}`);
    if (selected === index) btn.classList.add("selected");
    btn.style.backgroundPosition = `${(tile % SIZE) * (100 / (SIZE - 1))}% ${
      Math.floor(tile / SIZE) * (100 / (SIZE - 1))
    }%`;
    btn.addEventListener("click", () => tapTile(index));
    grid.appendChild(btn);
  });
  grid.classList.toggle("solved", solved);
}

function tapTile(index) {
  if (solved) return;
  if (selected === null) {
    selected = index;
    renderPuzzle();
    return;
  }
  if (selected === index) {
    selected = null;
    renderPuzzle();
    return;
  }
  [tiles[selected], tiles[index]] = [tiles[index], tiles[selected]];
  selected = null;
  if (tiles.every((tile, i) => tile === i)) {
    solved = true;
    document.getElementById("puzzleStatus").textContent = "you found us ♡ keep scrolling";
    setTimeout(revealRest, 700);
  }
  renderPuzzle();
}

/* ---------- letter ---------- */
const LETTER = `Dear my love, I just wanted to take a moment out of my day to remind you how incredibly much I love you. Even when the miles keep us apart, you are constantly on my mind and in my heart. Every morning, waking up knowing you're in my life makes the day so much brighter. You bring a kind of warmth and happiness to my world that I never really knew before I met you. I find myself smiling at the most random times, just thinking about your laugh, the way your eyes light up when you talk about things you love, or the small, sweet habits that make you so uniquely you. I know that the distance isn't always easy, and there are days when all I want is to just reach out and hold your hand. But every second of missing you is completely worth it, because you are worth everything. You are my favorite thought, my biggest motivation, and my greatest comfort. I am so grateful to call you mine. I can't wait for the moment I finally get to see that beautiful smile in person again and hold you close. Until then, please remember that I'm cheering you on, counting down the days, and loving you endlessly from right here. Yours always, Your Love ♡`;

function typeLetter() {
  const target = document.getElementById("letterText");
  const caret = document.getElementById("caret");
  let count = 1;
  const id = setInterval(() => {
    count += 2;
    target.textContent = LETTER.slice(0, count);
    if (count >= LETTER.length) {
      clearInterval(id);
      caret.classList.add("hidden");
    }
  }, 16);
}

/* ---------- playlist ---------- */
const SONGS = [
  { title: "Yellow", artist: "Coldplay", note: "the one I hum when I miss you" },
  { title: "Until I Found You", artist: "Stephen Sanchez", note: "our slow dance song" },
  { title: "Iris", artist: "Goo Goo Dolls", note: "for the long calls at 2am" },
  { title: "Lover", artist: "Taylor Swift", note: "someday, first dance" },
];

function renderPlaylist() {
  const wrap = document.getElementById("playlist");
  SONGS.forEach((song) => {
    const card = document.createElement("article");
    card.className = "song";
    card.innerHTML = `
      <span class="icon">♫</span>
      <div>
        <h3>${song.title}</h3>
        <p class="artist">${song.artist}</p>
        <p class="note">${song.note}</p>
      </div>`;
    wrap.appendChild(card);
  });

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entryItem) => {
        if (entryItem.isIntersecting) {
          entryItem.target.classList.add("shown");
          observer.unobserve(entryItem.target);
        }
      });
    },
    { threshold: 0.15 },
  );
  wrap.querySelectorAll(".song").forEach((card) => observer.observe(card));
}

/* ---------- countdown ---------- */
const SINCE = new Date("2025-01-01T00:00:00Z").getTime();

function tickCountdown() {
  const seconds = Math.floor(Math.max(0, Date.now() - SINCE) / 1000);
  const units = [
    { value: Math.floor(seconds / 86400), label: "days" },
    { value: Math.floor((seconds % 86400) / 3600), label: "hours" },
    { value: Math.floor((seconds % 3600) / 60), label: "minutes" },
    { value: seconds % 60, label: "seconds" },
  ];
  const wrap = document.getElementById("countdown");
  if (!wrap.childElementCount) {
    units.forEach((unit) => {
      const el = document.createElement("div");
      el.className = "unit";
      el.innerHTML = `<div class="value"></div><div class="label">${unit.label}</div>`;
      wrap.appendChild(el);
    });
  }
  wrap.querySelectorAll(".unit .value").forEach((el, i) => {
    el.textContent = String(units[i].value).padStart(2, "0");
  });
}

/* ---------- reveal after puzzle ---------- */
function revealRest() {
  const rest = document.getElementById("afterPuzzle");
  rest.classList.remove("hidden");
  typeLetter();
  renderPlaylist();
  tickCountdown();
  setInterval(tickCountdown, 1000);
  setTimeout(() => rest.scrollIntoView({ behavior: "smooth", block: "start" }), 120);
}

/* ---------- init ---------- */
renderBackdrop();
renderHeart();
renderPuzzle();
document.getElementById("keypad").addEventListener("click", (event) => {
  const key = event.target.closest("button")?.dataset.key;
  if (!key) return;
  if (key === "del") {
    entry = entry.slice(0, -1);
    paintDots();
  } else {
    press(key);
  }
});
document.getElementById("backBtn").addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});