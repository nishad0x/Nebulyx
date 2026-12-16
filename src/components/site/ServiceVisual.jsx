import React, { useEffect, useRef } from 'react';

const BLUE = 'var(--sv-blue)';
const DEEP = 'var(--sv-deep)';
const SOFT = 'var(--sv-soft)';
const LINE = 'var(--sv-line)';
const PANEL = 'var(--sv-panel)';
const PAPER = 'var(--sv-paper)';
const INK = 'var(--sv-ink)';
const ON = 'var(--sv-on)';

function paint(fill, stroke, extra) {
  return { fill: fill || 'none', stroke: stroke || 'none', ...extra };
}

function Mark({ x, y, s }) {
  const scale = s * 0.72;
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <rect x="6" y="6" width="60" height="84" rx="18" fill="#ffffff" />
      <rect x="22" y="24" width="28" height="48" rx="14" fill="var(--sv-deep)" />
    </g>
  );
}

// 01 · Websites — Hardware Desktop & Mobile Dual-Viewport Architecture (Pure Flat Tonal Precision)
function Websites() {
  return (
    <svg viewBox="0 0 400 400" className="sv-svg" aria-hidden="true">
      {/* Main architectural desktop browser card */}
      <g>
        <rect x="38" y="64" width="292" height="260" rx="20" style={paint(PANEL, LINE, { strokeWidth: 1.2 })} />
        <rect x="40" y="66" width="288" height="32" rx="16" style={paint(PAPER)} />
        <rect x="40" y="86" width="288" height="12" style={paint(PAPER)} />
        {/* Architectural capsule address pill */}
        <rect x="116" y="75" width="136" height="14" rx="7" style={paint(PANEL, LINE, { strokeWidth: 1 })} />
        <rect x="132" y="80" width="52" height="4" rx="2" style={paint(LINE)} className="sv-type sv-d1" />
      </g>

      {/* Flat Cobalt hero stage inside browser */}
      <g className="sv-build sv-d1">
        <rect x="56" y="112" width="256" height="96" rx="14" style={paint(DEEP)} />
        <rect x="74" y="132" width="136" height="10" rx="5" style={paint(ON)} />
        <rect x="74" y="150" width="92" height="6" rx="3" style={paint(ON, null, { opacity: 0.65 })} />
        <rect x="74" y="170" width="66" height="22" rx="11" style={paint(ON)} />
        {/* Hairline optical rings */}
        <circle cx="268" cy="160" r="30" style={paint(null, ON, { strokeWidth: 1.2, opacity: 0.25 })} />
        <circle cx="268" cy="160" r="16" style={paint(ON, null, { opacity: 0.16 })} />
      </g>

      {/* Bottom modular metric tiles */}
      <g className="sv-build sv-d2">
        <rect x="56" y="220" width="122" height="88" rx="14" style={paint(PAPER, LINE, { strokeWidth: 1 })} />
        <rect x="70" y="234" width="46" height="8" rx="4" style={paint(INK, null, { opacity: 0.85 })} />
        <rect x="70" y="248" width="80" height="5" rx="2.5" style={paint(LINE)} />
        <rect x="70" y="282" width="38" height="12" rx="6" style={paint(BLUE, null, { opacity: 0.85 })} />
      </g>
      <g className="sv-build sv-d3">
        <rect x="190" y="220" width="122" height="88" rx="14" style={paint(PAPER, LINE, { strokeWidth: 1 })} />
        <path
          d="M206 284 C224 282, 236 266, 252 260 C268 254, 280 238, 296 234"
          style={paint(null, BLUE, { strokeWidth: 2.2, strokeLinecap: 'round' })}
        />
      </g>

      {/* Clean magnetic tap ripple + hairline arrow pointer */}
      <circle cx="107" cy="181" r="22" className="sv-ripple" style={paint(null, ON, { strokeWidth: 2 })} />
      <g className="sv-cursor">
        <path d="M106 178v24l6-6 5 12 4.5-2.2-5-11.5h9z" style={paint(INK, ON, { strokeWidth: 1.4, strokeLinejoin: 'round' })} />
      </g>

      {/* Companion mobile viewport gliding in depth */}
      <g className="sv-phone">
        <rect x="282" y="186" width="84" height="158" rx="18" style={paint(PANEL, LINE, { strokeWidth: 1.4 })} />
        <rect x="312" y="195" width="24" height="4" rx="2" style={paint(LINE)} />
        <rect x="292" y="208" width="64" height="52" rx="11" style={paint(DEEP)} />
        <rect x="301" y="224" width="38" height="6" rx="3" style={paint(ON)} />
        <rect x="301" y="238" width="24" height="8" rx="4" style={paint(ON, null, { opacity: 0.85 })} />
        <rect x="292" y="268" width="64" height="32" rx="10" style={paint(PAPER)} />
        <rect x="292" y="308" width="44" height="5" rx="2.5" style={paint(LINE)} />
        <rect x="292" y="320" width="32" height="5" rx="2.5" style={paint(LINE)} />
      </g>

      {/* Core Web Vitals radial completion gauge */}
      <g className="sv-build sv-d4">
        <circle cx="72" cy="44" r="19" style={paint(PANEL, LINE, { strokeWidth: 1.2 })} />
        <circle cx="72" cy="44" r="13" style={paint(null, SOFT, { strokeWidth: 3.5, opacity: 0.28 })} />
        <g transform="rotate(-90 72 44)">
          <circle cx="72" cy="44" r="13" className="sv-ring" style={paint(null, BLUE, { strokeWidth: 3.5, strokeLinecap: 'round' })} pathLength="120" />
        </g>
        <path d="M66 44l4 4 8-8" style={paint(null, INK, { strokeWidth: 2, strokeLinecap: 'round', strokeLinejoin: 'round' })} />
      </g>
    </svg>
  );
}

