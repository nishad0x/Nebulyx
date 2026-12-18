import React, { useEffect, useRef } from 'react';

const BLUE = 'var(--sv-blue)';
const DEEP = 'var(--sv-deep)';
const TINT = 'var(--sv-accent-tint)';
const SOFT = 'var(--sv-soft)';
const LINE = 'var(--sv-line)';
const PANEL = 'var(--sv-panel)';
const PAPER = 'var(--sv-paper)';
const INK = 'var(--sv-ink)';
const ON = 'var(--sv-on)';

function paint(fill, stroke, extra) {
  return { fill: fill || 'none', stroke: stroke || 'none', ...extra };
}

function Mark({ x, y, s, color = BLUE }) {
  const scale = s * 0.72;
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <rect x="6" y="6" width="60" height="84" rx="18" fill="none" stroke={color} strokeWidth="6" />
      <rect x="23" y="25" width="26" height="46" rx="13" fill={color} />
    </g>
  );
}

// 01 · Websites — Precision Desktop & Mobile Wireframe Architecture
function Websites() {
  return (
    <svg viewBox="0 0 400 400" className="sv-svg" aria-hidden="true">
      {/* Main architectural browser window */}
      <g>
        <rect x="42" y="66" width="286" height="256" rx="20" style={paint(PANEL, LINE, { strokeWidth: 1.1 })} />
        <line x1="42" y1="98" x2="328" y2="98" style={paint(null, LINE, { strokeWidth: 1 })} />
        <circle cx="62" cy="82" r="3" style={paint(LINE)} />
        <circle cx="73" cy="82" r="3" style={paint(LINE)} />
        <circle cx="84" cy="82" r="3" style={paint(LINE)} />
        <rect x="132" y="75" width="106" height="14" rx="7" style={paint(PAPER, LINE, { strokeWidth: 0.9 })} />
        <rect x="150" y="80.5" width="44" height="3" rx="1.5" style={paint(LINE)} className="sv-type sv-d1" />
      </g>

      {/* Calm tonal hero surface inside browser */}
      <g className="sv-build sv-d1">
        <rect x="58" y="112" width="254" height="94" rx="14" style={paint(PAPER, LINE, { strokeWidth: 1 })} />
        <rect x="76" y="131" width="118" height="7" rx="3.5" style={paint(INK, null, { opacity: 0.82 })} />
        <rect x="76" y="146" width="84" height="4.5" rx="2.25" style={paint(LINE)} />
        <rect x="76" y="166" width="58" height="20" rx="10" style={paint(BLUE)} />
        <rect x="90" y="174.5" width="30" height="3" rx="1.5" style={paint(ON)} />
        <circle cx="266" cy="159" r="26" style={paint(TINT, BLUE, { strokeWidth: 1, strokeOpacity: 0.35 })} />
        <circle cx="266" cy="159" r="11" style={paint(null, BLUE, { strokeWidth: 1.4, opacity: 0.7 })} />
      </g>

      {/* Minimalist telemetry & sparkline tiles */}
      <g className="sv-build sv-d2">
        <rect x="58" y="218" width="121" height="86" rx="14" style={paint(PAPER, LINE, { strokeWidth: 1 })} />
        <rect x="72" y="233" width="42" height="5" rx="2.5" style={paint(INK, null, { opacity: 0.7 })} />
        <rect x="72" y="245" width="76" height="4" rx="2" style={paint(LINE)} />
        <rect x="72" y="276" width="34" height="12" rx="6" style={paint(TINT, BLUE, { strokeWidth: 0.9, strokeOpacity: 0.35 })} />
      </g>
      <g className="sv-build sv-d3">
        <rect x="191" y="218" width="121" height="86" rx="14" style={paint(PAPER, LINE, { strokeWidth: 1 })} />
        <path
          d="M207 282 C225 280, 237 266, 253 260 C268 254, 280 239, 296 235"
          style={paint(null, BLUE, { strokeWidth: 1.75, strokeLinecap: 'round' })}
        />
        <circle cx="296" cy="235" r="3" style={paint(BLUE)} />
      </g>

      {/* Delicate magnetic pointer & subtle tap ring */}
      <circle cx="105" cy="176" r="18" className="sv-ripple" style={paint(null, BLUE, { strokeWidth: 1.4, opacity: 0.55 })} />
      <g className="sv-cursor">
        <path d="M104 174v20l5-5 4 10 3.8-1.8-4.2-9.5h7.4z" style={paint(INK, PANEL, { strokeWidth: 1.2, strokeLinejoin: 'round' })} />
      </g>

      {/* Slim mobile breakpoint card */}
      <g className="sv-phone">
        <rect x="284" y="190" width="80" height="150" rx="18" style={paint(PANEL, LINE, { strokeWidth: 1.2 })} />
        <rect x="313" y="199" width="22" height="3" rx="1.5" style={paint(LINE)} />
        <rect x="294" y="210" width="60" height="48" rx="10" style={paint(PAPER, LINE, { strokeWidth: 0.9 })} />
        <rect x="302" y="224" width="34" height="4.5" rx="2.25" style={paint(INK, null, { opacity: 0.78 })} />
        <rect x="302" y="236" width="24" height="7" rx="3.5" style={paint(BLUE)} />
        <rect x="294" y="266" width="60" height="30" rx="9" style={paint(PAPER)} />
        <rect x="294" y="304" width="40" height="4" rx="2" style={paint(LINE)} />
        <rect x="294" y="314" width="28" height="4" rx="2" style={paint(LINE)} />
      </g>

      {/* Restrained Core Web Vitals progress ring */}
      <g className="sv-build sv-d4">
        <circle cx="72" cy="46" r="17" style={paint(PANEL, LINE, { strokeWidth: 1.1 })} />
        <circle cx="72" cy="46" r="11" style={paint(null, LINE, { strokeWidth: 2 })} />
        <g transform="rotate(-90 72 46)">
          <circle cx="72" cy="46" r="11" className="sv-ring" style={paint(null, BLUE, { strokeWidth: 2.2, strokeLinecap: 'round' })} pathLength="120" />
        </g>
        <path d="M67.5 46l3 3 6-6" style={paint(null, INK, { strokeWidth: 1.5, strokeLinecap: 'round', strokeLinejoin: 'round' })} />
      </g>
    </svg>
  );
}

