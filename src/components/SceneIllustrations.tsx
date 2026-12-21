/**
 * Premium, people-and-place illustrations for the new homepage
 * and Serve page — matching the Illustrations.tsx design language:
 * line-first hairlines, one gradient accent, gentle motion.
 */

const G = 'scene-grad';

function SceneDefs() {
  return (
    <defs>
      <linearGradient id={G} x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" stopColor="#FF5C1A" />
        <stop offset="100%" stopColor="#FFCB01" />
      </linearGradient>
      <filter id="scene-soft" x="-40%" y="-40%" width="180%" height="180%">
        <feDropShadow dx="0" dy="10" stdDeviation="18" floodColor="#15162A" floodOpacity="0.07" />
      </filter>
    </defs>
  );
}

const fontBody = "'Inter', sans-serif";
const fontDisplay = "'Plus Jakarta Sans', sans-serif";

/* ============================================================
   HERO SCENE — homepage hero, right side
   A premium property line-up (hotel, villa, restaurant, cafe)
   under one Minchi management canopy: an owner figure at left,
   organised report cards flowing right.
   ============================================================ */
export function HeroBusinessScene({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 560 440" className={className} fill="none" role="img" aria-label="A collection of premium businesses — hotel, villa, restaurant and cafe — managed together through Minchi">
      <SceneDefs />

      {/* ground hairline */}
      <line x1="40" y1="376" x2="520" y2="376" stroke="#15162A" strokeOpacity="0.08" strokeWidth="1.25" />

      {/* hotel — tallest, with flag */}
      <g transform="translate(96, 148)">
        <rect width="120" height="228" rx="10" fill="white" stroke="#15162A" strokeOpacity="0.14" strokeWidth="1.25" filter="url(#scene-soft)" />
        <rect x="14" y="26" width="18" height="16" rx="2" fill={`url(#${G})`} opacity="0.85" />
        <rect x="44" y="26" width="18" height="16" rx="2" fill="#15162A" fillOpacity="0.12" />
        <rect x="74" y="26" width="18" height="16" rx="2" fill="#15162A" fillOpacity="0.12" />
        <rect x="14" y="54" width="18" height="16" rx="2" fill="#15162A" fillOpacity="0.12" />
        <rect x="44" y="54" width="18" height="16" rx="2" fill={`url(#${G})`} opacity="0.5" />
        <rect x="74" y="54" width="18" height="16" rx="2" fill="#15162A" fillOpacity="0.12" />
        <rect x="14" y="82" width="18" height="16" rx="2" fill="#15162A" fillOpacity="0.12" />
        <rect x="44" y="82" width="18" height="16" rx="2" fill="#15162A" fillOpacity="0.12" />
        <rect x="74" y="82" width="18" height="16" rx="2" fill={`url(#${G})`} opacity="0.4" />
        <rect x="34" y="160" width="52" height="68" rx="6" fill="#15162A" fillOpacity="0.06" />
        <rect x="40" y="182" width="40" height="46" rx="4" fill="white" stroke="#15162A" strokeOpacity="0.12" strokeWidth="1" />
        <text x="60" y="212" textAnchor="middle" fill="#9BA1BA" style={{ fontSize: '7px', fontWeight: 600, letterSpacing: '0.14em', fontFamily: fontBody }}>HOTEL</text>
      </g>
      {/* hotel flag */}
      <line x1="156" y1="148" x2="156" y2="120" stroke="#15162A" strokeOpacity="0.2" strokeWidth="1.25" />
      <path d="M156 120 L186 128 L156 136 Z" fill={`url(#${G})`} className="animate-pulse-soft" />

      {/* villa — dome + arch */}
      <g transform="translate(238, 236)">
        <rect width="104" height="140" rx="10" fill="white" stroke="#15162A" strokeOpacity="0.14" strokeWidth="1.25" filter="url(#scene-soft)" />
        <path d="M12 60 A 40 40 0 0 1 92 60 L 92 74 L 12 74 Z" fill="#15162A" fillOpacity="0.06" />
        <path d="M40 140 L40 108 A 12 12 0 0 1 64 108 L 64 140" fill={`url(#${G})`} opacity="0.25" />
        <rect x="18" y="92" width="14" height="12" rx="2" fill="#15162A" fillOpacity="0.12" />
        <rect x="72" y="92" width="14" height="12" rx="2" fill="#15162A" fillOpacity="0.12" />
        <text x="52" y="122" textAnchor="middle" fill="#9BA1BA" style={{ fontSize: '7px', fontWeight: 600, letterSpacing: '0.14em', fontFamily: fontBody }}>VILLA</text>
      </g>

      {/* restaurant — awning */}
      <g transform="translate(364, 268)">
        <rect width="112" height="108" rx="10" fill="white" stroke="#15162A" strokeOpacity="0.14" strokeWidth="1.25" filter="url(#scene-soft)" />
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <path key={i} d={`M${8 + i * 17} 18 q8.5 14 17 0`} stroke={i % 2 === 0 ? `url(#${G})` : '#15162A'} strokeOpacity={i % 2 === 0 ? 0.8 : 0.15} strokeWidth="1.5" fill="none" />
        ))}
        <rect x="16" y="44" width="80" height="14" rx="4" fill="#15162A" fillOpacity="0.06" />
        <circle cx="34" cy="72" r="5" fill={`url(#${G})`} opacity="0.6" />
        <circle cx="56" cy="72" r="5" fill="#15162A" fillOpacity="0.15" />
        <circle cx="78" cy="72" r="5" fill="#15162A" fillOpacity="0.15" />
        <rect x="28" y="90" width="56" height="4" rx="2" fill="#15162A" fillOpacity="0.12" />
      </g>

      {/* cafe — small kiosk with umbrella */}
      <g transform="translate(30, 292)">
        <rect width="88" height="84" rx="10" fill="white" stroke="#15162A" strokeOpacity="0.14" strokeWidth="1.25" filter="url(#scene-soft)" />
        <path d="M14 30 A 30 30 0 0 1 74 30" fill={`url(#${G})`} opacity="0.2" />
        <line x1="44" y1="30" x2="44" y2="56" stroke="#15162A" strokeOpacity="0.2" strokeWidth="1.25" />
        <rect x="24" y="56" width="40" height="12" rx="4" fill="#15162A" fillOpacity="0.06" />
        <circle cx="32" cy="74" r="3" fill={`url(#${G})`} />
        <circle cx="44" cy="74" r="3" fill="#15162A" fillOpacity="0.15" />
        <circle cx="56" cy="74" r="3" fill="#15162A" fillOpacity="0.15" />
      </g>

      {/* Minchi management canopy above the skyline */}
      <g transform="translate(238, 36)">
        <rect width="150" height="52" rx="18" fill="#15162A" filter="url(#scene-soft)" />
        <image href="/Minchi_Logo.png" x="16" y="13" width="26" height="26" preserveAspectRatio="xMidYMid meet" />
        <text x="52" y="24" fill="white" style={{ fontSize: '11px', fontWeight: 700, fontFamily: fontDisplay }}>MANAGED</text>
        <text x="52" y="38" fill="#9BA1BA" style={{ fontSize: '7px', fontWeight: 500, letterSpacing: '0.16em', fontFamily: fontBody }}>BY MINCHI</text>
      </g>
      {/* connecting rails from canopy to each property */}
      {[
        'M310 88 C 220 110, 170 120, 156 144',
        'M316 88 L 292 232',
        'M330 88 C 380 130, 420 180, 420 264',
        'M310 88 C 190 140, 100 200, 76 288',
      ].map((d, i) => (
        <g key={`rail${i}`}>
          <path d={d} stroke="#15162A" strokeOpacity="0.08" strokeWidth="1" fill="none" />
          <path d={d} stroke={`url(#${G})`} strokeWidth="1.75" strokeLinecap="round" strokeDasharray="10 140" className="animate-flow-comet" style={{ animationDelay: `${i * 1.1}s` }} fill="none" />
        </g>
      ))}

      {/* owner figure — left, observing the portfolio */}
      <g transform="translate(28, 120)">
        <circle cx="20" cy="18" r="10" fill="#15162A" fillOpacity="0.16" />
        <path d="M4 52 a16 16 0 0 1 32 0" fill="#15162A" fillOpacity="0.16" />
        <text x="24" y="80" textAnchor="middle" fill="#9BA1BA" style={{ fontSize: '7px', fontWeight: 600, letterSpacing: '0.16em', fontFamily: fontBody }}>OWNER</text>
      </g>
      <path d="M70 160 C 100 160, 120 150, 150 148" stroke={`url(#${G})`} strokeWidth="1.5" strokeLinecap="round" strokeDasharray="6 60" className="animate-flow-comet" fill="none" opacity="0.7" />

      {/* floating report chip */}
      <g transform="translate(434, 96)"><g className="animate-float-slow">
        <rect width="76" height="52" rx="10" fill="white" stroke={`url(#${G})`} strokeOpacity="0.4" strokeWidth="1.25" filter="url(#scene-soft)" />
        <rect x="10" y="10" width="5" height="32" rx="2.5" fill={`url(#${G})`} />
        <rect x="22" y="11" width="30" height="4" rx="2" fill="#15162A" fillOpacity="0.3" />
        <rect x="22" y="20" width="24" height="3.5" rx="1.75" fill="#15162A" fillOpacity="0.12" />
        <rect x="22" y="28" width="28" height="3.5" rx="1.75" fill="#15162A" fillOpacity="0.12" />
        <rect x="22" y="36" width="20" height="3.5" rx="1.75" fill="#15162A" fillOpacity="0.08" />
      </g></g>
    </svg>
  );
}

