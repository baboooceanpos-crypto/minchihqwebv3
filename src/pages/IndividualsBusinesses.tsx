import { Link } from 'react-router-dom';
import {
  ArrowRight, Check, LayoutGrid, UserCheck, Clock3, HandHeart, User, Store,
  Hotel, UtensilsCrossed, Palmtree, Network, LineChart, FolderTree, Lightbulb, FolderKanban,
} from 'lucide-react';
import PageHero from '../components/PageHero';
import Reveal from '../components/Reveal';
import Seo from '../components/Seo';
import { HeroBusinessScene } from '../components/SceneIllustrations';
import { baseSchemas, webPageSchema, breadcrumbSchema } from '../lib/seo';

const audiences = [
  { icon: User, label: 'Individuals managing business or financial activities' },
  { icon: Store, label: 'Entrepreneurs' },
  { icon: LineChart, label: 'Small and medium-sized businesses' },
  { icon: Network, label: 'Growing businesses' },
  { icon: Hotel, label: 'Hospitality and tourism businesses' },
  { icon: UtensilsCrossed, label: 'Retail and service businesses' },
  { icon: Palmtree, label: 'Established organizations' },
];

const whatYouCanDo = [
  {
    icon: FolderTree,
    title: 'Organize business information',
    body: 'Bring existing records and documents together in one structured environment — alongside the systems you already use.',
  },
  {
    icon: Clock3,
    title: 'Maintain information at your own pace',
    body: 'You decide when and how often to update. Keeping information up to date gives better visibility, confidence and preparation.',
  },
  {
    icon: Lightbulb,
    title: 'Understand your information',
    body: 'Turn organized records into meaningful reports, summaries and insights for better decisions.',
  },
  {
    icon: UserCheck,
    title: 'Share with existing professionals',
    body: 'Share relevant information with the professionals you already trust — reducing repeated requests and back-and-forth.',
  },
  {
    icon: HandHeart,
    title: 'Get additional help when needed',
    body: 'You choose how much support you need — from managing everything yourself to intelligent assistance along the way.',
  },
];

const principles = [
  { icon: LayoutGrid, title: 'Have a system? Keep it.' },
  { icon: UserCheck, title: 'Have a professional? Work with them.' },
  { icon: Clock3, title: "Can't update everything in real time? That's okay." },
  { icon: HandHeart, title: 'Need support? You choose how much.' },
];