function Tile({ x, y, children, className }) {
  return (
    <g className={className}>
      <rect x={x - 25} y={y - 25} width="50" height="50" rx="16" style={paint(PANEL, LINE, { strokeWidth: 1.2 })} />
      <g transform={`translate(${x - 12} ${y - 12})`}>{children}</g>
    </g>
  );
}

// 02 · AI Automations — Monoline 5-Node Hub Topology
function Automation() {
  const nodes = [
    {
      x: 74, y: 112, path: 'M200 200C150 200 120 112 74 112', icon: (
        <><rect x="1" y="4" width="22" height="16" rx="4" style={paint(null, BLUE, { strokeWidth: 1.8 })} /><path d="M2 7l10 7 10-7" style={paint(null, BLUE, { strokeWidth: 1.8, strokeLinejoin: 'round' })} /></>
      ),
    },
    {
      x: 326, y: 112, path: 'M200 200C250 200 280 112 326 112', icon: (
        <><rect x="2" y="2" width="20" height="20" rx="4" style={paint(null, BLUE, { strokeWidth: 1.8 })} /><path d="M2 9h20M2 15h20M9 2v20" style={paint(null, SOFT, { strokeWidth: 1.6 })} /></>
      ),
    },
    {
      x: 64, y: 258, path: 'M200 200C140 200 110 258 64 258', icon: (
        <path d="M3 5h18v11H11l-4 4v-4H3z" style={paint(null, BLUE, { strokeWidth: 1.8, strokeLinejoin: 'round' })} />
      ),
    },
    {
      x: 336, y: 258, path: 'M200 200C260 200 290 258 336 258', icon: (
        <><rect x="3" y="2" width="18" height="20" rx="4" style={paint(null, BLUE, { strokeWidth: 1.8 })} /><path d="M7 8h10M7 13h10M7 18h6" style={paint(null, SOFT, { strokeWidth: 1.8, strokeLinecap: 'round' })} /></>
      ),
    },
    {
      x: 200, y: 64, path: 'M200 200V64', icon: (
        <><circle cx="12" cy="12" r="9" style={paint(null, BLUE, { strokeWidth: 1.8 })} /><path d="M12 7v5l3.5 2.5" style={paint(null, BLUE, { strokeWidth: 1.8, strokeLinecap: 'round' })} /></>
      ),
    },
  ];
  return (
    <svg viewBox="0 0 400 400" className="sv-svg" aria-hidden="true">
      {nodes.map((n, i) => (
        <g key={n.path}>
          <path d={n.path} style={paint(null, LINE, { strokeWidth: 1.4 })} />
          <path d={n.path} pathLength="100" className={`sv-pulse-line sv-d${i + 1}`} style={paint(null, BLUE, { strokeWidth: 2.2, strokeLinecap: 'round' })} />
        </g>
      ))}
      {nodes.map((n, i) => (
        <Tile key={n.x + '-' + n.y} x={n.x} y={n.y} className={`sv-build sv-d${i + 1}`}>{n.icon}</Tile>
      ))}
      <circle cx="200" cy="200" r="46" className="sv-ring-pulse" style={paint(null, BLUE, { strokeWidth: 1.6 })} />
      <g className="sv-hub">
        <rect x="160" y="160" width="80" height="80" rx="24" style={paint(DEEP)} />
        <Mark x={176} y={176} s={0.48} />
      </g>
      {/* Execution confirmation pill */}
      <g className="sv-toast">
        <rect x="112" y="304" width="176" height="56" rx="28" style={paint(PANEL, LINE, { strokeWidth: 1.2 })} />
        <circle cx="140" cy="332" r="12" style={paint(BLUE, null, { opacity: 0.16 })} />
        <path d="M135 332.5l3.5 3.5 7-7" style={paint(null, BLUE, { strokeWidth: 2.2, strokeLinecap: 'round', strokeLinejoin: 'round' })} />
        <rect x="164" y="324" width="86" height="6" rx="3" style={paint(INK)} />
        <rect x="164" y="336" width="56" height="5" rx="2.5" style={paint(LINE)} />
      </g>
    </svg>
  );
}

