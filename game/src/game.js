// Firefly Cove — Twin Postcards: game state, scoring, input and the full canvas UI.
import { LEVELS, PANEL_W, PANEL_H, drawScene } from './scenes.js';
import { playFind, playMiss, playHint, playWin, playLose, playClick, setMuted, isMuted } from './audio.js';

export const VIEW_W = 1280;
export const VIEW_H = 720;
const LEFT_X = 40;
const RIGHT_X = 680;
const PANEL_Y = 118;
const MAX_MISTAKES = 5;

function rr(c, x, y, w, h, r) {
  c.beginPath();
  c.moveTo(x + r, y);
  c.arcTo(x + w, y, x + w, y + h, r);
  c.arcTo(x + w, y + h, x, y + h, r);
  c.arcTo(x, y + h, x, y, r);
  c.arcTo(x, y, x + w, y, r);
  c.closePath();
}

export class TwinPostcards {
  constructor(onStatus) {
    this.onStatus = onStatus || (() => {});
    this.levelIndex = 0;
    this.score = 0;
    this.best = 0;
    this.unlocked = 0;
    try {
      this.best = Number(localStorage.getItem('twin-postcards-best') || 0);
      this.unlocked = Math.min(LEVELS.length - 1, Number(localStorage.getItem('twin-postcards-unlocked') || 0));
    } catch { /* private mode: play without saving */ }
    this.mode = 'title'; // title | play | pause | clear | lose | finale
    this.mouse = { x: 640, y: 330, inside: false };
    this.lens = { x: 280, y: 210, side: 0, active: false };
    this.particles = [];
    this.buttons = [];
    this.resetLevel(0, true);
  }

  get level() { return LEVELS[this.levelIndex]; }
  get remaining() { return this.level.diffs.length - this.found.size; }

  resetLevel(index, keepScore = false) {
    this.levelIndex = Math.max(0, Math.min(LEVELS.length - 1, index));
    if (!keepScore) this.score = 0;
    this.found = new Set();
    this.foundAt = new Map();
    this.mistakes = 0;
    this.hintsLeft = 3;
    this.combo = 0;
    this.timeLeft = this.level.seconds;
    this.hintId = null;
    this.hintUntil = 0;
    this.missMarks = [];
    this.message = 'Click either postcard where the twins differ.';
    this.shakeUntil = 0;
    this.particles = [];
  }

  startCampaign() {
    this.score = 0;
    this.resetLevel(0, true);
    this.mode = 'play';
    this.announce(`${this.level.name}. Find ${this.level.diffs.length} differences.`);
  }

  goLevel(index) {
    if (index > this.unlocked) {
      this.message = 'That postcard is still sealed — clear the earlier ones first.';
      return;
    }
    const keep = this.mode !== 'title';
    this.resetLevel(index, keep);
    this.mode = 'play';
    playClick();
    this.announce(`${this.level.name}. ${this.remaining} differences remain.`);
  }

  // Screenshot presets: a real mid-game state, markers on, several still hidden.
  presetShot(n) {
    const plan = [
      { level: 0, found: 3, score: 1450, time: 132, mistakes: 1 },
      { level: 1, found: 4, score: 2680, time: 118, mistakes: 1 },
      { level: 3, found: 4, score: 4310, time: 104, mistakes: 2 },
      { level: 5, found: 5, score: 6120, time: 96, mistakes: 1 },
    ][Math.max(0, Math.min(3, n - 1))];
    this.unlocked = LEVELS.length - 1;
    this.resetLevel(plan.level, true);
    this.score = plan.score;
    this.timeLeft = plan.time;
    this.mistakes = plan.mistakes;
    this.combo = 2;
    this.level.diffs.slice(0, plan.found).forEach((d, i) => {
      this.found.add(d.id);
      this.foundAt.set(d.id, performance.now() - 4000 - i * 900);
    });
    this.message = `Lovely — ${plan.found} found. ${this.remaining} still hiding in the twin.`;
    this.mode = 'play';
    this.frozen = true;
  }

