import { Link } from 'react-router-dom';
import {
  ArrowRight, Building2, Check, Coffee, Hotel, Shirt, Waves, UtensilsCrossed,
  Globe2, Sparkles, Link2, AlertCircle, BookOpen,
} from 'lucide-react';
import PageHero from '../components/PageHero';
import Reveal from '../components/Reveal';
import Seo from '../components/Seo';
import { baseSchemas, webPageSchema, breadcrumbSchema } from '../lib/seo';

/* Flag drawings in a 36x24 space — emoji flags don't render on all systems */
function FlagShape({ code }: { code: 'EU' | 'US' | 'LK' }) {
  if (code === 'EU') {
    return (
      <>
        <rect width="36" height="24" fill="#003399" />
        {Array.from({ length: 8 }).map((_, i) => {
          const a = (i / 8) * Math.PI * 2;
          return <circle key={i} cx={18 + Math.sin(a) * 6.5} cy={12 - Math.cos(a) * 6.5} r="1.2" fill="#FFCC00" />;
        })}
      </>
    );
  }
  if (code === 'US') {
    return (
      <>
        <rect width="36" height="24" fill="#B22234" />
        {[2, 6, 10, 14, 18, 22].map((y) => (
          <rect key={y} y={y} width="36" height="2" fill="white" />
        ))}
        <rect width="15" height="12" fill="#3C3B6E" />
      </>
    );
  }
  return (
    <>
      <rect width="36" height="24" fill="#FFB700" />
      <rect x="2" y="2" width="8" height="20" fill="#00534E" />
      <rect x="10" y="2" width="6" height="20" fill="#EB7400" />
      <rect x="18" y="2" width="16" height="20" fill="#8D153A" />
      <circle cx="26" cy="12" r="4.5" fill="#FFB700" />
    </>
  );
}

/* Journey data — three joint-venture owners, one shared portfolio in Sri Lanka */
const owners = [
  {
    code: 'EU' as const, place: 'Europe', name: 'Peter',
    role: 'The overnight partner',
    pains: ['Cafe numbers arrive weeks late, in three different spreadsheets', 'Shops order stock on gut feeling', 'Never sure which location actually makes money'],
  },
  {
    code: 'US' as const, place: 'USA', name: 'Hannah',
    role: 'The remote investor',
    pains: ['Ten time zones away from the businesses she co-owns', 'Finds out about problems from guests, not staff', 'Year-end is a scramble of forwarded emails'],
  },
  {
    code: 'LK' as const, place: 'Sri Lanka', name: 'Saman',
    role: 'The partner on the ground',
    pains: ['Runs the daily reality of every till, kitchen and front desk', 'Buries receipts in shoeboxes and WhatsApp photos', 'Spends evenings retyping numbers owners should already see'],
  },
];

const portfolio = [
  { icon: Coffee, label: '3 Cafes' },
  { icon: UtensilsCrossed, label: '2 Restaurants' },
  { icon: Hotel, label: '1 Hostel' },
  { icon: Building2, label: '2 Hotels' },
  { icon: Waves, label: '1 Surf camp' },
  { icon: Shirt, label: '3 Boutique shops' },
];

const journeySteps = [
  {
    num: '01',
    label: 'Connect',
    title: 'The three owners meet Minchi.',
    body: 'Three partners — in Europe, the USA and Sri Lanka — share one portfolio of twelve businesses. On day one, the Minchi team sits with each of them and maps every business: what it sells, who runs it, what information it already produces.',
    relief: 'Ends: nobody knowing the whole picture',
    quote: 'For the first time, someone asked to see everything — not to blame anyone, but to organise it.',
    author: 'Saman, Sri Lanka',
  },
  {
    num: '02',
    label: 'Collect',
    title: 'Everything, everywhere, flows in.',
    body: 'Each cafe till, restaurant bill, hostel booking, hotel invoice, surf lesson and boutique sale runs through Minchi Apps. A coffee sold in Weligama and a room booked in Galle appear in the same live system within seconds.',
    relief: 'Ends: waiting weeks for numbers',
    quote: 'I saw a coffee sold in Weligama before my morning coffee in Boston.',
    author: 'Hannah, USA',
  },
  {
    num: '03',
    label: 'Organise',
    title: 'The Minchi team takes it from here.',
    body: 'Behind the scenes, Minchi Business gathers every document, extracts the details, verifies and processes them. The owners never chase receipts — their information is organised for them, continuously.',
    relief: 'Ends: shoeboxes and WhatsApp receipts',
    quote: 'Nobody asks me for a receipt anymore. It is simply already there.',
    author: 'Saman, Sri Lanka',
  },
  {
    num: '04',
    label: 'Report',
    title: 'One clear picture for all three.',
    body: 'Structured records and reports show the whole portfolio at a glance: which cafe is trending, which hotel season peaks when, what the boutiques sell best. The same truth reaches Europe, the USA and Sri Lanka simultaneously.',
    relief: 'Ends: three owners, three versions of the truth',
    quote: 'For the first time we argue about decisions, not about the numbers.',
    author: 'Peter, Europe',
  },
  {
    num: '05',
    label: 'Advise',
    title: 'Professionals step in — seamlessly.',
    body: 'Accountants, auditors and tax consultants connect through Minchi Pro, working from the same organised records. Year-end, filings and advice stop being a scramble and become a routine.',
    relief: 'Ends: the March document scramble',
    quote: 'Our accountant opened our books and everything was already in order.',
    author: 'Hannah, USA',
  },
  {
    num: '06',
    label: 'Decide',
    title: 'They ask. Minchi AI answers.',
    body: '"Which cafe grew fastest this quarter?" "How did the surf camp do in monsoon season?" The owners ask in plain language and get grounded answers — then decide their next investment with confidence.',
    relief: 'Ends: decisions made on gut feeling',
    quote: 'We asked which cafe to expand. The answer took eleven seconds.',
    author: 'Peter, Europe',
  },
  {
    num: '07',
    label: 'Connect',
    title: 'Business systems join the headquarters.',
    body: 'Where a relevant integration has been developed and supported, Minchi APIs enable information and documents to flow from external business systems into the same MinchiHQ headquarters.',
    relief: 'Ends: information trapped in other systems',
    quote: 'Our booking platform now talks to the same headquarters as our cafe tills.',
    author: 'Saman, Sri Lanka',
  },
];

