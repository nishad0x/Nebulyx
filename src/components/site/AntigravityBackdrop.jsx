import React, { useEffect, useRef } from 'react';

// Antigravity.google-inspired orbital vector-field particle swarm for dark obsidian ground
const SPECTRUM = [
  [66, 133, 244],   // Google Blue
  [152, 154, 255],  // Flow Iris
  [186, 139, 252],  // Soft Violet
  [251, 188, 4],    // Google Warm Gold
  [234, 67, 53],    // Google Coral Red
];

function lerp(a, b, t) {
  return a + (b - a) * t;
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
    let raf = 0;
    let width = 0;
    let height = 0;
    let dpr = 1;
    const pointer = { x: -9999, y: -9999, active: false };

    // Deterministic seeded PRNG for consistent frame-zero layout
    let seed = 4219;
    const rand = () => {
      seed = (seed * 16807) % 2147483647;
      return (seed - 1) / 2147483646;
    };

    const COUNT = 260;
    const particles = Array.from({ length: COUNT }, (_, i) => {
      const ringBias = i < COUNT * 0.72;
      const angle = rand() * Math.PI * 2;
      const distNorm = ringBias ? 0.24 + rand() * 0.42 : rand() * 0.56;
      return {
        nx: 0.5 + Math.cos(angle) * distNorm * (0.95 + rand() * 0.25),
        ny: 0.5 + Math.sin(angle) * distNorm * (0.78 + rand() * 0.35),
        angle,
        phase: rand() * Math.PI * 2,
        speed: 0.22 + rand() * 0.38,
        len: 4 + rand() * 6,
        thick: 1.3 + rand() * 1.1,
        colorIdx: Math.floor(rand() * SPECTRUM.length),
        baseAlpha: 0.16 + rand() * 0.35,
      };
    });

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
      pointer.x = e.clientX - rect.left;
      pointer.y = e.clientY - rect.top;
      pointer.active = pointer.y >= 0 && pointer.y <= rect.height;
    };
    const onLeave = () => {
      pointer.active = false;
    };
    window.addEventListener('mousemove', onMove, { passive: true });
    window.addEventListener('mouseleave', onLeave);

    let t = 1.4;

    const drawFrame = (timeSec) => {
      ctx.clearRect(0, 0, width, height);

      // Sweeping chromatic crest rotating organically around the canvas
      const waveAngle = timeSec * 0.38;
      const waveNx = 0.5 + Math.cos(waveAngle) * 0.34;
      const waveNy = 0.5 + Math.sin(waveAngle * 0.85) * 0.26;

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];

        // Curl-like smooth orbital flow
        const driftX = Math.sin(timeSec * p.speed + p.phase) * 0.018;
        const driftY = Math.cos(timeSec * p.speed * 0.85 + p.phase) * 0.016;
        let px = (p.nx + driftX) * width;
        let py = (p.ny + driftY) * height;

        // Flow tangent direction (aligned along curved stream like antigravity.google)
        const dxCenter = px - width * 0.5;
        const dyCenter = py - height * 0.5;
        const radialDist = Math.hypot(dxCenter, dyCenter);
        let dirAngle = Math.atan2(dyCenter, dxCenter) + Math.PI * 0.48 + Math.sin(timeSec * 0.6 + p.phase) * 0.28;

        // Subtle interactive pointer wake on desktop
        if (pointer.active) {
          const pdx = px - pointer.x;
          const pdy = py - pointer.y;
          const pdist = Math.hypot(pdx, pdy);
          if (pdist < 170 && pdist > 1) {
            const push = (1 - pdist / 170) * 20;
            px += (pdx / pdist) * push;
            py += (pdy / pdist) * push;
            dirAngle = lerp(dirAngle, Math.atan2(pdy, pdx), 0.45 * (1 - pdist / 170));
          }
        }

        // Calm central text protection zone around "Nebulyx"
        const minR = Math.min(width, height) * 0.2;
        let centerFade = 1;
        if (radialDist < minR) {
          centerFade = Math.max(0.08, Math.pow(radialDist / minR, 2.2));
        }

        // Edge vignette dissolve
        const edgeX = Math.min(px, width - px) / (width * 0.14);
        const edgeY = Math.min(py, height - py) / (height * 0.14);
        const edgeFade = Math.min(1, Math.max(0, Math.min(edgeX, edgeY)));

        // Proximity to traveling Antigravity chromatic wave crest
        const wdx = px / width - waveNx;
        const wdy = py / height - waveNy;
        const waveDist = Math.hypot(wdx, wdy);
        const waveBoost = Math.max(0, 1 - waveDist / 0.36);

        const col = SPECTRUM[p.colorIdx];
        const r = Math.round(lerp(130, col[0], 0.35 + waveBoost * 0.65));
        const g = Math.round(lerp(148, col[1], 0.35 + waveBoost * 0.65));
        const b = Math.round(lerp(205, col[2], 0.35 + waveBoost * 0.65));
        const alpha = (p.baseAlpha + waveBoost * 0.58) * centerFade * edgeFade;

        if (alpha <= 0.02) continue;

        const halfLen = (p.len + waveBoost * 4.5) * 0.5;
        const cos = Math.cos(dirAngle);
        const sin = Math.sin(dirAngle);

        ctx.strokeStyle = `rgba(${r},${g},${b},${alpha.toFixed(3)})`;
        ctx.lineWidth = p.thick + waveBoost * 0.7;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(px - cos * halfLen, py - sin * halfLen);
        ctx.lineTo(px + cos * halfLen, py + sin * halfLen);
        ctx.stroke();
      }
    };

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