function Tile({ x, y, children, className }) {
  return (
    <g className={className}>
      <rect x={x - 23} y={y - 23} width="46" height="46" rx="15" style={paint(PANEL, LINE, { strokeWidth: 1.1 })} />
      <g transform={`translate(${x - 12} ${y - 12})`}>{children}</g>
    </g>
  );
}

// 02 · AI Automations — Hairline Monoline Orchestration Topology
function Automation() {
  const nodes = [
    {
      x: 78, y: 114, path: 'M200 200C152 200 122 114 78 114', icon: (
        <><rect x="2" y="5" width="20" height="14" rx="3.5" style={paint(null, SOFT, { strokeWidth: 1.45 })} /><path d="M3 8l9 6 9-6" style={paint(null, BLUE, { strokeWidth: 1.45, strokeLinejoin: 'round' })} /></>
      ),
    },
    {
      x: 322, y: 114, path: 'M200 200C248 200 278 114 322 114', icon: (
        <><rect x="3" y="3" width="18" height="18" rx="4" style={paint(null, SOFT, { strokeWidth: 1.45 })} /><path d="M3 9h18M3 15h18M9 3v18" style={paint(null, BLUE, { strokeWidth: 1.35, opacity: 0.85 })} /></>
      ),
    },
    {
      x: 68, y: 254, path: 'M200 200C142 200 112 254 68 254', icon: (
        <path d="M4 6h16v10H11l-3.5 3.5V16H4z" style={paint(null, BLUE, { strokeWidth: 1.45, strokeLinejoin: 'round' })} />
      ),
    },
    {
      x: 332, y: 254, path: 'M200 200C258 200 288 254 332 254', icon: (
        <><rect x="4" y="3" width="16" height="18" rx="3.5" style={paint(null, SOFT, { strokeWidth: 1.45 })} /><path d="M8 8h8M8 12.5h8M8 17h5" style={paint(null, BLUE, { strokeWidth: 1.45, strokeLinecap: 'round' })} /></>
      ),
    },
    {
      x: 200, y: 66, path: 'M200 200V66', icon: (
        <><circle cx="12" cy="12" r="8.5" style={paint(null, SOFT, { strokeWidth: 1.45 })} /><path d="M12 7.5v4.5l3 2" style={paint(null, BLUE, { strokeWidth: 1.45, strokeLinecap: 'round' })} /></>
      ),
    },
  ];
  return (
    <svg viewBox="0 0 400 400" className="sv-svg" aria-hidden="true">
      {nodes.map((n, i) => (
        <g key={n.path}>
          <path d={n.path} style={paint(null, LINE, { strokeWidth: 1.1 })} />
          <path d={n.path} pathLength="100" className={`sv-pulse-line sv-d${i + 1}`} style={paint(null, BLUE, { strokeWidth: 1.7, strokeLinecap: 'round', opacity: 0.85 })} />
        </g>
      ))}
      {nodes.map((n, i) => (
        <Tile key={n.x + '-' + n.y} x={n.x} y={n.y} className={`sv-build sv-d${i + 1}`}>{n.icon}</Tile>
      ))}
      <circle cx="200" cy="200" r="44" className="sv-ring-pulse" style={paint(null, BLUE, { strokeWidth: 1.2, opacity: 0.45 })} />
      <g className="sv-hub">
        <rect x="164" y="164" width="72" height="72" rx="22" style={paint(PANEL, BLUE, { strokeWidth: 1.2, strokeOpacity: 0.45 })} />
        <rect x="171" y="171" width="58" height="58" rx="17" style={paint(TINT)} />
        <Mark x={182} y={176} s={0.44} color={BLUE} />
      </g>
      {/* Sleek execution confirmation pill */}
      <g className="sv-toast">
        <rect x="116" y="308" width="168" height="48" rx="24" style={paint(PANEL, LINE, { strokeWidth: 1.1 })} />
        <circle cx="142" cy="332" r="10.5" style={paint(TINT)} />
        <path d="M138 332.5l3 3 5.5-5.5" style={paint(null, BLUE, { strokeWidth: 1.65, strokeLinecap: 'round', strokeLinejoin: 'round' })} />
        <rect x="164" y="326" width="80" height="4.5" rx="2.25" style={paint(INK, null, { opacity: 0.8 })} />
        <rect x="164" y="336" width="50" height="3.5" rx="1.75" style={paint(LINE)} />
      </g>
    </svg>
  );
}

