import React, { useEffect, useRef } from 'react';

// Minimal architectural gravity rings & harmonic traveling glints.
// Engineered for effortless calm legibility on both obsidian dark and porcelain light grounds.
function lerp(a, b, t) {
  return a + (b - a) * t;
}

const RINGS = [
  { scale: 0.72, rot: -0.14, speed: 0.16, arcPhase: 0.4, tilt: 0.92, accent: 'blue' },
  { scale: 0.96, rot: 0.11, speed: -0.11, arcPhase: 2.3, tilt: 0.84, accent: 'iris' },
  { scale: 1.24, rot: -0.07, speed: 0.08, arcPhase: 4.1, tilt: 0.78, accent: 'mint' },
  { scale: 1.54, rot: 0.05, speed: -0.055, arcPhase: 1.2, tilt: 0.74, accent: 'blue' },
];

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

    const targetPtr = { x: 0, y: 0, active: false };
    const smoothPtr = { x: 0, y: 0, strength: 0 };

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = canvas.clientWidth || window.innerWidth;
      height = canvas.clientHeight || window.innerHeight;
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize);

    const onMove = (e) => {
      const rect = canvas.getBoundingClientRect();
      const nx = ((e.clientX - rect.left) / Math.max(1, width) - 0.5) * 2;
      const ny = ((e.clientY - rect.top) / Math.max(1, height) - 0.5) * 2;
      targetPtr.x = Math.max(-1, Math.min(1, nx));
      targetPtr.y = Math.max(-1, Math.min(1, ny));
      targetPtr.active = e.clientY >= rect.top && e.clientY <= rect.bottom;
    };
    const onLeave = () => {
      targetPtr.active = false;
    };
    window.addEventListener('mousemove', onMove, { passive: true });
    window.addEventListener('mouseleave', onLeave);

    let t = 1.4;

    const getAccentRgb = (key) => {
      if (isLight) {
        if (key === 'iris') return [79, 70, 229];
        if (key === 'mint') return [13, 148, 136];
        return [26, 115, 232];
      }
      if (key === 'iris') return [152, 154, 255];
      if (key === 'mint') return [111, 209, 154];
      return [66, 133, 244];
    };

    const drawFrame = (timeSec) => {
      ctx.clearRect(0, 0, width, height);

      if (targetPtr.active && !reduceMotion) {
        smoothPtr.x = lerp(smoothPtr.x, targetPtr.x, 0.06);
        smoothPtr.y = lerp(smoothPtr.y, targetPtr.y, 0.06);
        smoothPtr.strength = lerp(smoothPtr.strength, 1, 0.06);
      } else {
        smoothPtr.x = lerp(smoothPtr.x, 0, 0.04);
        smoothPtr.y = lerp(smoothPtr.y, 0, 0.04);
        smoothPtr.strength = lerp(smoothPtr.strength, 0, 0.04);
      }

      const cx = width * 0.5;
      const cy = height * 0.5;
      const baseRx = Math.max(width * 0.44, 255);
      const baseRy = Math.max(height * 0.34, 240);

      // Subtle architectural crosshair ticks along perimeter axes (barely-there craft detail)
      const tickColor = isLight ? 'rgba(17, 19, 24, 0.08)' : 'rgba(255, 255, 255, 0.08)';
      ctx.strokeStyle = tickColor;
      ctx.lineWidth = 1;
      const tickOffset = Math.min(width, height) * 0.42;
      const tickLen = 6;
      const tickPts = [
        [cx - tickOffset, cy],
        [cx + tickOffset, cy],
        [cx, cy - tickOffset * 0.85],
        [cx, cy + tickOffset * 0.85],
      ];
      for (let k = 0; k < tickPts.length; k++) {
        const [tx, ty] = tickPts[k];
        if (tx < 24 || tx > width - 24 || ty < 24 || ty > height - 24) continue;
        ctx.beginPath();
        ctx.moveTo(tx - tickLen, ty);
        ctx.lineTo(tx + tickLen, ty);
        ctx.moveTo(tx, ty - tickLen);
        ctx.lineTo(tx, ty + tickLen);
        ctx.stroke();
      }

      for (let i = 0; i < RINGS.length; i++) {
        const ring = RINGS[i];
        const depth = (i + 1) / RINGS.length;
        const pxShift = smoothPtr.x * 16 * depth;
        const pyShift = smoothPtr.y * 12 * depth;

        const rx = baseRx * ring.scale;
        const ry = baseRy * ring.scale * ring.tilt;
        const rot = ring.rot + Math.sin(timeSec * 0.14 + i) * 0.03 + smoothPtr.x * 0.025 * depth;

        ctx.save();
        ctx.translate(cx + pxShift, cy + pyShift);
        ctx.rotate(rot);

        // Ultra-subtle full orbital rail
        ctx.strokeStyle = isLight
          ? `rgba(17, 19, 24, ${(0.055 - i * 0.008).toFixed(3)})`
          : `rgba(255, 255, 255, ${(0.065 - i * 0.008).toFixed(3)})`;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2);
        ctx.stroke();

        // Twin opposite traveling light crests + single crisp node glints
        const [r, g, b] = getAccentRgb(ring.accent);
        const headAngle = ring.arcPhase + timeSec * ring.speed;
        const tailSpan = 0.62;
        const steps = 16;

        for (let pass = 0; pass < 2; pass++) {
          const offsetHead = headAngle + pass * Math.PI;
          const tailOpacityScale = pass === 0 ? 1 : 0.52;

          for (let s = 0; s < steps; s++) {
            const u0 = s / steps;
            const u1 = (s + 1) / steps;
            const a0 = offsetHead - tailSpan * (1 - u0);
            const a1 = offsetHead - tailSpan * (1 - u1);
            const fade = Math.pow(u1, 1.8) * (isLight ? 0.34 : 0.42) * tailOpacityScale;

            ctx.strokeStyle = `rgba(${r},${g},${b},${fade.toFixed(3)})`;
            ctx.lineWidth = 1.4;
            ctx.lineCap = 'round';
            ctx.beginPath();
            ctx.ellipse(0, 0, rx, ry, 0, a0, a1);
            ctx.stroke();
          }

          // Primary node bead at leading edge
          if (pass === 0) {
            const nx = Math.cos(offsetHead) * rx;
            const ny = Math.sin(offsetHead) * ry;

            // Quiet soft halo
            ctx.fillStyle = `rgba(${r},${g},${b},${isLight ? 0.14 : 0.22})`;
            ctx.beginPath();
            ctx.arc(nx, ny, 7.5, 0, Math.PI * 2);
            ctx.fill();

            // Crisp micro-node
            ctx.fillStyle = `rgba(${r},${g},${b},${isLight ? 0.85 : 0.95})`;
            ctx.beginPath();
            ctx.arc(nx, ny, 2.6, 0, Math.PI * 2);
            ctx.fill();
          }
        }

        ctx.restore();
      }
    };

    const syncTheme = () => {
      const nextLight = document.documentElement.classList.contains('light');
      if (nextLight !== isLight) {
        isLight = nextLight;
        if (reduceMotion) drawFrame(t);
      }
    };
    const obs = new MutationObserver(syncTheme);
    obs.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
    window.addEventListener('nebulyx-theme-change', syncTheme);

    drawFrame(t);

    if (!reduceMotion) {
      let last = performance.now();
      const tick = (now) => {
        const dt = Math.min(0.05, (now - last) / 1000);
        last = now;
        if (!pausedRef.current) {
          t += dt;
          drawFrame(t);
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