const collaboration = [
  {
    title: 'The teams operate',
    body: 'Staff in Sri Lanka run every cafe, hotel and shop on Minchi Apps — sales, stock, staff and bills.',
  },
  {
    title: 'Minchi organises',
    body: 'The Minchi Business team collects, processes and reports — the information layer behind it all.',
  },
  {
    title: 'Professionals advise',
    body: 'Trusted accountants and advisors leverage the same records through Minchi Pro.',
  },
  {
    title: 'AI answers',
    body: 'Minchi AI turns the organised data into instant, plain-language answers for every decision.',
  },
  {
    title: 'Systems connect',
    body: 'Minchi APIs connect supported external business systems and applications with the information managed in MinchiHQ.',
  },
];

/* ---- Owner avatar: simple bust + flag badge ---- */
function OwnerAvatar({ code, tone, toneName }: { code: 'EU' | 'US' | 'LK'; tone: string; toneName: string }) {
  return (
    <div className="relative inline-flex h-20 w-20 items-center justify-center">
      <span className="absolute inset-0 rounded-full gradient-brand opacity-[0.14]" aria-hidden />
      <svg viewBox="0 0 56 56" className="relative h-16 w-16" aria-hidden>
        <circle cx="28" cy="21" r="8.5" fill={tone} />
        <path d="M11.5 47 a16.5 16.5 0 0 1 33 0 Z" fill={tone} />
      </svg>
      <span
        className="absolute -bottom-1 -right-1 inline-flex h-8 w-11 items-center justify-center overflow-hidden rounded-md border border-navy-100 bg-white shadow-sm"
        title={toneName}
      >
        <svg viewBox="0 0 36 24" className="h-5 w-8" aria-hidden><FlagShape code={code} /></svg>
      </span>
    </div>
  );
}