// 03 · Social Media Growth — Sleek Tonal 9:16 Viewport & Compounding Curve
function Social() {
  return (
    <svg viewBox="0 0 400 400" className="sv-svg" aria-hidden="true">
      {/* Left angled draft frame */}
      <g className="sv-float sv-d1">
        <g transform="rotate(-7 106 196)">
          <rect x="52" y="102" width="110" height="146" rx="18" style={paint(PANEL, LINE, { strokeWidth: 1.1 })} />
          <rect x="62" y="112" width="90" height="84" rx="12" style={paint(PAPER)} />
          <rect x="62" y="208" width="58" height="4.5" rx="2.25" style={paint(INK, null, { opacity: 0.72 })} />
          <rect x="62" y="220" width="40" height="3.5" rx="1.75" style={paint(LINE)} />
        </g>
      </g>

      {/* Right angled insight card */}
      <g className="sv-float sv-d3">
        <g transform="rotate(7 298 228)">
          <rect x="240" y="148" width="114" height="146" rx="18" style={paint(PANEL, LINE, { strokeWidth: 1.1 })} />
          <circle cx="262" cy="171" r="7.5" style={paint(TINT)} />
          <rect x="276" y="167" width="48" height="4.5" rx="2.25" style={paint(INK, null, { opacity: 0.72 })} />
          <rect x="276" y="177" width="32" height="3.5" rx="1.75" style={paint(LINE)} />
          <rect x="254" y="196" width="86" height="68" rx="12" style={paint(PAPER)} />
          <path d="M264 250 C278 246, 290 232, 304 226 C318 220, 324 210, 330 208" style={paint(null, BLUE, { strokeWidth: 1.65, strokeLinecap: 'round' })} />
        </g>
      </g>

      {/* Clean glass 9:16 video centerpiece */}
      <g className="sv-float sv-d2">
        <rect x="140" y="52" width="120" height="244" rx="26" style={paint(PANEL, LINE, { strokeWidth: 1.2 })} />
        <rect x="147" y="59" width="106" height="230" rx="20" style={paint(PAPER, LINE, { strokeWidth: 0.9 })} />
        <rect x="184" y="67" width="32" height="3.5" rx="1.75" style={paint(LINE)} />

        {/* Subtle monoline play ring */}
        <circle cx="200" cy="158" r="22" style={paint(TINT, BLUE, { strokeWidth: 1.2, strokeOpacity: 0.4 })} />
        <path d="M195 149v18l14-9z" style={paint(BLUE)} />

        {/* Fine video metadata & progress bar */}
        <rect x="160" y="244" width="54" height="4.5" rx="2.25" style={paint(INK, null, { opacity: 0.78 })} />
        <rect x="160" y="255" width="36" height="3.5" rx="1.75" style={paint(LINE)} />
        <rect x="160" y="272" width="80" height="2.5" rx="1.25" style={paint(LINE)} />
        <rect x="160" y="272" width="80" height="2.5" rx="1.25" style={paint(BLUE)} className="sv-progress" />
      </g>

      {/* Sleek schedule indicator toast */}
      <g className="sv-toast">
        <rect x="114" y="318" width="172" height="44" rx="22" style={paint(PANEL, LINE, { strokeWidth: 1.1 })} />
        <circle cx="136" cy="340" r="8" style={paint(TINT)} />
        <circle cx="136" cy="340" r="3" style={paint(BLUE)} />
        <rect x="154" y="334" width="80" height="4.5" rx="2.25" style={paint(INK, null, { opacity: 0.8 })} />
        <rect x="154" y="344" width="50" height="3.5" rx="1.75" style={paint(LINE)} />
      </g>
    </svg>
  );
}

