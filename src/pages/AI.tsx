import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check, BarChart3, MessageSquare, Users, Briefcase, Building2, Sparkles, ShieldCheck } from 'lucide-react';
import PageHero from '../components/PageHero';
import Reveal from '../components/Reveal';
import Seo from '../components/Seo';
import SolutionCrossLinks from '../components/SolutionCrossLinks';
import { AIIllustration } from '../components/Illustrations';
import { baseSchemas, webPageSchema, breadcrumbSchema } from '../lib/seo';

const audiences = [
  {
    icon: Building2,
    title: 'For businesses',
    body: 'Owners and decision makers ask questions about their own business data — sales trends, stock levels, expense breakdowns, performance comparisons. Minchi AI returns clear, grounded answers drawn from your organised records.',
  },
  {
    icon: Briefcase,
    title: 'For professionals',
    body: 'Accountants, auditors, tax consultants and advisors use Minchi AI to query client data, surface anomalies, prepare summaries and support their professional work — without manual digging through records.',
  },
  {
    icon: Users,
    title: 'For internal teams',
    body: 'Our own operations and technology teams use Minchi AI to accelerate processing, verify data quality, and keep information organised at scale across every business we serve.',
  },
];

const capabilities = [
  'Ask natural-language questions about your business data',
  'Get instant summaries of sales, stock, bills and performance',
  'Surface trends, anomalies and patterns across periods',
  'Compare performance across locations, products or teams',
  'Support audit, tax and advisory work with structured answers',
  'Accelerate internal processing and data quality checks',
];

const chatExamples = [
  { q: 'How did sales compare to last month?', a: 'Sales are up 8% versus last month, driven primarily by a 14% increase in food and beverage.' },
  { q: 'Which products have low stock?', a: 'Three products are below reorder level: Arabica beans (12 units), Oat milk (8 units), and Takeaway cups (40 units).' },
  { q: 'What are our top expense categories?', a: 'Your top three expense categories this quarter are inventory purchases, staff wages, and rent.' },
];

function ChatDemo() {
  const [visible, setVisible] = useState(0);
  const total = chatExamples.length * 2;

  useEffect(() => {
    if (visible < total) {
      const t = setTimeout(() => setVisible((v) => v + 1), visible % 2 === 0 ? 1500 : 2100);
      return () => clearTimeout(t);
    }
    const t = setTimeout(() => setVisible(0), 3400);
    return () => clearTimeout(t);
  }, [visible, total]);

  const nextIsAnswer = visible < total && visible % 2 === 1;

  return (
    <div className="space-y-4">
      {chatExamples.map((ex, i) => {
        const qIndex = i * 2;
        const aIndex = i * 2 + 1;
        return (
          <div key={i} className="space-y-3">
            {visible > qIndex && (
              <div className="flex justify-end animate-chat-in">
                <div className="max-w-[80%] rounded-2xl rounded-tr-sm bg-white/10 px-4 py-3 text-sm text-white">
                  {ex.q}
                </div>
              </div>
            )}
            {visible > aIndex && (
              <div className="flex justify-start animate-chat-in">
                <div className="max-w-[85%] rounded-2xl rounded-tl-sm bg-white px-4 py-3 text-sm text-navy-700">
                  <span className="inline-flex h-5 w-5 items-center justify-center rounded-md gradient-brand mr-1.5 align-middle">
                    <Sparkles className="h-3 w-3 text-white" />
                  </span>
                  {ex.a}
                </div>
              </div>
            )}
          </div>
        );
      })}
      {nextIsAnswer && (
        <div className="flex justify-start">
          <div className="rounded-2xl rounded-tl-sm bg-white px-4 py-3">
            <span className="inline-flex items-center gap-1">
              {[0, 1, 2].map((d) => (
                <span key={d} className="h-1.5 w-1.5 rounded-full bg-navy-300 animate-pulse-soft" style={{ animationDelay: `${d * 0.25}s` }} />
              ))}
            </span>
          </div>
        </div>
      )}
    </div>
  );
}

