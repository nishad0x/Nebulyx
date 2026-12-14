import React, { useEffect, useRef } from 'react';

// Google Antigravity (antigravity.google) inspired radial/orbital particle flow canvas
const DARK_SPECTRUM = [
  [66, 133, 244],   // Google Blue
  [152, 154, 255],  // Flow Iris
  [186, 139, 252],  // Soft Violet
  [251, 188, 4],    // Google Warm Gold
  [234, 67, 53],    // Google Coral Red
];

const LIGHT_SPECTRUM = [
  [26, 115, 232],   // Saturated Cobalt Blue
  [79, 86, 224],    // Deep Flow Iris
  [124, 77, 255],   // Royal Violet
  [227, 116, 0],    // Rich Amber Gold
  [217, 48, 37],    // Crisp Coral Crimson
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
    let isLight = document.documentElement.classList.contains('light');
    let raf = 0;
    let width = 0;
    let height = 0;
    let dpr = 1;

    const targetPtr = { x: -9999, y: -9999, active: false };
    const smoothPtr = { x: 0, y: 0, strength: 0 };

    let seed = 4219;
    const rand = () => {
      seed = (seed * 16807) % 2147483647;
      return (seed - 1) / 2147483646;
    };

    const COUNT = 440;
    const particles = Array.from({ length: COUNT }, (_, i) => {
      const inHalo = i < COUNT * 0.78;
      const angle = rand() * Math.PI * 2;
      const distNorm = inHalo ? 0.19 + Math.pow(rand(), 0.8) * 0.44 : rand() * 0.62;
      return {
        angle,
        distNorm,
        phase: rand() * Math.PI * 2,
        radialFreq: 0.35 + rand() * 0.55,
        orbitSpeed: (0.045 + rand() * 0.06) * (rand() > 0.15 ? 1 : -0.6),
        len: 4.5 + rand() * 6.5,
        thick: 1.4 + rand() * 1.15,
        colorIdx: Math.floor(rand() * DARK_SPECTRUM.length),
        baseAlpha: 0.16 + rand() * 0.36,
        ox: 0,
        oy: 0,
      };
    });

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
      targetPtr.active = targetPtr.y >= 0 && targetPtr.y <= rect.height;
    };
    const onLeave = () => {
      targetPtr.active = false;
    };
    window.addEventListener('mousemove', onMove, { passive: true });
    window.addEventListener('mouseleave', onLeave);

    let t = 2.1;

    const drawFrame = (timeSec) => {
      ctx.clearRect(0, 0, width, height);

      if (targetPtr.active) {
        smoothPtr.x = lerp(smoothPtr.x, targetPtr.x, 0.1);
        smoothPtr.y = lerp(smoothPtr.y, targetPtr.y, 0.1);
        smoothPtr.strength = lerp(smoothPtr.strength, 1, 0.08);
      } else {
        smoothPtr.strength = lerp(smoothPtr.strength, 0, 0.05);
      }

      const cx = width * 0.5;
      const cy = height * 0.5;
      const radiusScale = Math.max(width, height) * 0.78;

      // Rotating dual-crest chromatic swarm wave like antigravity.google
      const waveAngle = timeSec * 0.48;
      const waveX = 0.5 + Math.cos(waveAngle) * 0.28;
      const waveY = 0.5 + Math.sin(waveAngle * 0.85) * 0.22;

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];

        const curAngle = p.angle + timeSec * p.orbitSpeed;
        const breathe = Math.sin(timeSec * p.radialFreq + p.phase) * 0.032;
        const rx = (p.distNorm + breathe) * radiusScale * 0.92;
        const ry = (p.distNorm + breathe) * radiusScale * 0.7;

        let px = cx + Math.cos(curAngle) * rx;
        let py = cy + Math.sin(curAngle) * ry;

        // Swirl & radially point dashes outward along elliptical orbital flow
        let dirAngle =
          Math.atan2(py - cy, px - cx) +
          Math.sin(timeSec * 0.7 + p.phase) * 0.22;

        // Magnetic antigravity cursor lens ripple
        if (smoothPtr.strength > 0.01) {
          const pdx = px - smoothPtr.x;
          const pdy = py - smoothPtr.y;
          const pdist = Math.hypot(pdx, pdy);
          const haloRadius = 230;
          if (pdist < haloRadius && pdist > 1) {
            const force = Math.pow(1 - pdist / haloRadius, 1.5) * 44 * smoothPtr.strength;
            const nx = pdx / pdist;
            const ny = pdy / pdist;
            // Radial push + subtle tangential swirl
            px += nx * force - ny * force * 0.32;
            py += ny * force + nx * force * 0.32;
            dirAngle = lerp(dirAngle, Math.atan2(ny, nx), 0.7 * smoothPtr.strength);
          }
        }

        // Clean calm readable oval around "Nebulyx" display title & links
        const titleDx = (px - cx) / Math.max(175, width * 0.24);
        const titleDy = (py - cy) / Math.max(165, height * 0.23);
        const titleDist = Math.hypot(titleDx, titleDy);
        let centerFade = 1;
        if (titleDist < 1) {
          centerFade = Math.max(0.03, Math.pow(titleDist, 3.0));
        }

        // Edge feather
        const edgeX = Math.min(px, width - px) / (width * 0.1);
        const edgeY = Math.min(py, height - py) / (height * 0.1);
        const edgeFade = Math.min(1, Math.max(0, Math.min(edgeX, edgeY)));

        // Traveling Antigravity chromatic light band
        const wdist = Math.hypot(px / width - waveX, py / height - waveY);
        const waveBoost = Math.max(0, 1 - wdist / 0.34);

        // Angle-based Google spectrum tint blend
        const palette = isLight ? LIGHT_SPECTRUM : DARK_SPECTRUM;
        const col = palette[p.colorIdx];
        const hueCycle = (curAngle + timeSec * 0.4) % (Math.PI * 2);
        const warmMix = 0.5 + 0.5 * Math.sin(hueCycle);
        const targetBlue = isLight ? 26 : 66;
        const targetGold = isLight ? 227 : 251;
        const targetGreen = isLight ? 115 : 133;
        const targetGoldG = isLight ? 116 : 188;
        const targetBlueB = isLight ? 232 : 244;
        const targetWarmB = isLight ? 37 : 53;
        const r = Math.round(lerp(col[0], lerp(targetBlue, targetGold, warmMix), waveBoost * 0.45));
        const g = Math.round(lerp(col[1], lerp(targetGreen, targetGoldG, warmMix), waveBoost * 0.45));
        const b = Math.round(lerp(col[2], lerp(targetBlueB, targetWarmB, warmMix), waveBoost * 0.45));

        const alphaScale = isLight ? 0.92 : 1;
        const alpha = (p.baseAlpha * (isLight ? 1.15 : 1) + waveBoost * (isLight ? 0.48 : 0.62)) * centerFade * edgeFade * alphaScale;
        if (alpha <= 0.02) continue;

        const halfLen = (p.len + waveBoost * 5.2) * 0.5;
        const cos = Math.cos(dirAngle);
        const sin = Math.sin(dirAngle);

        ctx.strokeStyle = `rgba(${r},${g},${b},${alpha.toFixed(3)})`;
        ctx.lineWidth = p.thick + waveBoost * 0.85;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(px - cos * halfLen, py - sin * halfLen);
        ctx.lineTo(px + cos * halfLen, py + sin * halfLen);
        ctx.stroke();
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
