import type { ReactNode } from 'react';

/**
 * Shared visual system for all Minchi Business product illustrations.
 * Every module illustration is composed from the same primitives so the
 * mockups read as screens of one real application.
 */

export function SidebarRow({
  active = false,
  label,
  icon,
}: {
  active?: boolean;
  label: string;
  icon: ReactNode;
}) {
  return (
    <div
      className={`flex items-center gap-2 rounded-lg px-2.5 py-1.5 text-[10px] font-medium ${
        active ? 'bg-navy-800 text-white' : 'text-navy-400'
      }`}
    >
      <span className={active ? 'text-brand-orange' : 'text-navy-300'}>{icon}</span>
      <span className="truncate">{label}</span>
    </div>
  );
}

export function Sidebar({ activeLabel }: { activeLabel: string }) {
  const items: Array<[string, ReactNode]> = [
    ['Dashboard', <LayoutGridGlyph key="d" />],
    ['Records', <RowsGlyph key="r" />],
    ['Match', <MatchGlyph key="m" />],
    ['Accounts', <WalletGlyph key="a" />],
    ['Reports', <ChartGlyph key="c" />],
    ['Docs', <DocGlyph key="o" />],
  ];
  return (
    <div className="flex h-full w-[26%] max-w-[150px] flex-col gap-1 border-r border-navy-100 bg-navy-50/60 p-2.5">
      <div className="mb-3 flex items-center gap-1.5 px-1">
        <span className="h-4 w-4 rounded-md gradient-brand" aria-hidden />
        <span className="text-[10px] font-bold tracking-tight text-navy-800">Minchi</span>
      </div>
      {items.map(([label, icon]) => (
        <SidebarRow key={label} label={label} icon={icon} active={label === activeLabel} />
      ))}
      <div className="mt-auto rounded-lg bg-white p-2 shadow-sm ring-1 ring-navy-100">
        <p className="text-[8px] font-semibold text-navy-800">Monthly close</p>
        <div className="mt-1.5 h-1 w-full overflow-hidden rounded-full bg-navy-100">
          <div className="h-full w-2/3 rounded-full gradient-brand" />
        </div>
      </div>
    </div>
  );
}

/** Top bar with window dots, search field and avatar — used on every screen. */
export function TopBar({ title }: { title: string }) {
  return (
    <div className="flex items-center gap-3 border-b border-navy-100 px-4 py-2.5">
      <div className="flex gap-1.5" aria-hidden>
        <span className="h-2 w-2 rounded-full bg-navy-100" />
        <span className="h-2 w-2 rounded-full bg-navy-100" />
        <span className="h-2 w-2 rounded-full bg-navy-100" />
      </div>
      <div className="ml-1 flex h-6 flex-1 items-center gap-2 rounded-lg bg-navy-50 px-2.5">
        <svg viewBox="0 0 16 16" className="h-2.5 w-2.5 text-navy-300" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
          <circle cx="7" cy="7" r="4.5" />
          <path d="m11 11 3 3" strokeLinecap="round" />
        </svg>
        <span className="text-[9px] text-navy-300">Search</span>
      </div>
      <span className="hidden text-[10px] font-semibold text-navy-500 sm:block">{title}</span>
      <span className="h-5 w-5 rounded-full gradient-brand" aria-hidden />
    </div>
  );
}

export function Card({
  children,
  className = '',
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={`rounded-xl bg-white shadow-sm ring-1 ring-navy-100 ${className}`}>{children}</div>
  );
}

export function StatCard({
  label,
  value,
  delta,
  positive = true,
}: {
  label: string;
  value: string;
  delta: string;
  positive?: boolean;
}) {
  return (
    <Card className="p-3">
      <p className="text-[8px] font-semibold uppercase tracking-wider text-navy-300">{label}</p>
      <p className="mt-1 text-sm font-bold tracking-tight text-navy-800">{value}</p>
      <p className={`mt-0.5 text-[8px] font-medium ${positive ? 'text-emerald-500' : 'text-brand-orange'}`}>
        {delta}
      </p>
    </Card>
  );
}

export function BarChart({
  bars,
  highlight = -1,
}: {
  bars: number[];
  highlight?: number;
}) {
  return (
    <div className="flex h-full items-end gap-1.5">
      {bars.map((h, i) => (
        <div
          key={i}
          className={`flex-1 rounded-t-sm ${i === highlight ? 'gradient-brand' : 'bg-navy-100'}`}
          style={{ height: `${h}%` }}
        />
      ))}
    </div>
  );
}