// 04 · AI Search (AEO & GEO) — Clean Entity Query & Answer Card
function AiSearch() {
  return (
    <svg viewBox="0 0 400 400" className="sv-svg" aria-hidden="true">
      {/* Hairline capsule query bar */}
      <rect x="44" y="56" width="312" height="48" rx="24" style={paint(PANEL, LINE, { strokeWidth: 1.1 })} />
      <circle cx="72" cy="80" r="7.5" style={paint(null, SOFT, { strokeWidth: 1.5 })} />
      <path d="M77.5 85.5l4.5 4.5" style={paint(null, SOFT, { strokeWidth: 1.5, strokeLinecap: 'round' })} />
      <rect x="94" y="77.5" width="152" height="5" rx="2.5" className="sv-type sv-d1" style={paint(INK, null, { opacity: 0.8 })} />
      <rect x="252" y="72" width="2" height="16" rx="1" style={paint(BLUE)} className="sv-blink" />
      <rect x="318" y="66" width="28" height="28" rx="14" style={paint(TINT, BLUE, { strokeWidth: 1, strokeOpacity: 0.35 })} />
      <path d="M332 75v10M327 80h10" style={paint(null, BLUE, { strokeWidth: 1.6, strokeLinecap: 'round' })} />

      {/* Main structured answer surface */}
      <g className="sv-build sv-d2">
        <rect x="44" y="124" width="262" height="222" rx="20" style={paint(PANEL, LINE, { strokeWidth: 1.1 })} />
        <g className="sv-spark">
          <path d="M72 145c1.2 6.5 4 9.5 10.5 10.5-6.5 1.2-9.5 4-10.5 10.5-1.2-6.5-4-9.5-10.5-10.5 6.5-1.2 9.5-4 10.5-10.5z" style={paint(BLUE)} />
        </g>
        <rect x="94" y="153.5" width="76" height="4.5" rx="2.25" style={paint(LINE)} />
      </g>

      <rect x="64" y="188" width="212" height="5" rx="2.5" className="sv-type sv-d2" style={paint(LINE)} />
      <rect x="64" y="203" width="184" height="5" rx="2.5" className="sv-type sv-d3" style={paint(LINE)} />

      {/* Subtle tinted Nebulyx entity citation capsule */}
      <g className="sv-type sv-d3">
        <rect x="64" y="224" width="146" height="30" rx="15" style={paint(TINT, BLUE, { strokeWidth: 1, strokeOpacity: 0.35 })} />
        <Mark x={73} y={229} s={0.2} color={BLUE} />
        <rect x="98" y="236.5" width="90" height="5" rx="2.5" style={paint(INK, null, { opacity: 0.85 })} />
      </g>

      <rect x="64" y="272" width="196" height="5" rx="2.5" className="sv-type sv-d4" style={paint(LINE)} />
      <rect x="64" y="287" width="142" height="5" rx="2.5" className="sv-type sv-d4" style={paint(LINE)} />

      {/* Minimal schema pills */}
      <g className="sv-type sv-d5">
        <rect x="64" y="310" width="48" height="16" rx="8" style={paint(PAPER, LINE, { strokeWidth: 0.9 })} />
        <rect x="118" y="310" width="48" height="16" rx="8" style={paint(PAPER, LINE, { strokeWidth: 0.9 })} />
        <rect x="172" y="310" width="38" height="16" rx="8" style={paint(PAPER, LINE, { strokeWidth: 0.9 })} />
      </g>

      {/* Secondary source preview card */}
      <g className="sv-toast">
        <rect x="260" y="196" width="106" height="122" rx="18" style={paint(PANEL, LINE, { strokeWidth: 1.1 })} />
        <rect x="272" y="208" width="82" height="46" rx="10" style={paint(PAPER, LINE, { strokeWidth: 0.9 })} />
        <rect x="272" y="266" width="60" height="4.5" rx="2.25" style={paint(INK, null, { opacity: 0.78 })} />
        <rect x="272" y="277" width="42" height="3.5" rx="1.75" style={paint(LINE)} />
        <path d="M274 297h10m-3.5-3.5 3.5 3.5-3.5 3.5" style={paint(null, BLUE, { strokeWidth: 1.5, strokeLinecap: 'round', strokeLinejoin: 'round' })} />
      </g>
    </svg>
  );
}

