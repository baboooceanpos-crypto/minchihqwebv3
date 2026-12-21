/**
 * Animated illustrated graphics explaining the Minchi ecosystem.
 * Pure SVG + CSS animations (no JS), respecting prefers-reduced-motion.
 */

/** Hero diagram: scattered information flowing into one organized platform. */
export function OrganizeFlow({ className = '' }: { className?: string }) {
  const sources = [
    { label: 'Sales', y: 30 },
    { label: 'Bills', y: 80 },
    { label: 'Receipts', y: 130 },
    { label: 'Bank', y: 180 },
  ];
  return (
    <svg viewBox="0 0 560 340" fill="none" className={className} role="img" aria-label="Scattered business information flowing into one organized platform">
      {/* Source chips */}
      {sources.map((s, i) => (
        <g key={s.label} className="organize-source" style={{ animationDelay: `${i * 0.35}s` }}>
          <rect x="20" y={s.y - 16} width="104" height="34" rx="17" fill="#F4F5F8" stroke="#E6E8EF" />
          <circle cx="40" cy={s.y} r="4" fill="#FF5C1A" opacity="0.85" />
          <text x="56" y={s.y + 4} fontSize="12" fontWeight="600" fill="#15162A">{s.label}</text>
        </g>
      ))}

      {/* Flow paths with animated dashes */}
      {sources.map((s, i) => (
        <path
          key={s.label}
          d={`M 128 ${s.y} C 220 ${s.y}, 230 170, 330 170`}
          stroke="url(#flowGrad)"
          strokeWidth="2"
          strokeDasharray="6 8"
          className="flow-line"
          style={{ animationDelay: `${i * 0.35}s` }}
        />
      ))}

      <defs>
        <linearGradient id="flowGrad" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#FF5C1A" stopOpacity="0.15" />
          <stop offset="100%" stopColor="#FFCB01" stopOpacity="0.7" />
        </linearGradient>
      </defs>

      {/* Central platform card */}
      <g className="organize-platform">
        <rect x="330" y="96" width="200" height="148" rx="20" fill="#15162A" />
        <rect x="352" y="122" width="90" height="10" rx="5" fill="#3A3D5C" />
        <rect x="352" y="142" width="156" height="8" rx="4" fill="#2E3454" />
        <rect x="352" y="158" width="132" height="8" rx="4" fill="#2E3454" />
        {/* mini bars */}
        {[26, 40, 34, 52, 44].map((h, i) => (
          <rect key={i} x={352 + i * 30} y={228 - h} width="18" height={h} rx="4" fill={i === 4 ? 'url(#barGrad)' : '#3A3D5C'} className="organize-bar" style={{ animationDelay: `${i * 0.15}s` }} />
        ))}
        <defs>
          <linearGradient id="barGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#FFCB01" />
            <stop offset="100%" stopColor="#FF5C1A" />
          </linearGradient>
        </defs>
      </g>

      <text x="430" y="286" textAnchor="middle" fontSize="13" fontWeight="600" fill="#15162A">Minchi Business</text>
      <text x="430" y="306" textAnchor="middle" fontSize="11" fill="#6B7299">One organized place</text>
    </svg>
  );
}

/** Four-step journey with an animated connector line. */
export function JourneyDiagram({ className = '' }: { className?: string }) {
  const nodes = [
    { label: 'Record', icon: 'M15 4h3a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-3M10 20H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h4M17 8l-4 4 4 4M7 12h6', x: 70 },
    { label: 'Organize', icon: 'M3 7h18M3 12h18M3 17h18', x: 210 },
    { label: 'Process', icon: 'M12 3l1.9 5.8a2 2 0 0 0 1.3 1.3L21 12l-5.8 1.9a2 2 0 0 0-1.3 1.3L12 21l-1.9-5.8a2 2 0 0 0-1.3-1.3L3 12l5.8-1.9a2 2 0 0 0 1.3-1.3L12 3z', x: 350 },
    { label: 'Understand', icon: 'M3 17l6-6 4 4 8-8', x: 490 },
  ];
  return (
    <svg viewBox="0 0 560 140" fill="none" className={className} role="img" aria-label="Four step journey: record, organize, process, understand">
      {/* connector */}
      <path d="M 100 70 L 480 70" stroke="#E6E8EF" strokeWidth="2" />
      <path d="M 100 70 L 480 70" stroke="url(#journeyGrad)" strokeWidth="2" strokeDasharray="8 10" className="flow-line" />
      <defs>
        <linearGradient id="journeyGrad" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#FF5C1A" />
          <stop offset="100%" stopColor="#FFCB01" />
        </linearGradient>
      </defs>

      {nodes.map((n, i) => (
        <g key={n.label} className="journey-node" style={{ animationDelay: `${i * 0.25}s` }}>
          <circle cx={n.x} cy="70" r="34" fill="#fff" stroke="#E6E8EF" strokeWidth="2" />
          <circle cx={n.x} cy="70" r="34" fill="none" stroke="url(#journeyGrad)" strokeWidth="2" className="journey-ring" style={{ animationDelay: `${i * 0.25}s` }} />
          <g transform={`translate(${n.x - 11}, 59)`} stroke="#15162A" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" fill="none">
            <path d={n.icon} />
          </g>
          <text x={n.x} y="126" textAnchor="middle" fontSize="12" fontWeight="600" fill="#15162A">{n.label}</text>
        </g>
      ))}
    </svg>
  );
}

/** Small sparkline that draws itself — used beside "Reports" content. */
export function ReportSpark({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 220 80" fill="none" className={className} aria-hidden>
      <path d="M8 62 C 40 62, 50 30, 80 34 S 130 60, 156 40 196 14, 212 16" stroke="url(#sparkGrad)" strokeWidth="3" strokeLinecap="round" className="draw-path" />
      <defs>
        <linearGradient id="sparkGrad" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#FF5C1A" />
          <stop offset="100%" stopColor="#FFCB01" />
        </linearGradient>
      </defs>
      <circle cx="212" cy="16" r="4.5" fill="#FF5C1A" className="spark-dot" />
    </svg>
  );
}