export default function AI() {
  return (
    <>
      <Seo
        title="Minchi AI | Intelligent Business Insights"
        description="Minchi AI analyses your organised business information — ask natural-language questions, get summaries, spot trends and compare performance across periods and locations."
        path="/ai"
        structuredData={[
          ...baseSchemas(),
          webPageSchema(
            'Minchi AI | Intelligent Business Insights',
            '/ai',
            'Minchi AI turns organised business information into intelligent analysis, insights and decision support.'
          ),
          breadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'Minchi AI', path: '/ai' },
          ]),
        ]}
      />
      <PageHero
        eyebrow="Minchi AI"
        title={<>Ask your business. Get answers.</>}
        subtitle="Minchi AI analyses your organised business data and helps you make decisions — through natural-language chat, instant summaries and intelligent insights."
        cta={{ label: 'Talk to Our Team', to: '/contact' }}
      >
        <Reveal delay={4}>
          <div className="mt-0 max-w-none">
            <AIIllustration className="w-full" />
          </div>
        </Reveal>
      </PageHero>

      {/* ===== Who it serves ===== */}
      <section className="relative py-24 lg:py-32 bg-navy-50/40">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="max-w-2xl">
            <Reveal>
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-navy-400">Who it serves</span>
            </Reveal>
            <Reveal delay={1}>
              <h2 className="mt-5 font-display text-4xl lg:text-5xl font-bold leading-[1.05] tracking-tightest text-navy-800">
                Built for everyone in the ecosystem.
              </h2>
            </Reveal>
          </div>

          <div className="mt-14 grid gap-6 lg:grid-cols-3">
            {audiences.map((a, i) => (
              <Reveal key={a.title} delay={(i + 1) as 1 | 2 | 3}>
                <div className="group h-full rounded-3xl bg-white border border-navy-100 p-8 transition-all duration-500 hover:shadow-[0_20px_50px_-20px_rgba(21,22,42,0.15)] hover:-translate-y-1">
                  <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-navy-50 transition-colors duration-300 group-hover:bg-navy-800">
                    <a.icon className="h-5 w-5 text-navy-800 transition-colors duration-300 group-hover:text-white" />
                  </div>
                  <h3 className="mt-6 font-display text-xl font-semibold text-navy-800">{a.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-navy-500">{a.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ===== AI chat demo ===== */}
      <section className="relative py-24 lg:py-32">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <div>
              <Reveal>
                <span className="text-xs font-semibold uppercase tracking-[0.2em] text-navy-400">AI chat</span>
              </Reveal>
              <Reveal delay={1}>
                <h2 className="mt-5 font-display text-4xl lg:text-5xl font-bold leading-[1.05] tracking-tightest text-navy-800">
                  Talk to your business.
                </h2>
              </Reveal>
              <Reveal delay={2}>
                <p className="mt-6 text-lg text-navy-500 leading-relaxed max-w-lg">
                  Ask questions in plain language. Minchi AI reads your organised records and responds with clear, specific answers — so you can understand your business without building a single report.
                </p>
              </Reveal>
              <Reveal delay={3}>
                <ul className="mt-8 space-y-3">
                  {['No spreadsheets or report builders to learn', 'Answers grounded in your real business data', 'Ask follow-up questions and go deeper'].map((item) => (
                    <li key={item} className="flex items-start gap-3 text-navy-700">
                      <span className="mt-1.5 h-1.5 w-1.5 rounded-full gradient-brand" />
                      {item}
                    </li>
                  ))}
                </ul>
              </Reveal>
            </div>

            <Reveal delay={2}>
              <div className="rounded-3xl bg-navy-800 p-6 lg:p-8 relative overflow-hidden">
                <div className="absolute inset-0 grid-bg-navy opacity-40" aria-hidden />
                <div className="relative">
                  <div className="flex items-center gap-2 pb-4 border-b border-white/10">
                    <MessageSquare className="h-5 w-5 text-brand-orange" />
                    <span className="text-sm font-semibold text-white">Minchi AI</span>
                    <span className="ml-auto inline-flex items-center gap-1.5 text-xs text-navy-300">
                      <span className="h-1.5 w-1.5 rounded-full gradient-brand animate-pulse-soft" />
                      Connected to your data
                    </span>
                  </div>
                  <ChatDemo />
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ===== Capabilities ===== */}
      <section className="relative py-24 lg:py-32 bg-navy-50/40">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="grid gap-12 lg:grid-cols-[1fr_1.2fr] items-start">
            <div>
              <Reveal>
                <span className="text-xs font-semibold uppercase tracking-[0.2em] text-navy-400">Capabilities</span>
              </Reveal>
              <Reveal delay={1}>
                <h2 className="mt-5 font-display text-4xl font-bold leading-[1.05] tracking-tightest text-navy-800">
                  What Minchi AI can do.
                </h2>
              </Reveal>
              <Reveal delay={2}>
                <p className="mt-5 text-navy-500 leading-relaxed">
                  Minchi AI works on top of the information Minchi Business has already organised. That means every answer is grounded in clean, structured records — not raw, unorganised data.
                </p>
              </Reveal>
              <Reveal delay={3}>
                <div className="mt-8 rounded-2xl bg-navy-800 p-6">
                  <div className="flex items-center gap-2">
                    <ShieldCheck className="h-5 w-5 text-brand-orange" />
                    <span className="text-sm font-semibold text-white">Grounded by design</span>
                  </div>
                  <p className="mt-3 text-sm text-navy-200 leading-relaxed">
                    Minchi AI answers based on organised, verified business information — not guesses. Access is scoped to each user's role and agreed permissions.
                  </p>
                </div>
              </Reveal>
            </div>
            <Reveal delay={2}>
              <ul className="grid gap-3 sm:grid-cols-2">
                {capabilities.map((c) => (
                  <li key={c} className="flex items-start gap-3 rounded-xl border border-navy-100 bg-white px-5 py-4 transition-colors duration-300 hover:border-navy-200">
                    <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full gradient-brand">
                      <Check className="h-3 w-3 text-white" />
                    </span>
                    <span className="text-sm text-navy-700">{c}</span>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ===== How AI fits ===== */}
      <section className="relative py-24 lg:py-32">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="max-w-2xl">
            <Reveal>
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-navy-400">Across the ecosystem</span>
            </Reveal>
            <Reveal delay={1}>
              <h2 className="mt-5 font-display text-4xl lg:text-5xl font-bold leading-[1.05] tracking-tightest text-navy-800">
                Where Minchi AI fits.
              </h2>
            </Reveal>
          </div>

          <div className="mt-14 grid gap-6 lg:grid-cols-3">
            <Reveal delay={1}>
              <div className="h-full rounded-3xl bg-white border border-navy-100 p-8 lg:p-10">
                <div className="flex items-center gap-2.5">
                  <BarChart3 className="h-4 w-4 text-brand-orange" />
                  <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-navy-400">Minchi Business</span>
                </div>
                <h3 className="mt-4 font-display text-2xl font-semibold text-navy-800">Analysis on organised data.</h3>
                <p className="mt-3 text-navy-500 leading-relaxed">
                  Business owners and decision makers use Minchi AI to analyse the information our team has already organised — turning records into answers.
                </p>
                <Link to="/business" className="group mt-6 inline-flex items-center gap-2 text-sm font-semibold text-navy-800 transition-all duration-300 hover:gap-3">
                  Explore Minchi Business
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                </Link>
              </div>
            </Reveal>
            <Reveal delay={2}>
              <div className="h-full rounded-3xl bg-navy-800 p-8 lg:p-10 relative overflow-hidden">
                <div className="absolute inset-0 grid-bg-navy opacity-40" aria-hidden />
                <div className="relative">
                  <div className="flex items-center gap-2.5">
                    <Briefcase className="h-4 w-4 text-brand-yellow" />
                    <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-navy-300">Minchi Pro</span>
                  </div>
                  <h3 className="mt-4 font-display text-2xl font-semibold text-white">Assisted professional work.</h3>
                  <p className="mt-3 text-navy-200 leading-relaxed">
                    Professionals use Minchi AI to query client data, surface anomalies and prepare summaries — accelerating audit, tax and advisory work.
                  </p>
                  <Link to="/pro" className="group mt-6 inline-flex items-center gap-2 text-sm font-semibold text-white transition-all duration-300 hover:gap-3">
                    Explore Minchi Pro
                    <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                  </Link>
                </div>
              </div>
            </Reveal>
            <Reveal delay={3}>
              <div className="h-full rounded-3xl bg-white border-2 border-brand-orange/20 p-8 lg:p-10">
                <div className="flex items-center gap-2.5">
                  <Users className="h-4 w-4 text-brand-orange" />
                  <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-navy-400">Internal teams</span>
                </div>
                <h3 className="mt-4 font-display text-2xl font-semibold text-navy-800">Processing at scale.</h3>
                <p className="mt-3 text-navy-500 leading-relaxed">
                  Our own teams use Minchi AI to accelerate gathering, extraction and verification — keeping information organised and accurate across every business we serve.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ===== Closing ===== */}
      <section className="relative py-24 lg:py-32 bg-navy-800 overflow-hidden">
        <div className="absolute inset-0 grid-bg-navy opacity-40" aria-hidden />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[400px] w-[400px] rounded-full opacity-10 blur-3xl gradient-brand animate-gradient-shift" aria-hidden />
        <div className="relative mx-auto max-w-4xl px-5 sm:px-8 lg:px-10 text-center">
          <Reveal>
            <h2 className="font-display text-4xl lg:text-5xl font-bold tracking-tightest text-white">
              Organised data.
              <br />
              <span className="gradient-brand-text">Intelligent answers.</span>
            </h2>
          </Reveal>
          <Reveal delay={1}>
            <p className="mt-6 text-lg text-navy-200 max-w-2xl mx-auto">
              Minchi AI sits on top of the information we organise — so every answer is grounded, relevant and ready to help you decide.
            </p>
          </Reveal>
          <Reveal delay={2}>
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
