// paint.js — every brush stroke of Lantern Harbour.
// Each painter draws one harbour prop centred on (x, y) with half-size s,
// so a scene is just a list of props and a difference is one prop changed.

export const VIEW_W = 600;
export const VIEW_H = 450;

function disc(ctx, x, y, r, colour) {
  ctx.fillStyle = colour;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fill();
}

function box(ctx, x, y, w, h, colour) {
  ctx.fillStyle = colour;
  ctx.fillRect(x - w / 2, y - h / 2, w, h);
}

function tri(ctx, x, y, w, h, colour, flip) {
  ctx.fillStyle = colour;
  ctx.beginPath();
  const d = flip ? -1 : 1;
  ctx.moveTo(x - (w / 2) * d, y + h / 2);
  ctx.lineTo(x + (w / 2) * d, y + h / 2);
  ctx.lineTo(x + (w / 2) * d, y - h / 2);
  ctx.closePath();
  ctx.fill();
}

function glow(ctx, x, y, r, colour) {
  const g = ctx.createRadialGradient(x, y, 2, x, y, r);
  g.addColorStop(0, colour);
  g.addColorStop(1, 'rgba(255,214,120,0)');
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fill();
}

function paintLantern(ctx, el) {
  glow(ctx, el.x, el.y, el.s * 2.4, 'rgba(255,214,120,0.55)');
  disc(ctx, el.x, el.y, el.s, el.c);
  disc(ctx, el.x, el.y, el.s * 0.62, '#ffe9b0');
  box(ctx, el.x, el.y - el.s - 3, el.s * 0.7, 5, '#5a3a22');
  ctx.strokeStyle = '#5a3a22';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(el.x, el.y - el.s - 5);
  ctx.lineTo(el.x, el.y - el.s - 16);
  ctx.stroke();
  ctx.strokeStyle = el.c;
  ctx.beginPath();
  ctx.moveTo(el.x, el.y + el.s);
  ctx.lineTo(el.x, el.y + el.s + 9);
  ctx.stroke();
}

function paintLamp(ctx, el) {
  glow(ctx, el.x, el.y - el.s, el.s * 2.6, 'rgba(255,220,140,0.5)');
  ctx.strokeStyle = '#2c3444';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(el.x, el.y + el.s * 1.6);
  ctx.lineTo(el.x, el.y - el.s * 0.6);
  ctx.stroke();
  disc(ctx, el.x, el.y - el.s, el.s * 0.55, el.c);
  box(ctx, el.x, el.y - el.s * 1.62, el.s * 0.9, 5, '#2c3444');
}

function paintHouse(ctx, el) {
  box(ctx, el.x, el.y + el.s * 0.3, el.s * 1.7, el.s * 1.3, el.c);
  tri(ctx, el.x, el.y - el.s * 0.55, el.s * 2, el.s * 0.8, el.c2 || '#8a4b3a', false);
  box(ctx, el.x - el.s * 0.35, el.y + el.s * 0.55, el.s * 0.42, el.s * 0.8, '#4a2f22');
  box(ctx, el.x + el.s * 0.4, el.y + el.s * 0.25, el.s * 0.4, el.s * 0.4, el.lit ? '#ffd873' : '#33405a');
}

function paintBoat(ctx, el) {
  ctx.fillStyle = el.c;
  ctx.beginPath();
  ctx.moveTo(el.x - el.s * 1.3, el.y + el.s * 0.3);
  ctx.lineTo(el.x + el.s * 1.3, el.y + el.s * 0.3);
  ctx.lineTo(el.x + el.s * 0.9, el.y + el.s * 0.85);
  ctx.lineTo(el.x - el.s * 0.9, el.y + el.s * 0.85);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = '#4a2f22';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(el.x, el.y + el.s * 0.3);
  ctx.lineTo(el.x, el.y - el.s * 1.5);
  ctx.stroke();
  tri(ctx, el.x + el.s * 0.42, el.y - el.s * 0.6, el.s * 0.85, el.s * 1.6, el.c2 || '#f3ead8', el.flip);
  disc(ctx, el.x - el.s * 0.6, el.y + el.s * 0.55, el.s * 0.16, '#ffe9b0');
}

