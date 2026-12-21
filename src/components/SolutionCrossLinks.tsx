import { Link, useLocation } from 'react-router-dom';
import { ArrowRight, Check } from 'lucide-react';
import Reveal from './Reveal';

const items = [
  {
    to: '/business',
    name: 'Minchi Business',
    desc: 'A dedicated team managing your business information — records, reports and visibility.',
    dark: false,
  },
  {
    to: '/apps',
    name: 'Minchi Apps',
    desc: 'Complete business apps, including POS, for your own team to run daily operations.',
  },
  {
    to: '/ai',
    name: 'Minchi AI',
    desc: 'Intelligent analysis and plain-language answers on top of your organised data.',
    dark: false,
  },
  {
    to: '/apis',
    name: 'Minchi APIs',
    desc: 'Connect external business systems and bring information into MinchiHQ.',
    dark: false,
  },
  {
    to: '/pro',
    name: 'Minchi Pro',
    desc: 'Independent professionals — accounting, audit, tax, legal, HR and advisory.',
    dark: false,
  },
];

export default function SolutionCrossLinks() {
  const { pathname } = useLocation();
  return (
    <section className="relative py-24 lg:py-32 bg-navy-50/40">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="max-w-2xl">
          <Reveal>
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-navy-400">Explore the ecosystem</span>
          </Reveal>
          <Reveal delay={1}>
            <h2 className="mt-5 font-display text-4xl lg:text-5xl font-bold leading-[1.05] tracking-tightest text-navy-800">
              Five connected parts. One ecosystem.
            </h2>
          </Reveal>
        </div>
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
          {items.map((item, i) => {
            const active = pathname === item.to;
            return (
              <Reveal key={item.to} delay={((i % 4) + 1) as 1 | 2 | 3 | 4}>
                <Link
                  to={item.to}
                  className={`group relative flex h-full flex-col rounded-3xl p-7 transition-all duration-500 hover:-translate-y-1 ${
                    active
                      ? 'bg-navy-800 shadow-[0_24px_60px_-20px_rgba(21,22,42,0.4)] ring-2 ring-brand-orange ring-offset-2 ring-offset-navy-50/40'
                      : 'bg-white border border-navy-100 hover:border-navy-200 hover:shadow-[0_24px_60px_-20px_rgba(21,22,42,0.18)]'
                  }`}
                >
                  {active && (
                    <span className="absolute top-5 right-5 inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-white">
                      <Check className="h-3 w-3 text-brand-orange" aria-hidden />
                      You are here
                    </span>
                  )}
                  <span
                    className={`h-2 w-2 rounded-full ${active ? 'gradient-brand' : 'bg-navy-800'}`}
                    aria-hidden
                  />
                  <h3 className={`mt-5 font-display text-xl font-semibold tracking-tightest ${active ? 'text-white' : 'text-navy-800'}`}>
                    {item.name}
                  </h3>
                  <p className={`mt-3 flex-1 text-sm leading-relaxed ${active ? 'text-navy-200' : 'text-navy-500'}`}>
                    {item.desc}
                  </p>
                  <span
                    className={`mt-6 inline-flex items-center gap-2 text-sm font-semibold transition-all duration-300 group-hover:gap-3 ${
                      active ? 'text-white' : 'text-navy-800'
                    }`}
                  >
                    Learn more
                    <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                  </span>
                </Link>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
