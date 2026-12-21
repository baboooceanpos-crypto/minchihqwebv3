import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ArrowDownRight,
  ArrowUpRight,
  TrendingUp,
  TriangleAlert,
} from 'lucide-react';
import Reveal from './Reveal';
import useInView from '../lib/useInView';
import useCountUp from '../lib/useCountUp';
import useReplayCycle from '../lib/useReplayCycle';

const areaRows = [
  { name: 'Restaurant', value: 'LKR 486,000', change: '+12.4%', up: true, width: '92%' },
  { name: 'Café & Bar', value: 'LKR 312,000', change: '+6.1%', up: true, width: '68%' },
  { name: 'Boutique Villa', value: 'LKR 214,000', change: '-3.2%', up: false, width: '51%' },
  { name: 'Retail Corner', value: 'LKR 96,500', change: '+1.8%', up: true, width: '27%' },
];

const monthlyBars = [
  { month: 'Aug', income: 42, expense: 30 },
  { month: 'Sep', income: 48, expense: 32 },
  { month: 'Oct', income: 40, expense: 35 },
  { month: 'Nov', income: 56, expense: 38 },
  { month: 'Dec', income: 64, expense: 41 },
  { month: 'Jan', income: 72, expense: 44 },
];

const REPLAY_MS = 7000;