  announce(text) { this.onStatus(text); }

  update(dt, now) {
    this.particles = this.particles.filter((p) => now - p.born < p.life);
    for (const p of this.particles) {
      p.x += p.vx * dt; p.y += p.vy * dt; p.vy += 130 * dt;
    }
    this.missMarks = this.missMarks.filter((m) => now - m.born < 900);
    if (this.mode !== 'play' || this.frozen) return;
    this.timeLeft -= dt;
    if (this.timeLeft <= 0) {
      this.timeLeft = 0;
      this.mode = 'lose';
      this.message = 'The light faded on this postcard.';
      playLose();
      this.announce('Time up. Press R to try this postcard again.');
    }
  }

  panelAt(x, y) {
    if (y < PANEL_Y || y > PANEL_Y + PANEL_H) return null;
    if (x >= LEFT_X && x <= LEFT_X + PANEL_W) return { side: 0, px: x - LEFT_X, py: y - PANEL_Y };
    if (x >= RIGHT_X && x <= RIGHT_X + PANEL_W) return { side: 1, px: x - RIGHT_X, py: y - PANEL_Y };
    return null;
  }

  mark(px, py, now) {
    const hit = this.level.diffs.find((d) =>
      !this.found.has(d.id) && Math.hypot(d.x - px, d.y - py) <= d.r);
    if (hit) {
      this.found.add(hit.id);
      this.foundAt.set(hit.id, now);
      this.combo += 1;
      const gained = 200 + (this.combo - 1) * 40;
      this.score += gained;
      this.message = `Found: ${hit.label}. +${gained}${this.combo > 1 ? ` · combo x${this.combo}` : ''}`;
      playFind(this.combo);
      this.burst(LEFT_X + hit.x, PANEL_Y + hit.y);
      this.burst(RIGHT_X + hit.x, PANEL_Y + hit.y);
      if (this.hintId === hit.id) this.hintId = null;
      if (this.remaining === 0) this.clearLevel(now);
      else this.announce(`Found. ${this.remaining} differences remain.`);
      return true;
    }
    const already = this.level.diffs.some((d) =>
      this.found.has(d.id) && Math.hypot(d.x - px, d.y - py) <= d.r);
    if (already) {
      this.message = 'That one is already circled — keep hunting.';
      return false;
    }
    this.mistakes += 1;
    this.combo = 0;
    this.score = Math.max(0, this.score - 50);
    this.timeLeft = Math.max(0, this.timeLeft - 5);
    this.missMarks.push({ x: px, y: py, born: now });
    this.shakeUntil = now + 260;
    this.message = `Not there — a firefly blinked. −50, −5s · ${MAX_MISTAKES - this.mistakes} mistakes left.`;
    playMiss();
    if (this.mistakes >= MAX_MISTAKES) {
      this.mode = 'lose';
      this.message = 'Too many false marks — the twins keep their secrets.';
      playLose();
    }
    return false;
  }

  burst(x, y) {
    const now = performance.now();
    for (let i = 0; i < 18; i++) {
      const a = (i / 18) * Math.PI * 2;
      const sp = 55 + (i % 5) * 22;
      this.particles.push({
        x, y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp - 34,
        born: now, life: 750, r: 2.4 + (i % 3), hue: i % 3,
      });
    }
  }

  clearLevel(now) {
    const bonus = Math.round(this.timeLeft) * 5 + (MAX_MISTAKES - this.mistakes) * 60;
    this.score += bonus;
    this.unlocked = Math.max(this.unlocked, Math.min(LEVELS.length - 1, this.levelIndex + 1));
    this.best = Math.max(this.best, this.score);
    try {
      localStorage.setItem('twin-postcards-best', String(this.best));
      localStorage.setItem('twin-postcards-unlocked', String(this.unlocked));
    } catch { /* saving is optional */ }
    this.clearBonus = bonus;
    this.mode = this.levelIndex === LEVELS.length - 1 ? 'finale' : 'clear';
    playWin();
    this.announce(`Postcard complete. Time and care bonus ${bonus}. Score ${this.score}.`);
    void now;
  }