/* ============================================================
   PARTNERSHIP SCENE — homepage partnership section
   A quiet meeting table: two figures in discussion, notes and
   a report between them, one gradient accent.
   ============================================================ */
export function PartnershipScene({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 480 340" className={className} fill="none" role="img" aria-label="Owner and Minchi manager reviewing a business report together at a meeting table">
      <SceneDefs />

      {/* halo behind table */}
      <circle cx="240" cy="200" r="120" fill={`url(#${G})`} opacity="0.05" className="animate-pulse-soft" />

      {/* table */}
      <ellipse cx="240" cy="232" rx="130" ry="30" fill="white" stroke="#15162A" strokeOpacity="0.12" strokeWidth="1.25" filter="url(#scene-soft)" />
      <ellipse cx="240" cy="226" rx="104" ry="20" fill="#15162A" fillOpacity="0.03" />

      {/* shared report on the table */}
      <g transform="translate(204, 196)"><g className="animate-float-slow">
        <rect width="72" height="52" rx="8" fill="white" stroke={`url(#${G})`} strokeOpacity="0.45" strokeWidth="1.25" filter="url(#scene-soft)" />
        <rect x="10" y="10" width="5" height="32" rx="2.5" fill={`url(#${G})`} />
        <rect x="22" y="11" width="28" height="4" rx="2" fill="#15162A" fillOpacity="0.3" />
        <rect x="22" y="20" width="22" height="3.5" rx="1.75" fill="#15162A" fillOpacity="0.12" />
        <rect x="22" y="28" width="26" height="3.5" rx="1.75" fill="#15162A" fillOpacity="0.12" />
        <rect x="22" y="36" width="18" height="3.5" rx="1.75" fill="#15162A" fillOpacity="0.08" />
      </g></g>

      {/* left figure — the owner */}
      <g transform="translate(96, 108)">
        <circle cx="26" cy="20" r="13" fill="#15162A" fillOpacity="0.16" />
        <path d="M6 62 a20 20 0 0 1 40 0" fill="#15162A" fillOpacity="0.16" />
        <text x="26" y="88" textAnchor="middle" fill="#9BA1BA" style={{ fontSize: '7.5px', fontWeight: 600, letterSpacing: '0.18em', fontFamily: fontBody }}>OWNER</text>
      </g>

      {/* right figure — the Minchi manager */}
      <g transform="translate(330, 108)">
        <circle cx="26" cy="20" r="13" fill={`url(#${G})`} opacity="0.35" />
        <path d="M6 62 a20 20 0 0 1 40 0" fill={`url(#${G})`} opacity="0.35" />
        <text x="26" y="88" textAnchor="middle" fill="#9BA1BA" style={{ fontSize: '7.5px', fontWeight: 600, letterSpacing: '0.18em', fontFamily: fontBody }}>MINCHI</text>
      </g>

      {/* discussion pulse between the two figures */}
      <path d="M150 160 C 190 140, 290 140, 330 160" stroke="#15162A" strokeOpacity="0.1" strokeWidth="1.25" fill="none" />
      <path d="M150 160 C 190 140, 290 140, 330 160" stroke={`url(#${G})`} strokeWidth="2" strokeLinecap="round" strokeDasharray="10 160" className="animate-flow-comet" fill="none" />

      {/* coffee cups on the table */}
      <g transform="translate(150, 218)">
        <path d="M0 6 L 22 6 L 19 22 L 3 22 Z" fill="white" stroke="#15162A" strokeOpacity="0.16" strokeWidth="1.25" />
      </g>
      <g transform="translate(308, 218)">
        <path d="M0 6 L 22 6 L 19 22 L 3 22 Z" fill="white" stroke="#15162A" strokeOpacity="0.16" strokeWidth="1.25" />
      </g>

      {/* caption chip */}
      <g transform="translate(168, 26)"><g className="animate-float-slow">
        <rect width="144" height="32" rx="16" fill="white" stroke="#15162A" strokeOpacity="0.1" strokeWidth="1.25" filter="url(#scene-soft)" />
        <circle cx="16" cy="16" r="4" fill={`url(#${G})`} />
        <text x="28" y="20" fill="#4A5079" style={{ fontSize: '10px', fontWeight: 600, letterSpacing: '0.1em', fontFamily: fontBody }}>WORKING TOGETHER</text>
      </g></g>
    </svg>
  );
}

