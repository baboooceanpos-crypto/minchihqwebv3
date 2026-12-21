/**
 * Centralised SVG illustration components for the Minchi brand.
 * Design principles:
 *  - Line-first: hairline strokes and outlines instead of filled cards
 *  - One gradient accent per composition, everything else neutral
 *  - Motion as light: slow travelling pulses and gentle drifts, never busy
 *
 * NOTE: SVG `transform` attribute and CSS `transform` property do NOT
 * combine — CSS wins. So every element that uses `animate-float-slow`
 * (a CSS transform animation) is wrapped in an outer <g transform="...">
 * with an inner <g className="animate-float-slow"> to avoid the element
 * jumping to (0,0) when the animation starts.
 */

const G = 'minchi-grad';

function Defs() {
  return (
    <defs>
      <linearGradient id={G} x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" stopColor="#FF5C1A" />
        <stop offset="100%" stopColor="#FFCB01" />
      </linearGradient>
      <filter id="minchi-soft" x="-40%" y="-40%" width="180%" height="180%">
        <feDropShadow dx="0" dy="10" stdDeviation="18" floodColor="#15162A" floodOpacity="0.07" />
      </filter>
    </defs>
  );
}

const fontBody = "'Inter', sans-serif";
const fontDisplay = "'Plus Jakarta Sans', sans-serif";

/* ============================================================
   PRO SUPPORT — homepage Pro card
   A professional node extending support to a business node,
   one gentle pulse on the supporting arc.
   ============================================================ */
export function ProSupportIllustration({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 320 150" className={className} fill="none" role="img" aria-label="Professionals supporting businesses through Minchi">
      <Defs />
      <circle cx="160" cy="75" r="66" fill={`url(#${G})`} opacity="0.06" className="animate-pulse-soft" />

      {/* business node */}
      <g transform="translate(28, 59)">
        <rect width="104" height="32" rx="16" fill="white" stroke="#15162A" strokeOpacity="0.12" strokeWidth="1.25" filter="url(#minchi-soft)" />
        <circle cx="17" cy="16" r="5" fill="#15162A" fillOpacity="0.2" />
        <text x="30" y="20.5" fill="#2E3454" style={{ fontSize: '11px', fontWeight: 600, fontFamily: fontBody }}>Business</text>
      </g>

      {/* supporting arc with pulse */}
      <path d="M140 75 C 170 40, 190 40, 220 60" stroke="#15162A" strokeOpacity="0.1" strokeWidth="1.25" />
      <path d="M140 75 C 170 40, 190 40, 220 60" stroke={`url(#${G})`} strokeWidth="2.25" strokeLinecap="round" strokeDasharray="10 160" className="animate-flow-comet" />

      {/* professional node */}
      <g transform="translate(190, 59)">
        <rect width="104" height="32" rx="16" fill="white" stroke={`url(#${G})`} strokeOpacity="0.45" strokeWidth="1.25" filter="url(#minchi-soft)" />
        <circle cx="17" cy="16" r="5" fill={`url(#${G})`} />
        <text x="30" y="20.5" fill="#2E3454" style={{ fontSize: '11px', fontWeight: 600, fontFamily: fontBody }}>Pro</text>
      </g>

      {/* Minchi beneath */}
      <g transform="translate(122, 106)">
        <rect width="76" height="28" rx="14" fill="#15162A" filter="url(#minchi-soft)" />
        <image href="/Minchi_Logo.png" x="10" y="5" width="18" height="18" preserveAspectRatio="xMidYMid meet" />
        <text x="34" y="17.5" fill="white" style={{ fontSize: '10px', fontWeight: 700, fontFamily: fontDisplay }}>Minchi</text>
      </g>
      <line x1="160" y1="46" x2="160" y2="104" stroke="#15162A" strokeOpacity="0.08" strokeWidth="1" strokeDasharray="3 4" />
    </svg>
  );
}

/* ============================================================
   HERO NETWORK — Homepage hero, right side
   Clear ecosystem map: the Minchi hub at centre with a
   "ONE PLATFORM" label, and four fully named pillar cards
   (Business, Apps, Pro, AI) with their taglines, each
   connected by a hairline with a travelling pulse.
   ============================================================ */
export function HeroNetworkIllustration({ className = '' }: { className?: string }) {
  const cx = 280;
  const cy = 225;
  const cards = [
    { x: 30, y: 70, title: 'Minchi Business', sub: 'WE MANAGE YOUR INFORMATION', accent: true, side: 'left' as const },
    { x: 530, y: 70, title: 'Minchi Apps', sub: 'YOU MANAGE YOUR BUSINESS', accent: false, side: 'right' as const },
    { x: 30, y: 350, title: 'Minchi Pro', sub: 'FOR PROFESSIONALS', accent: true, side: 'left' as const },
    { x: 530, y: 350, title: 'Minchi AI', sub: 'ASK YOUR BUSINESS', accent: false, side: 'right' as const },
  ];

  return (
    <svg viewBox="0 0 560 440" className={className} fill="none" role="img" aria-label="Minchi Business, Apps, Pro and AI connected through one Minchi platform">
      <Defs />

      {/* halo + ring */}
      <circle cx={cx} cy={cy} r="72" fill={`url(#${G})`} opacity="0.08" className="animate-pulse-soft" />
      <circle cx={cx} cy={cy} r="120" stroke="#15162A" strokeOpacity="0.06" strokeWidth="1" />

      {/* slow comet on the ring */}
      <g style={{ transformOrigin: `${cx}px ${cy}px` }} className="animate-spin-slow">
        <path d={describeArc(cx, cy, 120, -32, 32)} stroke={`url(#${G})`} strokeWidth="2" strokeLinecap="round" opacity="0.5" />
      </g>

      {/* connection hairlines + travelling pulses */}
      {cards.map((c, i) => {
        const startX = c.side === 'left' ? c.x + 176 : c.x - 176;
        const endX = c.side === 'left' ? cx - 74 : cx + 74;
        return (
          <g key={`c${i}`}>
            <path d={`M ${startX} ${c.y} C ${cx} ${c.y}, ${endX - (c.side === 'left' ? 30 : -30)} ${cy}, ${endX} ${cy}`} stroke="#15162A" strokeOpacity="0.09" strokeWidth="1.25" fill="none" />
            <path d={`M ${startX} ${c.y} C ${cx} ${c.y}, ${endX - (c.side === 'left' ? 30 : -30)} ${cy}, ${endX} ${cy}`} stroke={`url(#${G})`} strokeWidth="2" strokeLinecap="round" strokeDasharray="12 220" className="animate-flow-comet" style={{ animationDelay: `${i * 1.1}s` }} fill="none" />
          </g>
        );
      })}

      {/* hub */}
      <circle cx={cx} cy={cy} r="54" fill="#15162A" filter="url(#minchi-soft)" />
      <circle cx={cx} cy={cy} r="62" fill="none" stroke={`url(#${G})`} strokeWidth="1.25" opacity="0.5" />
      <image href="/Minchi_Logo.png" x={cx - 24} y={cy - 24} width="48" height="48" preserveAspectRatio="xMidYMid meet" />
      <text x={cx} y={cy + 88} textAnchor="middle" fill="#9BA1BA" style={{ fontSize: '10px', fontWeight: 600, letterSpacing: '0.22em', fontFamily: fontBody }}>ONE PLATFORM</text>

      {/* pillar cards */}
      {cards.map((c, i) => (
        <g key={`p${i}`} transform={`translate(${c.x}, ${c.y})`}>
          <rect x={c.side === 'left' ? 0 : -176} y="-28" width="176" height="56" rx="16" fill="white" stroke={c.accent ? `url(#${G})` : '#15162A'} strokeOpacity={c.accent ? 0.45 : 0.14} strokeWidth="1.25" filter="url(#minchi-soft)" />
          <circle cx={c.side === 'left' ? 22 : -154} cy="0" r="5" fill={c.accent ? `url(#${G})` : '#15162A'} fillOpacity={c.accent ? 1 : 0.25} />
          <text x={c.side === 'left' ? 40 : -136} y="-2" fill="#2E3454" style={{ fontSize: '12.5px', fontWeight: 700, fontFamily: fontDisplay }}>{c.title}</text>
          <text x={c.side === 'left' ? 40 : -136} y="15" fill="#9BA1BA" style={{ fontSize: '7px', fontWeight: 600, letterSpacing: '0.12em', fontFamily: fontBody }}>{c.sub}</text>
        </g>
      ))}
    </svg>
  );
}

/* ============================================================
   BUSINESS CARD — homepage Minchi Business card
   Compact: three source rows converge on the Minchi hub,
   one organised report on the right.
   ============================================================ */
