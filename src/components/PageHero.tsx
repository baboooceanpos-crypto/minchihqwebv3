import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import Reveal from './Reveal';

interface PageHeroProps {
  eyebrow: string;
  title: ReactNode;
  subtitle: string;
  cta?: { label: string; to: string };
  children?: ReactNode;
  belowCta?: ReactNode;
}

export default function PageHero({ eyebrow, title, subtitle, cta, children, belowCta }: PageHeroProps) {
  return (
    <section className="relative pt-32 lg:pt-44 pb-16 lg:pb-24 overflow-hidden">
      <div className="absolute inset-0 grid-bg opacity-60" aria-hidden />
      <div className="absolute top-0 right-0 h-[500px] w-[500px] rounded-full opacity-[0.04] blur-3xl gradient-brand" aria-hidden />
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className={children ? 'grid items-center gap-12 lg:grid-cols-[1fr_1fr]' : ''}>
          <div>
            <Reveal>
              <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-navy-400">
                <span className="h-px w-8 gradient-brand" />
                {eyebrow}
              </span>
            </Reveal>
            <Reveal delay={1}>
              <h1 className="mt-6 max-w-4xl font-display text-4xl sm:text-5xl lg:text-6xl font-bold leading-[1.05] tracking-tightest text-navy-800">
                {title}
              </h1>
            </Reveal>
            <Reveal delay={2}>
              <p className="mt-6 max-w-2xl text-lg leading-relaxed text-navy-500">{subtitle}</p>
            </Reveal>
            {cta && (
              <Reveal delay={3}>
                <Link
                  to={cta.to}
                  className="group mt-8 inline-flex items-center gap-2 rounded-full bg-navy-800 px-6 py-3.5 text-sm font-semibold text-white transition-all duration-300 hover:bg-navy-700 hover:gap-3"
                >
                  {cta.label}
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
                </Link>
              </Reveal>
            )}
            {belowCta}
          </div>
          {children && <div className="lg:pl-4">{children}</div>}
        </div>
      </div>
    </section>
  );
}
