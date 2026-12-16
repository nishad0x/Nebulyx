import React, { useEffect, useRef } from 'react';
import { isAmbientPlaying, subscribeAmbientAudio } from '../../utils/studioSound';

// Cursor-oriented magnetic orbital swarm behind the Home Hero (Nebulyx):
// 460+ chromatic gravity vectors with smooth pointer lensing, optical radial curl,
// serene typography safety zone, and subtle ambient-audio reactivity across Dark & Light themes.
const DARK_SPECTRUM = [
  [66, 133, 244],   // Cobalt Blue
  [152, 154, 255],  // Flow Iris
  [186, 139, 252],  // Soft Violet
  [111, 209, 154],  // Mint Signal
  [251, 188, 4],    // Warm Gold
  [234, 67, 53],    // Coral Red
];

const LIGHT_SPECTRUM = [
  [26, 115, 232],   // Saturated Cobalt Blue
  [67, 56, 202],    // Deep Indigo Iris
  [124, 58, 237],   // Royal Violet
  [13, 148, 136],   // Teal Mint
  [217, 119, 6],    // Rich Amber Gold
  [220, 38, 38],    // Crisp Coral Crimson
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
    let audioActive = isAmbientPlaying();
    let audioBoost = audioActive ? 1 : 0;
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

    const COUNT = 460;
    const particles = Array.from({ length: COUNT }, (_, i) => {
      const inHalo = i < COUNT * 0.78;
      const angle = rand() * Math.PI * 2;
      const distNorm = inHalo ? 0.19 + Math.pow(rand(), 0.78) * 0.45 : rand() * 0.64;
      return {
        angle,
        distNorm,
        phase: rand() * Math.PI * 2,
        radialFreq: 0.35 + rand() * 0.55,
        orbitSpeed: (0.042 + rand() * 0.055) * (rand() > 0.15 ? 1 : -0.6),
        len: 4.5 + rand() * 7.0,
        thick: 1.45 + rand() * 1.15,
        colorIdx: Math.floor(rand() * DARK_SPECTRUM.length),
        baseAlpha: 0.17 + rand() * 0.38,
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
      targetPtr.active = e.clientY >= rect.top && e.clientY <= rect.bottom;
    };
    const onLeave = () => {
      targetPtr.active = false;
    };
    window.addEventListener('mousemove', onMove, { passive: true });
    window.addEventListener('mouseleave', onLeave);

    const unsubAudio = subscribeAmbientAudio((playing) => {
      audioActive = playing;
    });

    let t = 2.1;

    const drawFrame = (timeSec) => {
      ctx.clearRect(0, 0, width, height);

      if (targetPtr.active && !reduceMotion) {
        smoothPtr.x = lerp(smoothPtr.x, targetPtr.x, 0.1);
        smoothPtr.y = lerp(smoothPtr.y, targetPtr.y, 0.1);
        smoothPtr.strength = lerp(smoothPtr.strength, 1, 0.085);
      } else {
        smoothPtr.strength = lerp(smoothPtr.strength, 0, 0.045);
      }

      audioBoost = lerp(audioBoost, audioActive && !pausedRef.current ? 1 : 0, 0.05);

      const cx = width * 0.5;
      const cy = height * 0.5;
      const radiusScale = Math.max(width, height) * 0.78;
      const normPtrX = smoothPtr.x / Math.max(1, width) - 0.5;
      const normPtrY = smoothPtr.y / Math.max(1, height) - 0.5;

      // Subtle architectural perimeter guide rails shifting gently with cursor depth
      const railAlpha = isLight ? 0.042 : 0.052;
      ctx.strokeStyle = isLight
        ? `rgba(17, 19, 24, ${railAlpha})`
        : `rgba(255, 255, 255, ${railAlpha})`;
      ctx.lineWidth = 1;
      for (let rIdx = 0; rIdx < 2; rIdx++) {
        const s = rIdx === 0 ? 0.34 : 0.52;
        const depth = (rIdx + 1) * 9 * smoothPtr.strength;
        ctx.beginPath();
        ctx.ellipse(
          cx + normPtrX * depth,
          cy + normPtrY * depth,
          width * s,
          height * s * 0.86,
          rIdx === 0 ? -0.06 : 0.05,
          0,
          Math.PI * 2
        );
        ctx.stroke();
      }

      // Faint magnetic cursor halo lens when pointer is active over Hero
      if (smoothPtr.strength > 0.03) {
        const haloColor = isLight ? '26, 115, 232' : '152, 154, 255';
        ctx.strokeStyle = `rgba(${haloColor}, ${(0.12 * smoothPtr.strength).toFixed(3)})`;
        ctx.lineWidth = 1.1;
        ctx.beginPath();
        ctx.arc(smoothPtr.x, smoothPtr.y, 72 + Math.sin(timeSec * 2.2) * 4, 0, Math.PI * 2);
        ctx.stroke();
      }

      // Rotating dual-crest chromatic swarm wave
      const waveAngle = timeSec * (0.46 + audioBoost * 0.08);
      const waveX = 0.5 + Math.cos(waveAngle) * 0.28;
      const waveY = 0.5 + Math.sin(waveAngle * 0.85) * 0.22;
      const palette = isLight ? LIGHT_SPECTRUM : DARK_SPECTRUM;

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];

        const curAngle = p.angle + timeSec * p.orbitSpeed;
        const breathe = Math.sin(timeSec * p.radialFreq + p.phase) * (0.032 + audioBoost * 0.01);
        const rx = (p.distNorm + breathe) * radiusScale * 0.92;
        const ry = (p.distNorm + breathe) * radiusScale * 0.70;

        let px = cx + Math.cos(curAngle) * rx + normPtrX * 14 * p.distNorm * smoothPtr.strength;
        let py = cy + Math.sin(curAngle) * ry + normPtrY * 10 * p.distNorm * smoothPtr.strength;

        let dirAngle =
          Math.atan2(py - cy, px - cx) +
          Math.sin(timeSec * 0.7 + p.phase) * 0.22;

        // Cursor-oriented magnetic lens ripple & orientation
        let cursorGlow = 0;
        if (smoothPtr.strength > 0.01) {
          const pdx = px - smoothPtr.x;
          const pdy = py - smoothPtr.y;
          const pdist = Math.hypot(pdx, pdy);
          const haloRadius = 245;
          if (pdist < haloRadius && pdist > 1) {
            const prox = 1 - pdist / haloRadius;
            const force = Math.pow(prox, 1.45) * 48 * smoothPtr.strength;
            const nx = pdx / pdist;
            const ny = pdy / pdist;
            px += nx * force - ny * force * 0.34;
            py += ny * force + nx * force * 0.34;
            dirAngle = lerp(dirAngle, Math.atan2(ny, nx), 0.78 * smoothPtr.strength);
            cursorGlow = prox * smoothPtr.strength;
          }
        }

        // Calm optical aperture protecting centered Nebulyx headline & CTAs
        const titleDx = (px - cx) / Math.max(175, width * 0.23);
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

        const wdist = Math.hypot(px / Math.max(1, width) - waveX, py / Math.max(1, height) - waveY);
        const waveBoost = Math.max(0, 1 - wdist / 0.35) + audioBoost * 0.12 + cursorGlow * 0.32;

        const col = palette[p.colorIdx];
        const hueCycle = (curAngle + timeSec * 0.4) % (Math.PI * 2);
        const warmMix = 0.5 + 0.5 * Math.sin(hueCycle);
        const targetBlue = isLight ? 26 : 66;
        const targetGold = isLight ? 217 : 251;
        const targetGreen = isLight ? 115 : 133;
        const targetGoldG = isLight ? 119 : 188;
        const targetBlueB = isLight ? 232 : 244;
        const targetWarmB = isLight ? 6 : 53;
        const mix = Math.min(0.55, waveBoost * 0.42);
        const r = Math.round(lerp(col[0], lerp(targetBlue, targetGold, warmMix), mix));
        const g = Math.round(lerp(col[1], lerp(targetGreen, targetGoldG, warmMix), mix));
        const b = Math.round(lerp(col[2], lerp(targetBlueB, targetWarmB, warmMix), mix));

        const alphaScale = isLight ? 0.94 : 1;
        const alpha =
          Math.min(
            0.92,
            (p.baseAlpha * (isLight ? 1.15 : 1) + waveBoost * (isLight ? 0.42 : 0.55)) *
              centerFade *
              edgeFade *
              alphaScale
          );
        if (alpha <= 0.02) continue;

        const halfLen = (p.len + Math.min(7, waveBoost * 5.2)) * 0.5;
        const cos = Math.cos(dirAngle);
        const sin = Math.sin(dirAngle);

        ctx.strokeStyle = `rgba(${r},${g},${b},${alpha.toFixed(3)})`;
        ctx.lineWidth = p.thick + Math.min(1.1, waveBoost * 0.8);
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
        if (reduceMotion || pausedRef.current) drawFrame(t);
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
      unsubAudio();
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