function paintTree(ctx, el) {
  box(ctx, el.x, el.y + el.s * 0.7, el.s * 0.28, el.s * 0.9, '#5a3a22');
  disc(ctx, el.x, el.y - el.s * 0.2, el.s * 0.85, el.c);
  disc(ctx, el.x - el.s * 0.6, el.y + el.s * 0.15, el.s * 0.55, el.c);
  disc(ctx, el.x + el.s * 0.6, el.y + el.s * 0.15, el.s * 0.55, el.c);
  disc(ctx, el.x - el.s * 0.3, el.y - el.s * 0.35, el.s * 0.14, '#ff8f6b');
  disc(ctx, el.x + el.s * 0.35, el.y - el.s * 0.1, el.s * 0.14, '#ff8f6b');
}

function paintFlag(ctx, el) {
  ctx.strokeStyle = '#e8e2d4';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(el.x, el.y + el.s * 1.2);
  ctx.lineTo(el.x, el.y - el.s * 1.2);
  ctx.stroke();
  tri(ctx, el.x + (el.flip ? -el.s * 0.55 : el.s * 0.55), el.y - el.s * 0.85, el.s * 1.1, el.s * 0.7, el.c, el.flip);
}

function paintMoon(ctx, el, skyTop) {
  disc(ctx, el.x, el.y, el.s, '#f6ecd2');
  disc(ctx, el.x + el.s * 0.45, el.y - el.s * 0.25, el.s * 0.85, skyTop);
}

function paintStar(ctx, el) {
  ctx.fillStyle = el.c;
  ctx.beginPath();
  const r = el.s;
  ctx.moveTo(el.x, el.y - r);
  ctx.quadraticCurveTo(el.x, el.y, el.x + r, el.y);
  ctx.quadraticCurveTo(el.x, el.y, el.x, el.y + r);
  ctx.quadraticCurveTo(el.x, el.y, el.x - r, el.y);
  ctx.quadraticCurveTo(el.x, el.y, el.x, el.y - r);
  ctx.fill();
}

