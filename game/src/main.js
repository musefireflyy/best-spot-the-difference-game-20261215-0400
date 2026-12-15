// Boot: size the canvas crisply, wire mouse + keyboard, run the frame loop.
import { TwinPostcards, VIEW_W, VIEW_H } from './game.js';

const canvas = document.getElementById('game');
const status = document.getElementById('status');
canvas.width = VIEW_W;
canvas.height = VIEW_H;
const ctx = canvas.getContext('2d');

const game = new TwinPostcards((text) => { status.textContent = text; });

// Screenshot presets (?shot=1..4) freeze a real mid-game moment for the dossier.
const params = new URLSearchParams(location.search);
const shot = Number(params.get('shot') || 0);
if (shot >= 1 && shot <= 4) game.presetShot(shot);

function toView(event) {
  const rect = canvas.getBoundingClientRect();
  return {
    x: ((event.clientX - rect.left) / rect.width) * VIEW_W,
    y: ((event.clientY - rect.top) / rect.height) * VIEW_H,
  };
}

canvas.addEventListener('pointermove', (event) => {
  const p = toView(event);
  game.mouse.x = p.x;
  game.mouse.y = p.y;
  game.mouse.inside = true;
});
canvas.addEventListener('pointerleave', () => { game.mouse.inside = false; });
canvas.addEventListener('pointerdown', (event) => {
  event.preventDefault();
  const p = toView(event);
  game.click(p.x, p.y, performance.now());
});
window.addEventListener('keydown', (event) => {
  if ([' ', 'ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown'].includes(event.key)) {
    event.preventDefault();
  }
  game.key(event.key, performance.now());
});

let last = performance.now();
function frame(now) {
  const dt = Math.min(0.05, (now - last) / 1000);
  last = now;
  game.update(dt, now);
  game.draw(ctx, now);
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