/* ---- Hero graphic: three owners around the world converge on the portfolio ---- */
function JourneyIllustration() {
  const G = 'minchi-grad';
  return (
    <svg viewBox="0 0 640 400" className="w-full" fill="none" role="img" aria-label="Three owners around the world connect to their businesses in Sri Lanka through Minchi">
      <defs>
        <linearGradient id={G} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#FF5C1A" />
          <stop offset="100%" stopColor="#FFCB01" />
        </linearGradient>
      </defs>

      {/* dotted globe grid */}
      <circle cx="320" cy="210" r="150" stroke="#15162A" strokeOpacity="0.06" strokeWidth="1" />
      <circle cx="320" cy="210" r="110" stroke="#15162A" strokeOpacity="0.04" strokeWidth="1" />
      <g style={{ transformOrigin: '320px 210px' }} className="animate-spin-slower">
        <path d="M 456 137 A 150 150 0 0 0 200 90" stroke={`url(#${G})`} strokeWidth="2" strokeLinecap="round" opacity="0.45" />
      </g>

      {/* owner nodes */}
      {[
        { x: 70, y: 70, label: 'Europe' },
        { x: 540, y: 60, label: 'USA' },
        { x: 570, y: 330, label: 'Sri Lanka' },
      ].map((o, i) => (
        <g key={o.label} transform={`translate(${o.x}, ${o.y})`}>
          <g className="animate-float-slow" style={{ animationDelay: `${i * 1.1}s` }}>
            <circle r="34" fill="white" stroke="#15162A" strokeOpacity="0.1" strokeWidth="1.25" />
            <circle r="26" fill={`url(#${G})`} opacity="0.1" />
            <g transform="translate(-10, -6.5)">
              <svg x="0" y="0" width="20" height="13" viewBox="0 0 36 24">
                <FlagShape code={o.label === 'Europe' ? 'EU' : o.label === 'USA' ? 'US' : 'LK'} />
              </svg>
            </g>
            <text textAnchor="middle" y="52" fill="#4A5079" style={{ fontSize: '10px', fontWeight: 600, letterSpacing: '0.08em', fontFamily: 'Inter' }}>{o.label.toUpperCase()}</text>
          </g>
        </g>
      ))}

      {/* converging pulses */}
      {[
        { d: 'M104 84 C 200 110, 240 160, 296 190' },
        { d: 'M510 78 C 440 105, 400 155, 346 190' },
        { d: 'M540 306 C 470 290, 410 245, 350 216' },
      ].map((p, i) => (
        <g key={i}>
          <path d={p.d} stroke="#15162A" strokeOpacity="0.08" strokeWidth="1.25" fill="none" />
          <path d={p.d} stroke={`url(#${G})`} strokeWidth="2" strokeLinecap="round" strokeDasharray="10 150" className="animate-flow-comet" style={{ animationDelay: `${i * 1.3}s` }} fill="none" />
        </g>
      ))}

      {/* centre hub — Minchi */}
      <circle cx="320" cy="205" r="58" fill="#15162A" />
      <circle cx="320" cy="205" r="66" fill="none" stroke={`url(#${G})`} strokeWidth="1.5" opacity="0.5" />
      <image href="/Minchi_Logo.png" x="304" y="176" width="32" height="32" preserveAspectRatio="xMidYMid meet" />
      <text x="320" y="228" textAnchor="middle" fill="white" style={{ fontSize: '10px', fontWeight: 700, letterSpacing: '0.18em', fontFamily: 'Plus Jakarta Sans' }}>MINCHI HQ</text>
      <text x="320" y="242" textAnchor="middle" fill="#9BA1BA" style={{ fontSize: '6.5px', fontWeight: 500, letterSpacing: '0.14em', fontFamily: 'Inter' }}>ONE PLATFORM</text>

      {/* portfolio strip */}
      <g transform="translate(96, 356)">
        <rect width="448" height="34" rx="17" fill="white" stroke="#15162A" strokeOpacity="0.1" strokeWidth="1.25" />
        <text x="24" y="21" fill="#4A5079" style={{ fontSize: '10px', fontWeight: 600, fontFamily: 'Inter' }}>12 businesses · 3 cafes · 2 restaurants · 1 hostel · 2 hotels · 1 surf camp · 3 boutiques</text>
      </g>
    </svg>
  );
}