  useHint(now) {
    if (this.mode !== 'play') return;
    if (this.hintsLeft <= 0) { this.message = 'No firefly hints left on this postcard.'; return; }
    const hidden = this.level.diffs.filter((d) => !this.found.has(d.id));
    if (!hidden.length) return;
    const pick = hidden[Math.floor(Math.random() * hidden.length)];
    this.hintsLeft -= 1;
    this.hintId = pick.id;
    this.hintUntil = now + 2600;
    this.score = Math.max(0, this.score - 100);
    this.message = `A firefly circles one hiding place… (${this.hintsLeft} hints left, −100)`;
    playHint();
  }

  click(x, y, now) {
    // An overlay owns the click first, so footer buttons never fire beneath it.
    if (this.mode === 'title') { this.startCampaign(); return; }
    if (this.mode === 'clear') { this.goLevel(this.levelIndex + 1); return; }
    if (this.mode === 'finale') { this.startCampaign(); return; }
    if (this.mode === 'lose') { this.resetLevel(this.levelIndex, true); this.mode = 'play'; return; }
    const btn = this.buttons.find((b) => x >= b.x && x <= b.x + b.w && y >= b.y && y <= b.y + b.h);
    if (btn && !btn.disabled) { btn.action(now); return; }
    if (this.mode !== 'play') return;
    const p = this.panelAt(x, y);
    if (p) this.mark(p.px, p.py, now);
  }

  key(name, now) {
    const k = name.toLowerCase();
    if (k === 'h') this.useHint(now);
    else if (k === 'r') { this.resetLevel(this.levelIndex, true); this.mode = 'play'; playClick(); }
    else if (k === 'p' || k === 'escape') {
      if (this.mode === 'play') this.mode = 'pause';
      else if (this.mode === 'pause') this.mode = 'play';
    } else if (k === 'm') setMuted(!isMuted());
    else if (k === 'n' && this.mode === 'clear') this.goLevel(this.levelIndex + 1);
    else if (k === ' ' || k === 'enter') {
      if (this.mode === 'title' || this.mode === 'finale') this.startCampaign();
      else if (this.mode === 'clear') this.goLevel(this.levelIndex + 1);
      else if (this.mode === 'lose') { this.resetLevel(this.levelIndex, true); this.mode = 'play'; }
      else if (this.mode === 'play') this.mark(this.lens.x, this.lens.y, now);
    } else if (/^[1-6]$/.test(k)) this.goLevel(Number(k) - 1);
    else if (k.startsWith('arrow')) {
      const step = 18;
      if (k === 'arrowleft') this.lens.x -= step;
      if (k === 'arrowright') this.lens.x += step;
      if (k === 'arrowup') this.lens.y -= step;
      if (k === 'arrowdown') this.lens.y += step;
      this.lens.x = Math.max(0, Math.min(PANEL_W, this.lens.x));
      this.lens.y = Math.max(0, Math.min(PANEL_H, this.lens.y));
      this.lens.active = true;
      this.mouse.inside = false;
    }
  }

  // ---------- drawing ----------
  draw(c, now) {
    const shake = now < this.shakeUntil ? Math.sin(now / 18) * 4 : 0;
    c.save();
    c.translate(shake, 0);
    this.drawBackdrop(c, now);
    this.drawHeader(c);
    this.drawPanel(c, LEFT_X, 0, now);
    this.drawPanel(c, RIGHT_X, 1, now);
    this.drawSpineCounter(c, now);
    this.drawFooter(c, now);
    this.drawParticles(c, now);
    if (this.mode !== 'play') this.drawOverlay(c, now);
    c.restore();
  }

