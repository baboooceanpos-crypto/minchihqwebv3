import { Link } from 'react-router-dom';
import { ArrowRight, Wallet, ArrowDownLeft, ArrowUpRight, Landmark, Users, Receipt, Banknote, TrendingUp } from 'lucide-react';
import PageHero from '../components/PageHero';
import Reveal from '../components/Reveal';
import Seo from '../components/Seo';
import SolutionCrossLinks from '../components/SolutionCrossLinks';
import { DeviceMockup } from '../components/Illustrations';
import { baseSchemas, webPageSchema, breadcrumbSchema } from '../lib/seo';
import type { ReactNode } from 'react';

const modules = [
  { name: 'Foods', desc: 'Restaurant and cafe point of sale with real-time sales tracking.' },
  { name: 'Sales', desc: 'Manage sales orders, customers and transactions across channels.' },
  { name: 'Stock', desc: 'Track inventory, stock movements and warehouse levels live.' },
  { name: 'Bills', desc: 'Record and manage supplier bills, expenses and payment cycles.' },
  { name: 'Staff', desc: 'Manage employees, shifts, attendance and staff-related records.' },
  { name: 'Stays', desc: 'Handle bookings, rooms and guest operations for hospitality.' },
  { name: 'Events', desc: 'Plan, schedule and manage events and associated operations.' },
  { name: 'Assets', desc: 'Track business assets, depreciation and operational equipment.' },
];

/* Each module gets a clean, uniform mini-UI: a header bar, one focal
   element, and a single gradient accent. Consistent padding & spacing. */
function ModuleCard({ name, desc, index }: { name: string; desc: string; index: number }) {
  return (
    <div className="group h-full rounded-3xl bg-white border border-navy-100 overflow-hidden transition-all duration-500 hover:shadow-[0_20px_50px_-20px_rgba(21,22,42,0.15)] hover:-translate-y-1 hover:border-navy-200">
      <div className="relative h-36 bg-navy-50/40 border-b border-navy-100 overflow-hidden flex items-center justify-center">
        <div className="absolute inset-0 grid-bg opacity-30" aria-hidden />
        <ModuleVisual index={index} />
      </div>
      <div className="p-6">
        <h3 className="font-display text-lg font-semibold text-navy-800">{name}</h3>
        <p className="mt-2 text-sm leading-relaxed text-navy-500">{desc}</p>
      </div>
    </div>
  );
}