/* ---- Chapter II graphic: tangled chaos resolving into one clear line ---- */
function TangleScene() {
  const G = 'tangle-grad';
  return (
    <svg viewBox="0 0 640 280" className="w-full" fill="none" role="img" aria-label="Scattered documents and disconnected spreadsheets resolving into one organised line into MinchiHQ">
      <defs>
        <linearGradient id={G} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#FF5C1A" />
          <stop offset="100%" stopColor="#FFCB01" />
        </linearGradient>
      </defs>

      {/* BEFORE — tangled lines and drifting documents */}
      <text x="40" y="34" fill="#9BA1BA" style={{ fontSize: '10px', fontWeight: 700, letterSpacing: '0.18em', fontFamily: 'Inter' }}>BEFORE</text>
      {[
        'M60 70 C 120 40, 150 130, 90 140 S 40 90, 110 80',
        'M70 180 C 140 150, 120 220, 180 190 S 90 230, 130 160',
        'M50 230 C 110 250, 170 240, 150 200',
        'M140 60 C 190 90, 160 150, 210 130',
      ].map((d, i) => (
        <path key={i} d={d} stroke="#15162A" strokeOpacity="0.16" strokeWidth="1.5" strokeLinecap="round">
          <animate attributeName="stroke-opacity" values="0.16;0.05;0.16" dur={`${4 + i}s`} repeatCount="indefinite" />
        </path>
      ))}
      {[
        { x: 44, y: 56 }, { x: 196, y: 56 }, { x: 36, y: 150 }, { x: 206, y: 206 }, { x: 96, y: 236 },
      ].map((p, i) => (
        <g key={i} className="animate-float-slow" style={{ animationDelay: `${i * 0.8}s` }}>
          <rect x={p.x} y={p.y} width="26" height="34" rx="4" fill="white" stroke="#15162A" strokeOpacity="0.14" strokeWidth="1.25" />
          <line x1={p.x + 5} y1={p.y + 9} x2={p.x + 21} y2={p.y + 9} stroke="#15162A" strokeOpacity="0.18" strokeWidth="1.5" />
          <line x1={p.x + 5} y1={p.y + 15} x2={p.x + 21} y2={p.y + 15} stroke="#15162A" strokeOpacity="0.14" strokeWidth="1.5" />
          <line x1={p.x + 5} y1={p.y + 21} x2={p.x + 16} y2={p.y + 21} stroke="#15162A" strokeOpacity="0.1" strokeWidth="1.5" />
        </g>
      ))}

      {/* the crossing point — Minchi */}
      <path d="M236 140 C 276 140, 276 140, 300 140" stroke="#15162A" strokeOpacity="0.1" strokeWidth="1.5" />
      <path d="M236 140 C 276 140, 276 140, 300 140" stroke={`url(#${G})`} strokeWidth="2.5" strokeLinecap="round" strokeDasharray="12 60" className="animate-flow-comet" />
      <circle cx="336" cy="140" r="42" fill="#15162A" />
      <circle cx="336" cy="140" r="50" fill="none" stroke={`url(#${G})`} strokeWidth="1.5" opacity="0.5" />
      <image href="/Minchi_Logo.png" x="322" y="116" width="28" height="28" preserveAspectRatio="xMidYMid meet" />
      <text x="336" y="162" textAnchor="middle" fill="white" style={{ fontSize: '8px', fontWeight: 700, letterSpacing: '0.18em', fontFamily: 'Plus Jakarta Sans' }}>MINCHI</text>

      {/* AFTER — one clean line into an organised headquarters */}
      <path d="M378 140 L 470 140" stroke="#15162A" strokeOpacity="0.1" strokeWidth="1.5" />
      <path d="M378 140 L 470 140" stroke={`url(#${G})`} strokeWidth="2.5" strokeLinecap="round" strokeDasharray="12 60" className="animate-flow-comet" style={{ animationDelay: '1s' }} />
      <rect x="470" y="96" width="146" height="88" rx="18" fill="white" stroke="#15162A" strokeOpacity="0.1" strokeWidth="1.25" />
      {[0, 1, 2, 3].map((i) => (
        <rect key={i} x="488" y={112 + i * 17} width={104 - i * 14} height="8" rx="4" fill={`url(#${G})`} opacity={0.8 - i * 0.18} />
      ))}
      <text x="543" y="196" textAnchor="middle" fill="#9BA1BA" style={{ fontSize: '8.5px', fontWeight: 600, letterSpacing: '0.12em', fontFamily: 'Inter' }}>ONE HEADQUARTERS</text>
      <text x="470" y="34" fill="#4A5079" style={{ fontSize: '10px', fontWeight: 700, letterSpacing: '0.18em', fontFamily: 'Inter' }}>WITH MINCHI</text>
    </svg>
  );
}

