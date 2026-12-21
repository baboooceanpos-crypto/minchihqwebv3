import { Link } from 'react-router-dom';
import { ArrowRight, Check, Handshake, Briefcase, Users, ShieldCheck, LineChart, FolderKanban } from 'lucide-react';
import PageHero from '../components/PageHero';
import Reveal from '../components/Reveal';
import Seo from '../components/Seo';
import SolutionCrossLinks from '../components/SolutionCrossLinks';
import { ProWorkflowIllustration } from '../components/Illustrations';
import { baseSchemas, webPageSchema, breadcrumbSchema } from '../lib/seo';

const engage = [
  {
    icon: Handshake,
    title: 'Partner with us',
    body: 'Work alongside the Minchi Business team. We maintain organised business information for shared clients, and you focus on your professional engagement.',
  },
  {
    icon: Briefcase,
    title: 'Serve your own clients',
    body: 'Use Minchi as the information backbone for your practice. Your clients stay organised through Minchi Business while you deliver your services on top of clean, structured records.',
  },
  {
    icon: Users,
    title: 'Collaborate in the network',
    body: 'Join a growing network of accountants, auditors, tax consultants, HR consultants and lawyers who connect around the businesses they serve.',
  },
];

const benefits = [
  'Organised, up-to-date records for every client you serve',
  'Less time chasing documents, more time on advisory work',
  'Structured reports that support audits, tax and compliance work',
  'Clear visibility of the information behind each engagement',
  'A technology partner that handles the information layer for you',
  'Connections with other professionals around shared clients',
];

const disciplines = [
  { name: 'Accountants', desc: 'Bookkeeping, accounts and financial statements built on organised records.' },
  { name: 'Auditors', desc: 'Audit-ready documentation and trail for efficient verification.' },
  { name: 'Tax consultants', desc: 'Structured tax information, ready for filings and planning.' },
  { name: 'HR consultants', desc: 'Staff records, attendance and organisational information in order.' },
  { name: 'Lawyers', desc: 'Business documents and records organised for legal work.' },
  { name: 'Business advisors', desc: 'Reliable operational reports for confident advice.' },
];

