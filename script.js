// Rotating full-screen background.
// To add or remove photos, edit this list (files live in the images/ folder).
const IMAGES = [
  "portraits.jpg",
  ...Array.from({ length: 19 }, (_, i) => `xtine-tony${String(i + 1).padStart(2, "0")}.jpg`),
];

const INTERVAL_MS = 4000; // time each photo is shown (3000–4000 feels right)

const bg = document.getElementById("bg");

// Shuffle so the order feels fresh, but always start on portraits.jpg
const [first, ...rest] = IMAGES;
for (let i = rest.length - 1; i > 0; i--) {
  const j = Math.floor(Math.random() * (i + 1));
  [rest[i], rest[j]] = [rest[j], rest[i]];
}
const order = [first, ...rest];

// Build one layer per image; only the active one is visible.
const slides = order.map((name) => {
  const el = document.createElement("div");
  el.className = "slide";
  el.dataset.src = `images/${name}`;
  bg.appendChild(el);
  return el;
});

function load(el) {
  if (el.dataset.loaded) return Promise.resolve();
  return new Promise((resolve) => {
    const img = new Image();
    img.onload = img.onerror = () => {
      el.style.backgroundImage = `url("${el.dataset.src}")`;
      el.dataset.loaded = "1";
      resolve();
    };
    img.src = el.dataset.src;
  });
}

let current = 0;

async function show(index) {
  await load(slides[index]);
  slides.forEach((s, i) => s.classList.toggle("active", i === index));
  current = index;
  // preload the next one so the fade is seamless
  load(slides[(index + 1) % slides.length]);
}

show(0).then(() => {
  setInterval(() => show((current + 1) % slides.length), INTERVAL_MS);
});