function paintWave(ctx, el) {
  ctx.strokeStyle = el.c;
  ctx.lineWidth = 3;
  ctx.beginPath();
  for (let i = 0; i <= 24; i += 1) {
    const px = el.x - el.s + (i / 24) * el.s * 2;
    const py = el.y + Math.sin(i * 0.9) * el.s * 0.16;
    if (i === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  }
  ctx.stroke();
}

function paintFish(ctx, el) {
  ctx.fillStyle = el.c;
  ctx.beginPath();
  ctx.ellipse(el.x, el.y, el.s, el.s * 0.45, 0, 0, Math.PI * 2);
  ctx.fill();
  tri(ctx, el.x + (el.flip ? -el.s * 1.05 : el.s * 1.05), el.y, el.s * 0.55, el.s * 0.8, el.c, el.flip);
  disc(ctx, el.x - (el.flip ? -el.s * 0.5 : el.s * 0.5), el.y - el.s * 0.08, el.s * 0.12, '#12202e');
}

function paintBuoy(ctx, el) {
  tri(ctx, el.x, el.y, el.s * 1.1, el.s * 1.6, el.c, false);
  box(ctx, el.x, el.y + el.s * 0.1, el.s * 0.85, el.s * 0.3, '#f3ead8');
  disc(ctx, el.x, el.y - el.s * 0.95, el.s * 0.2, '#ffd873');
}

function paintWindow(ctx, el) {
  box(ctx, el.x, el.y, el.s * 1.1, el.s * 1.3, el.lit ? '#ffd873' : '#2e3c58');
  ctx.strokeStyle = '#1d2738';
  ctx.lineWidth = 3;
  ctx.strokeRect(el.x - el.s * 0.55, el.y - el.s * 0.65, el.s * 1.1, el.s * 1.3);
  ctx.beginPath();
  ctx.moveTo(el.x, el.y - el.s * 0.65);
  ctx.lineTo(el.x, el.y + el.s * 0.65);
  ctx.moveTo(el.x - el.s * 0.55, el.y);
  ctx.lineTo(el.x + el.s * 0.55, el.y);
  ctx.stroke();
}

function paintSign(ctx, el) {
  box(ctx, el.x, el.y + el.s * 0.6, 5, el.s * 1.1, '#5a3a22');
  box(ctx, el.x, el.y - el.s * 0.2, el.s * 1.7, el.s * 0.85, el.c);
  ctx.strokeStyle = 'rgba(255,255,255,0.75)';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(el.x - el.s * 0.6, el.y - el.s * 0.35);
  ctx.lineTo(el.x + el.s * 0.6, el.y - el.s * 0.35);
  ctx.moveTo(el.x - el.s * 0.45, el.y - el.s * 0.05);
  ctx.lineTo(el.x + el.s * 0.45, el.y - el.s * 0.05);
  ctx.stroke();
}

function paintCrate(ctx, el) {
  box(ctx, el.x, el.y, el.s * 1.4, el.s * 1.4, el.c);
  ctx.strokeStyle = 'rgba(0,0,0,0.35)';
  ctx.lineWidth = 3;
  ctx.strokeRect(el.x - el.s * 0.7, el.y - el.s * 0.7, el.s * 1.4, el.s * 1.4);
  ctx.beginPath();
  ctx.moveTo(el.x - el.s * 0.7, el.y - el.s * 0.7);
  ctx.lineTo(el.x + el.s * 0.7, el.y + el.s * 0.7);
  ctx.moveTo(el.x + el.s * 0.7, el.y - el.s * 0.7);
  ctx.lineTo(el.x - el.s * 0.7, el.y + el.s * 0.7);
  ctx.stroke();
}

function paintUmbrella(ctx, el) {
  ctx.fillStyle = el.c;
  ctx.beginPath();
  ctx.arc(el.x, el.y, el.s * 1.3, Math.PI, 0);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = 'rgba(255,255,255,0.35)';
  ctx.beginPath();
  ctx.arc(el.x, el.y, el.s * 0.65, Math.PI, 0);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = '#4a2f22';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(el.x, el.y);
  ctx.lineTo(el.x, el.y + el.s * 1.2);
  ctx.stroke();
}

function paintTelescope(ctx, el) {
  ctx.save();
  ctx.translate(el.x, el.y);
  ctx.rotate(el.flip ? 0.5 : -0.5);
  box(ctx, 0, 0, el.s * 1.9, el.s * 0.45, el.c);
  box(ctx, el.s * 0.95, 0, el.s * 0.3, el.s * 0.6, '#ffd873');
  ctx.restore();
  ctx.strokeStyle = '#2c3444';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(el.x, el.y + el.s * 0.2);
  ctx.lineTo(el.x - el.s * 0.5, el.y + el.s * 1.3);
  ctx.moveTo(el.x, el.y + el.s * 0.2);
  ctx.lineTo(el.x + el.s * 0.5, el.y + el.s * 1.3);
  ctx.stroke();
}

function paintFerris(ctx, el) {
  ctx.strokeStyle = el.c;
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.arc(el.x, el.y, el.s, 0, Math.PI * 2);
  ctx.stroke();
  ctx.lineWidth = 2;
  for (let i = 0; i < 8; i += 1) {
    const a = (i / 8) * Math.PI * 2;
    ctx.beginPath();
    ctx.moveTo(el.x, el.y);
    ctx.lineTo(el.x + Math.cos(a) * el.s, el.y + Math.sin(a) * el.s);
    ctx.stroke();
    disc(ctx, el.x + Math.cos(a) * el.s, el.y + Math.sin(a) * el.s, el.s * 0.14, i % 2 ? '#ffd873' : '#ff8f6b');
  }
  ctx.strokeStyle = '#2c3444';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(el.x, el.y);
  ctx.lineTo(el.x - el.s * 0.5, el.y + el.s * 1.5);
  ctx.moveTo(el.x, el.y);
  ctx.lineTo(el.x + el.s * 0.5, el.y + el.s * 1.5);
  ctx.stroke();
}

function paintLighthouse(ctx, el) {
  ctx.fillStyle = '#f3ead8';
  ctx.beginPath();
  ctx.moveTo(el.x - el.s * 0.55, el.y + el.s * 1.6);
  ctx.lineTo(el.x + el.s * 0.55, el.y + el.s * 1.6);
  ctx.lineTo(el.x + el.s * 0.38, el.y - el.s * 1.1);
  ctx.lineTo(el.x - el.s * 0.38, el.y - el.s * 1.1);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = el.c;
  ctx.fillRect(el.x - el.s * 0.5, el.y + el.s * 0.55, el.s, el.s * 0.45);
  ctx.fillRect(el.x - el.s * 0.44, el.y - el.s * 0.5, el.s * 0.88, el.s * 0.45);
  glow(ctx, el.x, el.y - el.s * 1.35, el.s * 2.2, 'rgba(255,230,150,0.65)');
  disc(ctx, el.x, el.y - el.s * 1.35, el.s * 0.34, '#ffe9a8');
  box(ctx, el.x, el.y - el.s * 1.72, el.s * 0.8, 6, '#2c3444');
}

function paintStall(ctx, el) {
  box(ctx, el.x, el.y + el.s * 0.5, el.s * 1.9, el.s * 0.9, '#7a4a2e');
  for (let i = 0; i < 4; i += 1) {
    box(ctx, el.x - el.s * 0.85 + i * el.s * 0.57, el.y - el.s * 0.55, el.s * 0.57, el.s * 0.55, i % 2 ? '#f3ead8' : el.c);
  }
  disc(ctx, el.x - el.s * 0.5, el.y + el.s * 0.15, el.s * 0.2, '#ffb35c');
  disc(ctx, el.x, el.y + el.s * 0.15, el.s * 0.2, '#ff8f6b');
  disc(ctx, el.x + el.s * 0.5, el.y + el.s * 0.15, el.s * 0.2, '#ffd873');
}

function paintCloud(ctx, el) {
  disc(ctx, el.x, el.y, el.s * 0.6, el.c);
  disc(ctx, el.x - el.s * 0.6, el.y + el.s * 0.12, el.s * 0.42, el.c);
  disc(ctx, el.x + el.s * 0.6, el.y + el.s * 0.12, el.s * 0.42, el.c);
  box(ctx, el.x, el.y + el.s * 0.22, el.s * 1.7, el.s * 0.4, el.c);
}

function paintCat(ctx, el) {
  ctx.fillStyle = el.c;
  ctx.beginPath();
  ctx.ellipse(el.x, el.y + el.s * 0.35, el.s * 0.62, el.s * 0.55, 0, 0, Math.PI * 2);
  ctx.fill();
  disc(ctx, el.x, el.y - el.s * 0.35, el.s * 0.42, el.c);
  tri(ctx, el.x - el.s * 0.3, el.y - el.s * 0.78, el.s * 0.3, el.s * 0.3, el.c, false);
  tri(ctx, el.x + el.s * 0.3, el.y - el.s * 0.78, el.s * 0.3, el.s * 0.3, el.c, true);
  disc(ctx, el.x - el.s * 0.16, el.y - el.s * 0.38, el.s * 0.07, '#ffd873');
  disc(ctx, el.x + el.s * 0.16, el.y - el.s * 0.38, el.s * 0.07, '#ffd873');
  ctx.strokeStyle = el.c;
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.arc(el.x + el.s * 0.75, el.y + el.s * 0.45, el.s * 0.3, -0.4, 1.8);
  ctx.stroke();
}

function paintGull(ctx, el) {
  ctx.strokeStyle = el.c;
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(el.x - el.s * 0.5, el.y, el.s * 0.5, Math.PI * 1.15, Math.PI * 1.95);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(el.x + el.s * 0.5, el.y, el.s * 0.5, Math.PI * 1.05, Math.PI * 1.85);
  ctx.stroke();
}

function paintAnchor(ctx, el) {
  ctx.strokeStyle = el.c;
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.arc(el.x, el.y - el.s * 0.8, el.s * 0.28, 0, Math.PI * 2);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(el.x, el.y - el.s * 0.5);
  ctx.lineTo(el.x, el.y + el.s * 0.8);
  ctx.moveTo(el.x - el.s * 0.55, el.y - el.s * 0.15);
  ctx.lineTo(el.x + el.s * 0.55, el.y - el.s * 0.15);
  ctx.moveTo(el.x - el.s * 0.8, el.y + el.s * 0.35);
  ctx.quadraticCurveTo(el.x, el.y + el.s * 1.05, el.x + el.s * 0.8, el.y + el.s * 0.35);
  ctx.stroke();
}

function paintShell(ctx, el) {
  ctx.fillStyle = el.c;
  ctx.beginPath();
  ctx.arc(el.x, el.y + el.s * 0.3, el.s * 0.8, Math.PI, 0);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = 'rgba(0,0,0,0.25)';
  ctx.lineWidth = 2;
  for (let i = -2; i <= 2; i += 1) {
    ctx.beginPath();
    ctx.moveTo(el.x, el.y + el.s * 0.3);
    ctx.lineTo(el.x + i * el.s * 0.32, el.y - el.s * 0.42);
    ctx.stroke();
  }
}

function paintBridge(ctx, el) {
  ctx.strokeStyle = el.c;
  ctx.lineWidth = 7;
  ctx.beginPath();
  ctx.arc(el.x, el.y + el.s * 0.9, el.s * 1.5, Math.PI * 1.12, Math.PI * 1.88);
  ctx.stroke();
  ctx.lineWidth = 3;
  for (let i = -2; i <= 2; i += 1) {
    ctx.beginPath();
    ctx.moveTo(el.x + i * el.s * 0.6, el.y + el.s * 0.9);
    ctx.lineTo(el.x + i * el.s * 0.6, el.y - el.s * 0.25 + Math.abs(i) * el.s * 0.12);
    ctx.stroke();
  }
}

function paintKite(ctx, el) {
  tri(ctx, el.x, el.y - el.s * 0.3, el.s * 1.1, el.s * 1.1, el.c, false);
  tri(ctx, el.x, el.y + el.s * 0.35, el.s * 1.1, el.s * 0.7, el.c2 || '#ffd873', true);
  ctx.strokeStyle = '#e8e2d4';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(el.x, el.y + el.s * 0.7);
  ctx.quadraticCurveTo(el.x + el.s * 0.4, el.y + el.s * 1.3, el.x - el.s * 0.2, el.y + el.s * 1.9);
  ctx.stroke();
}

function paintBarrel(ctx, el) {
  box(ctx, el.x, el.y, el.s * 1.1, el.s * 1.5, el.c);
  box(ctx, el.x, el.y - el.s * 0.45, el.s * 1.16, 4, '#3a2a1e');
  box(ctx, el.x, el.y + el.s * 0.45, el.s * 1.16, 4, '#3a2a1e');
}

function paintRope(ctx, el) {
  ctx.strokeStyle = el.c;
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.arc(el.x, el.y, el.s * 0.75, 0, Math.PI * 2);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(el.x, el.y, el.s * 0.45, 0, Math.PI * 2);
  ctx.stroke();
}

const PAINTERS = {
  lantern: paintLantern, lamp: paintLamp, house: paintHouse, boat: paintBoat,
  tree: paintTree, flag: paintFlag, star: paintStar, wave: paintWave,
  fish: paintFish, buoy: paintBuoy, window: paintWindow, sign: paintSign,
  crate: paintCrate, umbrella: paintUmbrella, telescope: paintTelescope,
  ferris: paintFerris, lighthouse: paintLighthouse, stall: paintStall,
  cloud: paintCloud, cat: paintCat, gull: paintGull, anchor: paintAnchor,
  shell: paintShell, bridge: paintBridge, kite: paintKite, barrel: paintBarrel,
  rope: paintRope,
  disc: (ctx, el) => disc(ctx, el.x, el.y, el.s, el.c),
  box: (ctx, el) => box(ctx, el.x, el.y, el.s * 1.5, el.s * 1.1, el.c),
  tri: (ctx, el) => tri(ctx, el.x, el.y, el.s * 1.5, el.s * 1.3, el.c, el.flip),
  ring: (ctx, el) => {
    ctx.strokeStyle = el.c;
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.arc(el.x, el.y, el.s, 0, Math.PI * 2);
    ctx.stroke();
  },
};

export function paintElement(ctx, el, skyTop) {
  if (el.kind === 'moon') {
    paintMoon(ctx, el, skyTop);
    return;
  }
  const painter = PAINTERS[el.kind];
  if (painter) painter(ctx, el);
}

export function paintBackdrop(ctx, scene) {
  const sky = ctx.createLinearGradient(0, 0, 0, VIEW_H);
  sky.addColorStop(0, scene.sky[0]);
  sky.addColorStop(0.62, scene.sky[1]);
  sky.addColorStop(1, scene.sky[1]);
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, VIEW_W, VIEW_H);
  // distant headland silhouette
  ctx.fillStyle = 'rgba(10,18,34,0.55)';
  ctx.beginPath();
  ctx.moveTo(0, scene.horizon);
  ctx.quadraticCurveTo(140, scene.horizon - 46, 300, scene.horizon - 8);
  ctx.quadraticCurveTo(470, scene.horizon - 52, VIEW_W, scene.horizon - 14);
  ctx.lineTo(VIEW_W, scene.horizon + 6);
  ctx.lineTo(0, scene.horizon + 6);
  ctx.closePath();
  ctx.fill();
  // ground or water band
  ctx.fillStyle = scene.ground;
  ctx.fillRect(0, scene.horizon, VIEW_W, VIEW_H - scene.horizon);
  if (scene.water) {
    ctx.strokeStyle = 'rgba(255,233,176,0.20)';
    ctx.lineWidth = 2;
    for (let i = 0; i < 9; i += 1) {
      const y = scene.horizon + 18 + i * 16;
      ctx.beginPath();
      ctx.moveTo(20 + (i % 3) * 60, y);
      ctx.lineTo(120 + (i % 3) * 60, y);
      ctx.stroke();
    }
  } else {
    ctx.fillStyle = 'rgba(0,0,0,0.16)';
    for (let i = 0; i < 7; i += 1) ctx.fillRect(0, scene.horizon + 14 + i * 20, VIEW_W, 3);
  }
}