export function BusinessCardIllustration({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 320 150" className={className} fill="none" role="img" aria-label="Business information flowing through Minchi into organised reports">
      <Defs />

      {/* source rows */}
      {[0, 1, 2].map((i) => (
        <g key={i} transform={`translate(14, ${38 + i * 26})`}>
          <rect width="8" height="8" rx="4" fill={`url(#${G})`} opacity={i === 1 ? 1 : 0.4} />
          <rect x="16" width="56" height="4.5" rx="2.25" fill="#15162A" fillOpacity="0.25" />
          <rect x="16" y="9" width="36" height="3.5" rx="1.75" fill="#15162A" fillOpacity="0.1" />
        </g>
      ))}

      {/* converging rails + pulses */}
      <path d="M96 44 C 136 44, 146 75, 172 75" stroke="#15162A" strokeOpacity="0.1" strokeWidth="1.25" />
      <path d="M96 96 C 136 96, 146 75, 172 75" stroke="#15162A" strokeOpacity="0.1" strokeWidth="1.25" />
      <path d="M96 44 C 136 44, 146 75, 172 75" stroke={`url(#${G})`} strokeWidth="2" strokeLinecap="round" strokeDasharray="10 120" className="animate-flow-comet" />
      <path d="M96 96 C 136 96, 146 75, 172 75" stroke={`url(#${G})`} strokeWidth="2" strokeLinecap="round" strokeDasharray="10 120" className="animate-flow-comet" style={{ animationDelay: '1.4s' }} />

      {/* Minchi hub */}
      <circle cx="192" cy="75" r="26" fill={`url(#${G})`} opacity="0.08" className="animate-pulse-soft" />
      <circle cx="192" cy="75" r="20" fill="#15162A" filter="url(#minchi-soft)" />
      <image href="/Minchi_Logo.png" x="180" y="63" width="24" height="24" preserveAspectRatio="xMidYMid meet" />

      {/* connector to report */}
      <path d="M218 75 L252 75" stroke="#15162A" strokeOpacity="0.1" strokeWidth="1.25" />
      <path d="M218 75 L252 75" stroke={`url(#${G})`} strokeWidth="2" strokeLinecap="round" strokeDasharray="8 60" className="animate-flow-comet" style={{ animationDelay: '0.7s' }} />

      {/* organised report */}
      <g transform="translate(254, 49)"><g className="animate-float-slow">
        <rect width="56" height="52" rx="8" fill="white" stroke="#15162A" strokeOpacity="0.1" strokeWidth="1.25" filter="url(#minchi-soft)" />
        <rect x="10" y="10" width="5" height="32" rx="2.5" fill={`url(#${G})`} />
        <rect x="22" y="11" width="26" height="4" rx="2" fill="#15162A" fillOpacity="0.3" />
        <rect x="22" y="20" width="20" height="3.5" rx="1.75" fill="#15162A" fillOpacity="0.1" />
        <rect x="22" y="28" width="24" height="3.5" rx="1.75" fill="#15162A" fillOpacity="0.1" />
        <rect x="22" y="36" width="16" height="3.5" rx="1.75" fill="#15162A" fillOpacity="0.06" />
      </g></g>
    </svg>
  );
}

/* ============================================================
   APPS CARD — homepage Minchi Apps card
   Compact dashboard: KPIs, a line chart with one comet,
   and a quiet bar chart.
   ============================================================ */
export function AppsCardIllustration({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 320 150" className={className} fill="none" role="img" aria-label="Minchi Apps dashboard with sales and stock at a glance">
      <Defs />

      <g transform="translate(34, 16)"><g className="animate-float-slow">
        <rect width="252" height="112" rx="12" fill="white" stroke="#15162A" strokeOpacity="0.1" strokeWidth="1.25" filter="url(#minchi-soft)" />

        {/* top bar */}
        <circle cx="18" cy="16" r="3" fill="#15162A" fillOpacity="0.15" />
        <circle cx="30" cy="16" r="3" fill="#15162A" fillOpacity="0.15" />
        <circle cx="42" cy="16" r="3" fill="#15162A" fillOpacity="0.15" />
        <line x1="0" y1="30" x2="252" y2="30" stroke="#15162A" strokeOpacity="0.07" strokeWidth="1" />

        {/* KPIs */}
        <text x="16" y="56" fill="#15162A" style={{ fontSize: '16px', fontWeight: 700, fontFamily: fontDisplay }}>€12.4k</text>
        <rect x="76" y="44" width="34" height="14" rx="7" fill={`url(#${G})`} opacity="0.12" />
        <text x="93" y="54" textAnchor="middle" fill="#FF5C1A" style={{ fontSize: '8px', fontWeight: 700, fontFamily: fontBody }}>+8%</text>
        <text x="128" y="56" fill="#9BA1BA" style={{ fontSize: '9px', fontWeight: 500, fontFamily: fontBody }}>342 orders today</text>

        {/* line chart with comet */}
        <rect x="16" y="66" width="132" height="34" rx="8" fill="#15162A" fillOpacity="0.03" />
        <path d="M26 92 L44 82 L62 86 L80 74 L98 78 L116 70 L138 74" stroke="#15162A" strokeOpacity="0.12" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M26 92 L44 82 L62 86 L80 74 L98 78 L116 70 L138 74" stroke={`url(#${G})`} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" strokeDasharray="18 120" className="animate-flow-comet" />

        {/* bar chart */}
        {[14, 22, 18, 26, 20].map((h, i) => (
          <rect key={i} x={168 + i * 16} y={94 - h} width="9" height={h} rx="4.5" fill={i === 4 ? `url(#${G})` : '#15162A'} fillOpacity={i === 4 ? 1 : 0.1} />
        ))}
      </g></g>
    </svg>
  );
}

/* ============================================================
   NETWORK — Operate page
   Three quiet columns joined by converging hairlines with
   travelling pulses; the hub is a single navy card.
   ============================================================ */
export function NetworkIllustration({ className = '' }: { className?: string }) {
  const colLeft = [
    { y: 80, label: 'Business owners' },
    { y: 130, label: 'Directors' },
    { y: 180, label: 'Managers' },
    { y: 230, label: 'Employees' },
  ];
  const colRight = [
    { y: 80, label: 'Accountants' },
    { y: 130, label: 'Auditors' },
    { y: 180, label: 'Tax consultants' },
    { y: 230, label: 'HR consultants' },
    { y: 280, label: 'Lawyers' },
  ];

  const leftX = 40;
  const rightX = 540;
  const centreX = 270;
  const centreY = 165;

  const Node = ({ y, label, accent = false }: { y: number; label: string; accent?: boolean }) => (
    <g transform={`translate(0, ${y})`}>
      <rect width="160" height="32" rx="16" fill="white" stroke={accent ? `url(#${G})` : '#15162A'} strokeOpacity={accent ? 0.45 : 0.12} strokeWidth="1.25" filter="url(#minchi-soft)" />
      <circle cx="16" cy="16" r="5" fill={accent ? `url(#${G})` : '#15162A'} fillOpacity={accent ? 1 : 0.15} />
      <text x="32" y="20" fill="#2E3454" style={{ fontSize: '12px', fontWeight: 500, fontFamily: fontBody }}>{label}</text>
    </g>
  );

  return (
    <svg viewBox="0 0 700 360" className={className} fill="none" role="img" aria-label="Minchi Business connects staff and management with their professional network">
      <Defs />

      {/* left connectors + pulses */}
      {colLeft.map((n, i) => (
        <g key={`l${i}`}>
          <line x1={leftX + 160} y1={n.y + 16} x2={centreX} y2={centreY} stroke="#15162A" strokeOpacity="0.09" strokeWidth="1.25" />
          <line
            x1={leftX + 160} y1={n.y + 16} x2={centreX} y2={centreY}
            stroke={`url(#${G})`} strokeWidth="2.25" strokeLinecap="round"
            strokeDasharray="12 200" className="animate-flow-comet"
            style={{ animationDelay: `${i * 0.9}s` }}
          />
        </g>
      ))}
      {/* right connectors + pulses */}
      {colRight.map((n, i) => (
        <g key={`r${i}`}>
          <line x1={rightX} y1={n.y + 16} x2={centreX + 160} y2={centreY} stroke="#15162A" strokeOpacity="0.09" strokeWidth="1.25" />
          <line
            x1={rightX} y1={n.y + 16} x2={centreX + 160} y2={centreY}
            stroke={`url(#${G})`} strokeWidth="2.25" strokeLinecap="round"
            strokeDasharray="12 200" className="animate-flow-comet"
            style={{ animationDelay: `${0.4 + i * 0.7}s` }}
          />
        </g>
      ))}

      {/* left column */}
      <text x={leftX + 80} y="40" textAnchor="middle" fill="#9BA1BA" style={{ fontSize: '10px', fontWeight: 600, letterSpacing: '0.18em', fontFamily: fontBody }}>STAFF &amp; MANAGEMENT</text>
      {colLeft.map((n, i) => (
        <g key={i} transform={`translate(${leftX}, 0)`}>
          <Node y={n.y} label={n.label} />
        </g>
      ))}

      {/* centre hub */}
      <g transform={`translate(${centreX}, ${centreY - 40})`}>
        <circle cx="80" cy="40" r="72" fill={`url(#${G})`} opacity="0.07" />
        <rect width="160" height="80" rx="20" fill="#15162A" filter="url(#minchi-soft)" />
        <image href="/Minchi_Logo.png" x="18" y="18" width="36" height="36" preserveAspectRatio="xMidYMid meet" />
        <text x="70" y="38" fill="white" style={{ fontSize: '13px', fontWeight: 700, fontFamily: fontDisplay }}>MINCHI</text>
        <text x="70" y="54" fill="#9BA1BA" style={{ fontSize: '8px', fontWeight: 500, letterSpacing: '0.2em', fontFamily: fontBody }}>BUSINESS</text>
      </g>

      {/* right column */}
      <text x={rightX + 80} y="40" textAnchor="middle" fill="#9BA1BA" style={{ fontSize: '10px', fontWeight: 600, letterSpacing: '0.18em', fontFamily: fontBody }}>PROFESSIONALS</text>
      {colRight.map((n, i) => (
        <g key={`rc${i}`} transform={`translate(${rightX}, 0)`}>
          <Node y={n.y} label={n.label} accent />
        </g>
      ))}

      {/* supporting tools note — Business sits beneath as the toolset */}
      <g transform={`translate(${centreX - 10}, 296)`}>
        <rect width="180" height="40" rx="20" fill="white" stroke="#15162A" strokeOpacity="0.12" strokeWidth="1.25" filter="url(#minchi-soft)" />
        <circle cx="20" cy="20" r="5" fill="#15162A" fillOpacity="0.2" />
        <text x="34" y="24.5" fill="#4A5079" style={{ fontSize: '11px', fontWeight: 600, fontFamily: fontBody }}>Minchi Apps</text>
        <text x="34" y="34" fill="#9BA1BA" style={{ fontSize: '8px', fontWeight: 500, letterSpacing: '0.12em', fontFamily: fontBody }}>SUPPORTING TOOLS</text>
      </g>
      <line x1={centreX + 80} y1={centreY + 42} x2={centreX + 80} y2={294} stroke="#15162A" strokeOpacity="0.09" strokeWidth="1.25" strokeDasharray="3 4" />
    </svg>
  );
}

