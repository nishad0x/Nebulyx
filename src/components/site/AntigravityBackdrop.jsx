import React, { useEffect, useRef } from 'react';

// Choreographed Modular Kinetic Matrix for the Home Hero (Nebulyx):
// Takes rhythmic architectural cascade & modular primitive morphing as a motion design language,
// translated into Nebulyx's sleek One UI squircle geometry, low-contrast surfaces, and
// protected centered typography sanctuary across Dark & Light themes.

const DARK_ACCENTS = [
  [66, 133, 244],   // Google Cobalt
  [129, 140, 248],  // Flow Indigo Iris
  [56, 189, 248],   // Ice Cyan
  [45, 212, 191],   // Teal Mint
  [167, 139, 250],  // Soft Violet
];

const LIGHT_ACCENTS = [
  [26, 115, 232],   // Saturated Cobalt
  [79, 70, 229],    // Indigo
  [2, 132, 199],    // Deep Sky Blue
  [13, 148, 136],   // Teal Mint
  [109, 40, 217],   // Royal Violet
];

function lerp(a, b, t) {
  return a + (b - a) * t;
}

function clamp01(v) {
  return v < 0 ? 0 : v > 1 ? 1 : v;
}

function easeOutExpo(x) {
  const t = clamp01(x);
  return t >= 1 ? 1 : 1 - Math.pow(2, -10 * t);
}