// 03 · Social Media Growth — Fanned Editorial Reels Stack & Compounding Reach Curve
function Social() {
  return (
    <svg viewBox="0 0 400 400" className="sv-svg" aria-hidden="true">
      {/* Left angled draft frame */}
      <g className="sv-float sv-d1">
        <g transform="rotate(-8 106 196)">
          <rect x="48" y="98" width="114" height="150" rx="18" style={paint(PANEL, LINE, { strokeWidth: 1.2 })} />
          <rect x="58" y="108" width="94" height="86" rx="12" style={paint(PAPER)} />
          <rect x="58" y="206" width="64" height="6" rx="3" style={paint(INK, null, { opacity: 0.8 })} />
          <rect x="58" y="220" width="44" height="5" rx="2.5" style={paint(LINE)} />
        </g>
      </g>

      {/* Right angled insight card */}
      <g className="sv-float sv-d3">
        <g transform="rotate(8 298 228)">
          <rect x="238" y="148" width="118" height="148" rx="18" style={paint(PANEL, LINE, { strokeWidth: 1.2 })} />
          <circle cx="260" cy="172" r="9" style={paint(BLUE, null, { opacity: 0.22 })} />
          <rect x="276" y="167" width="54" height="6" rx="3" style={paint(INK, null, { opacity: 0.8 })} />
          <rect x="276" y="178" width="36" height="4.5" rx="2.25" style={paint(LINE)} />
          {/* Reach trajectory sparkline */}
          <rect x="252" y="198" width="90" height="66" rx="12" style={paint(PAPER)} />
          <path d="M262 252 C276 248, 290 232, 304 226 C318 220, 324 210, 332 208" style={paint(null, BLUE, { strokeWidth: 2, strokeLinecap: 'round' })} />
        </g>
      </g>

      {/* Primary 9:16 video centerpiece */}
      <g className="sv-float sv-d2">
        <rect x="138" y="48" width="124" height="252" rx="26" style={paint(PANEL, LINE, { strokeWidth: 1.5 })} />
        <rect x="145" y="55" width="110" height="238" rx="20" style={paint(DEEP)} />
        <rect x="184" y="63" width="32" height="5" rx="2.5" style={paint(ON, null, { opacity: 0.3 })} />

        {/* Clean visual play circle (zero bouncy hearts) */}
        <circle cx="200" cy="158" r="24" style={paint(ON, null, { opacity: 0.2 })} />
        <path d="M194 147v22l18-11z" style={paint(ON)} />

        {/* Video metadata lines + progress scrubber */}
        <rect x="158" y="244" width="60" height="6" rx="3" style={paint(ON)} />
        <rect x="158" y="256" width="40" height="5" rx="2.5" style={paint(ON, null, { opacity: 0.65 })} />
        <rect x="158" y="274" width="84" height="3.5" rx="1.75" style={paint(ON, null, { opacity: 0.28 })} />
        <rect x="158" y="274" width="84" height="3.5" rx="1.75" style={paint(ON)} className="sv-progress" />
      </g>

      {/* Clean schedule pill toast */}
      <g className="sv-toast">
        <rect x="108" y="318" width="184" height="48" rx="24" style={paint(PANEL, LINE, { strokeWidth: 1.2 })} />
        <circle cx="132" cy="342" r="10" style={paint(BLUE, null, { opacity: 0.2 })} />
        <circle cx="132" cy="342" r="4" style={paint(BLUE)} />
        <rect x="152" y="335" width="86" height="6" rx="3" style={paint(INK)} />
        <rect x="152" y="346" width="54" height="4.5" rx="2.25" style={paint(LINE)} />
      </g>
    </svg>
  );
}