  drawBackdrop(c, now) {
    const g = c.createLinearGradient(0, 0, 0, VIEW_H);
    g.addColorStop(0, '#1d3a52');
    g.addColorStop(0.6, '#16283a');
    g.addColorStop(1, '#0e1c2b');
    c.fillStyle = g;
    c.fillRect(-8, 0, VIEW_W + 16, VIEW_H);
    for (let i = 0; i < 26; i++) {
      const x = (i * 173) % VIEW_W;
      const y = 18 + ((i * 97) % 660);
      const tw = 0.35 + 0.3 * Math.sin(now / 700 + i * 2.1);
      c.beginPath(); c.arc(x, y, 2.2, 0, Math.PI * 2);
      c.fillStyle = `rgba(255,230,150,${tw})`; c.fill();
    }
  }

  pill(c, x, y, w, label, value, accent = '#ffd166') {
    rr(c, x, y, w, 52, 14);
    c.fillStyle = 'rgba(255,248,231,0.10)'; c.fill();
    c.strokeStyle = 'rgba(255,214,150,0.35)'; c.lineWidth = 1.5; c.stroke();
    c.textAlign = 'center'; c.textBaseline = 'middle';
    c.fillStyle = 'rgba(255,240,214,0.75)';
    c.font = 'bold 11px Georgia, serif';
    c.fillText(label, x + w / 2, y + 15);
    c.fillStyle = accent;
    c.font = 'bold 23px Georgia, serif';
    c.fillText(value, x + w / 2, y + 37);
  }

  drawHeader(c) {
    c.textAlign = 'left'; c.textBaseline = 'middle';
    c.fillStyle = '#ffe9a8';
    c.font = 'bold 34px Georgia, serif';
    c.fillText('✦ Firefly Cove', 40, 38);
    c.fillStyle = 'rgba(255,240,214,0.85)';
    c.font = 'italic 19px Georgia, serif';
    c.fillText(`Twin Postcards · ${this.level.place}`, 42, 74);
    const mm = Math.floor(this.timeLeft / 60);
    const ss = String(Math.floor(this.timeLeft % 60)).padStart(2, '0');
    const urgent = this.timeLeft <= 30 && this.mode === 'play';
    this.pill(c, 640, 22, 132, 'FOUND', `${this.found.size} / ${this.level.diffs.length}`);
    this.pill(c, 784, 22, 132, 'REMAINING', `${this.remaining}`, '#7bf1c8');
    this.pill(c, 928, 22, 132, 'SCORE', `${this.score}`);
    this.pill(c, 1072, 22, 168, 'TIME', `${mm}:${ss}`, urgent ? '#ff8a80' : '#ffd166');
    // time bar
    const frac = Math.max(0, this.timeLeft / this.level.seconds);
    rr(c, 640, 84, 600, 10, 5);
    c.fillStyle = 'rgba(255,255,255,0.14)'; c.fill();
    rr(c, 640, 84, 600 * frac, 10, 5);
    c.fillStyle = urgent ? '#ef6f6c' : '#2a9d8f'; c.fill();
  }

  drawPanel(c, x, variant, now) {
    c.save();
    rr(c, x - 6, PANEL_Y - 6, PANEL_W + 12, PANEL_H + 12, 18);
    c.fillStyle = '#fdf6e3'; c.fill();
    c.shadowColor = 'rgba(0,0,0,0.45)'; c.shadowBlur = 22; c.shadowOffsetY = 8;
    c.fill();
    c.shadowBlur = 0; c.shadowOffsetY = 0;
    rr(c, x, PANEL_Y, PANEL_W, PANEL_H, 12);
    c.clip();
    c.translate(x, PANEL_Y);
    drawScene(c, this.levelIndex, variant, now);
    this.drawMarkers(c, now);
    c.restore();
    c.textAlign = 'center'; c.textBaseline = 'middle';
    c.fillStyle = 'rgba(255,240,214,0.9)';
    c.font = 'bold 15px Georgia, serif';
    c.fillText(variant === 0 ? '— the first postcard —' : '— its twin —', x + PANEL_W / 2, PANEL_Y + PANEL_H + 24);
  }