/* ============================================================
   BUSINESS ECOSYSTEM WORKFLOW — Business page hero
   Left-to-right flow: business users upload data (physical
   documents + connected apps) → Minchi staff process →
   owners/decision makers analyse data and use AI chat.
   ============================================================ */
export function BusinessEcosystemWorkflow({ className = '' }: { className?: string }) {
  const hubCx = 360;
  const hubCy = 180;

  return (
    <svg viewBox="0 0 720 420" className={className} fill="none" role="img" aria-label="Business data flows from users through Minchi processing to owners who analyse and use AI chat">
      <Defs />

      {/* ---- LEFT: Business users upload ---- */}
      <text x="100" y="30" textAnchor="middle" fill="#9BA1BA" style={{ fontSize: '10px', fontWeight: 600, letterSpacing: '0.18em', fontFamily: fontBody }}>BUSINESS USERS</text>

      {/* physical documents node */}
      <g transform="translate(30, 58)">
        <rect width="140" height="44" rx="14" fill="white" stroke="#15162A" strokeOpacity="0.12" strokeWidth="1.25" filter="url(#minchi-soft)" />
        {/* document icon */}
        <g transform="translate(14, 12)">
          <rect width="18" height="20" rx="2.5" fill="none" stroke="#15162A" strokeOpacity="0.3" strokeWidth="1.25" />
          <line x1="4" y1="6" x2="14" y2="6" stroke="#15162A" strokeOpacity="0.2" strokeWidth="1" />
          <line x1="4" y1="10" x2="14" y2="10" stroke="#15162A" strokeOpacity="0.2" strokeWidth="1" />
          <line x1="4" y1="14" x2="10" y2="14" stroke="#15162A" strokeOpacity="0.2" strokeWidth="1" />
        </g>
        <text x="42" y="20" fill="#2E3454" style={{ fontSize: '11px', fontWeight: 600, fontFamily: fontBody }}>Physical records</text>
        <text x="42" y="34" fill="#9BA1BA" style={{ fontSize: '7px', fontWeight: 500, letterSpacing: '0.06em', fontFamily: fontBody }}>INVOICES · RECEIPTS · BILLS</text>
      </g>

      {/* connected apps node */}
      <g transform="translate(30, 132)">
        <rect width="140" height="44" rx="14" fill="white" stroke={`url(#${G})`} strokeOpacity="0.4" strokeWidth="1.25" filter="url(#minchi-soft)" />
        {/* app grid icon */}
        <g transform="translate(14, 12)">
          <rect width="7" height="7" rx="2" fill={`url(#${G})`} />
          <rect x="11" width="7" height="7" rx="2" fill="#15162A" fillOpacity="0.15" />
          <rect y="11" width="7" height="7" rx="2" fill="#15162A" fillOpacity="0.15" />
          <rect x="11" y="11" width="7" height="7" rx="2" fill={`url(#${G})`} opacity="0.5" />
        </g>
        <text x="42" y="20" fill="#2E3454" style={{ fontSize: '11px', fontWeight: 600, fontFamily: fontBody }}>Connected apps</text>
        <text x="42" y="34" fill="#9BA1BA" style={{ fontSize: '7px', fontWeight: 500, letterSpacing: '0.06em', fontFamily: fontBody }}>POS · SALES · STOCK</text>
      </g>

      {/* upload label */}
      <g transform="translate(55, 206)">
        <rect width="90" height="28" rx="14" fill="#15162A" fillOpacity="0.04" />
        <text x="45" y="18" textAnchor="middle" fill="#6B7299" style={{ fontSize: '9px', fontWeight: 600, letterSpacing: '0.12em', fontFamily: fontBody }}>UPLOAD DATA</text>
      </g>

      {/* ---- arrows: left → center ---- */}
      {[86, 156].map((y, i) => (
        <g key={`la${i}`}>
          <path d={`M170 ${y} C 240 ${y}, 280 ${hubCy}, ${hubCx - 90} ${hubCy}`} stroke="#15162A" strokeOpacity="0.1" strokeWidth="1.25" fill="none" />
          <path d={`M170 ${y} C 240 ${y}, 280 ${hubCy}, ${hubCx - 90} ${hubCy}`} stroke={`url(#${G})`} strokeWidth="2" strokeLinecap="round" strokeDasharray="12 220" className="animate-flow-comet" style={{ animationDelay: `${i * 1.1}s` }} fill="none" />
        </g>
      ))}

      {/* ---- CENTER: Minchi Business hub (staff processing) ---- */}
      <circle cx={hubCx} cy={hubCy} r="78" fill={`url(#${G})`} opacity="0.06" className="animate-pulse-soft" />
      <circle cx={hubCx} cy={hubCy} r="62" fill="#15162A" filter="url(#minchi-soft)" />
      <circle cx={hubCx} cy={hubCy} r="70" fill="none" stroke={`url(#${G})`} strokeWidth="1.25" opacity="0.4" />
      <image href="/Minchi_Logo.png" x={hubCx - 24} y={hubCy - 30} width="36" height="36" preserveAspectRatio="xMidYMid meet" />
      <text x={hubCx} y={hubCy + 22} textAnchor="middle" fill="white" style={{ fontSize: '11px', fontWeight: 700, fontFamily: fontDisplay }}>MINCHI</text>
      <text x={hubCx} y={hubCy + 36} textAnchor="middle" fill="#9BA1BA" style={{ fontSize: '7px', fontWeight: 500, letterSpacing: '0.18em', fontFamily: fontBody }}>BUSINESS</text>

      {/* processing label below hub */}
      <g transform={`translate(${hubCx - 65}, ${hubCy + 92})`}>
        <rect width="130" height="30" rx="15" fill="white" stroke="#15162A" strokeOpacity="0.1" strokeWidth="1.25" filter="url(#minchi-soft)" />
        <circle cx="16" cy="15" r="4" fill={`url(#${G})`} />
        <text x="28" y="19" fill="#4A5079" style={{ fontSize: '9.5px', fontWeight: 600, fontFamily: fontBody }}>Staff processing</text>
      </g>

      {/* ---- arrows: center → right ---- */}
      <path d={`M${hubCx + 70} ${hubCy - 24} C 440 ${hubCy - 48}, 500 ${hubCy - 48}, 560 ${hubCy - 24}`} stroke="#15162A" strokeOpacity="0.1" strokeWidth="1.25" fill="none" />
      <path d={`M${hubCx + 70} ${hubCy - 24} C 440 ${hubCy - 48}, 500 ${hubCy - 48}, 560 ${hubCy - 24}`} stroke={`url(#${G})`} strokeWidth="2" strokeLinecap="round" strokeDasharray="12 220" className="animate-flow-comet" style={{ animationDelay: '0.6s' }} fill="none" />

      <path d={`M${hubCx + 70} ${hubCy + 24} C 440 ${hubCy + 48}, 500 ${hubCy + 48}, 560 ${hubCy + 24}`} stroke="#15162A" strokeOpacity="0.1" strokeWidth="1.25" fill="none" />
      <path d={`M${hubCx + 70} ${hubCy + 24} C 440 ${hubCy + 48}, 500 ${hubCy + 48}, 560 ${hubCy + 24}`} stroke={`url(#${G})`} strokeWidth="2" strokeLinecap="round" strokeDasharray="12 220" className="animate-flow-comet" style={{ animationDelay: '1.8s' }} fill="none" />

      {/* ---- RIGHT: Owners & decision makers ---- */}
      <text x="620" y="30" textAnchor="middle" fill="#9BA1BA" style={{ fontSize: '9px', fontWeight: 600, letterSpacing: '0.14em', fontFamily: fontBody }}>OWNERS &amp; DECISION MAKERS</text>

      {/* analyse / charts node */}
      <g transform="translate(560, 58)">
        <rect width="140" height="56" rx="14" fill="white" stroke="#15162A" strokeOpacity="0.12" strokeWidth="1.25" filter="url(#minchi-soft)" />
        {/* mini chart */}
        <rect x="12" y="12" width="58" height="32" rx="6" fill="#15162A" fillOpacity="0.03" />
        <path d="M18 38 L28 30 L38 34 L48 22 L58 28 L66 18" stroke={`url(#${G})`} strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
        <text x="78" y="24" fill="#2E3454" style={{ fontSize: '11px', fontWeight: 600, fontFamily: fontBody }}>Analyse data</text>
        <text x="78" y="38" fill="#9BA1BA" style={{ fontSize: '7px', fontWeight: 500, letterSpacing: '0.06em', fontFamily: fontBody }}>REPORTS · DASHBOARDS</text>
      </g>

      {/* AI chat node */}
      <g transform="translate(560, 150)">
        <rect width="140" height="56" rx="14" fill="white" stroke={`url(#${G})`} strokeOpacity="0.4" strokeWidth="1.25" filter="url(#minchi-soft)" />
        {/* chat bubble icon */}
        <g transform="translate(12, 12)">
          <rect width="34" height="26" rx="8" fill={`url(#${G})`} opacity="0.1" />
          <circle cx="10" cy="13" r="2.5" fill={`url(#${G})`} />
          <circle cx="18" cy="13" r="2.5" fill={`url(#${G})`} opacity="0.6" />
          <circle cx="26" cy="13" r="2.5" fill={`url(#${G})`} opacity="0.3" />
        </g>
        <text x="54" y="24" fill="#2E3454" style={{ fontSize: '11px', fontWeight: 600, fontFamily: fontBody }}>AI chat</text>
        <text x="54" y="38" fill="#9BA1BA" style={{ fontSize: '7px', fontWeight: 500, letterSpacing: '0.06em', fontFamily: fontBody }}>ASK · DECIDE · ACT</text>
      </g>

      {/* decide label */}
      <g transform="translate(575, 236)">
        <rect width="110" height="28" rx="14" fill="#15162A" fillOpacity="0.04" />
        <text x="55" y="18" textAnchor="middle" fill="#6B7299" style={{ fontSize: '9px', fontWeight: 600, letterSpacing: '0.12em', fontFamily: fontBody }}>ANALYSE &amp; DECIDE</text>
      </g>
    </svg>
  );
}