// 04 · AI Search (AEO & GEO) — Entity Prompt & Verified Answer Panel
function AiSearch() {
  return (
    <svg viewBox="0 0 400 400" className="sv-svg" aria-hidden="true">
      {/* Frosted pill query bar */}
      <rect x="40" y="54" width="320" height="52" rx="26" style={paint(PANEL, LINE, { strokeWidth: 1.4 })} />
      <circle cx="70" cy="80" r="8.5" style={paint(null, LINE, { strokeWidth: 2 })} />
      <path d="M76 86l5 5" style={paint(null, LINE, { strokeWidth: 2, strokeLinecap: 'round' })} />
      <rect x="94" y="76" width="160" height="7" rx="3.5" className="sv-type sv-d1" style={paint(INK)} />
      <rect x="260" y="71" width="2.5" height="18" rx="1.25" style={paint(BLUE)} className="sv-blink" />
      <rect x="318" y="64" width="32" height="32" rx="16" style={paint(DEEP)} />
      <path d="M334 73v14M327 80h14" style={paint(null, ON, { strokeWidth: 2, strokeLinecap: 'round' })} />

      {/* Main structured answer surface */}
      <g className="sv-build sv-d2">
        <rect x="40" y="128" width="268" height="222" rx="22" style={paint(PANEL, LINE, { strokeWidth: 1.2 })} />
        <g className="sv-spark">
          <path d="M70 148c1.5 8 5 11.5 13 13-8 1.5-11.5 5-13 13-1.5-8-5-11.5-13-13 8-1.5 11.5-5 13-13z" style={paint(BLUE)} />
        </g>
        <rect x="94" y="158" width="84" height="6" rx="3" style={paint(LINE)} />
      </g>

      <rect x="60" y="192" width="222" height="7" rx="3.5" className="sv-type sv-d2" style={paint(LINE)} />
      <rect x="60" y="209" width="194" height="7" rx="3.5" className="sv-type sv-d3" style={paint(LINE)} />

      {/* Cited Nebulyx entity pill */}
      <g className="sv-type sv-d3">
        <rect x="60" y="230" width="154" height="34" rx="17" style={paint(DEEP)} />
        <rect x="66" y="236" width="22" height="22" rx="11" style={paint(ON, null, { opacity: 0.2 })} />
        <Mark x={69} y={238} s={0.17} />
        <rect x="96" y="243" width="96" height="7" rx="3.5" style={paint(ON)} />
      </g>

      <rect x="60" y="278" width="206" height="7" rx="3.5" className="sv-type sv-d4" style={paint(LINE)} />
      <rect x="60" y="295" width="150" height="7" rx="3.5" className="sv-type sv-d4" style={paint(LINE)} />

      {/* Schema pill tokens */}
      <g className="sv-type sv-d5">
        <rect x="60" y="316" width="54" height="18" rx="9" style={paint(PAPER, LINE, { strokeWidth: 1 })} />
        <rect x="120" y="316" width="54" height="18" rx="9" style={paint(PAPER, LINE, { strokeWidth: 1 })} />
        <rect x="180" y="316" width="44" height="18" rx="9" style={paint(PAPER, LINE, { strokeWidth: 1 })} />
      </g>

      {/* Secondary entity source preview card */}
      <g className="sv-toast">
        <rect x="258" y="194" width="112" height="128" rx="20" style={paint(PANEL, LINE, { strokeWidth: 1.2 })} />
        <rect x="270" y="206" width="88" height="52" rx="12" style={paint(DEEP)} />
        <rect x="270" y="270" width="68" height="6" rx="3" style={paint(INK)} />
        <rect x="270" y="283" width="48" height="5" rx="2.5" style={paint(LINE)} />
        <path d="M272 303h12m-4-4 4 4-4 4" style={paint(null, BLUE, { strokeWidth: 2, strokeLinecap: 'round', strokeLinejoin: 'round' })} />
      </g>
    </svg>
  );
}

