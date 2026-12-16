import React, { useEffect, useRef } from 'react';

// Cursor-oriented interactive dot-particle sculpture of the authentic Nebulyx mark (/nebulyx-logo-transparent.png)
// Hover repels/scatters particles organically around the pointer with spring physics recovery.
const DARK_STOPS = [
  [251, 188, 4],   // Gold
  [234, 67, 53],   // Coral
  [186, 139, 252], // Violet
  [66, 133, 244],  // Google Blue
];

const LIGHT_STOPS = [
  [217, 119, 6],   // Rich Amber Gold
  [220, 38, 38],   // Deep Coral Crimson
  [109, 74, 255],  // Deep Indigo Violet
  [26, 115, 232],  // Cobalt Blue
];

function sampleSpectrum(t, stops) {
  const clamped = Math.max(0, Math.min(1, t));
  const scaled = clamped * (stops.length - 1);
  const idx = Math.floor(scaled);
  const next = Math.min(stops.length - 1, idx + 1);
  const f = scaled - idx;
  return [
    Math.round(stops[idx][0] + (stops[next][0] - stops[idx][0]) * f),
    Math.round(stops[idx][1] + (stops[next][1] - stops[idx][1]) * f),
    Math.round(stops[idx][2] + (stops[next][2] - stops[idx][2]) * f),
  ];
}