// 05 · Online Stores & Ownership — Refined Minimal Product Tile & Order Rails
function Stores() {
  return (
    <svg viewBox="0 0 400 400" className="sv-svg" aria-hidden="true">
      {/* Side shipping & checkout status chips */}
      <g className="sv-slide sv-d2">
        <rect x="246" y="198" width="108" height="54" rx="16" style={paint(PANEL, LINE, { strokeWidth: 1.1 })} />
        <circle cx="268" cy="225" r="8" style={paint(TINT)} />
        <circle cx="268" cy="225" r="3" style={paint(BLUE)} />
        <rect x="284" y="219" width="48" height="4.5" rx="2.25" style={paint(INK, null, { opacity: 0.78 })} />
        <rect x="284" y="229" width="32" height="3.5" rx="1.75" style={paint(LINE)} />
      </g>
      <g className="sv-slide sv-d4">
        <rect x="246" y="264" width="108" height="54" rx="16" style={paint(PANEL, LINE, { strokeWidth: 1.1 })} />
        <circle cx="268" cy="291" r="8" style={paint(PAPER)} />
        <circle cx="268" cy="291" r="3" style={paint(SOFT)} />
        <rect x="284" y="285" width="44" height="4.5" rx="2.25" style={paint(INK, null, { opacity: 0.78 })} />
        <rect x="284" y="295" width="28" height="3.5" rx="1.75" style={paint(LINE)} />
      </g>

      {/* Main Commerce Showcase Card */}
      <g className="sv-build sv-d1">
        <rect x="42" y="56" width="190" height="270" rx="22" style={paint(PANEL, LINE, { strokeWidth: 1.1 })} />
        <rect x="54" y="68" width="166" height="124" rx="15" style={paint(PAPER)} />
        <g className="sv-float sv-d2">
          <rect x="111" y="102" width="52" height="52" rx="16" style={paint(TINT, BLUE, { strokeWidth: 1.1, strokeOpacity: 0.35 })} />
          <path d="M127 124h20l-2.2 14h-15.6z" style={paint(null, BLUE, { strokeWidth: 1.75, strokeLinejoin: 'round' })} />
          <path d="M132 124v-4a5 5 0 0 1 10 0v4" style={paint(null, BLUE, { strokeWidth: 1.75 })} />
        </g>

        {/* Product title + delicate circular swatches */}
        <rect x="56" y="209" width="84" height="5.5" rx="2.75" style={paint(INK, null, { opacity: 0.8 })} />
        <circle cx="176" cy="212" r="5" style={paint(BLUE)} />
        <circle cx="191" cy="212" r="5" style={paint(INK, null, { opacity: 0.55 })} />
        <circle cx="206" cy="212" r="5" style={paint(SOFT, null, { opacity: 0.55 })} />
        <rect x="56" y="223" width="60" height="4" rx="2" style={paint(LINE)} />

        {/* Sleek single focus Buy pill */}
        <rect x="56" y="268" width="162" height="34" rx="17" style={paint(BLUE)} />
        <rect x="112" y="283" width="50" height="4.5" rx="2.25" style={paint(ON)} />
      </g>

      {/* Delicate tap ripple + cursor */}
      <circle cx="137" cy="285" r="20" className="sv-ripple" style={paint(null, BLUE, { strokeWidth: 1.4, opacity: 0.55 })} />
      <g className="sv-cursor">
        <path d="M135 280v20l5-5 4 10 3.8-1.8-4.2-9.5h7.4z" style={paint(INK, PANEL, { strokeWidth: 1.2, strokeLinejoin: 'round' })} />
      </g>

      {/* Understated Verified Ownership pill */}
      <g className="sv-badge">
        <rect x="256" y="66" width="102" height="44" rx="22" style={paint(PANEL, LINE, { strokeWidth: 1.1 })} />
        <circle cx="278" cy="88" r="9.5" style={paint(TINT)} />
        <path d="M274 88.5l2.5 2.5 5-5" style={paint(null, BLUE, { strokeWidth: 1.6, strokeLinecap: 'round', strokeLinejoin: 'round' })} />
        <rect x="296" y="82.5" width="42" height="4.5" rx="2.25" style={paint(INK, null, { opacity: 0.8 })} />
        <rect x="296" y="92" width="28" height="3.5" rx="1.75" style={paint(LINE)} />
      </g>
    </svg>
  );
}

const VISUALS = {
  'web-building': Websites,
  'platform-automation': Automation,
  'social-enhancement': Social,
  'aeo-geo-marketing': AiSearch,
  'dropshipping-models': Stores,
};

export default function ServiceVisual({ id }) {
  const Visual = VISUALS[id];
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === 'undefined') return undefined;
    const io = new IntersectionObserver(
      (entries) => {
        el.classList.toggle('sv-paused', !entries[0]?.isIntersecting);
      },
      { rootMargin: '60px' }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={ref} className="service-visual">
      <Visual />
    </div>
  );
}
