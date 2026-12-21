import { Link } from 'react-router-dom';
import { ArrowRight, Send } from 'lucide-react';
import Reveal from './Reveal';
import useInView from '../lib/useInView';
import useReplayCycle from '../lib/useReplayCycle';

const suggested = [
  'How is my business performing this month?',
  'Where is most of my cash currently held?',
  'What changed compared with last month?',
  'Show me the expenses recorded this week.',
  'Are there any important changes I should know about?',
];

const REPLAY_MS = 6000;

function ChatVisual() {
  const { ref, inView } = useInView<HTMLDivElement>(0.25);
  const cycle = useReplayCycle(inView, REPLAY_MS);

  return (
    <div
      ref={ref}
      className="relative rounded-3xl bg-navy-800 p-6 sm:p-8 shadow-[0_32px_80px_-32px_rgba(21,22,42,0.45)]"
    >
      <div className="absolute inset-0 grid-bg-navy opacity-30 rounded-3xl" aria-hidden />
      <div className="relative" key={cycle}>
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-full gradient-brand">
              <img src="/Minchi_Logo.png" alt="" className="h-5 w-5 object-contain" aria-hidden="true" />
            </span>
            <div>
              <p className="font-display text-sm font-bold text-white">Minchi</p>
              <p className="text-[11px] text-navy-300">Your business assistant</p>
            </div>
          </div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1.5 text-[11px] font-semibold text-white">
            <span className="h-1.5 w-1.5 rounded-full bg-brand-yellow animate-pulse-soft" />
            Sample view
          </span>
        </div>

        <div className="mt-6 space-y-4">
          <div className={`flex justify-end ${inView ? 'animate-chat-in' : 'opacity-0'}`}>
            <div className="max-w-[85%] rounded-2xl rounded-br-md bg-white/[0.08] border border-white/10 px-4 py-3">
              <p className="text-sm leading-relaxed text-white">
                How is my business performing this month?
              </p>
            </div>
          </div>
          <div className={`flex items-start gap-3 ${inView ? 'animate-chat-in' : 'opacity-0'}`} style={{ animationDelay: '600ms' }}>
            <span className="mt-1 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full gradient-brand">
              <img src="/Minchi_Logo.png" alt="" className="h-4 w-4 object-contain" aria-hidden="true" />
            </span>
            <div className="max-w-[85%] rounded-2xl rounded-bl-md bg-white/[0.04] border border-white/10 px-4 py-3">
              <p className="text-sm leading-relaxed text-white">
                Your businesses recorded <span className="font-semibold">LKR 1.11M</span> in income
                this month, up <span className="font-semibold text-brand-yellow">12.4%</span> on
                last month. The restaurant led growth, while villa income eased slightly.
              </p>
              <p className="mt-2 text-[11px] leading-snug text-navy-300">
                Based on the information available in your MinchiHQ headquarters. Sample answer
                with illustrative figures.
              </p>
            </div>
          </div>
        </div>

        <div className="mt-6">
          <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-navy-300">
            Try asking
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            {suggested.map((q, i) => (
              <span
                key={q}
                className={`cursor-default rounded-full bg-white/[0.06] border border-white/10 px-3.5 py-2 text-[11px] text-navy-100 transition-colors duration-300 hover:bg-white/[0.12] ${
                  inView ? 'animate-chat-in' : 'opacity-0'
                }`}
                style={{ animationDelay: `${1100 + i * 120}ms` }}
              >
                {q}
              </span>
            ))}
          </div>
        </div>

        <div className={`mt-6 flex items-center gap-3 rounded-full bg-white/[0.06] border border-white/10 px-4 py-3 ${inView ? 'animate-chat-in' : 'opacity-0'}`} style={{ animationDelay: '1750ms' }}>
          <span className="flex-1 select-none text-sm text-navy-300">
            Ask a question about your business…
          </span>
          <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full gradient-brand">
            <Send className="h-3.5 w-3.5 text-white" />
          </span>
        </div>
      </div>
    </div>
  );
}

export default function AskMinchi() {
  return (
    <section className="relative py-24 lg:py-32 overflow-hidden">
      <div className="absolute -left-32 top-1/3 h-72 w-72 rounded-full bg-brand-orange opacity-[0.05] blur-3xl" aria-hidden />
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="grid items-center gap-12 lg:gap-16 lg:grid-cols-2">
          <div>
            <Reveal>
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-navy-400">
                Ask Minchi
              </span>
            </Reveal>
            <Reveal delay={1}>
              <h2 className="mt-5 font-display text-4xl lg:text-5xl font-bold leading-[1.05] tracking-tightest text-navy-800">
                Your business has answers. <span className="gradient-brand-text">Just ask.</span>
              </h2>
            </Reveal>
            <Reveal delay={2}>
              <p className="mt-6 text-lg text-navy-500 leading-relaxed">
                Have questions about your business? Ask Minchi. Get meaningful answers from the
                business information available in your MinchiHQ headquarters, understand important
                details and explore your business through a simple conversation.
              </p>
              <p className="mt-4 text-lg text-navy-500 leading-relaxed">
                Less searching. More understanding.
              </p>
            </Reveal>
            <Reveal delay={3}>
              <p className="mt-6 font-display text-xl font-semibold text-navy-800">
                Ask Anything. <span className="gradient-brand-text">Understand Everything.</span>
              </p>
            </Reveal>
            <Reveal delay={4}>
              <Link
                to="/ai"
                className="group mt-8 inline-flex items-center gap-2 rounded-full gradient-brand px-7 py-4 text-sm font-semibold text-white transition-all duration-300 hover:gap-3 hover:shadow-[0_16px_40px_-12px_rgba(255,92,26,0.5)]"
              >
                Meet Minchi
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
              </Link>
            </Reveal>
          </div>

          <Reveal delay={2}>
            <ChatVisual />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