function ModuleVisual({ index }: { index: number }) {
  // A shared clean "app window" chrome with one unique focal chart inside.
  const visuals: ReactNode[] = [
    // 0 Foods & POS — receipt + total
    <g key="0">
      <rect x="52" y="20" width="56" height="80" rx="6" fill="white" stroke="#15162A" strokeOpacity="0.1" />
      <rect x="58" y="28" width="32" height="3" rx="1.5" fill="#15162A" fillOpacity="0.15" />
      <rect x="58" y="38" width="44" height="2" rx="1" fill="#15162A" fillOpacity="0.08" />
      <rect x="58" y="46" width="38" height="2" rx="1" fill="#15162A" fillOpacity="0.08" />
      <rect x="58" y="54" width="44" height="2" rx="1" fill="#15162A" fillOpacity="0.08" />
      <line x1="58" y1="64" x2="102" y2="64" stroke="#15162A" strokeOpacity="0.1" strokeDasharray="2 2" />
      <rect x="58" y="72" width="24" height="4" rx="2" fill="#15162A" fillOpacity="0.15" />
      <rect x="84" y="70" width="20" height="8" rx="2" fill="url(#mg)" />
    </g>,
    // 1 Sales — line chart
    <g key="1">
      <rect x="36" y="22" width="88" height="56" rx="8" fill="white" stroke="#15162A" strokeOpacity="0.08" />
      <path d="M46 66 L60 54 L74 60 L88 44 L102 50 L114 38" stroke="url(#mg)" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="114" cy="38" r="3" fill="url(#mg)" />
    </g>,
    // 2 Stock — bars
    <g key="2">
      <rect x="36" y="22" width="88" height="56" rx="8" fill="white" stroke="#15162A" strokeOpacity="0.08" />
      {[44, 56, 48, 66, 58].map((h, i) => (
        <rect key={i} x={46 + i * 14} y={70 - h * 0.5} width="8" height={h * 0.5} rx="2" fill={i === 3 ? 'url(#mg)' : '#15162A'} fillOpacity={i === 3 ? '1' : '0.12'} />
      ))}
    </g>,
    // 3 Bills — list with amounts
    <g key="3">
      <rect x="36" y="22" width="88" height="56" rx="8" fill="white" stroke="#15162A" strokeOpacity="0.08" />
      {[0, 1, 2].map((i) => (
        <g key={i}>
          <rect x="44" y={30 + i * 15} width="36" height="3" rx="1.5" fill="#15162A" fillOpacity="0.1" />
          <rect x="92" y={29 + i * 15} width="24" height="5" rx="2.5" fill={i === 0 ? 'url(#mg)' : '#15162A'} fillOpacity={i === 0 ? '1' : '0.1'} />
        </g>
      ))}
    </g>,
    // 4 Staff — avatar rows
    <g key="4">
      <rect x="36" y="22" width="88" height="56" rx="8" fill="white" stroke="#15162A" strokeOpacity="0.08" />
      {[0, 1, 2].map((i) => (
        <g key={i}>
          <circle cx="50" cy={34 + i * 15} r="5" fill="#15162A" fillOpacity="0.1" />
          <rect x="60" y={31 + i * 15} width="40" height="3" rx="1.5" fill="#15162A" fillOpacity="0.1" />
          <rect x="104" y={30 + i * 15} width="14" height="5" rx="2.5" fill={i === 0 ? 'url(#mg)' : '#15162A'} fillOpacity={i === 0 ? '1' : '0.08'} />
        </g>
      ))}
    </g>,
    // 5 Stays — room grid
    <g key="5">
      <rect x="36" y="22" width="88" height="56" rx="8" fill="white" stroke="#15162A" strokeOpacity="0.08" />
      {[0, 1, 2].map((row) =>
        [0, 1, 2, 3].map((col) => {
          const filled = (row + col) % 3 === 0;
          return (
            <rect
              key={`${row}-${col}`}
              x={44 + col * 18}
              y={30 + row * 14}
              width="14"
              height="10"
              rx="2"
              fill={filled ? 'url(#mg)' : '#15162A'}
              fillOpacity={filled ? '0.8' : '0.08'}
            />
          );
        })
      )}
    </g>,
    // 6 Events — calendar
    <g key="6">
      <rect x="36" y="22" width="88" height="56" rx="8" fill="white" stroke="#15162A" strokeOpacity="0.08" />
      <rect x="36" y="22" width="88" height="14" rx="8" fill="#15162A" fillOpacity="0.06" />
      <rect x="72" y="44" width="16" height="16" rx="3" fill="url(#mg)" />
      <rect x="50" y="44" width="16" height="16" rx="3" fill="#15162A" fillOpacity="0.08" />
      <rect x="94" y="44" width="16" height="16" rx="3" fill="#15162A" fillOpacity="0.08" />
      <rect x="50" y="64" width="60" height="3" rx="1.5" fill="#15162A" fillOpacity="0.08" />
    </g>,
    // 7 Assets — depreciation curve
    <g key="7">
      <rect x="36" y="22" width="88" height="56" rx="8" fill="white" stroke="#15162A" strokeOpacity="0.08" />
      <path d="M46 32 C 60 36, 74 48, 88 56 C 100 62, 108 64, 114 66" stroke="url(#mg)" strokeWidth="2" fill="none" strokeLinecap="round" />
      <circle cx="46" cy="32" r="3" fill="#15162A" fillOpacity="0.2" />
      <circle cx="114" cy="66" r="3" fill="url(#mg)" />
    </g>,
  ];

  return (
    <svg viewBox="0 0 160 120" className="relative w-full h-full" fill="none" aria-hidden>
      <defs>
        <linearGradient id="mg" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#FF5C1A" />
          <stop offset="100%" stopColor="#FFCB01" />
        </linearGradient>
      </defs>
      {visuals[index % visuals.length]}
    </svg>
  );
}