export default function IndividualsBusinesses() {
  return (
    <>
      <Seo
        title="Minchi for Individuals & Businesses | Your Information. Organized Your Way."
        description="Minchi Business helps individuals and businesses organize information, work with existing systems and professionals, maintain records at their own pace and understand their business better."
        path="/who-we-serve/individuals-businesses"
        structuredData={[
          ...baseSchemas(),
          webPageSchema(
            'Minchi for Individuals & Businesses',
            '/who-we-serve/individuals-businesses',
            'Your information. Organized your way. Minchi adapts to the systems, professionals and pace you already have.'
          ),
          breadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'Individuals & Businesses', path: '/who-we-serve/individuals-businesses' },
          ]),
        ]}
      />
      <PageHero
        eyebrow="Who we serve — Individuals & Businesses"
        title={<>Your information. <span className="gradient-brand-text">Organized your way.</span></>}
        subtitle="Minchi Business helps you organize business information, bring existing records together, work with the systems and professionals you already trust, and understand your business better — all at your own pace."
        cta={{ label: 'Get Started', to: '/contact' }}
      >
        <Reveal delay={4}>
          <div className="mt-0 max-w-none">
            <HeroBusinessScene className="w-full" />
          </div>
        </Reveal>
      </PageHero>

      {/* ===== Audiences ===== */}
      <section className="relative py-24 lg:py-32">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="max-w-2xl">
            <Reveal>
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-navy-400">Who this is for</span>
            </Reveal>
            <Reveal delay={1}>
              <h2 className="mt-5 font-display text-4xl lg:text-5xl font-bold leading-[1.05] tracking-tightest text-navy-800">
                Built for every kind of business journey.
              </h2>
            </Reveal>
          </div>
          <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {audiences.map((a, i) => (
              <Reveal key={a.label} delay={((i % 3) + 1) as 1 | 2 | 3}>
                <div className="group flex items-center gap-4 rounded-2xl border border-navy-100 bg-white px-5 py-5 transition-all duration-300 hover:border-navy-200 hover:shadow-[0_16px_40px_-16px_rgba(21,22,42,0.15)]">
                  <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-navy-50 transition-colors duration-300 group-hover:bg-navy-800">
                    <a.icon className="h-5 w-5 text-navy-800 transition-colors duration-300 group-hover:text-white" />
                  </span>
                  <span className="text-sm font-medium text-navy-700">{a.label}</span>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ===== What you can do ===== */}
      <section className="relative py-24 lg:py-32 bg-navy-50/40">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="max-w-2xl">
            <Reveal>
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-navy-400">What you can do</span>
            </Reveal>
            <Reveal delay={1}>
              <h2 className="mt-5 font-display text-4xl lg:text-5xl font-bold leading-[1.05] tracking-tightest text-navy-800">
                More control, less scattered information.
              </h2>
            </Reveal>
          </div>
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {whatYouCanDo.slice(0, 3).map((w, i) => (
              <Reveal key={w.title} delay={(i + 1) as 1 | 2 | 3}>
                <div className="group h-full rounded-3xl bg-white border border-navy-100 p-8 transition-all duration-500 hover:shadow-[0_20px_50px_-20px_rgba(21,22,42,0.15)] hover:-translate-y-1">
                  <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-navy-50 transition-colors duration-300 group-hover:bg-navy-800">
                    <w.icon className="h-5 w-5 text-navy-800 transition-colors duration-300 group-hover:text-white" />
                  </div>
                  <h3 className="mt-6 font-display text-xl font-semibold text-navy-800">{w.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-navy-500">{w.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
          <div className="mt-6 grid gap-6 sm:grid-cols-2">
            {whatYouCanDo.slice(3).map((w, i) => (
              <Reveal key={w.title} delay={(i + 1) as 1 | 2}>
                <div className="group h-full rounded-3xl bg-white border border-navy-100 p-8 transition-all duration-500 hover:shadow-[0_20px_50px_-20px_rgba(21,22,42,0.15)] hover:-translate-y-1">
                  <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-navy-50 transition-colors duration-300 group-hover:bg-navy-800">
                    <w.icon className="h-5 w-5 text-navy-800 transition-colors duration-300 group-hover:text-white" />
                  </div>
                  <h3 className="mt-6 font-display text-xl font-semibold text-navy-800">{w.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-navy-500">{w.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ===== Philosophy ===== */}
      <section className="relative py-24 lg:py-32">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="max-w-2xl">
            <Reveal>
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-navy-400">Minchi adapts to you</span>
            </Reveal>
            <Reveal delay={1}>
              <h2 className="mt-5 font-display text-4xl lg:text-5xl font-bold leading-[1.05] tracking-tightest text-navy-800">
                You don't have to change everything.
              </h2>
            </Reveal>
          </div>
          <div className="mt-12 grid gap-4 sm:grid-cols-2">
            {principles.map((p, i) => (
              <Reveal key={p.title} delay={((i % 2) + 1) as 1 | 2}>
                <div className="group flex items-center gap-4 rounded-2xl border border-navy-100 bg-white px-6 py-5 transition-all duration-300 hover:border-navy-200">
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-navy-50 transition-colors duration-300 group-hover:bg-navy-800">
                    <p.icon className="h-4 w-4 text-navy-800 transition-colors duration-300 group-hover:text-white" />
                  </span>
                  <span className="text-sm font-medium text-navy-700">{p.title}</span>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ===== Closing CTA ===== */}
      <section className="relative py-24 lg:py-32 bg-navy-800 overflow-hidden">
        <div className="absolute inset-0 grid-bg-navy opacity-40" aria-hidden />
        <div className="relative mx-auto max-w-4xl px-5 sm:px-8 lg:px-10 text-center">
          <Reveal>
            <h2 className="font-display text-4xl lg:text-5xl font-bold tracking-tightest text-white">
              Your information. <span className="gradient-brand-text">Your way.</span>
            </h2>
          </Reveal>
          <Reveal delay={1}>
            <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                to="/contact"
                className="group inline-flex items-center gap-2 rounded-full gradient-brand px-7 py-4 text-sm font-semibold text-white transition-all duration-300 hover:gap-3 hover:shadow-[0_16px_40px_-12px_rgba(255,92,26,0.5)]"
              >
                Get Started
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
              </Link>
              <Link
                to="/business"
                className="group inline-flex items-center gap-2 rounded-full border border-white/20 px-7 py-4 text-sm font-semibold text-white transition-all duration-300 hover:gap-3 hover:bg-white/5"
              >
                <FolderKanban className="h-4 w-4" />
                Explore Minchi Business
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