/* ============================================================
   DEVICE MOCKUP — Business + Home
   A light, line-drawn laptop with a calm dashboard,
   tablet and phone tucked behind. One animated chart line.
   ============================================================ */
export function DeviceMockup({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 580 400" className={className} fill="none" role="img" aria-label="Minchi Business application shown on laptop, tablet, and mobile">
      <Defs />

      {/* laptop */}
      <g transform="translate(20, 50)">
        <rect width="400" height="260" rx="14" fill="white" stroke="#15162A" strokeOpacity="0.12" strokeWidth="1.25" filter="url(#minchi-soft)" />

        {/* top bar */}
        <circle cx="22" cy="20" r="3.5" fill="#15162A" fillOpacity="0.15" />
        <circle cx="34" cy="20" r="3.5" fill="#15162A" fillOpacity="0.15" />
        <circle cx="46" cy="20" r="3.5" fill="#15162A" fillOpacity="0.15" />
        <line x1="0" y1="38" x2="400" y2="38" stroke="#15162A" strokeOpacity="0.07" strokeWidth="1" />

        {/* sidebar — quiet text list, no dark block */}
        {['Sales', 'Stock', 'Bills', 'Staff', 'Assets'].map((label, i) => (
          <g key={label}>
            {i === 0 && <rect x="8" y="48" width="64" height="20" rx="10" fill="#15162A" fillOpacity="0.05" />}
            <circle cx="20" cy={58 + i * 30} r="2.5" fill={i === 0 ? `url(#${G})` : '#15162A'} fillOpacity={i === 0 ? 1 : 0.2} />
            <text x="30" y={61 + i * 30} fill={i === 0 ? '#15162A' : '#9BA1BA'} style={{ fontSize: '8px', fontWeight: i === 0 ? 600 : 500, fontFamily: fontBody }}>{label}</text>
          </g>
        ))}

        {/* KPI cards */}
        <g>
          <rect x="88" y="50" width="140" height="54" rx="10" fill="white" stroke="#15162A" strokeOpacity="0.09" strokeWidth="1" />
          <rect x="100" y="62" width="46" height="4" rx="2" fill="#15162A" fillOpacity="0.15" />
          <text x="100" y="90" fill="#15162A" style={{ fontSize: '17px', fontWeight: 700, fontFamily: fontDisplay }}>€12.4k</text>
          <rect x="158" y="76" width="52" height="15" rx="7.5" fill={`url(#${G})`} opacity="0.12" />
          <text x="184" y="87" textAnchor="middle" fill="#FF5C1A" style={{ fontSize: '8px', fontWeight: 700, fontFamily: fontBody }}>+8%</text>
        </g>
        <g>
          <rect x="238" y="50" width="146" height="54" rx="10" fill="white" stroke="#15162A" strokeOpacity="0.09" strokeWidth="1" />
          <rect x="250" y="62" width="50" height="4" rx="2" fill="#15162A" fillOpacity="0.15" />
          <text x="250" y="90" fill="#15162A" style={{ fontSize: '17px', fontWeight: 700, fontFamily: fontDisplay }}>342</text>
          <text x="290" y="90" fill="#9BA1BA" style={{ fontSize: '7px', fontWeight: 500, fontFamily: fontBody }}>orders today</text>
        </g>

        {/* area chart with travelling pulse */}
        <g>
          <rect x="88" y="114" width="140" height="92" rx="10" fill="white" stroke="#15162A" strokeOpacity="0.09" strokeWidth="1" />
          <path d="M100 188 L120 170 L140 178 L160 152 L180 160 L200 138 L218 146 L218 196 L100 196 Z" fill={`url(#${G})`} opacity="0.06" />
          <path d="M100 188 L120 170 L140 178 L160 152 L180 160 L200 138 L218 146" stroke="#15162A" strokeOpacity="0.12" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          <path
            d="M100 188 L120 170 L140 178 L160 152 L180 160 L200 138 L218 146"
            stroke={`url(#${G})`}
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeDasharray="26 240"
            className="animate-flow-comet"
          />
        </g>

        {/* bar chart — quiet bars, one accent */}
        <g>
          <rect x="238" y="114" width="146" height="92" rx="10" fill="white" stroke="#15162A" strokeOpacity="0.09" strokeWidth="1" />
          {[34, 52, 44, 66, 58, 76].map((h, i) => (
            <rect key={i} x={252 + i * 21} y={198 - h} width="12" height={h} rx="6" fill={i === 5 ? `url(#${G})` : '#15162A'} fillOpacity={i === 5 ? 1 : 0.1} />
          ))}
        </g>

        {/* list rows */}
        <g>
          <rect x="88" y="216" width="296" height="30" rx="10" fill="white" stroke="#15162A" strokeOpacity="0.09" strokeWidth="1" />
          <circle cx="104" cy="231" r="5" fill={`url(#${G})`} opacity="0.8" />
          <rect x="118" y="227" width="90" height="4" rx="2" fill="#15162A" fillOpacity="0.18" />
          <rect x="330" y="227" width="40" height="4" rx="2" fill="#15162A" fillOpacity="0.08" />
        </g>
      </g>

      {/* laptop base */}
      <rect x="4" y="312" width="432" height="8" rx="4" fill="#15162A" fillOpacity="0.08" />

      {/* tablet — tucked behind, gentle drift */}
      <g transform="translate(408, 168)"><g className="animate-float-slow">
        <rect width="112" height="150" rx="12" fill="#15162A" filter="url(#minchi-soft)" />
        <rect x="6" y="6" width="100" height="138" rx="8" fill="white" />
        <rect x="16" y="18" width="56" height="5" rx="2.5" fill={`url(#${G})`} />
        <rect x="16" y="30" width="36" height="4" rx="2" fill="#15162A" fillOpacity="0.12" />
        <path d="M20 76 L30 62 L40 70 L50 52 L60 60 L70 46 L80 54 L90 60" stroke={`url(#${G})`} strokeWidth="1.75" fill="none" strokeLinecap="round" strokeLinejoin="round" />
        {[0, 1, 2].map((i) => (
          <g key={i}>
            <rect x="16" y={94 + i * 17} width="80" height="11" rx="5.5" fill="#15162A" fillOpacity="0.05" />
            <rect x="22" y={98 + i * 17} width={48 - i * 12} height="3" rx="1.5" fill="#15162A" fillOpacity="0.12" />
          </g>
        ))}
      </g></g>

      {/* phone — smallest, slowest */}
      <g transform="translate(492, 252)"><g className="animate-float-slow" style={{ animationDelay: '1.4s' }}>
        <rect width="66" height="120" rx="12" fill="#15162A" filter="url(#minchi-soft)" />
        <rect x="5" y="5" width="56" height="110" rx="8" fill="white" />
        <rect x="12" y="14" width="34" height="4" rx="2" fill={`url(#${G})`} />
        <rect x="12" y="24" width="22" height="3" rx="1.5" fill="#15162A" fillOpacity="0.12" />
        <rect x="12" y="34" width="42" height="24" rx="6" fill={`url(#${G})`} opacity="0.08" />
        <path d="M17 54 L25 44 L33 49 L41 40 L49 46" stroke={`url(#${G})`} strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
        {[0, 1].map((i) => (
          <g key={i}>
            <rect x="12" y={66 + i * 16} width="42" height="11" rx="5.5" fill="#15162A" fillOpacity="0.05" />
            <rect x="17" y={70 + i * 16} width={28 - i * 8} height="3" rx="1.5" fill="#15162A" fillOpacity="0.12" />
          </g>
        ))}
        <rect x="12" y="98" width="42" height="12" rx="6" fill="#15162A" />
        <rect x="20" y="103" width="26" height="2.5" rx="1.25" fill={`url(#${G})`} />
      </g></g>
    </svg>
  );
}

/* ============================================================
   PROFESSIONALS — hero
   Three professional nodes joining hands with the Minchi hub
   through converging arcs, with travelling light pulses.
   ============================================================ */