  drawMarkers(c, now) {
    for (const d of this.level.diffs) {
      if (!this.found.has(d.id)) continue;
      const age = now - (this.foundAt.get(d.id) || now);
      const pop = age < 380 ? 1 + Math.sin((age / 380) * Math.PI) * 0.35 : 1;
      const r = Math.max(24, d.r - 4) * pop;
      c.beginPath(); c.arc(d.x, d.y, r + 5, 0, Math.PI * 2);
      c.strokeStyle = 'rgba(255,255,255,0.9)'; c.lineWidth = 7; c.stroke();
      c.beginPath(); c.arc(d.x, d.y, r, 0, Math.PI * 2);
      c.strokeStyle = '#e63946'; c.lineWidth = 5; c.stroke();
      c.beginPath(); c.arc(d.x + r * 0.72, d.y - r * 0.72, 13, 0, Math.PI * 2);
      c.fillStyle = '#e63946'; c.fill();
      c.strokeStyle = '#fff'; c.lineWidth = 2.5; c.stroke();
      c.fillStyle = '#fff'; c.font = 'bold 15px Georgia, serif';
      c.textAlign = 'center'; c.textBaseline = 'middle';
      c.fillText('✓', d.x + r * 0.72, d.y - r * 0.72 + 1);
    }
    if (this.hintId && now < this.hintUntil) {
      const d = this.level.diffs.find((v) => v.id === this.hintId);
      if (d) {
        const pulse = 34 + Math.sin(now / 130) * 9;
        c.beginPath(); c.arc(d.x, d.y, pulse, 0, Math.PI * 2);
        c.strokeStyle = 'rgba(255,214,64,0.95)'; c.lineWidth = 4;
        c.setLineDash([9, 7]); c.stroke(); c.setLineDash([]);
        c.beginPath(); c.arc(d.x, d.y, 5, 0, Math.PI * 2);
        c.fillStyle = '#ffd740'; c.fill();
      }
    }
    for (const m of this.missMarks) {
      const a = 1 - (now - m.born) / 900;
      c.strokeStyle = `rgba(230,57,70,${a})`; c.lineWidth = 5; c.lineCap = 'round';
      c.beginPath();
      c.moveTo(m.x - 13, m.y - 13); c.lineTo(m.x + 13, m.y + 13);
      c.moveTo(m.x + 13, m.y - 13); c.lineTo(m.x - 13, m.y + 13);
      c.stroke();
    }
  }

  drawSpineCounter(c, now) {
    const cx = 640, cy = PANEL_Y + PANEL_H / 2;
    const glow = 0.5 + 0.18 * Math.sin(now / 500);
    c.beginPath(); c.arc(cx, cy, 52, 0, Math.PI * 2);
    c.fillStyle = `rgba(255,214,120,${glow * 0.35})`; c.fill();
    c.beginPath(); c.arc(cx, cy, 42, 0, Math.PI * 2);
    c.fillStyle = '#fdf6e3'; c.fill();
    c.strokeStyle = '#e0a458'; c.lineWidth = 3; c.stroke();
    c.textAlign = 'center'; c.textBaseline = 'middle';
    c.fillStyle = '#b5533c'; c.font = 'bold 34px Georgia, serif';
    c.fillText(`${this.remaining}`, cx, cy - 8);
    c.fillStyle = '#6b4a2f'; c.font = 'bold 12px Georgia, serif';
    c.fillText('LEFT', cx, cy + 20);
    c.fillStyle = 'rgba(255,240,214,0.85)'; c.font = 'italic 15px Georgia, serif';
    c.fillText('spot', cx, cy - 74);
    c.fillText('the', cx, cy - 54);
    c.fillText('difference', cx, cy + 66);
  }

