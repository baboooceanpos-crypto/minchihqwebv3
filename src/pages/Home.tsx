import { Link } from 'react-router-dom';
import { ArrowRight, Check, Hotel, Building2, UtensilsCrossed, Palmtree, Network, LineChart, ShieldCheck, Users, Sparkles } from 'lucide-react';
import Reveal from '../components/Reveal';
import Seo from '../components/Seo';
import SolutionCrossLinks from '../components/SolutionCrossLinks';
import DocumentCollection from '../components/DocumentCollection';
import CheckAccounts from '../components/CheckAccounts';
import ExploreInsights from '../components/ExploreInsights';
import AskMinchi from '../components/AskMinchi';
import { PartnershipScene } from '../components/SceneIllustrations';
import { baseSchemas, webPageSchema, breadcrumbSchema } from '../lib/seo';

const pillars = [
  {
    to: '/business',
    badge: 'Minchi Business',
    title: 'Management & people.',
    body: 'A dedicated team manages your business information — collecting, organising and reporting — so ownership always has a clear picture without the admin burden.',
    dark: false,
  },
  {
    to: '/apps',
    badge: 'Minchi Apps',
    title: 'Technology for daily operations.',
    body: 'Complete business apps, including POS, for your own staff — sales, stock, bills, assets and staff, all connected in one system.',
    dark: true,
  },
  {
    to: '/ai',
    badge: 'Minchi AI',
    title: 'Intelligence on your data.',
    body: 'Organised business information becomes intelligent analysis, insights and decision support — ask your business questions, get grounded answers.',
    dark: false,
  },
  {
    to: '/pro',
    badge: 'Minchi Pro',
    title: 'Independent professional expertise.',
    body: 'Access to independent accountants, auditors, tax, legal, HR and advisory specialists who work from your organised records.',
    dark: false,
  },
  {
    to: '/apis',
    badge: 'Minchi APIs',
    title: 'Your business systems, connected.',
    body: 'Enterprise connectivity that brings information and documents from external systems, applications and platforms into your MinchiHQ headquarters.',
    dark: true,
  },
];

const segments = [
  { icon: Hotel, label: 'Hotels & Resorts' },
  { icon: Building2, label: 'Villas & Private Properties' },
  { icon: UtensilsCrossed, label: 'Restaurants & Cafés' },
  { icon: Palmtree, label: 'Tourism & Lifestyle' },
  { icon: Network, label: 'Business Groups & Multi-location' },
  { icon: LineChart, label: 'Investors & New Ventures' },
];

const reasons = [
  {
    icon: Users,
    title: 'People first, technology second',
    body: 'A dedicated team works alongside the technology — judging, verifying and caring for your information in ways software alone cannot.',
  },
  {
    icon: ShieldCheck,
    title: 'Organised, trusted records',
    body: 'Every sale, bill and document flows into structured records you and your professionals can rely on — ready for year-end, audits and decisions.',
  },
  {
    icon: Sparkles,
    title: 'One connected ecosystem',
    body: 'Management, apps, intelligence, professionals and APIs work from the same truth — no more disconnected tools and scattered spreadsheets.'
  },
  {
    icon: Network,
    title: 'Connected business systems',
    body: 'Minchi APIs connect supported external systems and applications with the same organised headquarters your business already relies on.'
  },
];

const clientLogos = [
'A2',
'Aliment',
'Baboo Ocean',
'Breathe Collections',
'Cactus',
'COCO Kitchen',
'Cozy Corner',
'Crave',
'Crust',
'Dream Cabana',
'Smoke Kitchen',
'Hakuna Matata',
'HASHI Japanese',
'Heimat Hugs',
'K Plus Food',
'Kabala Sunset',
'Kabalana Surf Hostel',
'Kisa',
'KOBA Lounge',
'Lamana',
'Ling',
'Malu',
'Mellow',
'Mermaids Kitchen',
'Roaming Retreat',
'Rollingpin',
'Shans Star',
'Tap Bar',
'Tapioca',
'The Bus Stop',
'The Cinnamon Trail',
'The Garlic',
'The Roost',
'Townhouse',
'Unsung',
'Zupiri',
];