export function ProfessionalsIllustration({ className = '' }: { className?: string }) {
  const pros = [
    { x: 70, y: 60, label: 'Accountants' },
    { x: 320, y: 30, label: 'Auditors' },
    { x: 570, y: 60, label: 'Tax consultants' },
  ];
  const cx = 320;
  const cy = 230;

  return (
    <svg viewBox="0 0 640 370" className={className} fill="none" role="img" aria-label="Professionals connecting with the Minchi platform">
      <Defs />

      {/* halo + rings around hub */}
      <circle cx={cx} cy={cy} r="72" fill={`url(#${G})`} opacity="0.07" className="animate-pulse-soft" />
      <circle cx={cx} cy={cy} r="140" stroke="#15162A" strokeOpacity="0.05" strokeWidth="1" />

      {/* arcs from professionals to hub */}
      {pros.map((p, i) => (
        <g key={`arc${i}`}>
          <path
            d={`M ${p.x + 70} ${p.y + 18} C ${p.x + 140} ${p.y + 90}, ${cx - 120} ${cy - 60}, ${cx - 62} ${cy - 12}`}
            stroke="#15162A"
            strokeOpacity="0.1"
            strokeWidth="1.25"
          />
          <path
            d={`M ${p.x + 70} ${p.y + 18} C ${p.x + 140} ${p.y + 90}, ${cx - 120} ${cy - 60}, ${cx - 62} ${cy - 12}`}
            stroke={`url(#${G})`}
            strokeWidth="2.25"
            strokeLinecap="round"
            strokeDasharray="12 260"
            className="animate-flow-comet"
            style={{ animationDelay: `${i * 1.2}s` }}
          />
        </g>
      ))}

      {/* professional nodes */}
      {pros.map((p, i) => (
        <g key={i} transform={`translate(${p.x}, ${p.y})`}>
          <rect width="140" height="36" rx="18" fill="white" stroke={`url(#${G})`} strokeOpacity="0.4" strokeWidth="1.25" filter="url(#minchi-soft)" />
          <circle cx="18" cy="18" r="5" fill={`url(#${G})`} />
          <text x="32" y="22.5" fill="#2E3454" style={{ fontSize: '12px', fontWeight: 500, fontFamily: fontBody }}>{p.label}</text>
        </g>
      ))}

      {/* hub */}
      <circle cx={cx} cy={cy} r="52" fill="#15162A" filter="url(#minchi-soft)" />
      <circle cx={cx} cy={cy} r="60" fill="none" stroke={`url(#${G})`} strokeWidth="1.25" opacity="0.5" />
      <image href="/Minchi_Logo.png" x={cx - 23} y={cy - 23} width="46" height="46" preserveAspectRatio="xMidYMid meet" />

      {/* caption chip */}
      <g transform={`translate(${cx - 84}, ${cy + 76})`}><g className="animate-float-slow">
        <rect width="168" height="32" rx="16" fill="white" stroke="#15162A" strokeOpacity="0.1" strokeWidth="1.25" filter="url(#minchi-soft)" />
        <circle cx="16" cy="16" r="4" fill={`url(#${G})`} />
        <text x="28" y="20" fill="#4A5079" style={{ fontSize: '10.5px', fontWeight: 600, letterSpacing: '0.08em', fontFamily: fontBody }}>PARTNER WITH MINCHI</text>
      </g></g>
    </svg>
  );
}

/* ============================================================
   PRO WORKFLOW — Pro page hero
   Left-to-right flow: Professional connects to Minchi
   Business → accesses processed, organised data → delivers
   professional services (reports, audit, advisory).
   ============================================================ */
export function ProWorkflowIllustration({ className = '' }: { className?: string }) {
  const hubCx = 360;
  const hubCy = 170;

  return (
    <svg viewBox="0 0 720 400" className={className} fill="none" role="img" aria-label="Professionals connect to Minchi Business, leverage processed data, and deliver professional services">
      <Defs />

      {/* ---- LEFT: Professional ---- */}
      <text x="100" y="30" textAnchor="middle" fill="#9BA1BA" style={{ fontSize: '10px', fontWeight: 600, letterSpacing: '0.18em', fontFamily: fontBody }}>PROFESSIONAL</text>

      <g transform="translate(30, 58)">
        <rect width="140" height="44" rx="14" fill="white" stroke={`url(#${G})`} strokeOpacity="0.4" strokeWidth="1.25" filter="url(#minchi-soft)" />
        {/* person icon */}
        <g transform="translate(14, 10)">
          <circle cx="10" cy="7" r="5" fill={`url(#${G})`} />
          <path d="M2 22 a8 8 0 0 1 16 0" fill={`url(#${G})`} opacity="0.5" />
        </g>
        <text x="42" y="20" fill="#2E3454" style={{ fontSize: '11px', fontWeight: 600, fontFamily: fontBody }}>Accountant</text>
        <text x="42" y="34" fill="#9BA1BA" style={{ fontSize: '7px', fontWeight: 500, letterSpacing: '0.06em', fontFamily: fontBody }}>AUDITOR · ADVISOR</text>
      </g>

      <g transform="translate(55, 130)">
        <rect width="90" height="28" rx="14" fill="#15162A" fillOpacity="0.04" />
        <text x="45" y="18" textAnchor="middle" fill="#6B7299" style={{ fontSize: '9px', fontWeight: 600, letterSpacing: '0.12em', fontFamily: fontBody }}>CONNECT</text>
      </g>

      {/* arrow: left → center */}
      <path d={`M170 86 C 240 86, 280 ${hubCy}, ${hubCx - 80} ${hubCy}`} stroke="#15162A" strokeOpacity="0.1" strokeWidth="1.25" fill="none" />
      <path d={`M170 86 C 240 86, 280 ${hubCy}, ${hubCx - 80} ${hubCy}`} stroke={`url(#${G})`} strokeWidth="2" strokeLinecap="round" strokeDasharray="12 220" className="animate-flow-comet" fill="none" />

      {/* ---- CENTER: Minchi Business (processed data) ---- */}
      <circle cx={hubCx} cy={hubCy} r="74" fill={`url(#${G})`} opacity="0.06" className="animate-pulse-soft" />
      <circle cx={hubCx} cy={hubCy} r="58" fill="#15162A" filter="url(#minchi-soft)" />
      <circle cx={hubCx} cy={hubCy} r="66" fill="none" stroke={`url(#${G})`} strokeWidth="1.25" opacity="0.4" />
      <image href="/Minchi_Logo.png" x={hubCx - 22} y={hubCy - 28} width="32" height="32" preserveAspectRatio="xMidYMid meet" />
      <text x={hubCx} y={hubCy + 18} textAnchor="middle" fill="white" style={{ fontSize: '10px', fontWeight: 700, fontFamily: fontDisplay }}>MINCHI</text>
      <text x={hubCx} y={hubCy + 30} textAnchor="middle" fill="#9BA1BA" style={{ fontSize: '6.5px', fontWeight: 500, letterSpacing: '0.18em', fontFamily: fontBody }}>BUSINESS</text>

      {/* processed data chips below hub */}
      <g transform={`translate(${hubCx - 72}, ${hubCy + 76})`}>
        <rect width="144" height="30" rx="15" fill="white" stroke="#15162A" strokeOpacity="0.1" strokeWidth="1.25" filter="url(#minchi-soft)" />
        <circle cx="16" cy="15" r="4" fill={`url(#${G})`} />
        <text x="28" y="19" fill="#4A5079" style={{ fontSize: '9.5px', fontWeight: 600, fontFamily: fontBody }}>Processed data</text>
      </g>

      {/* arrow: center → right */}
      <path d={`M${hubCx + 66} ${hubCy} C 440 ${hubCy}, 500 130, 560 130`} stroke="#15162A" strokeOpacity="0.1" strokeWidth="1.25" fill="none" />
      <path d={`M${hubCx + 66} ${hubCy} C 440 ${hubCy}, 500 130, 560 130`} stroke={`url(#${G})`} strokeWidth="2" strokeLinecap="round" strokeDasharray="12 220" className="animate-flow-comet" style={{ animationDelay: '1s' }} fill="none" />

      {/* ---- RIGHT: Professional services output ---- */}
      <text x="620" y="30" textAnchor="middle" fill="#9BA1BA" style={{ fontSize: '9px', fontWeight: 600, letterSpacing: '0.14em', fontFamily: fontBody }}>DELIVER SERVICES</text>

      {/* reports / audit node */}
      <g transform="translate(560, 58)">
        <rect width="140" height="44" rx="14" fill="white" stroke="#15162A" strokeOpacity="0.12" strokeWidth="1.25" filter="url(#minchi-soft)" />
        {/* report icon */}
        <g transform="translate(14, 10)">
          <rect width="18" height="22" rx="2.5" fill="none" stroke="#15162A" strokeOpacity="0.3" strokeWidth="1.25" />
          <rect x="4" y="6" width="10" height="2" rx="1" fill={`url(#${G})`} />
          <rect x="4" y="10" width="10" height="2" rx="1" fill="#15162A" fillOpacity="0.15" />
          <rect x="4" y="14" width="7" height="2" rx="1" fill="#15162A" fillOpacity="0.15" />
        </g>
        <text x="42" y="20" fill="#2E3454" style={{ fontSize: '11px', fontWeight: 600, fontFamily: fontBody }}>Reports &amp; audit</text>
        <text x="42" y="34" fill="#9BA1BA" style={{ fontSize: '7px', fontWeight: 500, letterSpacing: '0.06em', fontFamily: fontBody }}>FILINGS · COMPLIANCE</text>
      </g>

      {/* advisory node */}
      <g transform="translate(560, 134)">
        <rect width="140" height="44" rx="14" fill="white" stroke={`url(#${G})`} strokeOpacity="0.4" strokeWidth="1.25" filter="url(#minchi-soft)" />
        {/* advisory icon — lightbulb */}
        <g transform="translate(14, 10)">
          <circle cx="9" cy="9" r="7" fill={`url(#${G})`} opacity="0.15" />
          <circle cx="9" cy="9" r="7" fill="none" stroke={`url(#${G})`} strokeWidth="1.25" />
          <rect x="6" y="16" width="6" height="3" rx="1.5" fill="#15162A" fillOpacity="0.2" />
        </g>
        <text x="42" y="20" fill="#2E3454" style={{ fontSize: '11px', fontWeight: 600, fontFamily: fontBody }}>Advisory</text>
        <text x="42" y="34" fill="#9BA1BA" style={{ fontSize: '7px', fontWeight: 500, letterSpacing: '0.06em', fontFamily: fontBody }}>STRATEGY · PLANNING</text>
      </g>

      {/* leverage label */}
      <g transform="translate(565, 220)">
        <rect width="130" height="28" rx="14" fill="#15162A" fillOpacity="0.04" />
        <text x="65" y="18" textAnchor="middle" fill="#6B7299" style={{ fontSize: '9px', fontWeight: 600, letterSpacing: '0.12em', fontFamily: fontBody }}>LEVERAGE &amp; DELIVER</text>
      </g>
    </svg>
  );
}