/* ---- Small animated scene per journey step ---- */
function MiniScene({ index }: { index: number }) {
  const G = 'how-grad';
  const scenes = [
    // 01 Connect — three dots meeting one hub
    <svg key="s0" viewBox="0 0 360 140" className="w-full" fill="none" aria-hidden>
      <defs>
        <linearGradient id={G} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#FF5C1A" />
          <stop offset="100%" stopColor="#FFCB01" />
        </linearGradient>
      </defs>
      {[[30, 30], [30, 110], [330, 70]].map(([x, y], i) => (
        <g key={i}>
          <circle cx={x} cy={y} r="10" fill={`url(#${G})`} opacity="0.2" />
          <line x1={x} y1={y} x2="180" y2="70" stroke="#15162A" strokeOpacity="0.1" strokeWidth="1" />
          <line x1={x} y1={y} x2="180" y2="70" stroke={`url(#${G})`} strokeWidth="1.75" strokeDasharray="8 80" className="animate-flow-comet" style={{ animationDelay: `${i * 1.2}s` }} />
        </g>
      ))}
      <circle cx="180" cy="70" r="26" fill="#15162A" />
      <image href="/Minchi_Logo.png" x="168" y="58" width="24" height="24" preserveAspectRatio="xMidYMid meet" />
    </svg>,
    // 02 Collect — till receipts streaming into a pipe
    <svg key="s1" viewBox="0 0 360 140" className="w-full" fill="none" aria-hidden>
      <defs>
        <linearGradient id={G} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#FF5C1A" />
          <stop offset="100%" stopColor="#FFCB01" />
        </linearGradient>
      </defs>
      {[0, 1, 2, 3, 4].map((i) => (
        <rect key={i} x="24" y={20 + i * 22} width="64" height="14" rx="7" fill="#15162A" fillOpacity="0.06" className="animate-pulse-soft" style={{ animationDelay: `${i * 0.4}s` }} />
      ))}
      <path d="M110 70 L 250 70" stroke="#15162A" strokeOpacity="0.1" strokeWidth="1.25" />
      <path d="M110 70 L 250 70" stroke={`url(#${G})`} strokeWidth="2" strokeDasharray="10 60" className="animate-flow-comet" />
      <circle cx="280" cy="70" r="20" fill="#15162A" />
      <image href="/Minchi_Logo.png" x="270" y="60" width="20" height="20" preserveAspectRatio="xMidYMid meet" />
    </svg>,
    // 03 Organise — messy dots becoming neat rows
    <svg key="s2" viewBox="0 0 360 140" className="w-full" fill="none" aria-hidden>
      <defs>
        <linearGradient id={G} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#FF5C1A" />
          <stop offset="100%" stopColor="#FFCB01" />
        </linearGradient>
      </defs>
      {[[30, 30], [70, 90], [110, 50], [60, 118], [130, 100]].map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r="5" fill="#15162A" fillOpacity="0.18" />
      ))}
      <path d="M160 70 C 200 70, 200 70, 240 70" stroke={`url(#${G})`} strokeWidth="2" strokeDasharray="8 60" className="animate-flow-comet" />
      {[0, 1, 2, 3].map((i) => (
        <rect key={i} x="256" y={30 + i * 22} width={72 - i * 6} height="10" rx="5" fill={`url(#${G})`} opacity={0.75 - i * 0.15} />
      ))}
    </svg>,
    // 04 Report — dashboard with live bars
    <svg key="s3" viewBox="0 0 360 140" className="w-full" fill="none" aria-hidden>
      <defs>
        <linearGradient id={G} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#FF5C1A" />
          <stop offset="100%" stopColor="#FFCB01" />
        </linearGradient>
      </defs>
      <rect x="60" y="16" width="240" height="108" rx="14" fill="white" stroke="#15162A" strokeOpacity="0.1" strokeWidth="1.25" />
      {[40, 62, 50, 78, 66, 88].map((h, i) => (
        <rect key={i} x={92 + i * 30} y={104 - h * 0.8} width="14" height={h * 0.8} rx="4" fill={i === 5 ? `url(#${G})` : '#15162A'} fillOpacity={i === 5 ? 1 : 0.12}>
          <animate attributeName="height" values={`${h * 0.5};${h * 0.8};${h * 0.5}`} dur="3s" begin={`${i * 0.3}s`} repeatCount="indefinite" />
          <animate attributeName="y" values={`${104 - h * 0.5};${104 - h * 0.8};${104 - h * 0.5}`} dur="3s" begin={`${i * 0.3}s`} repeatCount="indefinite" />
        </rect>
      ))}
    </svg>,
    // 05 Advise — professional reviewing records
    <svg key="s4" viewBox="0 0 360 140" className="w-full" fill="none" aria-hidden>
      <defs>
        <linearGradient id={G} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#FF5C1A" />
          <stop offset="100%" stopColor="#FFCB01" />
        </linearGradient>
      </defs>
      <circle cx="90" cy="70" r="26" fill={`url(#${G})`} opacity="0.15" />
      <circle cx="90" cy="62" r="9" fill={`url(#${G})`} />
      <path d="M72 92 a18 18 0 0 1 36 0" fill={`url(#${G})`} opacity="0.6" />
      {[0, 1, 2].map((i) => (
        <rect key={i} x="160" y={34 + i * 26} width={140 - i * 20} height="12" rx="6" fill="#15162A" fillOpacity="0.08" className="animate-pulse-soft" style={{ animationDelay: `${i * 0.5}s` }} />
      ))}
      <path d="M130 70 L 150 70" stroke={`url(#${G})`} strokeWidth="2" strokeDasharray="6 40" className="animate-flow-comet" />
    </svg>,
    // 06 Decide — chat question and grounded answer
    <svg key="s5" viewBox="0 0 360 140" className="w-full" fill="none" aria-hidden>
      <defs>
        <linearGradient id={G} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#FF5C1A" />
          <stop offset="100%" stopColor="#FFCB01" />
        </linearGradient>
      </defs>
      <rect x="40" y="28" width="150" height="30" rx="15" fill="#15162A" fillOpacity="0.06" />
      <text x="60" y="48" fill="#4A5079" style={{ fontSize: '11px', fontWeight: 600, fontFamily: 'Inter' }}>How did the surf camp do?</text>
      <rect x="170" y="76" width="180" height="30" rx="15" fill={`url(#${G})`} opacity="0.12" className="animate-pulse-soft" />
      <text x="190" y="96" fill="#2E3454" style={{ fontSize: '11px', fontWeight: 600, fontFamily: 'Inter' }}>Up 14% — best season yet.</text>
      <path d="M115 60 C 180 66, 220 70, 250 74" stroke={`url(#${G})`} strokeWidth="1.75" strokeDasharray="8 60" className="animate-flow-comet" fill="none" />
    </svg>,
    // 07 Connect — external systems joining one headquarters
    <svg key="s6" viewBox="0 0 360 140" className="w-full" fill="none" aria-hidden>
      <defs>
        <linearGradient id={G} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#FF5C1A" />
          <stop offset="100%" stopColor="#FFCB01" />
        </linearGradient>
      </defs>
      <rect x="24" y="30" width="92" height="28" rx="14" fill="white" stroke="#15162A" strokeOpacity="0.1" strokeWidth="1.25" />
      <rect x="24" y="82" width="92" height="28" rx="14" fill="white" stroke="#15162A" strokeOpacity="0.1" strokeWidth="1.25" />
      <text x="40" y="48" fill="#4A5079" style={{ fontSize: '10px', fontWeight: 600, fontFamily: 'Inter' }}>External app</text>
      <text x="40" y="100" fill="#4A5079" style={{ fontSize: '10px', fontWeight: 600, fontFamily: 'Inter' }}>Business system</text>
      <path d="M116 44 C 148 44, 150 70, 170 70" stroke="#15162A" strokeOpacity="0.1" strokeWidth="1.25" />
      <path d="M116 96 C 148 96, 150 70, 170 70" stroke="#15162A" strokeOpacity="0.1" strokeWidth="1.25" />
      <path d="M116 44 C 148 44, 150 70, 170 70" stroke={`url(#${G})`} strokeWidth="1.75" strokeDasharray="8 60" className="animate-flow-comet" />
      <path d="M116 96 C 148 96, 150 70, 170 70" stroke={`url(#${G})`} strokeWidth="1.75" strokeDasharray="8 60" className="animate-flow-comet" style={{ animationDelay: '0.8s' }} />
      <circle cx="190" cy="70" r="25" fill="#15162A" />
      <image href="/Minchi_Logo.png" x="178" y="58" width="24" height="24" preserveAspectRatio="xMidYMid meet" />
      <path d="M215 70 L 244 70" stroke={`url(#${G})`} strokeWidth="1.75" strokeDasharray="8 60" className="animate-flow-comet" style={{ animationDelay: '1.2s' }} />
      <rect x="244" y="48" width="92" height="44" rx="14" fill={`url(#${G})`} opacity="0.12" />
      <Link2 x="258" y="59" width="18" height="18" stroke="#FF5C1A" strokeWidth="1.5" />
      <text x="282" y="68" fill="#2E3454" style={{ fontSize: '9.5px', fontWeight: 700, fontFamily: 'Inter' }}>MinchiHQ</text>
      <text x="282" y="82" fill="#4A5079" style={{ fontSize: '8px', fontWeight: 500, fontFamily: 'Inter' }}>Records</text>
    </svg>,
  ];
  return <>{scenes[index % scenes.length]}</>;
}