function easeInOutCubic(x) {
  const t = clamp01(x);
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

// Smooth One UI continuous-curvature squircle path centered at (cx, cy) with half-extent r
function traceSquircle(ctx, cx, cy, r) {
  const k = r * 0.65;
  ctx.beginPath();
  ctx.moveTo(cx, cy - r);
  ctx.bezierCurveTo(cx + k, cy - r, cx + r, cy - k, cx + r, cy);
  ctx.bezierCurveTo(cx + r, cy + k, cx + k, cy + r, cx, cy + r);
  ctx.bezierCurveTo(cx - k, cy + r, cx - r, cy + k, cx - r, cy);
  ctx.bezierCurveTo(cx - r, cy - k, cx - k, cy - r, cx, cy - r);
  ctx.closePath();
}

// Three curated asymmetric-balanced choreography topologies in normalized grid coordinates
// relative to viewport width/height, framing the central Nebulyx sanctuary cleanly.
const PATTERNS = [
  // Pattern A: Twin Diagonal Ascent (left wing rises toward upper-left, right wing rises toward upper-right)
  [
    // Right ascending constellation
    { gx: 0.77, gy: 0.79, glyph: 'bridge', accent: 0, order: 0 },
    { gx: 0.825, gy: 0.79, glyph: 'orbit', accent: -1, order: 1 },
    { gx: 0.825, gy: 0.68, glyph: 'arc', accent: 1, order: 2, rot: 0 },
    { gx: 0.825, gy: 0.59, glyph: 'quad', accent: -1, order: 3 },
    { gx: 0.88, gy: 0.59, glyph: 'triad', accent: 2, order: 4 },
    { gx: 0.88, gy: 0.50, glyph: 'bridge', accent: -1, order: 5, rot: 1 },
    { gx: 0.88, gy: 0.41, glyph: 'mark', accent: 0, order: 6 },
    { gx: 0.935, gy: 0.41, glyph: 'arc', accent: -1, order: 7, rot: 2 },
    { gx: 0.935, gy: 0.32, glyph: 'orbit', accent: 3, order: 8 },
    // Left counter-balance cascade
    { gx: 0.175, gy: 0.68, glyph: 'orbit', accent: -1, order: 1 },
    { gx: 0.175, gy: 0.59, glyph: 'bridge', accent: 1, order: 2, rot: 1 },
    { gx: 0.12, gy: 0.59, glyph: 'quad', accent: -1, order: 3 },
    { gx: 0.12, gy: 0.50, glyph: 'arc', accent: 0, order: 4, rot: 1 },
    { gx: 0.12, gy: 0.41, glyph: 'triad', accent: -1, order: 5 },
    { gx: 0.065, gy: 0.41, glyph: 'mark', accent: 4, order: 6 },
    { gx: 0.065, gy: 0.32, glyph: 'bridge', accent: -1, order: 7 },
    // Subtle outer optical anchors
    { gx: 0.77, gy: 0.21, glyph: 'triad', accent: -1, order: 9 },
    { gx: 0.23, gy: 0.79, glyph: 'arc', accent: 3, order: 8, rot: 3 },
  ],
  // Pattern B: Architectural Corner Step & Convergence
  [
    { gx: 0.825, gy: 0.21, glyph: 'mark', accent: 0, order: 0 },
    { gx: 0.88, gy: 0.21, glyph: 'bridge', accent: -1, order: 1 },
    { gx: 0.88, gy: 0.30, glyph: 'quad', accent: 1, order: 2 },
    { gx: 0.88, gy: 0.39, glyph: 'arc', accent: -1, order: 3, rot: 1 },
    { gx: 0.825, gy: 0.39, glyph: 'triad', accent: 3, order: 4 },
    { gx: 0.825, gy: 0.48, glyph: 'orbit', accent: -1, order: 5 },
    { gx: 0.77, gy: 0.48, glyph: 'bridge', accent: 2, order: 6, rot: 1 },
    { gx: 0.935, gy: 0.57, glyph: 'arc', accent: -1, order: 7, rot: 3 },
    // Lower-left mirror staircase
    { gx: 0.175, gy: 0.79, glyph: 'quad', accent: 0, order: 0 },
    { gx: 0.12, gy: 0.79, glyph: 'orbit', accent: -1, order: 1 },
    { gx: 0.12, gy: 0.70, glyph: 'bridge', accent: 1, order: 2, rot: 1 },
    { gx: 0.12, gy: 0.61, glyph: 'mark', accent: -1, order: 3 },
    { gx: 0.175, gy: 0.61, glyph: 'arc', accent: 3, order: 4, rot: 0 },
    { gx: 0.175, gy: 0.52, glyph: 'triad', accent: -1, order: 5 },
    { gx: 0.23, gy: 0.52, glyph: 'orbit', accent: 4, order: 6 },
    { gx: 0.065, gy: 0.43, glyph: 'bridge', accent: -1, order: 7 },
    { gx: 0.23, gy: 0.21, glyph: 'arc', accent: 2, order: 8, rot: 2 },
    { gx: 0.77, gy: 0.79, glyph: 'triad', accent: -1, order: 8 },
  ],
  // Pattern C: Orbital Telemetry Ring Modules
  [
    { gx: 0.175, gy: 0.21, glyph: 'arc', accent: 0, order: 0, rot: 1 },
    { gx: 0.23, gy: 0.21, glyph: 'bridge', accent: -1, order: 1 },
    { gx: 0.12, gy: 0.30, glyph: 'quad', accent: 1, order: 2 },
    { gx: 0.12, gy: 0.39, glyph: 'mark', accent: -1, order: 3 },
    { gx: 0.065, gy: 0.48, glyph: 'triad', accent: 3, order: 4 },
    { gx: 0.12, gy: 0.57, glyph: 'orbit', accent: -1, order: 5 },
    { gx: 0.175, gy: 0.66, glyph: 'bridge', accent: 2, order: 6, rot: 1 },
    { gx: 0.23, gy: 0.79, glyph: 'arc', accent: -1, order: 7, rot: 0 },
    // Right counterpart
    { gx: 0.825, gy: 0.79, glyph: 'arc', accent: 0, order: 0, rot: 3 },
    { gx: 0.77, gy: 0.79, glyph: 'quad', accent: -1, order: 1 },
    { gx: 0.88, gy: 0.70, glyph: 'bridge', accent: 4, order: 2, rot: 1 },
    { gx: 0.88, gy: 0.61, glyph: 'orbit', accent: -1, order: 3 },
    { gx: 0.935, gy: 0.52, glyph: 'mark', accent: 1, order: 4 },
    { gx: 0.88, gy: 0.43, glyph: 'triad', accent: -1, order: 5 },
    { gx: 0.825, gy: 0.34, glyph: 'bridge', accent: 3, order: 6 },
    { gx: 0.77, gy: 0.21, glyph: 'arc', accent: -1, order: 7, rot: 2 },
    { gx: 0.935, gy: 0.30, glyph: 'orbit', accent: 2, order: 8 },
    { gx: 0.065, gy: 0.68, glyph: 'triad', accent: -1, order: 8 },
  ],
];

// Separate clean 390px mobile corner/top/bottom sequences with generous cell spacing
const MOBILE_PATTERNS = [
  [
    { gx: 0.13, gy: 0.145, glyph: 'orbit', accent: -1, order: 0 },
    { gx: 0.24, gy: 0.145, glyph: 'bridge', accent: 0, order: 1 },
    { gx: 0.76, gy: 0.145, glyph: 'triad', accent: 1, order: 1 },
    { gx: 0.87, gy: 0.145, glyph: 'mark', accent: -1, order: 2 },
    { gx: 0.87, gy: 0.215, glyph: 'arc', accent: 3, order: 3, rot: 2 },
    { gx: 0.13, gy: 0.79, glyph: 'arc', accent: 3, order: 2, rot: 1 },
    { gx: 0.13, gy: 0.86, glyph: 'quad', accent: -1, order: 3 },
    { gx: 0.24, gy: 0.86, glyph: 'bridge', accent: 0, order: 4 },
    { gx: 0.76, gy: 0.86, glyph: 'bridge', accent: 1, order: 3, rot: 1 },
    { gx: 0.87, gy: 0.86, glyph: 'orbit', accent: -1, order: 4 },
  ],
  [
    { gx: 0.13, gy: 0.145, glyph: 'mark', accent: 0, order: 0 },
    { gx: 0.13, gy: 0.215, glyph: 'arc', accent: -1, order: 1, rot: 0 },
    { gx: 0.76, gy: 0.145, glyph: 'orbit', accent: 2, order: 1 },
    { gx: 0.87, gy: 0.145, glyph: 'quad', accent: -1, order: 2 },
    { gx: 0.13, gy: 0.86, glyph: 'triad', accent: 4, order: 2 },
    { gx: 0.24, gy: 0.86, glyph: 'orbit', accent: -1, order: 3 },
    { gx: 0.76, gy: 0.86, glyph: 'arc', accent: 0, order: 2, rot: 3 },
    { gx: 0.87, gy: 0.86, glyph: 'mark', accent: -1, order: 3 },
    { gx: 0.87, gy: 0.79, glyph: 'bridge', accent: 1, order: 4 },
  ],
];

// Draw sleek monoline & sculptural negative-space vector primitives inside each tile
function drawGlyph(ctx, glyph, cx, cy, r, morphRot, pulsePhase, strokeCol, fillCol, accentCol) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate(morphRot);

  const unit = r * 0.52;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';

  if (glyph === 'bridge') {
    // Sleek dual-node pill bridge
    const sep = unit * 0.52;
    const nodeR = unit * 0.24;
    ctx.strokeStyle = strokeCol;
    ctx.lineWidth = Math.max(1.2, r * 0.055);
    ctx.beginPath();
    ctx.moveTo(-sep, -sep * 0.35);
    ctx.bezierCurveTo(-sep * 0.15, -sep * 0.35, sep * 0.15, sep * 0.35, sep, sep * 0.35);
    ctx.stroke();

    ctx.fillStyle = accentCol;
    ctx.beginPath();
    ctx.arc(-sep, -sep * 0.35, nodeR, 0, Math.PI * 2);
    ctx.arc(sep, sep * 0.35, nodeR, 0, Math.PI * 2);
    ctx.fill();
  } else if (glyph === 'arc') {
    // Architectural quarter-arc rail
    const arcR = unit * 0.92;
    ctx.strokeStyle = accentCol;
    ctx.lineWidth = Math.max(1.6, r * 0.085);
    ctx.beginPath();
    ctx.arc(-arcR * 0.45, arcR * 0.45, arcR, -Math.PI * 0.48, -0.02);
    ctx.stroke();

    ctx.fillStyle = fillCol;
    ctx.beginPath();
    ctx.arc(-arcR * 0.45 + arcR * 0.65, arcR * 0.45 - arcR * 0.65, r * 0.075, 0, Math.PI * 2);
    ctx.fill();
  } else if (glyph === 'quad') {
    // 4-petal optical aperture breathing gently around center node
    const orbit = unit * (0.58 + Math.sin(pulsePhase) * 0.06);
    const petal = unit * 0.24;
    ctx.strokeStyle = strokeCol;
    ctx.lineWidth = Math.max(1.2, r * 0.052);
    for (let k = 0; k < 4; k++) {
      const a = (Math.PI / 2) * k + Math.PI / 4;
      ctx.beginPath();
      ctx.arc(Math.cos(a) * orbit, Math.sin(a) * orbit, petal, 0, Math.PI * 2);
      ctx.stroke();
    }
    ctx.fillStyle = accentCol;
    ctx.beginPath();
    ctx.arc(0, 0, unit * 0.16, 0, Math.PI * 2);
    ctx.fill();
  } else if (glyph === 'triad') {
    // Triangular constellation triad with sequential pulse
    const dist = unit * 0.56;
    for (let k = 0; k < 3; k++) {
      const a = -Math.PI / 2 + (k * Math.PI * 2) / 3;
      const hi = Math.max(0, Math.sin(pulsePhase * 1.4 - k * 1.8));
      ctx.fillStyle = hi > 0.55 ? accentCol : fillCol;
      ctx.beginPath();
      ctx.arc(Math.cos(a) * dist, Math.sin(a) * dist, unit * (0.2 + hi * 0.07), 0, Math.PI * 2);
      ctx.fill();
    }
  } else if (glyph === 'mark') {
    // Signature Nebulyx capsule contour inside cell
    const w = unit * 0.72;
    const h = unit * 0.96;
    ctx.strokeStyle = accentCol;
    ctx.lineWidth = Math.max(1.3, r * 0.06);
    ctx.beginPath();
    ctx.roundRect(-w * 0.5, -h * 0.5, w, h, w * 0.36);
    ctx.stroke();
    ctx.fillStyle = fillCol;
    ctx.beginPath();
    ctx.roundRect(-w * 0.2, -h * 0.26, w * 0.4, h * 0.52, w * 0.2);
    ctx.fill();
  } else {
    // Minimal concentric orbital telemetry reticle
    const ringR = unit * 0.7;
    ctx.strokeStyle = strokeCol;
    ctx.lineWidth = Math.max(1.15, r * 0.05);
    ctx.beginPath();
    ctx.arc(0, 0, ringR, 0, Math.PI * 2);
    ctx.stroke();

    const dotR = unit * (0.24 + Math.sin(pulsePhase) * 0.05);
    ctx.fillStyle = accentCol;
    ctx.beginPath();
    ctx.arc(0, 0, dotR, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.restore();
}

export default function AntigravityBackdrop({ paused = false }) {
  const canvasRef = useRef(null);
  const pausedRef = useRef(paused);
  pausedRef.current = paused;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return undefined;

    const reduceMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    let isLight = document.documentElement.classList.contains('light');
    let raf = 0;
    let width = 0;
    let height = 0;
    let dpr = 1;

    const targetPtr = { x: -9999, y: -9999, active: false };
    const smoothPtr = { x: 0, y: 0, strength: 0 };

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = canvas.clientWidth || window.innerWidth;
      height = canvas.clientHeight || window.innerHeight;
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (!targetPtr.active) {
        smoothPtr.x = width * 0.5;
        smoothPtr.y = height * 0.5;
      }
    };

    resize();
    window.addEventListener('resize', resize);

    const onMove = (e) => {
      const rect = canvas.getBoundingClientRect();
      targetPtr.x = e.clientX - rect.left;
      targetPtr.y = e.clientY - rect.top;
      targetPtr.active = e.clientY >= rect.top && e.clientY <= rect.bottom;
    };
    const onLeave = () => {
      targetPtr.active = false;
    };
    window.addEventListener('mousemove', onMove, { passive: true });
    window.addEventListener('mouseleave', onLeave);

    // Start at full architectural bloom so first-paint immediately shows composed constellations
    let elapsed = 2.9;

    const CYCLE = 8.4;

    const drawFrame = (timeSec) => {
      ctx.clearRect(0, 0, width, height);

      if (targetPtr.active && !reduceMotion) {
        smoothPtr.x = lerp(smoothPtr.x, targetPtr.x, 0.11);
        smoothPtr.y = lerp(smoothPtr.y, targetPtr.y, 0.11);
        smoothPtr.strength = lerp(smoothPtr.strength, 1, 0.085);
      } else {
        smoothPtr.strength = lerp(smoothPtr.strength, 0, 0.05);
      }

      const cx = width * 0.5;
      const cy = height * 0.5;
      const normPtrX = smoothPtr.x / Math.max(1, width) - 0.5;
      const normPtrY = smoothPtr.y / Math.max(1, height) - 0.5;
      const accents = isLight ? LIGHT_ACCENTS : DARK_ACCENTS;
      const mobileLayout = width < 640;

      // Protected central sanctuary around Nebulyx wordmark, subtitle, CTAs, and discipline pills
      const sanctW = mobileLayout ? width * 0.42 : Math.max(290, width * 0.22);
      const sanctH = mobileLayout ? height * 0.24 : Math.max(180, height * 0.215);

      // 1. Whisper-quiet optical architectural grid dots across outer canvas margins
      const gridStep = mobileLayout ? 54 : 68;
      const cols = Math.ceil(width / gridStep) + 1;
      const rows = Math.ceil(height / gridStep) + 1;
      const offsetX = (width - (cols - 1) * gridStep) * 0.5 + normPtrX * 6 * smoothPtr.strength;
      const offsetY = (height - (rows - 1) * gridStep) * 0.5 + normPtrY * 6 * smoothPtr.strength;

      for (let rIdx = 0; rIdx < rows; rIdx++) {
        const y = offsetY + rIdx * gridStep;
        for (let cIdx = 0; cIdx < cols; cIdx++) {
          const x = offsetX + cIdx * gridStep;
          const dxS = Math.abs(x - cx) / sanctW;
          const dyS = Math.abs(y - cy) / sanctH;
          const distSanct = Math.hypot(dxS, dyS);
          if (distSanct < 0.92) continue;

          const edgeFade = clamp01(Math.min(x, width - x) / 64) * clamp01(Math.min(y, height - y) / 64);
          if (edgeFade <= 0.04) continue;

          let ptrGlow = 0;
          if (smoothPtr.strength > 0.02) {
            const pDist = Math.hypot(x - smoothPtr.x, y - smoothPtr.y);
            if (pDist < 190) {
              ptrGlow = Math.pow(1 - pDist / 190, 1.5) * smoothPtr.strength;
            }
          }

          const baseAlpha = (isLight ? 0.075 : 0.085) + ptrGlow * 0.24;
          const dotAlpha = baseAlpha * clamp01((distSanct - 0.92) * 2.2) * edgeFade;
          if (dotAlpha <= 0.01) continue;

          ctx.fillStyle = isLight
            ? `rgba(17, 19, 24, ${dotAlpha.toFixed(3)})`
            : `rgba(255, 255, 255, ${dotAlpha.toFixed(3)})`;
          ctx.beginPath();
          ctx.arc(x, y, 1 + ptrGlow * 0.85, 0, Math.PI * 2);
          ctx.fill();

          // Reveal faint modular squircle reticle right around interactive cursor pointer
          if (ptrGlow > 0.18) {
            const cellR = gridStep * 0.36;
            const ringCol = isLight
              ? `rgba(26, 115, 232, ${(ptrGlow * 0.2).toFixed(3)})`
              : `rgba(129, 140, 248, ${(ptrGlow * 0.22).toFixed(3)})`;
            ctx.strokeStyle = ringCol;
            ctx.lineWidth = 1;
            traceSquircle(ctx, x, y, cellR);
            ctx.stroke();
          }
        }
      }

      // 2. Subtle architectural orbital hairlines shifting with pointer depth
      ctx.strokeStyle = isLight ? 'rgba(17, 19, 24, 0.042)' : 'rgba(255, 255, 255, 0.05)';
      ctx.lineWidth = 1;
      for (let i = 0; i < 2; i++) {
        const s = i === 0 ? 0.36 : 0.54;
        const depth = (i + 1) * 7 * smoothPtr.strength;
        ctx.beginPath();
        ctx.ellipse(
          cx + normPtrX * depth,
          cy + normPtrY * depth,
          width * s,
          height * s * 0.84,
          i === 0 ? -0.05 : 0.04,
          0,
          Math.PI * 2
        );
        ctx.stroke();
      }

      // 3. Choreographed Modular Constellation Tiles (AWS rhythm -> Nebulyx One UI sleeks)
      const cycleIdx = Math.floor(timeSec / CYCLE);
      const cycleT = timeSec % CYCLE;
      const pattern = mobileLayout
        ? MOBILE_PATTERNS[cycleIdx % MOBILE_PATTERNS.length]
        : PATTERNS[cycleIdx % PATTERNS.length];

      const tileSize = mobileLayout
        ? Math.max(26, Math.min(31, width * 0.072))
        : Math.max(40, Math.min(60, Math.min(width * 0.042, height * 0.068)));
      const half = tileSize * 0.5;

      // Active visible nodes collected so consecutive links can trace a faint pulse line
      const activeCoords = [];

      for (let i = 0; i < pattern.length; i++) {
        const node = pattern[i];
        const nx = node.gx * width + normPtrX * 10 * smoothPtr.strength;
        const ny = node.gy * height + normPtrY * 8 * smoothPtr.strength;

        // Protect center text box cleanly across all breakpoints
        const inSanctX = Math.abs(nx - cx) < sanctW + tileSize * 0.5;
        const inSanctY = Math.abs(ny - cy) < sanctH + tileSize * 0.5;
        if (inSanctX && inSanctY) continue;
        if (nx < half + 12 || nx > width - half - 12 || ny < half + 72 || ny > height - half - 18) continue;

        const enterDelay = 0.14 + node.order * 0.16;
        const exitDelay = 6.2 + (Math.max(0, 9 - node.order)) * 0.13;

        // Keep anchor nodes (order <= 1) softly visible across transitions so canvas never goes blank
        const isAnchor = node.order <= 1;
        let life = isAnchor ? 0.58 : 0;
        let pixelLead = 0;
        if (cycleT >= enterDelay - 0.18 && cycleT < enterDelay && !isAnchor) {
          // Subtle pixelated lead-in dot before tile unfolds (nod to AWS pixel seed)
          pixelLead = easeOutExpo((cycleT - (enterDelay - 0.18)) / 0.18);
        } else if (cycleT >= enterDelay && cycleT < exitDelay) {
          const grown = easeOutExpo(Math.min(1, (cycleT - enterDelay) / 0.48));
          life = isAnchor ? Math.max(0.58, grown) : grown;
        } else if (cycleT >= exitDelay && cycleT < exitDelay + 0.42) {
          const faded = 1 - easeInOutCubic((cycleT - exitDelay) / 0.42);
          life = isAnchor ? Math.max(0.58, faded) : faded;
        }

        if (pixelLead > 0.01 && life === 0) {
          const ac = node.accent >= 0 ? accents[node.accent % accents.length] : (isLight ? [17, 19, 24] : [255, 255, 255]);
          ctx.fillStyle = `rgba(${ac[0]},${ac[1]},${ac[2]},${(pixelLead * 0.44).toFixed(3)})`;
          const dotSize = Math.max(4, tileSize * 0.16);
          ctx.fillRect(nx - dotSize * 0.5, ny - dotSize * 0.5, dotSize, dotSize);
          continue;
        }

        if (life <= 0.01) continue;

        // Pointer proximity subtly boosts tile radiance & scale
        let ptrBoost = 0;
        if (smoothPtr.strength > 0.02) {
          const d = Math.hypot(nx - smoothPtr.x, ny - smoothPtr.y);
          if (d < 210) ptrBoost = Math.pow(1 - d / 210, 1.5) * smoothPtr.strength;
        }

        const scale = (0.76 + life * 0.24) * (1 + ptrBoost * 0.09);
        const r = half * scale;

        // Stepped geometric morph rotation mid-hold
        const morphWindow = clamp01((cycleT - 2.9 - node.order * 0.08) / 0.78);
        const morphStep = easeInOutCubic(morphWindow) * (Math.PI / 2);
        const baseRot = (node.rot || 0) * (Math.PI / 2);
        const totalRot = baseRot + morphStep + (ptrBoost * 0.18);

        const isAccented = node.accent >= 0;
        const rgb = isAccented
          ? accents[node.accent % accents.length]
          : isLight
            ? [17, 19, 24]
            : [255, 255, 255];

        // Restrained translucent wash surface + hairline perimeter contour calibrated for Dark & Light
        const bgAlpha = (isAccented ? (isLight ? 0.11 : 0.115) : (isLight ? 0.055 : 0.045)) + ptrBoost * 0.08;
        const borderAlpha = (isAccented ? (isLight ? 0.28 : 0.26) : (isLight ? 0.14 : 0.105)) + ptrBoost * 0.18;

        ctx.save();
        ctx.globalAlpha = life;

        // Trace light bridge to previous sequential neighbor if close cleanly
        if (i > 0 && activeCoords.length > 0 && Math.abs(pattern[i - 1].order - node.order) <= 1) {
          const prev = activeCoords[activeCoords.length - 1];
          const linkDist = Math.hypot(nx - prev.x, ny - prev.y);
          if (linkDist < tileSize * 2.2) {
            ctx.strokeStyle = isLight
              ? `rgba(26, 115, 232, ${(0.12 * life * prev.life).toFixed(3)})`
              : `rgba(129, 140, 248, ${(0.15 * life * prev.life).toFixed(3)})`;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(prev.x, prev.y);
            ctx.lineTo(nx, ny);
            ctx.stroke();
          }
        }

        activeCoords.push({ x: nx, y: ny, life });

        traceSquircle(ctx, nx, ny, r);
        ctx.fillStyle = `rgba(${rgb[0]},${rgb[1]},${rgb[2]},${bgAlpha.toFixed(3)})`;
        ctx.fill();
        ctx.strokeStyle = `rgba(${rgb[0]},${rgb[1]},${rgb[2]},${borderAlpha.toFixed(3)})`;
        ctx.lineWidth = 1;
        ctx.stroke();

        const strokeCol = isLight
          ? `rgba(17, 19, 24, ${(0.34 + ptrBoost * 0.24).toFixed(3)})`
          : `rgba(255, 255, 255, ${(0.36 + ptrBoost * 0.24).toFixed(3)})`;
        const fillCol = isLight
          ? `rgba(17, 19, 24, ${(0.52 + ptrBoost * 0.22).toFixed(3)})`
          : `rgba(255, 255, 255, ${(0.54 + ptrBoost * 0.22).toFixed(3)})`;
        const accentRgb = accents[(isAccented ? node.accent : i) % accents.length];
        const accentCol = `rgba(${accentRgb[0]},${accentRgb[1]},${accentRgb[2]},${(0.76 + ptrBoost * 0.22).toFixed(3)})`;

        drawGlyph(
          ctx,
          node.glyph,
          nx,
          ny,
          r,
          totalRot,
          timeSec * 2.2 + node.order * 0.7,
          strokeCol,
          fillCol,
          accentCol
        );

        ctx.restore();
      }
    };

    const syncTheme = () => {
      const nextLight = document.documentElement.classList.contains('light');
      if (nextLight !== isLight) {
        isLight = nextLight;
        if (reduceMotion || pausedRef.current) drawFrame(elapsed);
      }
    };
    const obs = new MutationObserver(syncTheme);
    obs.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
    window.addEventListener('nebulyx-theme-change', syncTheme);

    drawFrame(elapsed);

    if (!reduceMotion) {
      let last = performance.now();
      const tick = (now) => {
        const dt = Math.min(0.05, (now - last) / 1000);
        last = now;
        if (!pausedRef.current) {
          elapsed += dt;
          drawFrame(elapsed);
        }
        raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    }

    return () => {
      cancelAnimationFrame(raf);
      obs.disconnect();
      window.removeEventListener('nebulyx-theme-change', syncTheme);
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mouseleave', onLeave);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 w-full h-full z-0"
    />
  );
}