/* ============================================================
   ABOUT — people and platform
   Four quiet person nodes on one orbit ring, slow orbiting
   dot, hub at centre.
   ============================================================ */
export function AboutIllustration({ className = '' }: { className?: string }) {
  const people = [
    { x: 90, y: 90 },
    { x: 410, y: 90 },
    { x: 90, y: 270 },
    { x: 410, y: 270 },
  ];
  const cx = 250;
  const cy = 180;

  return (
    <svg viewBox="0 0 500 360" className={className} fill="none" role="img" aria-label="People, business information, and technology working together through Minchi">
      <Defs />

      {/* halo + orbit ring */}
      <circle cx={cx} cy={cy} r="66" fill={`url(#${G})`} opacity="0.07" className="animate-pulse-soft" />
      <circle cx={cx} cy={cy} r="166" stroke="#15162A" strokeOpacity="0.06" strokeWidth="1" />
      <circle cx={cx} cy={cy} r="130" stroke="#15162A" strokeOpacity="0.04" strokeWidth="1" />

      {/* slow orbiting comet */}
      <g style={{ transformOrigin: `${cx}px ${cy}px` }} className="animate-spin-slower">
        <path d={describeArc(cx, cy, 166, -40, 40)} stroke={`url(#${G})`} strokeWidth="2" strokeLinecap="round" opacity="0.5" />
      </g>

      {/* hairlines to people */}
      {people.map((p, i) => (
        <line key={i} x1={p.x} y1={p.y} x2={cx} y2={cy} stroke="#15162A" strokeOpacity="0.07" strokeWidth="1" />
      ))}

      {/* person nodes */}
      {people.map((p, i) => (
        <g key={i} transform={`translate(${p.x}, ${p.y})`}>
          <circle r="30" fill="white" stroke="#15162A" strokeOpacity="0.1" strokeWidth="1.25" filter="url(#minchi-soft)" />
          <circle r="8" cy="-5" fill="#15162A" fillOpacity="0.14" />
          <path d="M-12 14 a12 12 0 0 1 24 0" fill="#15162A" fillOpacity="0.14" />
        </g>
      ))}

      {/* centre hub */}
      <circle cx={cx} cy={cy} r="46" fill="white" stroke="#15162A" strokeOpacity="0.08" strokeWidth="1.25" filter="url(#minchi-soft)" />
      <circle cx={cx} cy={cy} r="54" fill="none" stroke={`url(#${G})`} strokeWidth="1.25" opacity="0.45" />
      <image href="/Minchi_Logo.png" x={cx - 24} y={cy - 24} width="48" height="48" preserveAspectRatio="xMidYMid meet" />

      {/* floating data chip */}
      <g transform="translate(168, 18)"><g className="animate-float-slow">
        <rect width="72" height="30" rx="15" fill="white" stroke="#15162A" strokeOpacity="0.1" strokeWidth="1.25" filter="url(#minchi-soft)" />
        <circle cx="16" cy="15" r="4" fill={`url(#${G})`} />
        <rect x="28" y="13" width="34" height="4" rx="2" fill="#15162A" fillOpacity="0.2" />
      </g></g>
      <g transform="translate(262, 302)"><g className="animate-float-slow" style={{ animationDelay: '1.2s' }}>
        <rect width="72" height="30" rx="15" fill="white" stroke="#15162A" strokeOpacity="0.1" strokeWidth="1.25" filter="url(#minchi-soft)" />
        <circle cx="16" cy="15" r="4" fill="#15162A" fillOpacity="0.2" />
        <rect x="28" y="13" width="34" height="4" rx="2" fill="#15162A" fillOpacity="0.2" />
      </g></g>
    </svg>
  );
}

/* ============================================================
   AI CARD — homepage Minchi AI card
   Compact: a chat bubble with a spark, a data bar and a
   trending line converging — AI analysing business data.
   ============================================================ */
export function AICardIllustration({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 320 150" className={className} fill="none" role="img" aria-label="Minchi AI analysing business data through natural-language chat">
      <Defs />

      {/* data bars on the left (source data) */}
      <g transform="translate(14, 48)">
        {[22, 34, 28, 40, 32].map((h, i) => (
          <rect key={i} x={i * 12} y={48 - h} width="8" height={h} rx="3" fill="#15162A" fillOpacity={i === 3 ? 0.25 : 0.1} />
        ))}
      </g>

      {/* converging rail + pulse to hub */}
      <path d="M84 72 C 120 72, 140 75, 168 75" stroke="#15162A" strokeOpacity="0.1" strokeWidth="1.25" />
      <path d="M84 72 C 120 72, 140 75, 168 75" stroke={`url(#${G})`} strokeWidth="2" strokeLinecap="round" strokeDasharray="10 120" className="animate-flow-comet" />

      {/* Minchi AI hub */}
      <circle cx="188" cy="75" r="26" fill={`url(#${G})`} opacity="0.08" className="animate-pulse-soft" />
      <circle cx="188" cy="75" r="20" fill="#15162A" filter="url(#minchi-soft)" />
      {/* small spark icon in hub */}
      <path d="M188 67 L190 73 L196 75 L190 77 L188 83 L186 77 L180 75 L186 73 Z" fill={`url(#${G})`} />

      {/* connector to chat */}
      <path d="M214 75 L244 75" stroke="#15162A" strokeOpacity="0.1" strokeWidth="1.25" />
      <path d="M214 75 L244 75" stroke={`url(#${G})`} strokeWidth="2" strokeLinecap="round" strokeDasharray="8 60" className="animate-flow-comet" style={{ animationDelay: '0.7s' }} />

      {/* AI chat bubble */}
      <g transform="translate(246, 42)"><g className="animate-float-slow">
        <rect width="64" height="66" rx="12" fill="white" stroke="#15162A" strokeOpacity="0.1" strokeWidth="1.25" filter="url(#minchi-soft)" />
        {/* chat header */}
        <rect x="8" y="8" width="20" height="4" rx="2" fill={`url(#${G})`} />
        <circle cx="54" cy="10" r="2.5" fill={`url(#${G})`} />
        {/* message dots */}
        <circle cx="16" cy="26" r="3" fill={`url(#${G})`} />
        <circle cx="26" cy="26" r="3" fill={`url(#${G})`} opacity="0.6" />
        <circle cx="36" cy="26" r="3" fill={`url(#${G})`} opacity="0.3" />
        {/* answer line */}
        <rect x="10" y="38" width="44" height="3.5" rx="1.75" fill="#15162A" fillOpacity="0.15" />
        <rect x="10" y="46" width="34" height="3.5" rx="1.75" fill="#15162A" fillOpacity="0.08" />
        {/* trend indicator */}
        <rect x="10" y="54" width="16" height="8" rx="4" fill={`url(#${G})`} opacity="0.15" />
        <path d="M14 60 L18 56 L22 58 L26 52" stroke={`url(#${G})`} strokeWidth="1.25" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      </g></g>
    </svg>
  );
}

/* ============================================================
   AI ILLUSTRATION — Minchi AI page hero
   Central AI hub with three connected groups: businesses
   (data analysis), professionals (assisted work), and
   internal teams (processing support). AI chat bubble
   elements around the hub.
   ============================================================ */