function ChapterMarker({ chapter, title }: { chapter: string; title: string }) {
  return (
    <Reveal>
      <div className="flex items-center gap-4">
        <span className="inline-flex items-center gap-2 rounded-full border border-navy-100 bg-white px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-brand-orange shadow-sm">
          <BookOpen className="h-3.5 w-3.5" />
          {chapter}
        </span>
        <span className="h-px flex-1 bg-gradient-to-r from-brand-orange/40 to-navy-100" aria-hidden />
      </div>
      <h2 className="mt-6 font-display text-4xl lg:text-5xl font-bold leading-[1.05] tracking-tightest text-navy-800">
        {title}
      </h2>
    </Reveal>
  );
}

export default function How() {
  return (
    <>
      <Seo
        title="How Minchi Works | Business Management Ecosystem"
        description="Follow the story of three joint-venture owners across the world and see how the Minchi ecosystem — Business, Apps, Pro, AI and APIs — works together to solve their pain points, step by step."
        path="/how-it-works"
        structuredData={[
          ...baseSchemas(),
          webPageSchema(
            'How Minchi Works | Business Management Ecosystem',
            '/how-it-works',
            'Follow the story of three owners and see how the Minchi ecosystem works, step by step.'
          ),
          breadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'How It Works', path: '/how-it-works' },
          ]),
        ]}
      />

      <PageHero
        eyebrow="A story in four chapters"
        title={<>Three owners. Twelve businesses. One headquarters.</>}
        subtitle="Peter in Europe, Hannah in the USA and Saman in Sri Lanka share one portfolio — and one set of problems. This is the story of how the whole Minchi ecosystem carried them from chaos to clarity, chapter by chapter."
        cta={{ label: 'Start Your Own Story', to: '/contact' }}
        belowCta={
          <Reveal delay={3}>
            <p className="mt-6 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-semibold uppercase tracking-[0.18em] text-navy-400">
              <Sparkles className="h-3.5 w-3.5 text-brand-orange" />
              The owners · The meeting · The journey · One year later
            </p>
          </Reveal>
        }
      >
        <Reveal delay={4}>
          <div className="mt-0 max-w-none">
            <JourneyIllustration />
          </div>
        </Reveal>
      </PageHero>

      {/* ===== Chapter I — Meet the owners and their pain points ===== */}
      <section className="relative py-24 lg:py-32">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <ChapterMarker chapter="Chapter One" title="Three owners, three time zones, one headache." />
          <Reveal delay={2}>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-navy-500">
              They never signed up for the admin. Together they own a portfolio of cafes, restaurants, a hostel, hotels, a surf camp and boutique shops across Sri Lanka — but every day, the information they need to run it lives somewhere else.
            </p>
          </Reveal>

          <div className="mt-14 grid gap-6 lg:grid-cols-3">
            {owners.map((o, i) => (
              <Reveal key={o.place} delay={(i + 1) as 1 | 2 | 3}>
                <div className="flex h-full flex-col rounded-3xl bg-white border border-navy-100 p-8 transition-all duration-500 hover:shadow-[0_20px_50px_-20px_rgba(21,22,42,0.15)] hover:-translate-y-1">
                  <OwnerAvatar code={o.code} tone={i === 0 ? '#2E3454' : i === 1 ? '#FF5C1A' : '#B45309'} toneName={o.place} />
                  <p className="mt-5 text-xs font-semibold uppercase tracking-[0.18em] text-navy-400">{o.place}</p>
                  <h3 className="mt-1 font-display text-2xl font-semibold text-navy-800">{o.name}</h3>
                  <p className="mt-1 text-sm font-semibold gradient-brand-text">{o.role}</p>
                  <ul className="mt-6 space-y-3 border-t border-navy-100 pt-6">
                    {o.pains.map((pain) => (
                      <li key={pain} className="flex items-start gap-2.5">
                        <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-brand-orange/70" />
                        <span className="text-sm leading-relaxed text-navy-500">{pain}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal delay={2}>
            <div className="mt-12 rounded-3xl border border-navy-100 bg-white p-8 lg:p-10">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-navy-400">Their shared portfolio in Sri Lanka</p>
              <div className="mt-6 grid gap-4 sm:grid-cols-3 lg:grid-cols-6">
                {portfolio.map((p) => (
                  <div key={p.label} className="rounded-2xl bg-navy-50/60 px-4 py-5 text-center">
                    <p.icon className="mx-auto h-5 w-5 text-navy-800" />
                    <p className="mt-3 text-sm font-semibold text-navy-800">{p.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ===== Chapter II — The meeting ===== */}
      <section className="relative py-24 lg:py-32 bg-navy-50/40">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="grid items-center gap-14 lg:grid-cols-2">
            <div>
              <ChapterMarker chapter="Chapter Two" title="Then, the three owners meet Minchi." />
              <Reveal delay={2}>
                <p className="mt-6 text-lg leading-relaxed text-navy-500">
                  Scattered receipts, late numbers, spreadsheets nobody trusts — the problems were never about effort. They were about information with nowhere to go.
                </p>
              </Reveal>
              <Reveal delay={3}>
                <p className="mt-4 text-lg leading-relaxed text-navy-500">
                  Minchi changes the shape of the problem. Instead of twelve disconnected businesses, the owners get one organised headquarters: people who manage the information, apps that capture it at the source, and a single place where every document, number and question ends up.
                </p>
              </Reveal>
              <Reveal delay={4}>
                <div className="mt-8 flex flex-wrap items-center gap-3">
                  <span className="rounded-full bg-navy-50 px-4 py-2 text-xs font-semibold text-navy-500 line-through decoration-brand-orange/60">Shoeboxes of receipts</span>
                  <span className="rounded-full bg-navy-50 px-4 py-2 text-xs font-semibold text-navy-500 line-through decoration-brand-orange/60">Spreadsheets by email</span>
                  <span className="rounded-full bg-navy-50 px-4 py-2 text-xs font-semibold text-navy-500 line-through decoration-brand-orange/60">Guessing games</span>
                </div>
              </Reveal>
            </div>
            <Reveal delay={2}>
              <div className="rounded-3xl border border-navy-100 bg-white p-6 lg:p-8">
                <TangleScene />
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ===== Chapter III — The journey, step by step ===== */}
      <section className="relative py-24 lg:py-32">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <ChapterMarker chapter="Chapter Three" title="How the ecosystem carries them." />
          <Reveal delay={2}>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-navy-500">
              Seven moments, told the way the owners lived them — each one retiring an old headache for good.
            </p>
          </Reveal>

          <div className="mt-16 space-y-10">
            {journeySteps.map((s, i) => (
              <Reveal key={s.num} delay={1}>
                <div className={`grid items-center gap-8 lg:grid-cols-2 ${i % 2 === 1 ? 'lg:[&>*:first-child]:order-2' : ''}`}>
                  <div className={`relative ${i % 2 === 1 ? 'lg:pl-16' : 'lg:pr-16'}`}>
                    <span className="pointer-events-none absolute -top-8 left-0 font-display text-[7rem] leading-none font-bold text-navy-800/5 select-none">
                      {s.num}
                    </span>
                    <span className="relative inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-brand-orange">
                      <Sparkles className="h-3.5 w-3.5" />
                      {s.label}
                    </span>
                    <h3 className="relative mt-3 font-display text-2xl lg:text-3xl font-bold tracking-tightest text-navy-800">
                      {s.title}
                    </h3>
                    <p className="relative mt-4 text-navy-500 leading-relaxed">
                      {s.body}
                    </p>
                    <p className="relative mt-4 inline-flex items-start gap-2 rounded-full bg-brand-orange/[0.07] px-4 py-2 text-xs font-semibold text-navy-600">
                      <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-brand-orange" />
                      {s.relief}
                    </p>
                    <figure className="relative mt-6 border-l-2 border-brand-orange/40 pl-5">
                      <blockquote className="text-sm italic leading-relaxed text-navy-600">“{s.quote}”</blockquote>
                      <figcaption className="mt-2 text-xs font-semibold uppercase tracking-[0.14em] text-navy-400">— {s.author}</figcaption>
                    </figure>
                  </div>
                  <div className="rounded-3xl border border-navy-100 bg-navy-50/40 p-6 lg:p-8">
                    <MiniScene index={i} />
                  </div>
                </div>
                {i < journeySteps.length - 1 && (
                  <div className="my-10 flex justify-center">
                    <span className="h-14 w-px bg-gradient-to-b from-brand-orange/40 to-navy-100" />
                  </div>
                )}
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ===== Chapter IV — One year later ===== */}
      <section className="relative py-24 lg:py-32 bg-navy-50/40">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="grid gap-12 lg:grid-cols-[1fr_1.2fr] items-start">
            <div>
              <ChapterMarker chapter="Chapter Four" title="One year later — what actually lands in their hands." />
              <Reveal delay={2}>
                <p className="mt-6 text-navy-500 leading-relaxed">
                  Behind the scenes, the ecosystem keeps working. In the owners' hands, it becomes remarkably simple — a clear picture of every business, every month, with nothing for them to run.
                </p>
              </Reveal>
            </div>
            <Reveal delay={2}>
              <ul className="space-y-3">
                {[
                  'Monthly reports for every business, in one format you can read in minutes',
                  'Live numbers for today’s sales, stock and bills — not last month’s guesses',
                  'Professionals who already know your records before the first call',
                  'Information from connected business systems, brought into the same headquarters',
                  'One place to ask any question and get a grounded answer',
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3 rounded-2xl border border-navy-100 bg-white px-6 py-5 transition-colors duration-300 hover:border-navy-200">
                    <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full gradient-brand">
                      <Check className="h-3 w-3 text-white" />
                    </span>
                    <span className="text-sm text-navy-700">{item}</span>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ===== The moral — collaboration loop ===== */}
      <section className="relative py-24 lg:py-32 bg-navy-800 overflow-hidden">
        <div className="absolute inset-0 grid-bg-navy opacity-40" aria-hidden />
        <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="max-w-2xl">
            <Reveal>
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-navy-300">The moral of the story</span>
            </Reveal>
            <Reveal delay={1}>
              <h2 className="mt-5 font-display text-4xl lg:text-5xl font-bold leading-[1.05] tracking-tightest text-white">
                Everyone works from the same truth.
              </h2>
            </Reveal>
          </div>

          <div className="mt-14 grid gap-px overflow-hidden rounded-3xl border border-white/10 bg-white/10 lg:grid-cols-5">
            {collaboration.map((c, i) => (
              <Reveal key={c.title} delay={((i % 5) + 1) as 1 | 2 | 3 | 4 | 5}>
                <div className="h-full bg-navy-800 px-6 py-8">
                  <span className="font-display text-sm font-bold gradient-brand-text">{String(i + 1).padStart(2, '0')}</span>
                  <h3 className="mt-3 font-display text-lg font-semibold text-white">{c.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-navy-200">{c.body}</p>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal delay={2}>
            <div className="mt-14 flex flex-col items-center text-center">
              <div className="flex items-center gap-3 text-sm text-navy-200">
                <Globe2 className="h-4 w-4 text-brand-yellow" />
                Europe · USA · Sri Lanka — one ecosystem, working around the clock.
              </div>
              <Link
                to="/contact"
                className="group mt-8 inline-flex items-center gap-2 rounded-full gradient-brand px-7 py-4 text-sm font-semibold text-white transition-all duration-300 hover:gap-3 hover:shadow-[0_16px_40px_-12px_rgba(255,92,26,0.5)]"
              >
                Put Minchi to work for your portfolio
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
