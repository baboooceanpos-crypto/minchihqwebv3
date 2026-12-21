import { Link } from 'react-router-dom';
import {
  ArrowRight, Inbox, FolderTree, MessageSquare, FileSearch, ClipboardCheck,
  UserCheck, ShieldCheck, User, Store, Hotel, UtensilsCrossed, Palmtree, Network, LineChart,
} from 'lucide-react';
import PageHero from '../components/PageHero';
import Reveal from '../components/Reveal';
import Seo from '../components/Seo';
import { PartnershipScene } from '../components/SceneIllustrations';
import { baseSchemas, webPageSchema, breadcrumbSchema } from '../lib/seo';

const clientTypes = [
  { icon: User, label: 'Individuals' },
  { icon: Store, label: 'Entrepreneurs' },
  { icon: LineChart, label: 'Small and medium-sized businesses' },
  { icon: Network, label: 'Growing businesses' },
  { icon: Hotel, label: 'Hospitality and tourism businesses' },
  { icon: UtensilsCrossed, label: 'Retail and service businesses' },
  { icon: Palmtree, label: 'Established organizations' },
];

const highlights = [
  {
    icon: Inbox,
    title: 'Receive organized client information',
    body: 'Clients organize their business information in Minchi Business and share what is relevant with you.',
  },
  {
    icon: ShieldCheck,
    title: 'Access records with permission',
    body: 'Review relevant records and documents your clients have authorized you to access.',
  },
  {
    icon: MessageSquare,
    title: 'Reduce repeated requests',
    body: 'Less chasing documents and less back-and-forth — information is organized and ready to review.',
  },
  {
    icon: FileSearch,
    title: 'Review information efficiently',
    body: 'Structured records make it easier to review the information behind each engagement.',
  },
  {
    icon: ClipboardCheck,
    title: 'Identify gaps early',
    body: 'Spot missing or incomplete information so it can be addressed before it matters.',
  },
  {
    icon: UserCheck,
    title: 'Improve client collaboration',
    body: 'Work from the same organized information as your clients, under their control.',
  },
];

