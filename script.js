const canvas = document.getElementById("scene");
const ctx = canvas.getContext("2d");

let width = (canvas.width = window.innerWidth);
let height = (canvas.height = window.innerHeight);

const fontSize = 14;
const phrase = "TE AMO";
let columns = Math.floor(width / 70);
let drops = Array.from({ length: columns }, () => Math.random() * -height);

const sparks = [];

function spawnFirework(x = Math.random() * width, y = Math.random() * (height * 0.65)) {
  const count = 48;
  const hue = 315 + Math.random() * 35; // rosas y magentas
  for (let i = 0; i < count; i++) {
    const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.15;
    const speed = 1.5 + Math.random() * 4.2;
    sparks.push({
      x,
      y,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      alpha: 1,
      decay: 0.012 + Math.random() * 0.015,
      color: `hsla(${hue}, 90%, 72%,`
    });
  }
}

window.addEventListener("resize", () => {
  width = canvas.width = window.innerWidth;
  height = canvas.height = window.innerHeight;
  columns = Math.floor(width / 70);
  drops = Array.from({ length: columns }, () => Math.random() * -height);
});

window.addEventListener("click", (e) => spawnFirework(e.clientX, e.clientY));

setInterval(() => spawnFirework(), 1100);

function draw() {
  ctx.fillStyle = "rgba(0, 0, 0, 0.18)";
  ctx.fillRect(0, 0, width, height);

  // Columnas de texto
  ctx.font = `${fontSize}px monospace`;
  for (let i = 0; i < drops.length; i++) {
    const x = i * 70 + 16;
    const y = drops[i];
    ctx.fillStyle = i % 3 === 0 ? "rgba(255, 105, 180, 0.55)" : "rgba(255, 255, 255, 0.35)";
    ctx.fillText(phrase, x, y);

    drops[i] += 1.6 + (i % 4) * 0.4;
    if (drops[i] > height + 40) {
      drops[i] = -Math.random() * 200;
    }
  }

  // Chispas de fuegos artificiales
  for (let i = sparks.length - 1; i >= 0; i--) {
    const s = sparks[i];
    const prevX = s.x;
    const prevY = s.y;

    s.x += s.vx;
    s.y += s.vy;
    s.vy += 0.04; // gravedad suave
    s.vx *= 0.985;
    s.alpha -= s.decay;

    if (s.alpha <= 0) {
      sparks.splice(i, 1);
      continue;
    }

    ctx.strokeStyle = `${s.color} ${s.alpha})`;
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(prevX, prevY);
    ctx.lineTo(s.x, s.y);
    ctx.stroke();
  }

  requestAnimationFrame(draw);
}

spawnFirework(width * 0.3, height * 0.35);
spawnFirework(width * 0.65, height * 0.3);
draw();