export default function Home() {
  return (
    <>
      <Seo
        title="MinchiHQ | Your Business Headquarters"
        description="Bring all your business information together in MinchiHQ — your digital business headquarters for documents, accounts, insights and meaningful answers."
        path="/"
        structuredData={[
          ...baseSchemas(),
          webPageSchema(
            'MinchiHQ | Your Business Headquarters',
            '/',
            'Bring all your business information together in MinchiHQ — your digital business headquarters for documents, accounts, insights and meaningful answers.'
          ),
          breadcrumbSchema([{ name: 'Home', path: '/' }]),
        ]}
      />

      {/* ===== Hero ===== */}
      <section className="relative overflow-hidden pb-20 pt-32 lg:pb-28 lg:pt-44">
        <div className="absolute inset-0 grid-bg opacity-50" aria-hidden />
        <div className="absolute -right-40 -top-40 h-[600px] w-[600px] rounded-full opacity-[0.05] blur-3xl gradient-brand animate-gradient-shift" aria-hidden />
        <div className="absolute -left-32 top-1/2 h-72 w-72 rounded-full bg-navy-50 opacity-60 blur-3xl" aria-hidden />

        <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="grid items-center gap-12 lg:grid-cols-[0.92fr_1.08fr] lg:gap-8">
            <div className="max-w-2xl lg:col-start-1 lg:row-start-1">
              <Reveal>
                <span className="inline-flex items-center gap-2 rounded-full border border-navy-100 bg-white/70 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-navy-500 backdrop-blur">
                  <span className="h-1.5 w-1.5 rounded-full gradient-brand animate-pulse-soft" />
                  MinchiHQ — Your Business Headquarters
                </span>
              </Reveal>
              <Reveal delay={1}>
                <h1 className="mt-7 max-w-xl font-display text-5xl font-bold leading-[0.98] tracking-tightest text-navy-800 sm:text-6xl lg:text-7xl">
                  Your Business.<br />
                  <span className="gradient-brand-text">Digital Headquarters.</span>
                </h1>
              </Reveal>
              <Reveal delay={2}>
                <p className="mt-6 max-w-xl text-lg leading-relaxed text-navy-500 sm:text-xl">
                  Bring all your business information together. Stay connected to your business, understand its performance and get meaningful outcomes with MinchiHQ.
                </p>
              </Reveal>
            </div>

            <Reveal delay={2} className="lg:col-start-2 lg:row-span-2 lg:row-start-1">
              <div className="relative mx-auto mt-4 min-h-[430px] w-full max-w-[680px] sm:min-h-[520px] lg:mt-0 lg:min-h-[600px]">
                <div className="absolute left-1/2 top-1/2 h-[78%] w-[78%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand-yellow/10 blur-3xl" aria-hidden />
                <div className="absolute right-[8%] top-[7%] rounded-full border border-navy-100 bg-white/80 px-3 py-2 text-[10px] font-semibold uppercase tracking-[0.16em] text-navy-500 shadow-[0_12px_28px_-18px_rgba(21,22,42,0.35)] backdrop-blur sm:right-[10%] animate-float-slow">
                  Your business, at a glance
                </div>
                <img
                  src="/MinchiHQ_Business_Co-Pilot_Dashboard_50.png"
                  alt="MinchiHQ business dashboard on a tablet"
                  width="1280"
                  height="922"
                  className="absolute left-0 top-[13%] w-[96%] max-w-none drop-shadow-[0_28px_28px_rgba(21,22,42,0.18)]"
                />
                <img
                  src="/MinchiHQ_Ask_Minchi_App_Interface_50.png"
                  alt="MinchiHQ business performance dashboard on a mobile phone"
                  width="768"
                  height="1536"
                  className="absolute bottom-0 right-[2%] z-10 w-[34%] max-w-none drop-shadow-[0_28px_28px_rgba(21,22,42,0.28)] transition-transform duration-700 hover:rotate-1 animate-float-medium"
                />
                <div className="absolute bottom-[3%] left-[7%] z-20 inline-flex items-center gap-2 rounded-full bg-navy-800 px-4 py-2.5 text-xs font-semibold text-white shadow-[0_16px_30px_-16px_rgba(21,22,42,0.55)] animate-float-slow" style={{ animationDelay: '1.5s' }}>
                  <img src="/Minchi_Logo.png" alt="" className="h-5 w-5 object-contain" aria-hidden="true" />
                  MinchiHQ
                </div>
              </div>
            </Reveal>

            <div className="max-w-2xl lg:col-start-1 lg:row-start-2">
              <Reveal delay={3}>
                <div className="mt-8 grid max-w-xl gap-3 sm:grid-cols-2">
                  {[
                    { number: '01', title: 'Collect Documents', body: 'Share invoices, receipts, statements and other business documents.' },
                    { number: '02', title: 'Check Accounts', body: 'Stay informed about your accounts and financial position.' },
                    { number: '03', title: 'Explore Insights', body: 'Understand performance, trends and opportunities.' },
                    { number: '04', title: 'Ask Minchi', body: 'Get meaningful answers about your business.' },
                  ].map((action) => (
                    <div key={action.number} className="rounded-2xl border border-navy-100 bg-white/75 px-4 py-4 backdrop-blur transition-all duration-300 hover:-translate-y-0.5 hover:border-brand-orange/30 hover:shadow-[0_14px_32px_-20px_rgba(21,22,42,0.3)]">
                      <div className="flex items-center gap-2">
                        <span className="font-display text-xs font-bold text-brand-orange">{action.number}</span>
                        <h2 className="text-sm font-semibold text-navy-800">{action.title}</h2>
                      </div>
                      <p className="mt-2 text-xs leading-relaxed text-navy-500">{action.body}</p>
                    </div>
                  ))}
                </div>
              </Reveal>
              <Reveal delay={3}>
                <div className="mt-8 flex flex-col gap-4 sm:flex-row">
                  <Link
                    to="/contact"
                    className="group inline-flex items-center justify-center gap-2 rounded-full bg-navy-800 px-7 py-4 text-sm font-semibold text-white transition-all duration-300 hover:bg-navy-700 hover:gap-3"
                  >
                    Get Started
                    <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
                  </Link>
                  <Link
                    to="/how-it-works"
                    className="group inline-flex items-center justify-center gap-2 rounded-full border border-navy-100 bg-white/70 px-7 py-4 text-sm font-semibold text-navy-800 backdrop-blur transition-all duration-300 hover:border-navy-200 hover:bg-white hover:gap-3"
                  >
                    Explore MinchiHQ
                    <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
                  </Link>
                </div>
                <p className="mt-5 text-xs font-semibold uppercase tracking-[0.22em] text-navy-400">Upload. Check. Explore. Ask.</p>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      <DocumentCollection />

      {/* ===== Check Accounts ===== */}
      <CheckAccounts />

      {/* ===== Explore Insights ===== */}
      <ExploreInsights />

      {/* ===== Ask Minchi ===== */}
      <AskMinchi />

      {/* ===== Trusted by growing businesses ===== */}
      <section className="relative pb-20 lg:pb-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="relative border-y border-navy-100 bg-white/60 py-8 overflow-hidden">
            <p className="mb-6 text-center text-xs font-semibold uppercase tracking-[0.2em] text-navy-400">
              Trusted by growing businesses
            </p>
            <div className="relative">
              <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-white to-transparent" aria-hidden />
              <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-white to-transparent" aria-hidden />
              <div className="marquee w-max items-center gap-14 pr-14">
                {[...clientLogos, ...clientLogos].map((name, i) => (
                  <span key={`${name}-${i}`} className="flex shrink-0 items-center gap-2.5 text-lg font-display font-semibold text-navy-300 whitespace-nowrap">
                    <span className="h-2 w-2 rounded-full bg-navy-100" aria-hidden />
                    {name}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== The Minchi difference ===== */}
      <section className="relative py-24 lg:py-32 bg-navy-50/40">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="max-w-2xl">
            <Reveal>
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-navy-400">The Minchi difference</span>
            </Reveal>
            <Reveal delay={1}>
              <h2 className="mt-5 font-display text-4xl lg:text-5xl font-bold leading-[1.05] tracking-tightest text-navy-800">
                Management, not just software.
              </h2>
            </Reveal>
            <Reveal delay={2}>
              <p className="mt-6 text-lg text-navy-500 leading-relaxed">
                Most tools hand you another dashboard. Minchi hands you a team, a system and a standard — organised information, managed by people, powered by technology, and trusted by professionals.
              </p>
            </Reveal>
          </div>
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {reasons.map((r, i) => (
              <Reveal key={r.title} delay={(i + 1) as 1 | 2 | 3 | 4}>
                <div className="h-full rounded-3xl bg-white border border-navy-100 p-8 transition-all duration-500 hover:shadow-[0_20px_50px_-20px_rgba(21,22,42,0.15)] hover:-translate-y-1">
                  <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl gradient-brand">
                    <r.icon className="h-5 w-5 text-white" />
                  </div>
                  <h3 className="mt-6 font-display text-xl font-semibold text-navy-800">{r.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-navy-500">{r.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ===== Four pillars ===== */}
      <section className="relative py-24 lg:py-32">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="max-w-2xl">
            <Reveal>
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-navy-400">The five pillars</span>
            </Reveal>
            <Reveal delay={1}>
              <h2 className="mt-5 font-display text-4xl lg:text-5xl font-bold leading-[1.05] tracking-tightest text-navy-800">
                One ecosystem. Five connected parts.
              </h2>
            </Reveal>
          </div>
          <div className="mt-14 grid gap-6 lg:grid-cols-2">
            {pillars.map((p, i) => (
              <Reveal key={p.to} delay={((i % 2) + 1) as 1 | 2} className={i === 0 ? 'lg:col-span-2' : ''}>
                <Link
                  to={p.to}
                  className={`group relative block h-full overflow-hidden rounded-3xl p-8 lg:p-10 transition-all duration-500 hover:-translate-y-1 ${
                    p.dark
                      ? 'bg-navy-800 hover:shadow-[0_24px_60px_-20px_rgba(21,22,42,0.4)]'
                      : 'bg-white border border-navy-100 hover:border-navy-200 hover:shadow-[0_24px_60px_-20px_rgba(21,22,42,0.18)]'
                  }`}
                >
                  {p.dark && <div className="absolute inset-0 grid-bg-navy opacity-40" aria-hidden />}
                  <div className="relative">
                    <span className={`text-xs font-semibold uppercase tracking-[0.18em] ${p.dark ? 'text-navy-300' : 'text-navy-400'}`}>
                      {p.badge}
                    </span>
                    <h3 className={`mt-4 font-display text-2xl lg:text-3xl font-bold tracking-tightest ${p.dark ? 'text-white' : 'text-navy-800'}`}>
                      {p.title}
                    </h3>
                    <p className={`mt-4 max-w-lg text-sm leading-relaxed ${p.dark ? 'text-navy-200' : 'text-navy-500'}`}>
                      {p.body}
                    </p>
                    <span className={`mt-6 inline-flex items-center gap-2 text-sm font-semibold transition-all duration-300 group-hover:gap-3 ${p.dark ? 'text-white' : 'text-navy-800'}`}>
                      Learn more
                      <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                    </span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ===== How it works together ===== */}
      <section className="relative py-24 lg:py-32 bg-navy-800 overflow-hidden">
        <div className="absolute inset-0 grid-bg-navy opacity-40" aria-hidden />
        <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="max-w-2xl">
            <Reveal>
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-navy-300">How it works together</span>
            </Reveal>
            <Reveal delay={1}>
              <h2 className="mt-5 font-display text-4xl lg:text-5xl font-bold leading-[1.05] tracking-tightest text-white">
                Everything flows through one ecosystem.
              </h2>
            </Reveal>
          </div>

          <div className="mt-14 grid gap-px overflow-hidden rounded-3xl border border-white/10 bg-white/10 sm:grid-cols-2 lg:grid-cols-5">
            {[
              { step: '01', title: 'Your team operates', body: 'Staff run daily operations on Minchi Apps — every sale, bill and shift recorded at the source.' },
              { step: '02', title: 'Minchi manages', body: 'The Minchi Business team organises the information behind the scenes — verified, structured and reported.' },
              { step: '03', title: 'Professionals advise', body: 'Independent specialists work from the same organised records through Minchi Pro.' },
              { step: '04', title: 'AI answers', body: 'Minchi AI turns the organised data into plain-language insight for every decision.' },
              { step: '05', title: 'Systems connect', body: 'Minchi APIs bring supported information and documents from external business systems into the same headquarters.' }
            ].map((s, i) => (
              <Reveal key={s.step} delay={((i % 5) + 1) as 1 | 2 | 3 | 4 | 5}>
                <div className="h-full bg-navy-800 px-6 py-8">
                  <span className="font-display text-sm font-bold gradient-brand-text">{s.step}</span>
                  <h3 className="mt-3 font-display text-lg font-semibold text-white">{s.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-navy-200">{s.body}</p>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal delay={2}>
            <div className="mt-12 text-center">
              <Link
                to="/how-it-works"
                className="group inline-flex items-center gap-2 rounded-full border border-white/20 px-7 py-4 text-sm font-semibold text-white transition-all duration-300 hover:gap-3 hover:bg-white/5"
              >
                See the full journey
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ===== Who Minchi serves ===== */}
      <section className="relative py-24 lg:py-32">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <div>
              <Reveal>
                <span className="text-xs font-semibold uppercase tracking-[0.2em] text-navy-400">Who Minchi serves</span>
              </Reveal>
              <Reveal delay={1}>
                <h2 className="mt-5 font-display text-4xl lg:text-5xl font-bold leading-[1.05] tracking-tightest text-navy-800">
                  For businesses that carry a reputation.
                </h2>
              </Reveal>
              <Reveal delay={2}>
                <p className="mt-6 text-lg text-navy-500 leading-relaxed max-w-lg">
                  From boutique cafés to hotel groups and investor-backed ventures — Minchi supports the people behind businesses where quality, trust and clarity matter every day.
                </p>
              </Reveal>
              <Reveal delay={3}>
                <Link
                  to="/serve"
                  className="group mt-8 inline-flex items-center gap-2 text-sm font-semibold text-navy-800 transition-all duration-300 hover:gap-3"
                >
                  See who we serve
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                </Link>
              </Reveal>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              {segments.map((s, i) => (
                <Reveal key={s.label} delay={((i % 2) + 1) as 1 | 2}>
                  <Link
                    to="/serve"
                    className="group flex items-center gap-3 rounded-2xl border border-navy-100 bg-white px-5 py-4 transition-all duration-300 hover:border-navy-200 hover:shadow-[0_16px_40px_-16px_rgba(21,22,42,0.15)]"
                  >
                    <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-navy-50 transition-colors duration-300 group-hover:bg-navy-800">
                      <s.icon className="h-4 w-4 text-navy-800 transition-colors duration-300 group-hover:text-white" />
                    </span>
                    <span className="text-sm font-medium text-navy-700">{s.label}</span>
                  </Link>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ===== Why businesses choose Minchi ===== */}
      <section className="relative py-24 lg:py-32 bg-navy-50/40">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="max-w-2xl">
            <Reveal>
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-navy-400">Why businesses choose Minchi</span>
            </Reveal>
            <Reveal delay={1}>
              <h2 className="mt-5 font-display text-4xl lg:text-5xl font-bold leading-[1.05] tracking-tightest text-navy-800">
                Trusted with the details that matter.
              </h2>
            </Reveal>
          </div>
          <div className="mt-12 grid gap-px overflow-hidden rounded-3xl border border-navy-100 bg-navy-100 sm:grid-cols-3">
            {[
              { value: '50+', label: 'cafes, restaurants, shops and villas run on Minchi every day' },
              { value: '5', label: 'connected sections — Business, Apps, AI, Pro and APIs' },
              { value: '1', label: 'platform where all your business information lives' },
            ].map((s) => (
              <div key={s.value} className="bg-white px-8 py-10 text-center sm:text-left">
                <p className="font-display text-5xl font-bold tracking-tightest gradient-brand-text">{s.value}</p>
                <p className="mt-3 text-sm leading-relaxed text-navy-500">{s.label}</p>
              </div>
            ))}
          </div>
          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {[
              'Owner-level visibility without the admin workload',
              'Organised records your accountants and auditors can rely on',
              'A partner invested in how your business runs, not just its software',
            ].map((item, i) => (
              <Reveal key={item} delay={(i + 1) as 1 | 2 | 3}>
                <div className="flex items-start gap-3 rounded-2xl bg-white border border-navy-100 px-6 py-5">
                  <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-navy-50">
                    <Check className="h-3 w-3 text-navy-800" />
                  </span>
                  <span className="text-sm text-navy-700">{item}</span>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ===== Transformed in 90 days ===== */}
      <section className="relative py-24 lg:py-32 bg-navy-50/40 overflow-hidden">
        <div className="absolute -top-24 right-0 h-72 w-72 rounded-full bg-brand-orange opacity-[0.05] blur-3xl" aria-hidden />
        <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="max-w-2xl">
            <Reveal>
              <span className="inline-flex items-center gap-2 rounded-full border border-navy-100 bg-white px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-navy-500">
                <span className="h-1.5 w-1.5 rounded-full gradient-brand animate-pulse-soft" />
                28 days to transformed
              </span>
            </Reveal>
            <Reveal delay={1}>
              <h2 className="mt-6 font-display text-4xl lg:text-5xl font-bold leading-[1.05] tracking-tightest text-navy-800">
                We transform your business in <span className="gradient-brand-text">28 days</span> — step by step, seamlessly.
              </h2>
            </Reveal>
            <Reveal delay={2}>
              <p className="mt-6 text-lg text-navy-500 leading-relaxed">
                No disruption. No downtime. No retraining marathons. Our team works alongside yours, quietly taking over the information burden while your business keeps running exactly as it does today — doors open, guests served, sales recorded. By day 28, your business runs on organised information without you ever having pressed pause.
              </p>
            </Reveal>
          </div>

          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { phase: 'Days 1–7', title: 'Listen & Map', desc: 'We learn how your business really runs.', icon: Users },
              { phase: 'Days 8–17', title: 'Set Up & Absorb', desc: 'Systems in place while your team keeps working.', icon: ShieldCheck },
              { phase: 'Days 18–24', title: 'Run & Refine', desc: 'Operations flow through Minchi, reports begin.', icon: LineChart },
              { phase: 'Days 25–28', title: 'Own The Clarity', desc: 'Everything organised, in one place, yours.', icon: Sparkles },
            ].map((p, i) => (
              <Reveal key={p.phase} delay={((i % 4) + 1) as 1 | 2 | 3 | 4}>
                <div className="group relative flex h-full flex-col rounded-3xl bg-white border border-navy-100 p-7 transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_24px_60px_-20px_rgba(21,22,42,0.18)]">
                  <div className="flex items-center justify-between">
                    <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-navy-50 transition-colors duration-300 group-hover:bg-navy-800">
                      <p.icon className="h-5 w-5 text-navy-800 transition-colors duration-300 group-hover:text-white" />
                    </span>
                    <span className="font-display text-xs font-bold uppercase tracking-[0.14em] gradient-brand-text">{p.phase}</span>
                  </div>
                  <h3 className="mt-5 font-display text-xl font-semibold text-navy-800">{p.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-navy-500">{p.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal delay={2}>
            <div className="mt-12 flex flex-col items-center justify-between gap-6 rounded-3xl bg-navy-800 px-8 py-8 sm:flex-row">
              <p className="max-w-xl text-center font-display text-xl font-semibold text-white sm:text-left">
                Day 1 to day 28: your business never stops. <span className="gradient-brand-text">The chaos does.</span>
              </p>
              <Link
                to="/contact"
                className="group inline-flex shrink-0 items-center gap-2 rounded-full gradient-brand px-7 py-4 text-sm font-semibold text-white transition-all duration-300 hover:gap-3 hover:shadow-[0_16px_40px_-12px_rgba(255,92,26,0.5)]"
              >
                Start your 28 days
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ===== Premium partnership proposition ===== */}
      <section className="relative py-24 lg:py-32">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <Reveal>
              <div className="relative rounded-3xl bg-white border border-navy-100 p-8 lg:p-10">
                <div className="absolute inset-0 grid-bg opacity-40 rounded-3xl" aria-hidden />
                <PartnershipScene />
              </div>
            </Reveal>
            <div>
              <Reveal>
                <span className="text-xs font-semibold uppercase tracking-[0.2em] text-navy-400">Partnership, not procurement</span>
              </Reveal>
              <Reveal delay={1}>
                <h2 className="mt-5 font-display text-4xl lg:text-5xl font-bold leading-[1.05] tracking-tightest text-navy-800">
                  A management partner invested in your success.
                </h2>
              </Reveal>
              <Reveal delay={2}>
                <p className="mt-6 text-lg text-navy-500 leading-relaxed">
                  Minchi works alongside owners, boards and management teams — taking the weight of business information, operations tooling and professional coordination, so leadership can focus on growth, guests and the next decision.
                </p>
              </Reveal>
              <Reveal delay={3}>
                <ul className="mt-8 space-y-3">
                  {[
                    'A dedicated team that knows your business',
                    'One system for operations, information and reporting',
                    'Professional expertise arranged around your needs',
                    'Clarity for owners, investors and boards',
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-3 text-navy-700">
                      <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-navy-50">
                        <Check className="h-3 w-3 text-navy-800" />
                      </span>
                      {item}
                    </li>
                  ))}
                </ul>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      <SolutionCrossLinks />

      {/* ===== Final CTA ===== */}
      <section className="relative py-24 lg:py-32 bg-navy-800 overflow-hidden">
        <div className="absolute inset-0 grid-bg-navy opacity-40" aria-hidden />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[400px] w-[400px] rounded-full opacity-10 blur-3xl gradient-brand animate-gradient-shift" aria-hidden />
        <div className="relative mx-auto max-w-4xl px-5 sm:px-8 lg:px-10 text-center">
          <Reveal>
            <h2 className="font-display text-4xl lg:text-5xl font-bold tracking-tightest text-white">
              Ready to operate the <span className="gradient-brand-text">refreshed way?</span>
            </h2>
          </Reveal>
          <Reveal delay={1}>
            <p className="mt-6 text-lg text-navy-200 max-w-2xl mx-auto">
              Tell us about your business and we'll show you how the Minchi ecosystem fits the way you work — no technical knowledge needed.
            </p>
          </Reveal>
          <Reveal delay={2}>
            <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                to="/contact"
                className="group inline-flex items-center gap-2 rounded-full gradient-brand px-7 py-4 text-sm font-semibold text-white transition-all duration-300 hover:gap-3 hover:shadow-[0_16px_40px_-12px_rgba(255,92,26,0.5)]"
              >
                Partner with Minchi
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
              </Link>
              <Link
                to="/serve"
                className="group inline-flex items-center gap-2 rounded-full border border-white/20 px-7 py-4 text-sm font-semibold text-white transition-all duration-300 hover:gap-3 hover:bg-white/5"
              >
                Explore Our Ecosystem
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