export default function Pro() {
  return (
    <>
      <Seo
        title="Minchi Pro | Professional Services & Collaboration"
        description="Minchi Pro connects independent accountants, auditors, tax, legal, HR and advisory professionals with businesses — organised records, agreed access, better work."
        path="/pro"
        structuredData={[
          ...baseSchemas(),
          webPageSchema(
            'Minchi Pro | Professional Services & Collaboration',
            '/pro',
            'Connect with independent accountants, auditors, tax, legal, HR and advisory specialists working from organised records.'
          ),
          breadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'Minchi Pro', path: '/pro' },
          ]),
        ]}
      />
      <PageHero
        eyebrow="Minchi Pro"
        title={<>Leverage Minchi. Focus on your craft.</>}
        subtitle="Minchi keeps business information organised — so accountants, auditors, tax consultants, HR consultants, lawyers and advisors can work with clean, structured records from day one."
        cta={{ label: 'Partner With Us', to: '/contact' }}
      >
        <Reveal delay={4}>
          <div className="mt-0 max-w-none">
            <ProWorkflowIllustration className="w-full" />
          </div>
        </Reveal>
      </PageHero>

      {/* ===== Invitation ===== */}
      <section className="relative py-24 lg:py-32 bg-navy-50/40">
        <div className="mx-auto max-w-4xl px-5 sm:px-8 lg:px-10 text-center">
          <Reveal>
            <h2 className="font-display text-4xl lg:text-5xl font-bold leading-[1.05] tracking-tightest text-navy-800">
              An open invitation to professionals.
            </h2>
          </Reveal>
          <Reveal delay={1}>
            <p className="mt-6 text-lg text-navy-500 leading-relaxed">
              We are building a connected environment where businesses, their teams and their professional advisors work from the same organised information. We invite you to collaborate with us and leverage Minchi — whether you partner with us directly or bring Minchi to your own clients.
            </p>
          </Reveal>
        </div>
      </section>

      {/* ===== Three ways to engage ===== */}
      <section className="relative py-24 lg:py-32">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="max-w-2xl">
            <Reveal>
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-navy-400">Ways to engage</span>
            </Reveal>
            <Reveal delay={1}>
              <h2 className="mt-5 font-display text-4xl lg:text-5xl font-bold leading-[1.05] tracking-tightest text-navy-800">
                Three ways to work with Minchi.
              </h2>
            </Reveal>
          </div>

          <div className="mt-14 grid gap-6 lg:grid-cols-3">
            {engage.map((e, i) => (
              <Reveal key={e.title} delay={(i + 1) as 1 | 2 | 3}>
                <div className="group h-full rounded-3xl bg-white border border-navy-100 p-8 transition-all duration-500 hover:shadow-[0_20px_50px_-20px_rgba(21,22,42,0.15)] hover:-translate-y-1">
                  <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-navy-50 transition-colors duration-300 group-hover:bg-navy-800">
                    <e.icon className="h-5 w-5 text-navy-800 transition-colors duration-300 group-hover:text-white" />
                  </div>
                  <h3 className="mt-6 font-display text-xl font-semibold text-navy-800">{e.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-navy-500">{e.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ===== Benefits ===== */}
      <section className="relative py-24 lg:py-32">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="grid gap-12 lg:grid-cols-[1fr_1.2fr] items-start">
            <div>
              <Reveal>
                <span className="text-xs font-semibold uppercase tracking-[0.2em] text-navy-400">Why Minchi</span>
              </Reveal>
              <Reveal delay={1}>
                <h2 className="mt-5 font-display text-4xl font-bold leading-[1.05] tracking-tightest text-navy-800">
                  What you gain.
                </h2>
              </Reveal>
              <Reveal delay={2}>
                <p className="mt-5 text-navy-500 leading-relaxed">
                  Minchi handles the information layer. You get structured records, reliable reports and a network of collaborators — without building the infrastructure yourself.
                </p>
              </Reveal>
              <Reveal delay={3}>
                <div className="mt-8 rounded-2xl bg-navy-800 p-6">
                  <div className="flex items-center gap-2">
                    <ShieldCheck className="h-5 w-5 text-brand-orange" />
                    <span className="text-sm font-semibold text-white">Professional by design</span>
                  </div>
                  <p className="mt-3 text-sm text-navy-200 leading-relaxed">
                    Access is agreed with each business. Professionals see the information relevant to their engagement — nothing more, nothing less.
                  </p>
                </div>
              </Reveal>
            </div>
            <Reveal delay={2}>
              <ul className="grid gap-3 sm:grid-cols-2">
                {benefits.map((b) => (
                  <li key={b} className="flex items-start gap-3 rounded-xl border border-navy-100 bg-white px-5 py-4 transition-colors duration-300 hover:border-navy-200">
                    <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full gradient-brand">
                      <Check className="h-3 w-3 text-white" />
                    </span>
                    <span className="text-sm text-navy-700">{b}</span>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ===== Disciplines ===== */}
      <section className="relative py-24 lg:py-32 bg-navy-50/40">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="max-w-2xl">
            <Reveal>
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-navy-400">Who it's for</span>
            </Reveal>
            <Reveal delay={1}>
              <h2 className="mt-5 font-display text-4xl lg:text-5xl font-bold leading-[1.05] tracking-tightest text-navy-800">
                Built for every professional discipline.
              </h2>
            </Reveal>
          </div>

          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {disciplines.map((d, i) => (
              <Reveal key={d.name} delay={((i % 3) + 1) as 1 | 2 | 3}>
                <div className="h-full rounded-3xl bg-white border border-navy-100 p-8 transition-all duration-500 hover:shadow-[0_20px_50px_-20px_rgba(21,22,42,0.15)] hover:-translate-y-1">
                  <div className="flex items-center gap-3">
                    <LineChart className="h-4 w-4 text-brand-orange" />
                    <h3 className="font-display text-lg font-semibold text-navy-800">{d.name}</h3>
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-navy-500">{d.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ===== Where professionals show up across Minchi ===== */}
      <section className="relative py-24 lg:py-32">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="max-w-2xl">
            <Reveal>
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-navy-400">Across the ecosystem</span>
            </Reveal>
            <Reveal delay={1}>
              <h2 className="mt-5 font-display text-4xl lg:text-5xl font-bold leading-[1.05] tracking-tightest text-navy-800">
                Professionals connect through both products.
              </h2>
            </Reveal>
          </div>

          <div className="mt-14 grid gap-6 lg:grid-cols-2">
            <Reveal delay={1}>
              <div className="h-full rounded-3xl bg-white border border-navy-100 p-8 lg:p-10">
                <div className="flex items-center gap-2.5">
                  <span className="h-2 w-2 rounded-full gradient-brand" />
                  <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-navy-400">Minchi Business</span>
                </div>
                <h3 className="mt-4 font-display text-2xl font-semibold text-navy-800">The professional connection.</h3>
                <p className="mt-3 text-navy-500 leading-relaxed">
                  Minchi Business works directly with professionals. Our team keeps each business's information organised and shares it with the accountants, auditors and consultants who need it — with access agreed by the business.
                </p>
                <ul className="mt-6 space-y-2">
                  {['Agreed, scoped access for each engagement', 'Organised records and reports on demand', 'Direct collaboration with the Minchi team'].map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm text-navy-600">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-brand-orange" />
                      {item}
                    </li>
                  ))}
                </ul>
                <Link to="/business" className="group mt-8 inline-flex items-center gap-2 text-sm font-semibold text-navy-800 transition-all duration-300 hover:gap-3">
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
                    <span className="h-2 w-2 rounded-full bg-navy-300" />
                    <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-navy-300">Minchi Apps</span>
                  </div>
                  <h3 className="mt-4 font-display text-2xl font-semibold text-white">The supporting tools.</h3>
                  <p className="mt-3 text-navy-200 leading-relaxed">
                    Minchi Apps gives your clients the day-to-day tools — POS, sales, stock, staff and more. The information it generates flows into Minchi Business and reaches you, organised and ready.
                  </p>
                  <ul className="mt-6 space-y-2">
                    {['Real-time records from live operations', 'Your clients stay hands-on with their business', 'Information flows to you without chasing'].map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-sm text-navy-100">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-brand-yellow" />
                        {item}
                      </li>
                    ))}
                  </ul>
                  <Link to="/apps" className="group mt-8 inline-flex items-center gap-2 text-sm font-semibold text-white transition-all duration-300 hover:gap-3">
                    Explore Minchi Apps
                    <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                  </Link>
                </div>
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
              Collaborate with us.
              <br />
              <span className="gradient-brand-text">Leverage Minchi.</span>
            </h2>
          </Reveal>
          <Reveal delay={1}>
            <p className="mt-6 text-lg text-navy-200 max-w-2xl mx-auto">
              Partner with the Minchi team, serve your own clients on top of organised information, or join the professional network. Let's build the connected way of working together.
            </p>
          </Reveal>
          <Reveal delay={2}>
            <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                to="/contact"
                className="group inline-flex items-center gap-2 rounded-full gradient-brand px-7 py-4 text-sm font-semibold text-white transition-all duration-300 hover:gap-3 hover:shadow-[0_16px_40px_-12px_rgba(255,92,26,0.5)]"
              >
                Partner With Us
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
              </Link>
              <FolderKanban className="hidden sm:block h-4 w-4 text-navy-400" aria-hidden />
            </div>
          </Reveal>
        </div>
      </section>

      <SolutionCrossLinks />
    </>
  );
}