  button(c, x, y, w, label, action, opts = {}) {
    const hover = this.mouse.inside && this.mouse.x >= x && this.mouse.x <= x + w &&
      this.mouse.y >= y && this.mouse.y <= y + 44;
    rr(c, x, y, w, 44, 13);
    c.fillStyle = opts.disabled ? 'rgba(255,255,255,0.08)'
      : opts.primary ? (hover ? '#f2b25c' : '#e0a458')
      : hover ? 'rgba(255,248,231,0.26)' : 'rgba(255,248,231,0.14)';
    c.fill();
    c.strokeStyle = 'rgba(255,214,150,0.5)'; c.lineWidth = 1.5; c.stroke();
    c.fillStyle = opts.disabled ? 'rgba(255,240,214,0.4)' : opts.primary ? '#3a2410' : '#ffe9a8';
    c.font = 'bold 16px Georgia, serif';
    c.textAlign = 'center'; c.textBaseline = 'middle';
    c.fillText(label, x + w / 2, y + 23);
    this.buttons.push({ x, y, w, h: 44, action, disabled: !!opts.disabled });
  }

  drawFooter(c, now) {
    this.buttons = [];
    const y = 592;
    // hearts + hints status, left
    c.textAlign = 'left'; c.textBaseline = 'middle';
    c.font = '20px Georgia, serif';
    let hearts = '';
    for (let i = 0; i < MAX_MISTAKES; i++) hearts += i < MAX_MISTAKES - this.mistakes ? '♥ ' : '♡ ';
    c.fillStyle = '#ff8fab';
    c.fillText(hearts, 40, y + 12);
    c.fillStyle = 'rgba(255,240,214,0.9)';
    c.font = 'bold 15px Georgia, serif';
    c.fillText(`✦ hints × ${this.hintsLeft}`, 42, y + 42);
    // message centre
    c.textAlign = 'center';
    c.fillStyle = '#fff3d6';
    c.font = 'italic 18px Georgia, serif';
    c.fillText(this.message, 640, y + 14);
    // level dots
    LEVELS.forEach((lv, i) => {
      const x = 640 + (i - (LEVELS.length - 1) / 2) * 44;
      c.beginPath(); c.arc(x, y + 48, 15, 0, Math.PI * 2);
      c.fillStyle = i === this.levelIndex ? '#ffd166' : i <= this.unlocked ? 'rgba(255,248,231,0.3)' : 'rgba(255,255,255,0.08)';
      c.fill();
      c.strokeStyle = 'rgba(255,214,150,0.55)'; c.lineWidth = 1.5; c.stroke();
      c.fillStyle = i === this.levelIndex ? '#3a2410' : 'rgba(255,240,214,0.85)';
      c.font = 'bold 14px Georgia, serif';
      c.fillText(i <= this.unlocked ? `${i + 1}` : '🔒', x, y + 49);
      this.buttons.push({
        x: x - 17, y: y + 31, w: 34, h: 34,
        action: () => this.goLevel(i), disabled: i > this.unlocked,
      });
      void lv;
    });
    // action buttons right
    this.button(c, 892, y, 112, `Hint (H)`, (n) => this.useHint(n), { disabled: this.mode !== 'play' || this.hintsLeft <= 0 });
    this.button(c, 1014, y, 104, this.mode === 'pause' ? 'Resume' : 'Pause', () => {
      if (this.mode === 'play') this.mode = 'pause';
      else if (this.mode === 'pause') this.mode = 'play';
    });
    this.button(c, 1128, y, 112, 'Restart', () => {
      this.resetLevel(this.levelIndex, true); this.mode = 'play'; playClick();
    });
    c.textAlign = 'right';
    c.fillStyle = 'rgba(255,240,214,0.65)';
    c.font = '13px Georgia, serif';
    c.fillText(`best ${Math.max(this.best, this.score)} · M sound ${isMuted() ? 'off' : 'on'} · arrows + Enter mark`, 1240, y + 70);
    void now;
  }