function PanelContent({ inView }: { inView: boolean }) {
  const total = useCountUp(1108500, inView);

  return (
    <div className="relative">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-navy-300">
            Insights · illustrative
          </p>
          <p className="mt-3 font-display text-3xl font-bold tracking-tightest text-white tabular-nums">
            LKR {total.toLocaleString('en-US')}
          </p>
          <p className="mt-1 text-xs text-navy-300">Total income this month, across your business</p>
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1.5 text-[11px] font-semibold text-white">
          <span className="h-1.5 w-1.5 rounded-full bg-brand-yellow animate-pulse-soft" />
          Sample view
        </span>
      </div>

      <div className="mt-6 grid gap-3 sm:grid-cols-2">
        <div className={`rounded-2xl bg-white/[0.04] border border-white/10 p-4 ${inView ? 'animate-chat-in' : 'opacity-0'}`}>
          <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-navy-200">
            Income
          </p>
          <p className="mt-2 flex items-center gap-2 font-display text-xl font-bold text-white">
            LKR 1.11M
            <span className="inline-flex items-center gap-0.5 rounded-full bg-emerald-400/15 px-2 py-0.5 text-[10px] font-semibold text-emerald-300">
              <ArrowUpRight className="h-3 w-3" />
              12.4%
            </span>
          </p>
        </div>
        <div className={`rounded-2xl bg-white/[0.04] border border-white/10 p-4 ${inView ? 'animate-chat-in' : 'opacity-0'}`} style={{ animationDelay: '150ms' }}>
          <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-navy-200">
            Expenses
          </p>
          <p className="mt-2 flex items-center gap-2 font-display text-xl font-bold text-white">
            LKR 614K
            <span className="inline-flex items-center gap-0.5 rounded-full bg-white/10 px-2 py-0.5 text-[10px] font-semibold text-navy-100">
              <ArrowDownRight className="h-3 w-3" />
              4.2%
            </span>
          </p>
        </div>
      </div>

      <div className={`mt-6 rounded-2xl bg-white/[0.04] border border-white/10 p-4 ${inView ? 'animate-chat-in' : 'opacity-0'}`} style={{ animationDelay: '300ms' }}>
        <div className="flex items-center justify-between">
          <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-navy-200">
            Income vs expenses · last 6 months
          </p>
          <div className="flex items-center gap-3 text-[10px] text-navy-300">
            <span className="flex items-center gap-1.5">
              <span className="h-1.5 w-1.5 rounded-full bg-brand-orange" /> Income
            </span>
            <span className="flex items-center gap-1.5">
              <span className="h-1.5 w-1.5 rounded-full bg-navy-300" /> Expenses
            </span>
          </div>
        </div>
        <div className="mt-4 flex h-28 items-end gap-3">
          {monthlyBars.map((m, i) => (
            <div key={m.month} className="flex flex-1 flex-col items-center gap-2">
              <div className="flex h-full w-full items-end justify-center gap-1">
                <div
                  className={`w-2.5 rounded-t-full bg-gradient-to-t from-brand-orange to-brand-yellow ${inView ? 'anim-bar' : ''}`}
                  style={{ '--bar-h': `${m.income}%`, animationDelay: `${i * 90}ms` } as React.CSSProperties}
                />
                <div
                  className={`w-2.5 rounded-t-full bg-white/20 ${inView ? 'anim-bar' : ''}`}
                  style={{ '--bar-h': `${m.expense}%`, animationDelay: `${i * 90 + 120}ms` } as React.CSSProperties}
                />
              </div>
              <span className="text-[10px] text-navy-300">{m.month}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-6 space-y-2.5">
        {areaRows.map((a, i) => (
          <Reveal key={a.name} delay={((i % 4) + 1) as 1 | 2 | 3 | 4}>
            <div className="rounded-2xl bg-white/[0.04] border border-white/10 px-4 py-3">
              <div className="flex items-center justify-between gap-3">
                <span className="truncate text-sm font-semibold text-white">{a.name}</span>
                <span className="flex shrink-0 items-center gap-2">
                  <span className="font-display text-sm font-bold text-white">{a.value}</span>
                  <span
                    className={`text-[11px] font-semibold ${
                      a.up ? 'text-emerald-300' : 'text-brand-yellow'
                    }`}
                  >
                    {a.change}
                  </span>
                </span>
              </div>
              <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-white/10">
                <div
                  className={`h-full rounded-full ${a.up ? 'gradient-brand' : 'bg-white/30'} ${inView ? 'fill-x' : ''}`}
                  style={{ '--bar-w': a.width, animationDelay: `${300 + i * 120}ms` } as React.CSSProperties}
                />
              </div>
            </div>
          </Reveal>
        ))}
      </div>

      <div className="mt-6 grid gap-3 sm:grid-cols-2">
        <div className={`flex items-start gap-3 rounded-2xl bg-brand-orange/10 border border-brand-orange/25 p-4 transition-transform duration-500 hover:-translate-y-0.5 ${inView ? 'animate-chat-in' : 'opacity-0'}`} style={{ animationDelay: '400ms' }}>
          <TriangleAlert className="mt-0.5 h-4 w-4 shrink-0 text-brand-yellow animate-pulse-soft" />
          <div>
            <p className="text-xs font-semibold text-white">Villa income is trending down</p>
            <p className="mt-1 text-[11px] leading-snug text-navy-200">
              November and December both fell compared with earlier months.
            </p>
          </div>
        </div>
        <div className={`flex items-start gap-3 rounded-2xl bg-white/[0.04] border border-white/10 p-4 transition-transform duration-500 hover:-translate-y-0.5 ${inView ? 'animate-chat-in' : 'opacity-0'}`} style={{ animationDelay: '550ms' }}>
          <TrendingUp className="mt-0.5 h-4 w-4 shrink-0 text-brand-yellow" />
          <div>
            <p className="text-xs font-semibold text-white">January is your strongest month</p>
            <p className="mt-1 text-[11px] leading-snug text-navy-200">
              Income grew for three months in a row across the group.
            </p>
          </div>
        </div>
      </div>

      <p className="mt-5 text-[11px] leading-snug text-navy-300">
        Illustrative view with sample figures. Numbers shown are examples, not live data.
      </p>
    </div>
  );
}

function InsightsVisual() {
  const { ref, inView } = useInView<HTMLDivElement>(0.25);
  const cycle = useReplayCycle(inView, REPLAY_MS);

  return (
    <div
      ref={ref}
      className="relative rounded-3xl bg-navy-800 p-6 sm:p-8 shadow-[0_32px_80px_-32px_rgba(21,22,42,0.45)]"
    >
      <div className="absolute inset-0 grid-bg-navy opacity-30 rounded-3xl" aria-hidden />
      <PanelContent key={cycle} inView={inView} />
    </div>
  );
}

export default function ExploreInsights() {
  return (
    <section className="relative py-24 lg:py-32 bg-navy-50/40">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="grid items-center gap-12 lg:gap-16 lg:grid-cols-2">
          <div className="lg:order-1">
            <Reveal>
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-navy-400">
                Explore Insights
              </span>
            </Reveal>
            <Reveal delay={1}>
              <h2 className="mt-5 font-display text-4xl lg:text-5xl font-bold leading-[1.05] tracking-tightest text-navy-800">
                See beyond the numbers.
              </h2>
            </Reveal>
            <Reveal delay={2}>
              <p className="mt-6 text-lg text-navy-500 leading-relaxed">
                Understand what is happening across your business. Explore performance, discover
                trends, identify unusual changes and uncover opportunities through meaningful
                business insights.
              </p>
              <p className="mt-4 text-lg text-navy-500 leading-relaxed">
                From everyday activity to the bigger picture, see your business more clearly.
              </p>
            </Reveal>
            <Reveal delay={3}>
              <p className="mt-6 font-display text-xl font-semibold text-navy-800">
                Understand What Is Happening.{' '}
                <span className="gradient-brand-text">Across Every Area.</span>
              </p>
            </Reveal>
            <Reveal delay={4}>
              <Link
                to="/how-it-works"
                className="group mt-8 inline-flex items-center gap-2 rounded-full gradient-brand px-7 py-4 text-sm font-semibold text-white transition-all duration-300 hover:gap-3 hover:shadow-[0_16px_40px_-12px_rgba(255,92,26,0.5)]"
              >
                Explore MinchiHQ
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
              </Link>
            </Reveal>
          </div>
          <Reveal delay={2} className="lg:order-2">
            <InsightsVisual />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
