import React, { useEffect, useRef } from 'react';

// Minimal optical Studio Core centerpiece:
// Layered harmonic wave ribbons + precision concentric dial + synchronized system nodes
// surrounding the crisp Nebulyx emblem — designed symmetrically for Dark & Light modes.
function lerp(a, b, t) {
  return a + (b - a) * t;
}

function drawRoundedRectPath(ctx, x, y, w, h, r) {
  const radius = Math.min(r, w * 0.5, h * 0.5);
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.arcTo(x + w, y, x + w, y + h, radius);
  ctx.arcTo(x + w, y + h, x, y + h, radius);
  ctx.arcTo(x, y + h, x, y, radius);
  ctx.arcTo(x, y, x + w, y, radius);
  ctx.closePath();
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

    const pointer = { x: 0, y: 0, active: false };
    const smooth = { x: 0, y: 0, strength: 0 };

    // Pre-tint Nebulyx emblem cleanly for light & dark mode sharpness
    let logoImg = null;
    let lightLogoCanvas = null;
    let darkLogoCanvas = null;

    const buildTintedLogos = (img) => {
      const size = 192;
      const aspect = img.naturalWidth / Math.max(1, img.naturalHeight);
      const drawH = size * 0.82;
      const drawW = drawH * aspect;
      const dx = (size - drawW) * 0.5;
      const dy = (size - drawH) * 0.5;

      const makeTinted = (fillColor) => {
        const off = document.createElement('canvas');
        off.width = size;
        off.height = size;
        const octx = off.getContext('2d');
        octx.drawImage(img, dx, dy, drawW, drawH);
        octx.globalCompositeOperation = 'source-in';
        octx.fillStyle = fillColor;
        octx.fillRect(0, 0, size, size);
        return off;
      };

      lightLogoCanvas = makeTinted('#111318');
      darkLogoCanvas = makeTinted('#ffffff');
    };

    const img = new Image();
    img.src = '/nebulyx-logo-transparent.png';
    img.onload = () => {
      if (cancelled) return;
      logoImg = img;
      buildTintedLogos(img);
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
      const nx = ((e.clientX - rect.left) / Math.max(1, rect.width) - 0.5) * 2;
      const ny = ((e.clientY - rect.top) / Math.max(1, rect.height) - 0.5) * 2;
      pointer.x = Math.max(-1, Math.min(1, nx));
      pointer.y = Math.max(-1, Math.min(1, ny));
      pointer.active =
        e.clientX >= rect.left &&
        e.clientX <= rect.right &&
        e.clientY >= rect.top &&
        e.clientY <= rect.bottom;
    };
    const onLeave = () => {
      pointer.active = false;
    };
    canvas.addEventListener('mousemove', onMove, { passive: true });
    canvas.addEventListener('mouseleave', onLeave);

    const WAVES = [
      { freq: 0.0052, speed: 0.85, amp: 20, phase: 0.0, dark: 'rgba(152, 154, 255, 0.22)', light: 'rgba(37, 99, 235, 0.20)' },
      { freq: 0.0074, speed: -0.62, amp: 14, phase: 2.1, dark: 'rgba(66, 133, 244, 0.20)', light: 'rgba(79, 70, 229, 0.16)' },
      { freq: 0.0041, speed: 0.45, amp: 24, phase: 4.2, dark: 'rgba(255, 255, 255, 0.09)', light: 'rgba(17, 19, 24, 0.07)' },
    ];

    const ORBIT_NODES = [
      { ring: 0, speed: 0.48, angle0: 0.3, dark: [255, 255, 255], light: [17, 19, 24] },
      { ring: 0, speed: 0.48, angle0: 0.3 + Math.PI, dark: [152, 154, 255], light: [79, 70, 229] },
      { ring: 1, speed: -0.34, angle0: 1.4, dark: [66, 133, 244], light: [26, 115, 232] },
      { ring: 2, speed: 0.22, angle0: 4.0, dark: [111, 209, 154], light: [13, 148, 136] },
    ];

    let t = 1.8;

    const render = (dt) => {
      if (!reduceMotion) t += dt;
      ctx.clearRect(0, 0, width, height);

      if (pointer.active && !reduceMotion) {
        smooth.x = lerp(smooth.x, pointer.x, 0.08);
        smooth.y = lerp(smooth.y, pointer.y, 0.08);
        smooth.strength = lerp(smooth.strength, 1, 0.08);
      } else {
        smooth.x = lerp(smooth.x, 0, 0.05);
        smooth.y = lerp(smooth.y, 0, 0.05);
        smooth.strength = lerp(smooth.strength, 0, 0.05);
      }

      const cx = width * 0.5 + smooth.x * 10;
      const cy = height * 0.46 + smooth.y * 8;
      const minDim = Math.min(width, height);

      // 1. Subtle horizontal harmonic wave ribbons (dissolve softly at card edges)
      const waveSegs = 80;
      for (let w = 0; w < WAVES.length; w++) {
        const wave = WAVES[w];
        ctx.strokeStyle = isLight ? wave.light : wave.dark;
        ctx.lineWidth = w === 0 ? 1.5 : 1.1;
        ctx.beginPath();
        for (let s = 0; s <= waveSegs; s++) {
          const u = s / waveSegs;
          const x = u * width;
          const env = Math.sin(u * Math.PI); // feather to zero at left & right bounds
          const ptrLift = smooth.y * 14 * Math.exp(-Math.pow((u - (0.5 + smooth.x * 0.4)) * 3.2, 2));
          const y =
            cy +
            Math.sin(x * wave.freq + t * wave.speed + wave.phase) * wave.amp * env +
            ptrLift * env;
          if (s === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();
      }

      // 2. Three calibrated optical precision rings (kept well inside card boundaries)
      const radii = [minDim * 0.19, minDim * 0.28, minDim * 0.37];
      for (let i = 0; i < radii.length; i++) {
        const rad = radii[i];
        ctx.strokeStyle = isLight
          ? `rgba(17, 19, 24, ${(0.09 - i * 0.018).toFixed(3)})`
          : `rgba(255, 255, 255, ${(0.11 - i * 0.022).toFixed(3)})`;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx.stroke();

        // Rotating hairline dial segments on middle & outer ring
        if (i > 0) {
          const arcRot = t * (i === 1 ? -0.18 : 0.12) + i * 1.1;
          ctx.strokeStyle = isLight
            ? `rgba(26, 115, 232, ${(0.28 - i * 0.05).toFixed(2)})`
            : `rgba(152, 154, 255, ${(0.34 - i * 0.06).toFixed(2)})`;
          ctx.lineWidth = 1.5;
          ctx.lineCap = 'round';
          ctx.beginPath();
          ctx.arc(cx, cy, rad, arcRot, arcRot + 0.55);
          ctx.stroke();

          ctx.beginPath();
          ctx.arc(cx, cy, rad, arcRot + Math.PI, arcRot + Math.PI + 0.4);
          ctx.stroke();
        }
      }

      // 3. Synchronized orbital satellite nodes with sleek fading trails
      for (let i = 0; i < ORBIT_NODES.length; i++) {
        const n = ORBIT_NODES[i];
        const rad = radii[n.ring];
        const angle = n.angle0 + t * n.speed;
        const [r, g, b] = isLight ? n.light : n.dark;

        // Trailing fade tail
        const trailLen = 0.42;
        const trailSteps = 10;
        const dir = n.speed >= 0 ? -1 : 1;
        for (let s = 0; s < trailSteps; s++) {
          const u0 = s / trailSteps;
          const u1 = (s + 1) / trailSteps;
          const a0 = angle + dir * trailLen * (1 - u0);
          const a1 = angle + dir * trailLen * (1 - u1);
          const alpha = Math.pow(u1, 1.8) * 0.45;
          ctx.strokeStyle = `rgba(${r},${g},${b},${alpha.toFixed(3)})`;
          ctx.lineWidth = 1.8;
          ctx.beginPath();
          ctx.arc(cx, cy, rad, a0, a1, dir > 0);
          ctx.stroke();
        }

        // Crisp carrier bead
        const nx = cx + Math.cos(angle) * rad;
        const ny = cy + Math.sin(angle) * rad;
        ctx.fillStyle = `rgba(${r},${g},${b},${isLight ? 0.12 : 0.2})`;
        ctx.beginPath();
        ctx.arc(nx, ny, 7.5, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = `rgb(${r},${g},${b})`;
        ctx.beginPath();
        ctx.arc(nx, ny, 3.2, 0, Math.PI * 2);
        ctx.fill();
      }

      // 4. Breathing Centerpiece Squircle Medallion + Crisp Nebulyx Emblem
      const breathe = reduceMotion ? 1 : 1 + Math.sin(t * 1.5) * 0.022;
      const tileSize = Math.max(54, Math.min(98, minDim * 0.21)) * breathe;
      const half = tileSize * 0.5;
      const cornerR = tileSize * 0.28;

      // Quiet translucent halo beneath core tile
      ctx.fillStyle = isLight ? 'rgba(26, 115, 232, 0.06)' : 'rgba(152, 154, 255, 0.08)';
      drawRoundedRectPath(ctx, cx - half - 9, cy - half - 9, tileSize + 18, tileSize + 18, cornerR + 7);
      ctx.fill();

      // Core tonal squircle tile
      ctx.fillStyle = isLight ? '#ffffff' : '#16171a';
      drawRoundedRectPath(ctx, cx - half, cy - half, tileSize, tileSize, cornerR);
      ctx.fill();

      // Subtle inner precision hairline
      ctx.strokeStyle = isLight ? 'rgba(17, 19, 24, 0.09)' : 'rgba(255, 255, 255, 0.12)';
      ctx.lineWidth = 1;
      drawRoundedRectPath(ctx, cx - half + 0.5, cy - half + 0.5, tileSize - 1, tileSize - 1, cornerR);
      ctx.stroke();

      // Draw razor-sharp pre-tinted Nebulyx emblem
      const markCanvas = isLight ? lightLogoCanvas : darkLogoCanvas;
      if (markCanvas) {
        const markSize = tileSize * 0.62;
        ctx.drawImage(markCanvas, cx - markSize * 0.5, cy - markSize * 0.5, markSize, markSize);
      } else if (logoImg) {
        const markSize = tileSize * 0.62;
        ctx.drawImage(logoImg, cx - markSize * 0.5, cy - markSize * 0.5, markSize, markSize);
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
      aria-label="Nebulyx connected studio systems showcase"
      className="w-full h-full block cursor-crosshair"
    />
  );
}