export function AIIllustration({ className = '' }: { className?: string }) {
  const cx = 250;
  const cy = 180;
  const nodes = [
    { x: 80, y: 70, label: 'Businesses', sub: 'DATA ANALYSIS', accent: true },
    { x: 420, y: 70, label: 'Professionals', sub: 'ASSISTED WORK', accent: true },
    { x: 80, y: 290, label: 'Internal teams', sub: 'PROCESSING', accent: false },
    { x: 420, y: 290, label: 'AI chat', sub: 'ASK ANYTHING', accent: true },
  ];

  return (
    <svg viewBox="0 0 500 360" className={className} fill="none" role="img" aria-label="Minchi AI connects businesses, professionals and internal teams through intelligent data analysis and chat">
      <Defs />

      {/* halo + rings */}
      <circle cx={cx} cy={cy} r="64" fill={`url(#${G})`} opacity="0.07" className="animate-pulse-soft" />
      <circle cx={cx} cy={cy} r="140" stroke="#15162A" strokeOpacity="0.05" strokeWidth="1" />
      <circle cx={cx} cy={cy} r="108" stroke="#15162A" strokeOpacity="0.03" strokeWidth="1" />

      {/* slow comet */}
      <g style={{ transformOrigin: `${cx}px ${cy}px` }} className="animate-spin-slow">
        <path d={describeArc(cx, cy, 140, -32, 32)} stroke={`url(#${G})`} strokeWidth="2" strokeLinecap="round" opacity="0.5" />
      </g>

      {/* hairlines + pulses to nodes */}
      {nodes.map((n, i) => (
        <g key={`conn${i}`}>
          <line x1={n.x} y1={n.y} x2={cx} y2={cy} stroke="#15162A" strokeOpacity="0.07" strokeWidth="1" />
          <line
            x1={n.x} y1={n.y} x2={cx} y2={cy}
            stroke={`url(#${G})`} strokeWidth="2" strokeLinecap="round"
            strokeDasharray="10 150" className="animate-flow-comet"
            style={{ animationDelay: `${i * 0.9}s` }}
          />
        </g>
      ))}

      {/* nodes */}
      {nodes.map((n, i) => (
        <g key={`n${i}`} transform={`translate(${n.x}, ${n.y})`}>
          <rect x="-60" y="-18" width="120" height="36" rx="18" fill="white" stroke={n.accent ? `url(#${G})` : '#15162A'} strokeOpacity={n.accent ? 0.4 : 0.12} strokeWidth="1.25" filter="url(#minchi-soft)" />
          <circle cx="-44" cy="0" r="4" fill={n.accent ? `url(#${G})` : '#15162A'} fillOpacity={n.accent ? 1 : 0.2} />
          <text x="-32" y="2" fill="#2E3454" style={{ fontSize: '10px', fontWeight: 600, fontFamily: fontBody }}>{n.label}</text>
          <text x="-32" y="13" fill="#9BA1BA" style={{ fontSize: '6.5px', fontWeight: 500, letterSpacing: '0.12em', fontFamily: fontBody }}>{n.sub}</text>
        </g>
      ))}

      {/* hub — AI core */}
      <circle cx={cx} cy={cy} r="44" fill="#15162A" filter="url(#minchi-soft)" />
      <circle cx={cx} cy={cy} r="52" fill="none" stroke={`url(#${G})`} strokeWidth="1.25" opacity="0.5" />
      <image href="/Minchi_Logo.png" x={cx - 18} y={cy - 22} width="28" height="28" preserveAspectRatio="xMidYMid meet" />
      <text x={cx} y={cy + 26} textAnchor="middle" fill="white" style={{ fontSize: '8px', fontWeight: 700, letterSpacing: '0.2em', fontFamily: fontDisplay }}>MINCHI AI</text>

      {/* floating chat bubbles */}
      <g transform="translate(170, 18)"><g className="animate-float-slow">
        <rect width="64" height="28" rx="14" fill="white" stroke="#15162A" strokeOpacity="0.1" strokeWidth="1.25" filter="url(#minchi-soft)" />
        <circle cx="14" cy="14" r="3.5" fill={`url(#${G})`} />
        <rect x="24" y="12" width="30" height="3.5" rx="1.75" fill="#15162A" fillOpacity="0.18" />
      </g></g>
      <g transform="translate(278, 306)"><g className="animate-float-slow" style={{ animationDelay: '1.2s' }}>
        <rect width="64" height="28" rx="14" fill="white" stroke="#15162A" strokeOpacity="0.1" strokeWidth="1.25" filter="url(#minchi-soft)" />
        <circle cx="14" cy="14" r="3.5" fill={`url(#${G})`} />
        <rect x="24" y="12" width="30" height="3.5" rx="1.75" fill="#15162A" fillOpacity="0.18" />
      </g></g>
    </svg>
  );
}

/* ---- helper: SVG arc path ---- */
function describeArc(cx: number, cy: number, r: number, startAngle: number, endAngle: number) {
  const start = polarToCartesian(cx, cy, r, endAngle);
  const end = polarToCartesian(cx, cy, r, startAngle);
  const largeArc = endAngle - startAngle <= 180 ? '0' : '1';
  return `M ${start.x} ${start.y} A ${r} ${r} 0 ${largeArc} 0 ${end.x} ${end.y}`;
}

function polarToCartesian(cx: number, cy: number, r: number, angleDeg: number) {
  const a = ((angleDeg - 90) * Math.PI) / 180;
  return { x: cx + r * Math.cos(a), y: cy + r * Math.sin(a) };
}

/* ============================================================
   ECOSYSTEM HERO — full-width graphic covering the whole
   ecosystem. Central Minchi hub; four pillar cards around
   it (Business, Apps, Pro, AI), each with a sub-caption and
   a travelling pulse along its connection.
   ============================================================ */
export function EcosystemHeroIllustration({ className = '' }: { className?: string }) {
  const cx = 500;
  const cy = 260;
  const pillars = [
    { x: 105, y: 95, title: 'Minchi Business', sub: 'WE MANAGE YOUR INFORMATION', accent: true, anchor: 'start' },
    { x: 895, y: 95, title: 'Minchi Apps', sub: 'YOU MANAGE YOUR BUSINESS', accent: false, anchor: 'end' },
    { x: 105, y: 435, title: 'Minchi Pro', sub: 'PROFESSIONALS, CONNECTED', accent: true, anchor: 'start' },
    { x: 895, y: 435, title: 'Minchi AI', sub: 'ASK. DECIDE. ACT.', accent: false, anchor: 'end' },
  ];

  return (
    <svg viewBox="0 0 1000 540" className={className} fill="none" role="img" aria-label="The Minchi ecosystem: Business, Apps, Pro and AI connected through one platform">
      <Defs />

      {/* halo + orbit rings */}
      <circle cx={cx} cy={cy} r="82" fill={`url(#${G})`} opacity="0.07" className="animate-pulse-soft" />
      <circle cx={cx} cy={cy} r="200" stroke="#15162A" strokeOpacity="0.05" strokeWidth="1" />
      <circle cx={cx} cy={cy} r="150" stroke="#15162A" strokeOpacity="0.035" strokeWidth="1" />

      {/* slow comet on the outer ring */}
      <g style={{ transformOrigin: `${cx}px ${cy}px` }} className="animate-spin-slow">
        <path d={describeArc(cx, cy, 200, -30, 30)} stroke={`url(#${G})`} strokeWidth="2" strokeLinecap="round" opacity="0.5" />
      </g>

      {/* connection hairlines + pulses */}
      {pillars.map((p, i) => (
        <g key={`c${i}`}>
          <line x1={p.x} y1={p.y} x2={cx} y2={cy} stroke="#15162A" strokeOpacity="0.08" strokeWidth="1" />
          <line
            x1={p.x} y1={p.y} x2={cx} y2={cy}
            stroke={`url(#${G})`} strokeWidth="2" strokeLinecap="round"
            strokeDasharray="12 200" className="animate-flow-comet"
            style={{ animationDelay: `${i * 1.1}s` }}
          />
        </g>
      ))}

      {/* Minchi hub */}
      <circle cx={cx} cy={cy} r="62" fill="#15162A" filter="url(#minchi-soft)" />
      <circle cx={cx} cy={cy} r="72" fill="none" stroke={`url(#${G})`} strokeWidth="1.25" opacity="0.5" />
      <image href="/Minchi_Logo.png" x={cx - 27} y={cy - 27} width="54" height="54" preserveAspectRatio="xMidYMid meet" />
      <text x={cx} y={cy + 92} textAnchor="middle" fill="#9BA1BA" style={{ fontSize: '10px', fontWeight: 600, letterSpacing: '0.22em', fontFamily: fontBody }}>ONE PLATFORM</text>

      {/* pillar cards */}
      {pillars.map((p, i) => (
        <g key={`p${i}`} transform={`translate(${p.x}, ${p.y})`}>
          <rect x={p.anchor === 'start' ? 0 : -180} y="-30" width="180" height="60" rx="18" fill="white" stroke={p.accent ? `url(#${G})` : '#15162A'} strokeOpacity={p.accent ? 0.45 : 0.14} strokeWidth="1.25" filter="url(#minchi-soft)" />
          <circle cx={p.anchor === 'start' ? 22 : -158} cy="0" r="5" fill={p.accent ? `url(#${G})` : '#15162A'} fillOpacity={p.accent ? 1 : 0.25} />
          <text x={p.anchor === 'start' ? 40 : -140} y="-2" fill="#2E3454" style={{ fontSize: '13px', fontWeight: 700, fontFamily: fontDisplay }}>{p.title}</text>
          <text x={p.anchor === 'start' ? 40 : -140} y="16" fill="#9BA1BA" style={{ fontSize: '7.5px', fontWeight: 600, letterSpacing: '0.14em', fontFamily: fontBody }}>{p.sub}</text>
        </g>
      ))}

      {/* floating chips for texture */}
      <g transform="translate(392, 60)"><g className="animate-float-slow">
        <rect width="76" height="30" rx="15" fill="white" stroke="#15162A" strokeOpacity="0.1" strokeWidth="1.25" filter="url(#minchi-soft)" />
        <circle cx="16" cy="15" r="4" fill={`url(#${G})`} />
        <rect x="28" y="13" width="36" height="4" rx="2" fill="#15162A" fillOpacity="0.18" />
      </g></g>
      <g transform="translate(536, 452)"><g className="animate-float-slow" style={{ animationDelay: '1.2s' }}>
        <rect width="76" height="30" rx="15" fill="white" stroke="#15162A" strokeOpacity="0.1" strokeWidth="1.25" filter="url(#minchi-soft)" />
        <circle cx="16" cy="15" r="4" fill="#15162A" fillOpacity="0.2" />
        <rect x="28" y="13" width="36" height="4" rx="2" fill="#15162A" fillOpacity="0.18" />
      </g></g>
    </svg>
  );
}

/* ============================================================
   APIS HERO — Minchi APIs page hero
   External business systems converge through a Minchi APIs hub
   and continue into the customer's MinchiHQ headquarters.
   ============================================================ */