export function LineChart() {
  return (
    <svg viewBox="0 0 200 70" className="h-full w-full" preserveAspectRatio="none" aria-hidden>
      <defs>
        <linearGradient id="mc-line-fill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FF5C1A" stopOpacity="0.18" />
          <stop offset="100%" stopColor="#FF5C1A" stopOpacity="0" />
        </linearGradient>
      </defs>
      <path d="M0 55 L25 48 L50 50 L75 38 L100 40 L125 28 L150 30 L175 16 L200 12 L200 70 L0 70 Z" fill="url(#mc-line-fill)" />
      <path
        d="M0 55 L25 48 L50 50 L75 38 L100 40 L125 28 L150 30 L175 16 L200 12"
        fill="none"
        stroke="#FF5C1A"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="175" cy="16" r="3" fill="#FFCB01" stroke="#FF5C1A" strokeWidth="1.5" />
    </svg>
  );
}

export function ListRow({
  name,
  meta,
  status,
  tone = 'neutral',
}: {
  name: string;
  meta: string;
  status: string;
  tone?: 'neutral' | 'good' | 'warn';
}) {
  const tones = {
    neutral: 'bg-navy-50 text-navy-500',
    good: 'bg-emerald-50 text-emerald-600',
    warn: 'bg-orange-50 text-brand-orange',
  } as const;
  return (
    <div className="flex items-center justify-between gap-3 rounded-lg bg-white px-2.5 py-2 ring-1 ring-navy-100">
      <div className="min-w-0">
        <p className="truncate text-[10px] font-semibold text-navy-800">{name}</p>
        <p className="truncate text-[8px] text-navy-400">{meta}</p>
      </div>
      <span className={`shrink-0 rounded-full px-2 py-0.5 text-[8px] font-semibold ${tones[tone]}`}>
        {status}
      </span>
    </div>
  );
}

export function ProgressBar({ pct, label }: { pct: number; label: string }) {
  return (
    <div>
      <div className="flex items-center justify-between">
        <p className="text-[9px] font-medium text-navy-500">{label}</p>
        <p className="text-[9px] font-bold text-navy-800">{pct}%</p>
      </div>
      <div className="mt-1 h-1.5 w-full overflow-hidden rounded-full bg-navy-100">
        <div className="h-full rounded-full gradient-brand" style={{ width: `${pct}%` }} />
      </div>
    </div>
  );
}

/* --- Tiny inline glyphs (kept dependency-free so SVG paths stay crisp) --- */

function LayoutGridGlyph() {
  return (
    <svg viewBox="0 0 12 12" className="h-2.5 w-2.5" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden>
      <rect x="1" y="1" width="4" height="4" rx="1" />
      <rect x="7" y="1" width="4" height="4" rx="1" />
      <rect x="1" y="7" width="4" height="4" rx="1" />
      <rect x="7" y="7" width="4" height="4" rx="1" />
    </svg>
  );
}

function RowsGlyph() {
  return (
    <svg viewBox="0 0 12 12" className="h-2.5 w-2.5" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden>
      <path d="M2 3h8M2 6h8M2 9h5" strokeLinecap="round" />
    </svg>
  );
}

function MatchGlyph() {
  return (
    <svg viewBox="0 0 12 12" className="h-2.5 w-2.5" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden>
      <path d="M8.5 2H11v3M3.5 10H1V7" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M11 2 6.5 6.5M1 10l4-4" strokeLinecap="round" />
    </svg>
  );
}

function WalletGlyph() {
  return (
    <svg viewBox="0 0 12 12" className="h-2.5 w-2.5" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden>
      <rect x="1" y="2.5" width="10" height="7" rx="1.5" />
      <path d="M8 6h3" strokeLinecap="round" />
    </svg>
  );
}

function ChartGlyph() {
  return (
    <svg viewBox="0 0 12 12" className="h-2.5 w-2.5" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden>
      <path d="M1.5 10.5v-4M6 10.5v-8M10.5 10.5v-6" strokeLinecap="round" />
    </svg>
  );
}

function DocGlyph() {
  return (
    <svg viewBox="0 0 12 12" className="h-2.5 w-2.5" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden>
      <path d="M3 1.5h4l2.5 2.5v6.5h-6.5z" strokeLinejoin="round" />
      <path d="M7 1.5V4h2.5" strokeLinejoin="round" />
    </svg>
  );
}