  drawParticles(c, now) {
    const cols = ['#ffd166', '#7bf1c8', '#ff8fab'];
    for (const p of this.particles) {
      const a = 1 - (now - p.born) / p.life;
      c.beginPath(); c.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      c.fillStyle = cols[p.hue];
      c.globalAlpha = Math.max(0, a);
      c.fill();
      c.globalAlpha = 1;
    }
    // keyboard lens
    if (this.mode === 'play' && this.lens.active && !this.mouse.inside) {
      const x = LEFT_X + this.lens.x, y = PANEL_Y + this.lens.y;
      c.beginPath(); c.arc(x, y, 20, 0, Math.PI * 2);
      c.strokeStyle = 'rgba(255,214,64,0.95)'; c.lineWidth = 3; c.stroke();
      c.beginPath(); c.arc(x, y, 2.5, 0, Math.PI * 2);
      c.fillStyle = '#ffd740'; c.fill();
    }
  }

  drawOverlay(c, now) {
    c.fillStyle = 'rgba(10,20,32,0.62)';
    c.fillRect(0, 0, VIEW_W, VIEW_H);
    const w = 640, h = 380, x = (VIEW_W - w) / 2, y = (VIEW_H - h) / 2 - 16;
    rr(c, x, y, w, h, 24);
    c.fillStyle = '#fdf6e3'; c.fill();
    c.strokeStyle = '#e0a458'; c.lineWidth = 3; c.stroke();
    c.textAlign = 'center'; c.textBaseline = 'middle';
    const cx = VIEW_W / 2;
    let title = '', lines = [], cta = '';
    if (this.mode === 'title') {
      title = '✦ Firefly Cove ✦';
      lines = [
        'Twin Postcards — a spot-the-difference hunt.',
        '',
        'Two postcards of the cove, almost identical.',
        'Click either picture where they differ.',
        'Find every difference before the light fades:',
        '6 postcards · 5 mistakes allowed · 3 firefly hints each.',
        'Combos, time bonuses and careful eyes score most.',
        '',
        'Keys: H hint · R restart · P pause · M sound',
        'Arrow keys move the lens, Enter marks.',
      ];
      cta = '▶  Start the hunt';
    } else if (this.mode === 'pause') {
      title = 'Paused';
      lines = ['The fireflies are holding still for you.', '', `${this.remaining} differences still hiding.`];
      cta = '▶  Keep hunting (P)';
    } else if (this.mode === 'clear') {
      const stars = this.mistakes === 0 ? '★★★' : this.mistakes <= 2 ? '★★☆' : '★☆☆';
      title = `${this.level.name} — complete!`;
      lines = [
        stars,
        `Every difference found. Bonus +${this.clearBonus || 0}`,
        `Score ${this.score} · best ${this.best}`,
        '',
        `Next: ${LEVELS[this.levelIndex + 1].name} — ${LEVELS[this.levelIndex + 1].diffs.length} differences.`,
      ];
      cta = '▶  Next postcard (N)';
    } else if (this.mode === 'lose') {
      title = 'The twins keep their secrets';
      lines = [this.message, '', `${this.remaining} differences were still hiding.`, `Score ${this.score}`];
      cta = '↻  Try this postcard again (R)';
    } else if (this.mode === 'finale') {
      title = '✦ All six postcards complete! ✦';
      lines = [
        '★★★',
        `Final score ${this.score} · best ${this.best}`,
        '',
        'The cove is yours, sharp-eyed traveller.',
        'Replay for a cleaner, faster hunt.',
      ];
      cta = '▶  Play again';
    }
    c.fillStyle = '#b5533c';
    c.font = 'bold 40px Georgia, serif';
    c.fillText(title, cx, y + 58);
    c.fillStyle = '#4a3620';
    c.font = '19px Georgia, serif';
    lines.forEach((ln, i) => c.fillText(ln, cx, y + 116 + i * 27));
    const pulse = 1 + Math.sin(now / 320) * 0.02;
    c.save();
    c.translate(cx, y + h - 48);
    c.scale(pulse, pulse);
    rr(c, -170, -26, 340, 52, 16);
    c.fillStyle = '#e0a458'; c.fill();
    c.fillStyle = '#3a2410';
    c.font = 'bold 21px Georgia, serif';
    c.fillText(cta, 0, 1);
    c.restore();
  }
}
