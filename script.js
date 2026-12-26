const root = document.documentElement;
const themeButton = document.getElementById('theme');
const menuButton = document.getElementById('menu');
const nav = document.getElementById('nav');

function setTheme(dark) {
  root.classList.toggle('light', !dark);
  themeButton.textContent = dark ? 'Light mode' : 'Dark mode';
}

let saved = null;
try { saved = localStorage.getItem('theme'); } catch (e) {}
setTheme(saved ? saved === 'dark' : true);

themeButton.addEventListener('click', () => {
  const dark = root.classList.contains('light');
  setTheme(dark);
  try { localStorage.setItem('theme', dark ? 'dark' : 'light'); } catch (e) {}
});

function setMenu(open) {
  nav.classList.toggle('open', open);
  menuButton.setAttribute('aria-expanded', open);
}
menuButton.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
nav.addEventListener('click', () => setMenu(false));

document.getElementById('year').textContent = new Date().getFullYear();

// Particle cloud behind the hero
const canvas = document.getElementById('particles');
const ctx = canvas.getContext('2d');
const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
const dots = Array.from({ length: 1400 }, () => {
  const r = Math.pow(Math.random(), 0.7);
  return { r, a: Math.random() * Math.PI * 2, y: (Math.random() - 0.5) * r };
});
function resize() { canvas.width = canvas.clientWidth; canvas.height = canvas.clientHeight; }
function draw(t) {
  const { width: w, height: h } = canvas;
  ctx.clearRect(0, 0, w, h);
  ctx.fillStyle = root.classList.contains('light') ? '#3b49c9' : '#8391ff';
  for (const d of dots) {
    const a = d.a + (still ? 0 : t * 0.00012);
    const depth = (Math.sin(a) + 1.5) / 2.5;
    ctx.globalAlpha = depth * 0.6;
    ctx.fillRect(w * 0.55 + Math.cos(a) * d.r * w * 0.25, h * 0.5 + d.y * h * 0.8 + Math.sin(a * 3) * 20, depth * 2.2, depth * 2.2);
  }
  requestAnimationFrame(draw);
}
addEventListener('resize', resize);
resize();
requestAnimationFrame(draw);