/* ============================================================
   SERVE SCENE — alternate compositions for Serve page.
   One component, six hand-drawn business settings keyed by index.
   ============================================================ */
export function ServeScene({ index, className = '' }: { index: number; className?: string }) {
  return (
    <svg viewBox="0 0 480 340" className={className} fill="none" role="img" aria-label="Illustrated business scene">
      <SceneDefs />
      {SCENES[index % SCENES.length]()}
    </svg>
  );
}

/* ------------------------------------------------------------
   Each scene draws a calm, line-first business setting on a
   480x340 canvas with one gradient accent and gentle motion.
   ------------------------------------------------------------ */
const SCENES: Array<() => JSX.Element> = [
  // 0 — HOTEL & RESORT: lobby desk, bell, keycard
  () => (
    <g>
      <rect x="60" y="60" width="360" height="230" rx="16" fill="white" stroke="#15162A" strokeOpacity="0.1" strokeWidth="1.25" filter="url(#scene-soft)" />
      <rect x="100" y="180" width="180" height="70" rx="8" fill="#15162A" fillOpacity="0.05" />
      <rect x="116" y="166" width="148" height="14" rx="7" fill={`url(#${G})`} opacity="0.7" />
      <circle cx="300" cy="210" r="14" fill="none" stroke="#15162A" strokeOpacity="0.2" strokeWidth="1.25" />
      <path d="M300 196 L300 186 L310 190 L300 194 Z" fill={`url(#${G})`} />
      <rect x="330" y="230" width="60" height="20" rx="6" fill="#15162A" fillOpacity="0.06" />
      <rect x="336" y="236" width="34" height="8" rx="4" fill={`url(#${G})`} opacity="0.6" />
      {/* window arch */}
      <path d="M120 130 A 40 40 0 0 1 200 130 L 200 160 L 120 160 Z" fill="#15162A" fillOpacity="0.04" />
      <line x1="120" y1="160" x2="200" y2="160" stroke="#15162A" strokeOpacity="0.08" strokeWidth="1" />
      <text x="240" y="316" textAnchor="middle" fill="#9BA1BA" style={{ fontSize: '9px', fontWeight: 600, letterSpacing: '0.2em', fontFamily: fontBody }}>HOTELS &amp; RESORTS</text>
    </g>
  ),
  // 1 — VILLA & PRIVATE PROPERTY: pool, palms, sunset arc
  () => (
    <g>
      <circle cx="240" cy="150" r="70" fill={`url(#${G})`} opacity="0.1" className="animate-pulse-soft" />
      <circle cx="240" cy="150" r="46" fill={`url(#${G})`} opacity="0.16" />
      <rect x="70" y="240" width="340" height="40" rx="10" fill="#15162A" fillOpacity="0.05" />
      <path d="M100 240 L108 210 L116 240" fill="#15162A" fillOpacity="0.12" />
      <path d="M112 210 C 118 200, 128 200, 130 206" stroke="#15162A" strokeOpacity="0.14" strokeWidth="1.25" fill="none" />
      <path d="M360 240 L352 210 L344 240" fill="#15162A" fillOpacity="0.12" />
      <path d="M348 210 C 342 200, 332 200, 330 206" stroke="#15162A" strokeOpacity="0.14" strokeWidth="1.25" fill="none" />
      <path d="M160 240 L 160 190 L 180 176 L 200 190 L 200 240" fill="white" stroke="#15162A" strokeOpacity="0.16" strokeWidth="1.25" />
      <path d="M280 240 L 280 190 L 300 176 L 320 190 L 320 240" fill="white" stroke="#15162A" strokeOpacity="0.16" strokeWidth="1.25" />
      <rect x="288" y="204" width="10" height="12" rx="2" fill={`url(#${G})`} opacity="0.6" />
      <rect x="168" y="204" width="10" height="12" rx="2" fill="#15162A" fillOpacity="0.12" />
      <text x="240" y="316" textAnchor="middle" fill="#9BA1BA" style={{ fontSize: '9px', fontWeight: 600, letterSpacing: '0.2em', fontFamily: fontBody }}>VILLAS &amp; PRIVATE PROPERTIES</text>
    </g>
  ),
  // 2 — RESTAURANT & CAFE: table setting, cup with steam, menu
  () => (
    <g>
      <ellipse cx="240" cy="210" rx="130" ry="34" fill="white" stroke="#15162A" strokeOpacity="0.12" strokeWidth="1.25" filter="url(#scene-soft)" />
      <ellipse cx="240" cy="204" rx="104" ry="24" fill="#15162A" fillOpacity="0.03" />
      {/* plate + cutlery */}
      <circle cx="240" cy="204" r="18" fill="white" stroke="#15162A" strokeOpacity="0.14" strokeWidth="1.25" />
      <circle cx="240" cy="204" r="10" fill={`url(#${G})`} opacity="0.3" />
      <line x1="196" y1="190" x2="196" y2="218" stroke="#15162A" strokeOpacity="0.16" strokeWidth="1.5" strokeLinecap="round" />
      <line x1="284" y1="190" x2="284" y2="218" stroke="#15162A" strokeOpacity="0.16" strokeWidth="1.5" strokeLinecap="round" />
      {/* cup with steam */}
      <g transform="translate(330, 130)">
        <path d="M0 10 L 30 10 L 26 34 L 4 34 Z" fill="white" stroke="#15162A" strokeOpacity="0.16" strokeWidth="1.25" />
        <path d="M30 14 A 8 8 0 0 1 30 30" stroke="#15162A" strokeOpacity="0.16" strokeWidth="1.25" fill="none" />
        <path d="M10 0 C 8 -6, 14 -6, 12 -12" stroke={`url(#${G})`} strokeWidth="1.5" fill="none" strokeLinecap="round" className="animate-pulse-soft" />
        <path d="M20 0 C 18 -6, 24 -6, 22 -12" stroke={`url(#${G})`} strokeWidth="1.5" fill="none" strokeLinecap="round" opacity="0.6" className="animate-pulse-soft" style={{ animationDelay: '0.8s' }} />
      </g>
      {/* menu card */}
      <g transform="translate(96, 100)"><g className="animate-float-slow">
        <rect width="56" height="72" rx="8" fill="white" stroke="#15162A" strokeOpacity="0.12" strokeWidth="1.25" filter="url(#scene-soft)" />
        <rect x="12" y="12" width="32" height="4" rx="2" fill={`url(#${G})`} />
        <rect x="12" y="26" width="32" height="3" rx="1.5" fill="#15162A" fillOpacity="0.14" />
        <rect x="12" y="36" width="24" height="3" rx="1.5" fill="#15162A" fillOpacity="0.1" />
        <rect x="12" y="46" width="30" height="3" rx="1.5" fill="#15162A" fillOpacity="0.1" />
      </g></g>
      <text x="240" y="316" textAnchor="middle" fill="#9BA1BA" style={{ fontSize: '9px', fontWeight: 600, letterSpacing: '0.2em', fontFamily: fontBody }}>RESTAURANTS &amp; CAFÉS</text>
    </g>
  ),
  // 3 — TOURISM & LIFESTYLE: surfboard, waves, sun
  () => (
    <g>
      <circle cx="150" cy="100" r="34" fill={`url(#${G})`} opacity="0.3" className="animate-pulse-soft" />
      {/* surfboard */}
      <g transform="translate(280, 90) rotate(24)"><g className="animate-float-slow">
        <ellipse cx="0" cy="70" rx="20" ry="80" fill="white" stroke="#15162A" strokeOpacity="0.16" strokeWidth="1.25" filter="url(#scene-soft)" />
        <line x1="0" y1="0" x2="0" y2="140" stroke={`url(#${G})`} strokeWidth="1.5" opacity="0.6" />
      </g></g>
      {/* waves */}
      {[0, 1, 2].map((i) => (
        <path key={i} d={`M60 ${210 + i * 26} q 30 -14 60 0 t 60 0 t 60 0 t 60 0 t 60 0`} stroke={i === 1 ? `url(#${G})` : '#15162A'} strokeOpacity={i === 1 ? 0.6 : 0.12} strokeWidth="1.5" fill="none" strokeLinecap="round" />
      ))}
      <text x="240" y="316" textAnchor="middle" fill="#9BA1BA" style={{ fontSize: '9px', fontWeight: 600, letterSpacing: '0.2em', fontFamily: fontBody }}>TOURISM &amp; LIFESTYLE</text>
    </g>
  ),
  // 4 — BUSINESS GROUPS: three storefronts linked
  () => (
    <g>
      {[0, 1, 2].map((i) => (
        <g key={i} transform={`translate(${80 + i * 110}, 130)}`}>
          <rect width="90" height="140" rx="10" fill="white" stroke="#15162A" strokeOpacity="0.14" strokeWidth="1.25" filter="url(#scene-soft)" />
          <path d={`M8 34 L 45 12 L 82 34`} stroke={i === 1 ? `url(#${G})` : '#15162A'} strokeOpacity={i === 1 ? 0.7 : 0.2} strokeWidth="1.5" fill="none" />
          <rect x="30" y="80" width="30" height="60" rx="4" fill="#15162A" fillOpacity="0.06" />
          <rect x="16" y="52" width="20" height="12" rx="2" fill="#15162A" fillOpacity="0.12" />
          <rect x="56" y="52" width="20" height="12" rx="2" fill={i === 1 ? `url(#${G})` : '#15162A'} fillOpacity={i === 1 ? 0.5 : 0.12} />
        </g>
      ))}
      {/* linking rails */}
      {[0, 1].map((i) => (
        <line key={i} x1={172 + i * 110} y1="200" x2={280 + i * 110} y2="200" stroke="#15162A" strokeOpacity="0.1" strokeWidth="1" strokeDasharray="3 4" />
      ))}
      <circle cx="226" cy="200" r="4" fill={`url(#${G})`} className="animate-pulse-soft" />
      <circle cx="336" cy="200" r="4" fill={`url(#${G})`} className="animate-pulse-soft" style={{ animationDelay: '1s' }} />
      <text x="240" y="316" textAnchor="middle" fill="#9BA1BA" style={{ fontSize: '9px', fontWeight: 600, letterSpacing: '0.2em', fontFamily: fontBody }}>BUSINESS GROUPS</text>
    </g>
  ),
  // 5 — INVESTORS: rising chart with compass
  () => (
    <g>
      <rect x="80" y="70" width="320" height="200" rx="16" fill="white" stroke="#15162A" strokeOpacity="0.1" strokeWidth="1.25" filter="url(#scene-soft)" />
      {/* grid */}
      {[0, 1, 2].map((i) => (
        <line key={i} x1="110" y1={130 + i * 40} x2="370" y2={130 + i * 40} stroke="#15162A" strokeOpacity="0.06" strokeWidth="1" />
      ))}
      {/* area chart */}
      <path d="M110 230 L150 200 L190 214 L230 168 L270 182 L310 138 L350 120 L350 240 L110 240 Z" fill={`url(#${G})`} opacity="0.07" />
      <path d="M110 230 L150 200 L190 214 L230 168 L270 182 L310 138 L350 120" stroke={`url(#${G})`} strokeWidth="2.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M110 230 L150 200 L190 214 L230 168 L270 182 L310 138 L350 120" stroke={`url(#${G})`} strokeWidth="2.5" fill="none" strokeLinecap="round" strokeLinejoin="round" strokeDasharray="30 300" className="animate-flow-comet" />
      {/* compass */}
      <g transform="translate(330, 96)">
        <circle r="18" fill="white" stroke="#15162A" strokeOpacity="0.14" strokeWidth="1.25" />
        <path d="M0 -10 L4 6 L0 2 L-4 6 Z" fill={`url(#${G})`} />
      </g>
      <text x="240" y="316" textAnchor="middle" fill="#9BA1BA" style={{ fontSize: '9px', fontWeight: 600, letterSpacing: '0.2em', fontFamily: fontBody }}>INVESTORS &amp; NEW VENTURES</text>
    </g>
  ),
];