export default function Professionals() {
  return (
    <>
      <Seo
        title="Better Professional Collaboration | Minchi HQ"
        description="Work with better-organized client information. Review records and documents your clients authorize you to access, reduce repeated requests and collaborate more efficiently."
        path="/who-we-serve/professionals"
        structuredData={[
          ...baseSchemas(),
          webPageSchema(
            'Better Professional Collaboration',
            '/who-we-serve/professionals',
            'Better-organized information. Better professional collaboration. Work with client information your clients organize and authorize you to access.'
          ),
          breadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'Professionals', path: '/who-we-serve/professionals' },
          ]),
        ]}
      />
      <PageHero
        eyebrow="Who we serve — Professionals"
        title={<>Better-organized information. <span className="gradient-brand-text">Better professional collaboration.</span></>}
        subtitle="Your clients organize their business information in Minchi Business and share what is relevant with you — with permission. Less chasing, better preparation, smoother engagements."
        cta={{ label: 'Talk to Our Team', to: '/contact' }}
      >
        <Reveal delay={4}>
          <div className="mt-0 max-w-none">
            <PartnershipScene className="w-full" />
          </div>
        </Reveal>
      </PageHero>

      {/* ===== Who your clients are ===== */}
      <section className="relative py-24 lg:py-32">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="max-w-2xl">
            <Reveal>
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-navy-400">Who your clients are</span>
            </Reveal>
            <Reveal delay={1}>
              <h2 className="mt-5 font-display text-4xl lg:text-5xl font-bold leading-[1.05] tracking-tightest text-navy-800">
                Businesses that bring organized information to the table.
              </h2>
            </Reveal>
          </div>
          <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {clientTypes.map((c, i) => (
              <Reveal key={c.label} delay={((i % 3) + 1) as 1 | 2 | 3}>
                <div className="group flex items-center gap-4 rounded-2xl border border-navy-100 bg-white px-5 py-5 transition-all duration-300 hover:border-navy-200 hover:shadow-[0_16px_40px_-16px_rgba(21,22,42,0.15)]">
                  <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-navy-50 transition-colors duration-300 group-hover:bg-navy-800">
                    <c.icon className="h-5 w-5 text-navy-800 transition-colors duration-300 group-hover:text-white" />
                  </span>
                  <span className="text-sm font-medium text-navy-700">{c.label}</span>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ===== What changes for you ===== */}
      <section className="relative py-24 lg:py-32 bg-navy-50/40">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="max-w-2xl">
            <Reveal>
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-navy-400">What changes for you</span>
            </Reveal>
            <Reveal delay={1}>
              <h2 className="mt-5 font-display text-4xl lg:text-5xl font-bold leading-[1.05] tracking-tightest text-navy-800">
                Collaboration built on organized information.
              </h2>
            </Reveal>
          </div>
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {highlights.map((h, i) => (
              <Reveal key={h.title} delay={((i % 3) + 1) as 1 | 2 | 3}>
                <div className="group h-full rounded-3xl bg-white border border-navy-100 p-8 transition-all duration-500 hover:shadow-[0_20px_50px_-20px_rgba(21,22,42,0.15)] hover:-translate-y-1">
                  <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-navy-50 transition-colors duration-300 group-hover:bg-navy-800">
                    <h.icon className="h-5 w-5 text-navy-800 transition-colors duration-300 group-hover:text-white" />
                  </div>
                  <h3 className="mt-6 font-display text-xl font-semibold text-navy-800">{h.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-navy-500">{h.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ===== Authorization note ===== */}
      <section className="relative py-24 lg:py-32">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="grid gap-12 lg:grid-cols-2 items-center">
            <div>
              <Reveal>
                <span className="text-xs font-semibold uppercase tracking-[0.2em] text-navy-400">Under your clients' control</span>
              </Reveal>
              <Reveal delay={1}>
                <h2 className="mt-5 font-display text-4xl lg:text-5xl font-bold leading-[1.05] tracking-tightest text-navy-800">
                  Your clients decide what is shared.
                </h2>
              </Reveal>
              <Reveal delay={2}>
                <p className="mt-6 text-lg text-navy-500 leading-relaxed">
                  Access to client information is always under the client's control and subject to their authorization. Minchi supports better collaboration — it does not replace your professional judgment, your client relationships or your professional responsibilities.
                </p>
              </Reveal>
            </div>
            <Reveal delay={2}>
              <div className="grid gap-4 sm:grid-cols-2">
                {[
                  { icon: FolderTree, title: 'Organized records', body: 'Structured information instead of scattered documents.' },
                  { icon: ShieldCheck, title: 'Permission-based', body: 'You see what the client has authorized — nothing more.' },
                  { icon: ClipboardCheck, title: 'Fewer gaps', body: 'Missing or incomplete information is visible early.' },
                  { icon: MessageSquare, title: 'Smoother engagements', body: 'Less admin, more time for the work that matters.' },
                ].map((f, i) => (
                  <Reveal key={f.title} delay={((i % 2) + 1) as 1 | 2}>
                    <div className="h-full rounded-2xl border border-navy-100 bg-white px-6 py-5 transition-all duration-300 hover:border-navy-200">
                      <f.icon className="h-5 w-5 text-brand-orange" />
                      <h4 className="mt-3 font-display text-base font-semibold text-navy-800">{f.title}</h4>
                      <p className="mt-1.5 text-sm leading-relaxed text-navy-500">{f.body}</p>
                    </div>
                  </Reveal>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ===== Closing CTA ===== */}
      <section className="relative py-24 lg:py-32 bg-navy-800 overflow-hidden">
        <div className="absolute inset-0 grid-bg-navy opacity-40" aria-hidden />
        <div className="relative mx-auto max-w-4xl px-5 sm:px-8 lg:px-10 text-center">
          <Reveal>
            <h2 className="font-display text-4xl lg:text-5xl font-bold tracking-tightest text-white">
              Better information. <span className="gradient-brand-text">Better collaboration.</span>
            </h2>
          </Reveal>
          <Reveal delay={1}>
            <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                to="/contact"
                className="group inline-flex items-center gap-2 rounded-full gradient-brand px-7 py-4 text-sm font-semibold text-white transition-all duration-300 hover:gap-3 hover:shadow-[0_16px_40px_-12px_rgba(255,92,26,0.5)]"
              >
                Talk to Our Team
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
              </Link>
              <Link
                to="/how-it-works"
                className="group inline-flex items-center gap-2 rounded-full border border-white/20 px-7 py-4 text-sm font-semibold text-white transition-all duration-300 hover:gap-3 hover:bg-white/5"
              >
                See how it works
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
