// --- Stars ---
const canvas = document.getElementById('stars-canvas');
const ctx = canvas.getContext('2d');
let W, H, stars = [];

function resizeCanvas() {
    W = canvas.width = window.innerWidth;
    H = canvas.height = window.innerHeight;
}

function initStars() {
    stars = [];
    for (let i = 0; i < 180; i++) {
        stars.push({
            x: Math.random() * W,
            y: Math.random() * H,
            r: Math.random() * 1.5 + 0.3,
            a: Math.random(),
            speed: Math.random() * 0.005 + 0.002,
            phase: Math.random() * Math.PI * 2
        });
    }
}

function drawStars(t) {
    ctx.clearRect(0, 0, W, H);
    stars.forEach(s => {
        const alpha = 0.3 + 0.7 * Math.abs(Math.sin(t * s.speed + s.phase));
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 220, 240, ${alpha})`;
        ctx.fill();
    });
    requestAnimationFrame(drawStars);
}

resizeCanvas();
initStars();
requestAnimationFrame(drawStars);
window.addEventListener('resize', () => { resizeCanvas(); initStars(); });

// --- Floating hearts ---
const heartEmojis = ['💕', '💗', '💖', '💓', '💝', '🌸', '✨', '💫'];
const hc = document.getElementById('hearts-container');

function spawnHeart() {
    const el = document.createElement('span');
    el.className = 'fheart';
    el.textContent = heartEmojis[Math.floor(Math.random() * heartEmojis.length)];
    el.style.left = Math.random() * 100 + 'vw';
    el.style.fontSize = (0.8 + Math.random() * 1.4) + 'rem';
    const dur = 6 + Math.random() * 8;
    el.style.animationDuration = dur + 's';
    el.style.animationDelay = (Math.random() * 3) + 's';
    hc.appendChild(el);
    setTimeout(() => el.remove(), (dur + 3) * 1000);
}

// Spawn hearts continuously
for (let i = 0; i < 12; i++) setTimeout(spawnHeart, i * 600);
setInterval(spawnHeart, 800);

// --- Generate love items ---
const ui = document.getElementById('ui');
for (let i = 0; i < 70; i++) {
    const text = i === 69 ? '' : 'I Love You ♡';
    ui.innerHTML += `
      <div class="love">
        <div class="love_horizontal">
          <div class="love_vertical">
            <div class="love_word">${text}</div>
          </div>
        </div>
      </div>`;
}

// --- Random sparkles on click / touch ---
document.addEventListener('click', spawnSparkles);
document.addEventListener('touchstart', e => spawnSparkles(e.touches[0]));

function spawnSparkles(e) {
    const colors = ['#ff9ec8', '#ffb3d9', '#ffd6ea', '#fff', '#f0a0ff', '#a0d0ff'];
    for (let i = 0; i < 10; i++) {
        const el = document.createElement('div');
        el.className = 'sparkle';
        const size = 4 + Math.random() * 8;
        el.style.width = size + 'px';
        el.style.height = size + 'px';
        el.style.left = (e.clientX + (Math.random() - 0.5) * 60) + 'px';
        el.style.top = (e.clientY + (Math.random() - 0.5) * 60) + 'px';
        el.style.background = colors[Math.floor(Math.random() * colors.length)];
        el.style.boxShadow = `0 0 6px ${colors[Math.floor(Math.random() * colors.length)]}`;
        el.style.animationDuration = (0.5 + Math.random() * 0.8) + 's';
        document.body.appendChild(el);
        setTimeout(() => el.remove(), 1500);
    }
}