// 05 · Online Stores & Ownership — Meta-Inspired Product Card, Swatches & Cobalt Buy Pill
function Stores() {
  return (
    <svg viewBox="0 0 400 400" className="sv-svg" aria-hidden="true">
      {/* Subtle architectural base plane behind hardware blocks */}
      <g className="sv-slide sv-d2">
        <rect x="242" y="198" width="112" height="58" rx="16" style={paint(PANEL, LINE, { strokeWidth: 1.2 })} />
        <circle cx="266" cy="227" r="10" style={paint(BLUE, null, { opacity: 0.2 })} />
        <circle cx="266" cy="227" r="4" style={paint(BLUE)} />
        <rect x="284" y="220" width="52" height="6" rx="3" style={paint(INK)} />
        <rect x="284" y="232" width="36" height="4.5" rx="2.25" style={paint(LINE)} />
      </g>
      <g className="sv-slide sv-d4">
        <rect x="242" y="268" width="112" height="58" rx="16" style={paint(PANEL, LINE, { strokeWidth: 1.2 })} />
        <circle cx="266" cy="297" r="10" style={paint(SOFT, null, { opacity: 0.25 })} />
        <circle cx="266" cy="297" r="4" style={paint(DEEP)} />
        <rect x="284" y="290" width="48" height="6" rx="3" style={paint(INK)} />
        <rect x="284" y="302" width="32" height="4.5" rx="2.25" style={paint(LINE)} />
      </g>

      {/* Main Commerce Hardware Showcase Card */}
      <g className="sv-build sv-d1">
        <rect x="38" y="54" width="194" height="274" rx="24" style={paint(PANEL, LINE, { strokeWidth: 1.2 })} />
        <rect x="50" y="66" width="170" height="128" rx="16" style={paint(PAPER)} />
        <g className="sv-float sv-d2">
          <rect x="102" y="96" width="66" height="66" rx="18" style={paint(DEEP)} />
          <path d="M120 122h30l-3.5 20h-23z" style={paint(null, ON, { strokeWidth: 2.5, strokeLinejoin: 'round' })} />
          <path d="M128 122v-5.5a7 7 0 0 1 14 0v5.5" style={paint(null, ON, { strokeWidth: 2.5 })} />
        </g>

        {/* Product title + minimalist Meta circular swatches */}
        <rect x="52" y="210" width="94" height="8" rx="4" style={paint(INK)} />
        <circle cx="176" cy="214" r="6" style={paint(DEEP, ON, { strokeWidth: 1.5 })} />
        <circle cx="192" cy="214" r="6" style={paint(INK, null, { opacity: 0.65 })} />
        <circle cx="208" cy="214" r="6" style={paint(SOFT)} />
        <rect x="52" y="226" width="68" height="6" rx="3" style={paint(LINE)} />

        {/* Cobalt Primary Buy CTA pill */}
        <rect x="52" y="264" width="170" height="42" rx="21" style={paint(DEEP)} />
        <rect x="108" y="281" width="58" height="7" rx="3.5" style={paint(ON)} />
      </g>

      {/* Clean tap confirmation ripple */}
      <circle cx="137" cy="285" r="24" className="sv-ripple" style={paint(null, ON, { strokeWidth: 2 })} />
      <g className="sv-cursor">
        <path d="M135 280v24l6-6 5 12 4.5-2.2-5-11.5h9z" style={paint(INK, ON, { strokeWidth: 1.4, strokeLinejoin: 'round' })} />
      </g>

      {/* Floating circular Verified Ownership pill */}
      <g className="sv-badge">
        <rect x="256" y="64" width="106" height="50" rx="25" style={paint(PANEL, LINE, { strokeWidth: 1.2 })} />
        <circle cx="282" cy="89" r="11" style={paint(DEEP)} />
        <path d="M277.5 89.5l3 3 6-6" style={paint(null, ON, { strokeWidth: 2, strokeLinecap: 'round', strokeLinejoin: 'round' })} />
        <rect x="302" y="83" width="44" height="6" rx="3" style={paint(INK)} />
        <rect x="302" y="93" width="30" height="4.5" rx="2.25" style={paint(LINE)} />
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