export default function Apps() {
  return (
    <>
      <Seo
        title="Minchi Apps | Business Applications & Core Finance"
        description="Minchi Apps gives your team complete business applications for daily operations — POS, sales, stock, bills, staff, stays, events and assets — connected to one core Finance module."
        path="/apps"
        structuredData={[
          ...baseSchemas(),
          webPageSchema(
            'Minchi Apps | Business Applications & Core Finance',
            '/apps',
            'Complete business applications for daily operations — POS, sales, stock, bills, staff and more, connected to one core Finance module.'
          ),
          breadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'Minchi Apps', path: '/apps' },
          ]),
        ]}
      />
      <PageHero
        eyebrow="Minchi Apps"
        title={<>Your entire business. One complete solution.</>}
        subtitle="Manage sales, stock, bills, assets, staff and more. Everything your business needs, including POS, in one connected system."
        cta={{ label: "Talk to Our Team", to: '/contact' }}
      >
        <Reveal delay={5}>
          <div>
            <DeviceMockup className="w-full" />
          </div>
        </Reveal>
      </PageHero>

      {/* ===== Finance — core module ===== */}
      <section className="relative pt-20 lg:pt-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <Reveal>
            <div className="relative overflow-hidden rounded-3xl bg-navy-800 p-8 lg:p-12">
              <div className="absolute inset-0 grid-bg-navy opacity-40" aria-hidden />
              <div className="absolute -top-24 -right-24 h-72 w-72 rounded-full opacity-10 blur-3xl gradient-brand animate-gradient-shift" aria-hidden />
              <div className="relative grid items-center gap-12 lg:grid-cols-[1.1fr_1fr]">
                <div>
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-white">
                      <span className="relative flex h-2 w-2">
                        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-brand-yellow opacity-75" />
                        <span className="relative inline-flex h-2 w-2 rounded-full bg-brand-yellow" />
                      </span>
                      Core module
                    </span>
                  </div>
                  <div className="mt-6 flex items-center gap-3">
                    <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl gradient-brand">
                      <Wallet className="h-6 w-6 text-white" />
                    </span>
                    <h2 className="font-display text-3xl lg:text-4xl font-bold tracking-tightest text-white">
                      Minchi Finance.
                    </h2>
                  </div>
                  <p className="mt-4 font-display text-xl font-semibold gradient-brand-text">
                    Understand your business finances.
                  </p>
                  <p className="mt-4 max-w-lg text-sm lg:text-base leading-relaxed text-navy-200">
                    One central place where all your money comes together. Finance automatically collects what you earn, spend, owe and hold — from every other Minchi module — and turns it into a picture any business owner can read at a glance.
                  </p>
                </div>

                {/* money snapshot preview */}
                <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                  {[
                    { icon: ArrowDownLeft, label: 'Money Earned', value: 'LKR 1.2M' },
                    { icon: ArrowUpRight, label: 'Money Spent', value: 'LKR 860K' },
                    { icon: TrendingUp, label: 'Money Left', value: 'LKR 340K' },
                    { icon: Users, label: 'Customers Owe You', value: 'LKR 96K' },
                    { icon: Receipt, label: 'You Owe Others', value: 'LKR 54K' },
                    { icon: Landmark, label: 'Cash & Banks', value: 'LKR 712K' },
                  ].map((c, i) => (
                    <div key={c.label} className="rounded-2xl bg-white/5 border border-white/10 p-4 transition-colors duration-300 hover:bg-white/10">
                      <c.icon className="h-4 w-4 text-brand-yellow" />
                      <p className="mt-2.5 font-display text-base font-bold text-white">{c.value}</p>
                      <p className="mt-1 text-[11px] leading-snug text-navy-300">{c.label}</p>
                      <span className="mt-2 block h-1 w-8 rounded-full gradient-brand animate-pulse-soft" style={{ animationDelay: `${i * 0.4}s` }} />
                    </div>
                  ))}
                  <div className="col-span-2 sm:col-span-3 rounded-2xl bg-white/5 border border-white/10 p-4 flex items-center gap-3">
                    <Banknote className="h-4 w-4 shrink-0 text-brand-yellow" />
                    <p className="text-xs leading-snug text-navy-200">
                      Collected automatically from Foods, Sales, Stock, Staff, Bills, Stays and Events — no double entry.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ===== Modules ===== */}
      <section className="relative py-24 lg:py-32 bg-navy-50/40">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="max-w-2xl">
            <Reveal>
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-navy-400">Modules</span>
            </Reveal>
            <Reveal delay={1}>
              <h2 className="mt-5 font-display text-4xl lg:text-5xl font-bold leading-[1.05] tracking-tightest text-navy-800">
                Everything connected. Built in.
              </h2>
            </Reveal>
            <Reveal delay={2}>
              <p className="mt-5 text-lg text-navy-500">
                Eight connected modules covering the full spectrum of business operations — every one of them feeding the core Finance module.
              </p>
            </Reveal>
          </div>

          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {modules.map((m, i) => (
              <Reveal key={m.name} delay={((i % 4) + 1) as 1 | 2 | 3 | 4 | 5}>
                <ModuleCard name={m.name} desc={m.desc} index={i} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ===== Real-time feature ===== */}
      <section className="relative py-24 lg:py-32 bg-navy-800 overflow-hidden">
        <div className="absolute inset-0 grid-bg-navy opacity-40" aria-hidden />
        <div className="absolute top-1/3 right-0 h-[400px] w-[400px] rounded-full opacity-10 blur-3xl gradient-brand animate-gradient-shift" aria-hidden />
        <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <div>
              <Reveal>
                <span className="text-xs font-semibold uppercase tracking-[0.2em] text-navy-300">Real-time</span>
              </Reveal>
              <Reveal delay={1}>
                <h2 className="mt-5 font-display text-4xl lg:text-5xl font-bold leading-[1.05] tracking-tightest text-white">
                  Information the moment it happens.
                </h2>
              </Reveal>
              <Reveal delay={2}>
                <p className="mt-6 text-lg text-navy-200 leading-relaxed max-w-lg">
                  Every sale, stock movement, bill and staff entry updates instantly across your system. Your team always works with the current picture of the business.
                </p>
              </Reveal>
              <Reveal delay={3}>
                <ul className="mt-8 space-y-3">
                  {[
                    'Live dashboards across every module',
                    'Data updates as transactions occur',
                    'Access from laptop, tablet and mobile',
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-3 text-navy-100">
                      <span className="mt-1.5 h-1.5 w-1.5 rounded-full gradient-brand" />
                      {item}
                    </li>
                  ))}
                </ul>
              </Reveal>
            </div>
            <Reveal delay={2}>
              <div className="relative">
                <div className="rounded-3xl bg-white/5 border border-white/10 p-6 backdrop-blur">
                  <div className="flex items-center justify-between pb-4 border-b border-white/10">
                    <div className="flex items-center gap-2">
                      <span className="h-2 w-2 rounded-full gradient-brand animate-pulse-soft" />
                      <span className="text-sm text-navy-200 font-medium">Live overview</span>
                    </div>
                    <span className="text-xs text-navy-300">Updated now</span>
                  </div>
                  <div className="mt-5 grid grid-cols-2 gap-4">
                    {[
                      { label: 'Sales today', value: '€12,480', trend: '+8%' },
                      { label: 'Orders', value: '342', trend: '+12%' },
                      { label: 'Stock items', value: '1,860', trend: 'stable' },
                      { label: 'Active staff', value: '24', trend: 'on shift' },
                    ].map((stat) => (
                      <div key={stat.label} className="rounded-2xl bg-white/5 p-4">
                        <p className="text-xs text-navy-300">{stat.label}</p>
                        <p className="mt-2 font-display text-2xl font-bold text-white">{stat.value}</p>
                        <p className="mt-1 text-xs gradient-brand-text font-semibold">{stat.trend}</p>
                      </div>
                    ))}
                  </div>
                  <div className="mt-4 rounded-2xl bg-white/5 p-4">
                    <p className="text-xs text-navy-300">Revenue this week</p>
                    <div className="mt-3 flex items-end gap-2 h-16">
                      {[40, 65, 50, 80, 72, 95, 60].map((h, i) => (
                        <div key={i} className="flex-1 rounded-t-md gradient-brand opacity-80" style={{ height: `${h}%` }} />
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ===== Closing ===== */}
      <section className="relative py-24 lg:py-32">
        <div className="mx-auto max-w-4xl px-5 sm:px-8 lg:px-10 text-center">
          <Reveal>
            <h2 className="font-display text-4xl lg:text-5xl font-bold leading-[1.1] tracking-tightest text-navy-800">
              Everything connected.
              <br />
              <span className="gradient-brand-text">Your business in control.</span>
            </h2>
          </Reveal>
          <Reveal delay={1}>
            <Link
              to="/contact"
              className="group mt-10 inline-flex items-center gap-2 rounded-full gradient-brand px-7 py-4 text-sm font-semibold text-white transition-all duration-300 hover:gap-3 hover:shadow-[0_16px_40px_-12px_rgba(255,92,26,0.5)]"
            >
              Talk to Our Team
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
            </Link>
          </Reveal>
        </div>
      </section>

      <SolutionCrossLinks />
    </>
  );
}