export function paintScene(ctx, scene, elements) {
  paintBackdrop(ctx, scene);
  const sorted = [...elements].sort((a, b) => (a.z || 0) - (b.z || 0));
  for (const el of sorted) paintElement(ctx, el, scene.sky[0]);
}

export function paintFoundRing(ctx, x, y, r, pulse) {
  ctx.strokeStyle = '#3ddc84';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.arc(x, y, r + pulse, 0, Math.PI * 2);
  ctx.stroke();
  ctx.strokeStyle = 'rgba(61,220,132,0.35)';
  ctx.lineWidth = 8;
  ctx.beginPath();
  ctx.arc(x, y, r + pulse, 0, Math.PI * 2);
  ctx.stroke();
  ctx.fillStyle = '#3ddc84';
  ctx.font = 'bold 20px system-ui, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('✓', x, y - r - 6);
}

export function paintMissMark(ctx, x, y, age) {
  const a = Math.max(0, 1 - age / 700);
  ctx.strokeStyle = `rgba(255,92,92,${a})`;
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(x - 12, y - 12);
  ctx.lineTo(x + 12, y + 12);
  ctx.moveTo(x + 12, y - 12);
  ctx.lineTo(x - 12, y + 12);
  ctx.stroke();
}

export function paintHintRing(ctx, x, y, r, t) {
  ctx.strokeStyle = '#ffd873';
  ctx.lineWidth = 3;
  ctx.setLineDash([8, 6]);
  ctx.lineDashOffset = -t / 40;
  ctx.beginPath();
  ctx.arc(x, y, r + 10 + Math.sin(t / 160) * 4, 0, Math.PI * 2);
  ctx.stroke();
  ctx.setLineDash([]);
}

export function paintCrosshair(ctx, x, y) {
  ctx.strokeStyle = '#ffffff';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(x, y, 16, 0, Math.PI * 2);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(x - 24, y);
  ctx.lineTo(x - 8, y);
  ctx.moveTo(x + 8, y);
  ctx.lineTo(x + 24, y);
  ctx.moveTo(x, y - 24);
  ctx.lineTo(x, y - 8);
  ctx.moveTo(x, y + 8);
  ctx.lineTo(x, y + 24);
  ctx.stroke();
}