export function ApisHeroIllustration({ className = '' }: { className?: string }) {
  const cx = 250;
  const cy = 180;
  const sources = [
    { x: 80, y: 70, label: 'POS & operations', sub: 'SALES · ORDERS', accent: true },
    { x: 420, y: 70, label: 'Accounting', sub: 'FINANCE · RECORDS', accent: false },
    { x: 80, y: 290, label: 'Banking & payments', sub: 'TRANSACTIONS', accent: false },
    { x: 420, y: 290, label: 'Business platforms', sub: 'SYSTEMS · APPS', accent: true },
  ];

  return (
    <svg viewBox="0 0 500 360" className={className} fill="none" role="img" aria-label="External business systems connected through Minchi APIs into a MinchiHQ headquarters">
      <Defs />
      <circle cx={cx} cy={cy} r="64" fill={`url(#${G})`} opacity="0.07" className="animate-pulse-soft" />
      <circle cx={cx} cy={cy} r="140" stroke="#15162A" strokeOpacity="0.05" strokeWidth="1" />
      <circle cx={cx} cy={cy} r="108" stroke="#15162A" strokeOpacity="0.03" strokeWidth="1" />

      <g style={{ transformOrigin: `${cx}px ${cy}px` }} className="animate-spin-slow">
        <path d={describeArc(cx, cy, 140, -28, 28)} stroke={`url(#${G})`} strokeWidth="2" strokeLinecap="round" opacity="0.5" />
      </g>

      {sources.map((source, i) => (
        <g key={`connection${i}`}>
          <line x1={source.x} y1={source.y} x2={cx} y2={cy} stroke="#15162A" strokeOpacity="0.07" strokeWidth="1" />
          <line
            x1={source.x} y1={source.y} x2={cx} y2={cy}
            stroke={`url(#${G})`} strokeWidth="2" strokeLinecap="round"
            strokeDasharray="10 150" className="animate-flow-comet"
            style={{ animationDelay: `${i * 0.9}s` }}
          />
        </g>
      ))}

      {sources.map((source, i) => (
        <g key={`source${i}`} transform={`translate(${source.x}, ${source.y})`}>
          <rect x="-60" y="-18" width="120" height="36" rx="18" fill="white" stroke={source.accent ? `url(#${G})` : '#15162A'} strokeOpacity={source.accent ? 0.4 : 0.12} strokeWidth="1.25" filter="url(#minchi-soft)" />
          <circle cx="-44" cy="0" r="4" fill={source.accent ? `url(#${G})` : '#15162A'} fillOpacity={source.accent ? 1 : 0.2} />
          <text x="-32" y="2" fill="#2E3454" style={{ fontSize: '10px', fontWeight: 600, fontFamily: fontBody }}>{source.label}</text>
          <text x="-32" y="13" fill="#9BA1BA" style={{ fontSize: '6.5px', fontWeight: 500, letterSpacing: '0.12em', fontFamily: fontBody }}>{source.sub}</text>
        </g>
      ))}

      <circle cx={cx} cy={cy} r="44" fill="#15162A" filter="url(#minchi-soft)" />
      <circle cx={cx} cy={cy} r="52" fill="none" stroke={`url(#${G})`} strokeWidth="1.25" opacity="0.5" />
      <image href="/Minchi_Logo.png" x={cx - 18} y={cy - 25} width="28" height="28" preserveAspectRatio="xMidYMid meet" />
      <text x={cx} y={cy + 22} textAnchor="middle" fill="white" style={{ fontSize: '8px', fontWeight: 700, letterSpacing: '0.2em', fontFamily: fontDisplay }}>MINCHI APIs</text>

      <g transform="translate(168, 18)"><g className="animate-float-slow">
        <rect width="76" height="28" rx="14" fill="white" stroke="#15162A" strokeOpacity="0.1" strokeWidth="1.25" filter="url(#minchi-soft)" />
        <circle cx="14" cy="14" r="3.5" fill={`url(#${G})`} />
        <text x="25" y="17" fill="#4A5079" style={{ fontSize: '8px', fontWeight: 600, fontFamily: fontBody }}>CONNECT</text>
      </g></g>
      <g transform="translate(256, 306)"><g className="animate-float-slow" style={{ animationDelay: '1.2s' }}>
        <rect width="92" height="28" rx="14" fill="white" stroke="#15162A" strokeOpacity="0.1" strokeWidth="1.25" filter="url(#minchi-soft)" />
        <circle cx="14" cy="14" r="3.5" fill="#15162A" fillOpacity="0.2" />
        <text x="25" y="17" fill="#4A5079" style={{ fontSize: '8px', fontWeight: 600, fontFamily: fontBody }}>HEADQUARTERS</text>
      </g></g>
    </svg>
  );
}

/* ============================================================
   WORK HERO — careers page hero
   Central Minchi HQ hub connected to the three teams —
   Create, Operate and Accelerate — with a floating CV chip
   travelling toward the hub.
   ============================================================ */
export function WorkHeroIllustration({ className = '' }: { className?: string }) {
  const cx = 250;
  const cy = 180;
  const teams = [
    { x: 80, y: 70, label: 'Create Team', sub: 'BUILD THE PLATFORM', accent: true },
    { x: 420, y: 70, label: 'Operate Team', sub: 'ORGANISE INFORMATION', accent: false },
    { x: 80, y: 290, label: 'Accelerate Team', sub: 'GROWTH & PARTNERS', accent: false },
    { x: 420, y: 290, label: 'You', sub: 'JOIN THE TEAM', accent: true },
  ];

  return (
    <svg viewBox="0 0 500 360" className={className} fill="none" role="img" aria-label="Create, Operate and Accelerate teams — and you — connected to the Minchi HQ hub">
      <Defs />

      {/* halo + orbit rings */}
      <circle cx={cx} cy={cy} r="64" fill={`url(#${G})`} opacity="0.07" className="animate-pulse-soft" />
      <circle cx={cx} cy={cy} r="140" stroke="#15162A" strokeOpacity="0.05" strokeWidth="1" />
      <circle cx={cx} cy={cy} r="108" stroke="#15162A" strokeOpacity="0.03" strokeWidth="1" />

      {/* slow comet */}
      <g style={{ transformOrigin: `${cx}px ${cy}px` }} className="animate-spin-slow">
        <path d={describeArc(cx, cy, 140, -32, 32)} stroke={`url(#${G})`} strokeWidth="2" strokeLinecap="round" opacity="0.5" />
      </g>

      {/* hairlines + pulses to teams */}
      {teams.map((n, i) => (
        <g key={`conn${i}`}>
          <line x1={n.x} y1={n.y} x2={cx} y2={cy} stroke="#15162A" strokeOpacity="0.07" strokeWidth="1" />
          <line
            x1={n.x} y1={n.y} x2={cx} y2={cy}
            stroke={`url(#${G})`} strokeWidth="2" strokeLinecap="round"
            strokeDasharray="10 150" className="animate-flow-comet"
            style={{ animationDelay: `${i * 0.9}s` }}
          />
        </g>
      ))}

      {/* team nodes */}
      {teams.map((n, i) => (
        <g key={`n${i}`} transform={`translate(${n.x}, ${n.y})`}>
          <rect x="-60" y="-18" width="120" height="36" rx="18" fill="white" stroke={n.accent ? `url(#${G})` : '#15162A'} strokeOpacity={n.accent ? 0.4 : 0.12} strokeWidth="1.25" filter="url(#minchi-soft)" />
          <circle cx="-44" cy="0" r="4" fill={n.accent ? `url(#${G})` : '#15162A'} fillOpacity={n.accent ? 1 : 0.2} />
          <text x="-32" y="2" fill="#2E3454" style={{ fontSize: '10px', fontWeight: 600, fontFamily: fontBody }}>{n.label}</text>
          <text x="-32" y="13" fill="#9BA1BA" style={{ fontSize: '6.5px', fontWeight: 500, letterSpacing: '0.12em', fontFamily: fontBody }}>{n.sub}</text>
        </g>
      ))}

      {/* hub — Minchi HQ */}
      <circle cx={cx} cy={cy} r="44" fill="#15162A" filter="url(#minchi-soft)" />
      <circle cx={cx} cy={cy} r="52" fill="none" stroke={`url(#${G})`} strokeWidth="1.25" opacity="0.5" />
      <image href="/Minchi_Logo.png" x={cx - 18} y={cy - 22} width="28" height="28" preserveAspectRatio="xMidYMid meet" />
      <text x={cx} y={cy + 26} textAnchor="middle" fill="white" style={{ fontSize: '8px', fontWeight: 700, letterSpacing: '0.2em', fontFamily: fontDisplay }}>MINCHI HQ</text>

      {/* floating CV chip */}
      <g transform="translate(170, 18)"><g className="animate-float-slow">
        <rect width="66" height="28" rx="14" fill="white" stroke="#15162A" strokeOpacity="0.1" strokeWidth="1.25" filter="url(#minchi-soft)" />
        <rect x="10" y="7" width="12" height="14" rx="2" fill={`url(#${G})`} opacity="0.85" />
        <line x1="12.5" y1="11" x2="19.5" y2="11" stroke="white" strokeWidth="1.25" strokeLinecap="round" />
        <line x1="12.5" y1="14" x2="19.5" y2="14" stroke="white" strokeWidth="1.25" strokeLinecap="round" />
        <line x1="12.5" y1="17" x2="17" y2="17" stroke="white" strokeWidth="1.25" strokeLinecap="round" />
        <rect x="30" y="12" width="28" height="3.5" rx="1.75" fill="#15162A" fillOpacity="0.18" />
      </g></g>
      <g transform="translate(278, 306)"><g className="animate-float-slow" style={{ animationDelay: '1.2s' }}>
        <rect width="64" height="28" rx="14" fill="white" stroke="#15162A" strokeOpacity="0.1" strokeWidth="1.25" filter="url(#minchi-soft)" />
        <circle cx="14" cy="14" r="3.5" fill={`url(#${G})`} />
        <rect x="24" y="12" width="30" height="3.5" rx="1.75" fill="#15162A" fillOpacity="0.18" />
      </g></g>
    </svg>
  );
}