export default function NebulyxParticleLogo() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return undefined;

    const reduceMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    let isLight = document.documentElement.classList.contains('light');
    let cancelled = false;
    let raf = 0;
    let width = 0;
    let height = 0;
    let dpr = 1;
    let particles = [];
    const ambient = [];
    const pointer = { x: -9999, y: -9999, active: false };

    let seed = 8107;
    const rand = () => {
      seed = (seed * 16807) % 2147483647;
      return (seed - 1) / 2147483646;
    };

    for (let i = 0; i < 95; i++) {
      ambient.push({
        nx: rand(),
        ny: rand(),
        size: 1 + rand() * 1.4,
        phase: rand() * Math.PI * 2,
        speed: 0.25 + rand() * 0.4,
        alpha: 0.14 + rand() * 0.25,
        cIdx: Math.floor(rand() * DARK_STOPS.length),
      });
    }

    const buildParticles = (img) => {
      const offW = 140;
      const offH = 140;
      const off = document.createElement('canvas');
      off.width = offW;
      off.height = offH;
      const octx = off.getContext('2d');
      const aspect = img.naturalWidth / Math.max(1, img.naturalHeight);
      const drawH = offH * 0.82;
      const drawW = drawH * aspect;
      octx.drawImage(img, (offW - drawW) / 2, (offH - drawH) / 2, drawW, drawH);

      const data = octx.getImageData(0, 0, offW, offH).data;
      const nextParticles = [];
      const step = 3;

      for (let y = 0; y < offH; y += step) {
        for (let x = 0; x < offW; x += step) {
          const alpha = data[(y * offW + x) * 4 + 3];
          if (alpha > 110) {
            const nx = (x - offW * 0.5) / offW;
            const ny = (y - offH * 0.5) / offH;
            nextParticles.push({
              nx,
              ny,
              dx: 0,
              dy: 0,
              vx: 0,
              vy: 0,
              r: 1.55 + rand() * 1.15,
              phase: rand() * Math.PI * 2,
              gradPos: (x / offW) * 0.55 + (y / offH) * 0.45,
            });
          }
        }
      }
      particles = nextParticles;
    };

    const img = new Image();
    img.src = '/nebulyx-logo-transparent.png';
    img.onload = () => {
      if (!cancelled) buildParticles(img);
    };

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = canvas.clientWidth || 720;
      height = canvas.clientHeight || 420;
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize);

    const onMove = (e) => {
      const rect = canvas.getBoundingClientRect();
      pointer.x = e.clientX - rect.left;
      pointer.y = e.clientY - rect.top;
      pointer.active =
        pointer.x >= 0 && pointer.x <= rect.width && pointer.y >= 0 && pointer.y <= rect.height;
    };
    const onLeave = () => {
      pointer.active = false;
    };
    canvas.addEventListener('mousemove', onMove, { passive: true });
    canvas.addEventListener('mouseleave', onLeave);

    let t = 0;
    const render = (dt) => {
      if (!reduceMotion) t += dt;
      ctx.clearRect(0, 0, width, height);
      const stops = isLight ? LIGHT_STOPS : DARK_STOPS;

      // Subtle optical reticle cursor ring inside preview canvas when hovering
      if (pointer.active && !reduceMotion) {
        const ringCol = isLight ? 'rgba(26, 115, 232, 0.14)' : 'rgba(152, 154, 255, 0.16)';
        ctx.strokeStyle = ringCol;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.arc(pointer.x, pointer.y, 48, 0, Math.PI * 2);
        ctx.stroke();
      }

      // Ambient drifting stardust (nudges softly near pointer too)
      for (let i = 0; i < ambient.length; i++) {
        const a = ambient[i];
        let ax = (a.nx + Math.sin(t * a.speed + a.phase) * 0.02) * width;
        let ay = (a.ny + Math.cos(t * a.speed * 0.8 + a.phase) * 0.02) * height;
        if (pointer.active && !reduceMotion) {
          const adx = ax - pointer.x;
          const ady = ay - pointer.y;
          const adist = Math.hypot(adx, ady);
          if (adist < 140 && adist > 1) {
            const push = (1 - adist / 140) * 18;
            ax += (adx / adist) * push;
            ay += (ady / adist) * push;
          }
        }
        const c = stops[a.cIdx];
        ctx.fillStyle = `rgba(${c[0]},${c[1]},${c[2]},${(a.alpha * (isLight ? 1.25 : 1)).toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(ax, ay, a.size, 0, Math.PI * 2);
        ctx.fill();
      }

      // Centered cleanly inside container bounds with generous bottom margin for controls
      const cx = width * 0.5;
      const cy = height * 0.45;
      const scale = Math.min(width, height) * 0.72;

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        const floatX = reduceMotion ? 0 : Math.sin(t * 1.4 + p.phase) * 2.0;
        const floatY = reduceMotion ? 0 : Math.cos(t * 1.15 + p.phase) * 2.0;

        const homeX = cx + p.nx * scale + floatX;
        const homeY = cy + p.ny * scale + floatY;

        if (pointer.active && !reduceMotion) {
          const px = homeX + p.dx;
          const py = homeY + p.dy;
          const pdx = px - pointer.x;
          const pdy = py - pointer.y;
          const dist = Math.hypot(pdx, pdy);
          if (dist < 128 && dist > 0.5) {
            const force = (1 - dist / 128) * 22;
            const nx = pdx / dist;
            const ny = pdy / dist;
            p.vx += (nx - ny * 0.25) * force * dt * 16;
            p.vy += (ny + nx * 0.25) * force * dt * 16;
          }
        }

        // Spring recover + damping
        p.vx += -p.dx * 13 * dt;
        p.vy += -p.dy * 13 * dt;
        p.vx *= Math.pow(0.06, dt);
        p.vy *= Math.pow(0.06, dt);
        p.dx += p.vx * dt * 14;
        p.dy += p.vy * dt * 14;

        const drawX = homeX + p.dx;
        const drawY = homeY + p.dy;

        const shift = (p.gradPos + (reduceMotion ? 0 : Math.sin(t * 0.55) * 0.12)) % 1;
        const [r, g, b] = sampleSpectrum(shift, stops);
        const pulse = reduceMotion ? 0.85 : 0.72 + 0.28 * Math.sin(t * 2 + p.phase);

        ctx.fillStyle = `rgba(${r},${g},${b},${pulse.toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(drawX, drawY, p.r, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const syncTheme = () => {
      const nextLight = document.documentElement.classList.contains('light');
      if (nextLight !== isLight) {
        isLight = nextLight;
        if (reduceMotion) render(0);
      }
    };
    const obs = new MutationObserver(syncTheme);
    obs.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
    window.addEventListener('nebulyx-theme-change', syncTheme);

    let last = performance.now();
    const tick = (now) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      render(dt);
      if (!reduceMotion) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    return () => {
      cancelled = true;
      cancelAnimationFrame(raf);
      obs.disconnect();
      window.removeEventListener('nebulyx-theme-change', syncTheme);
      window.removeEventListener('resize', resize);
      canvas.removeEventListener('mousemove', onMove);
      canvas.removeEventListener('mouseleave', onLeave);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-label="Nebulyx glowing cursor-interactive particle emblem showcase"
      className="w-full h-full block cursor-crosshair"
    />
  );
}
