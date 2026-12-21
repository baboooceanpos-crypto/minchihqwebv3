import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Building2,
  Check,
  FileText,
  Hotel,
  LineChart,
  Link2,
  Network,
  ShieldCheck,
  Sparkles,
  Users,
  UtensilsCrossed,
} from 'lucide-react';
import PageHero from '../components/PageHero';
import Reveal from '../components/Reveal';
import Seo from '../components/Seo';
import SolutionCrossLinks from '../components/SolutionCrossLinks';
import { ApisHeroIllustration } from '../components/Illustrations';
import { baseSchemas, webPageSchema, breadcrumbSchema } from '../lib/seo';

const integrationCategories = [
  { icon: UtensilsCrossed, title: 'Point-of-sale and restaurant management', body: 'Sales, orders and operational information from the systems your teams use.' },
  { icon: LineChart, title: 'Accounting and financial platforms', body: 'Financial records and supporting documents from connected finance tools.' },
  { icon: Network, title: 'Banking and payment systems', body: 'Information from the platforms that support your business transactions.' },
  { icon: Hotel, title: 'Hospitality and booking platforms', body: 'Booking and property information from supported hospitality systems.' },
  { icon: Building2, title: 'Inventory and stock management', body: 'Stock, purchasing and product information from operational platforms.' },
  { icon: Users, title: 'HR and payroll systems', body: 'Relevant people and payroll information from connected business systems.' },
  { icon: Link2, title: 'CRM and business applications', body: 'Information exchange with other applications your business relies on.' },
];

const headquartersBenefits = [
  'Bring business information together in MinchiHQ.',
  'Reduce fragmented information across separate platforms.',
  'Support the collection of records and documents from connected systems.',
  'Create a more complete view of business activity.',
  'Enable MinchiHQ to work with information from multiple business sources.',
];

export default function Apis() {
  return (
    <>
      <Seo
        title="Minchi APIs | Connect Your Business Systems with MinchiHQ"
        description="Connect external business systems, applications and platforms with MinchiHQ. Bring business information together in one central headquarters."
        path="/apis"
        structuredData={[
          ...baseSchemas(),
          webPageSchema(
            'Minchi APIs | Connect Your Business Systems with MinchiHQ',
            '/apis',
            'Connect external business systems, applications and platforms with MinchiHQ. Bring business information together in one central headquarters.'
          ),
          breadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'Minchi APIs', path: '/apis' },
          ]),
        ]}
      />

      <PageHero
        eyebrow="MINCHIHQ CONNECTIVITY"
        title={<>Connect Your Business. Bring Everything Together.</>}
        subtitle="Connect MinchiHQ with the external systems, applications and platforms your business already uses. Minchi APIs enable business information and documents to flow into your central business headquarters, bringing disconnected information together."
        cta={{ label: 'Discuss an Integration', to: '/contact' }}
      >
        <Reveal delay={4}>
          <div className="mt-0 max-w-none">
            <ApisHeroIllustration className="w-full" />
          </div>
        </Reveal>
      </PageHero>

      <section className="relative bg-navy-50/40 py-24 lg:py-32" aria-labelledby="systems-title">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="max-w-3xl">
            <Reveal>
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-navy-400">Your business systems, connected</span>
            </Reveal>
            <Reveal delay={1}>
              <h2 id="systems-title" className="mt-5 font-display text-4xl font-bold leading-[1.05] tracking-tightest text-navy-800 lg:text-5xl">
                One headquarters for information from across your business.
              </h2>
            </Reveal>
            <Reveal delay={2}>
              <p className="mt-6 max-w-2xl text-lg leading-relaxed text-navy-500">
                Businesses use different systems to manage different parts of their operations. Minchi APIs provide a way to connect those systems with MinchiHQ, subject to the relevant integration being developed and supported.
              </p>
            </Reveal>
          </div>

          <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {integrationCategories.map((category, index) => (
              <Reveal key={category.title} delay={((index % 4) + 1) as 1 | 2 | 3 | 4}>
                <article className="group h-full rounded-3xl border border-navy-100 bg-white p-6 transition-all duration-500 hover:-translate-y-1 hover:border-navy-200 hover:shadow-[0_20px_50px_-20px_rgba(21,22,42,0.15)]">
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-navy-50 transition-colors duration-300 group-hover:bg-navy-800">
                    <category.icon className="h-5 w-5 text-navy-800 transition-colors duration-300 group-hover:text-white" />
                  </span>
                  <h3 className="mt-5 font-display text-lg font-semibold leading-snug text-navy-800">{category.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-navy-500">{category.body}</p>
                </article>
              </Reveal>
            ))}
          </div>
          <p className="mt-8 text-xs font-medium text-navy-400">Potential integration categories only. Availability depends on the systems, information and integration requirements involved.</p>
        </div>
      </section>

      <section className="relative py-24 lg:py-32" aria-labelledby="flow-title">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="grid items-start gap-12 lg:grid-cols-[0.9fr_1.1fr]">
            <div>
              <Reveal>
                <span className="text-xs font-semibold uppercase tracking-[0.2em] text-navy-400">Information flows into your headquarters</span>
              </Reveal>
              <Reveal delay={1}>
                <h2 id="flow-title" className="mt-5 font-display text-4xl font-bold leading-[1.05] tracking-tightest text-navy-800 lg:text-5xl">
                  Bring disconnected information into one central place.
                </h2>
              </Reveal>
              <Reveal delay={2}>
                <p className="mt-6 text-lg leading-relaxed text-navy-500">
                  When your existing systems can exchange information with MinchiHQ, the business can work from a more complete picture without treating every platform as a separate island.
                </p>
              </Reveal>
            </div>
            <Reveal delay={2}>
              <div className="rounded-3xl border border-navy-100 bg-white p-6 sm:p-8">
                <div className="flex flex-col items-center gap-3 sm:flex-row sm:items-stretch">
                  <div className="flex flex-1 flex-col justify-center rounded-2xl bg-navy-50 p-5 text-center sm:text-left">
                    <Network className="mx-auto h-5 w-5 text-brand-orange sm:mx-0" />
                    <p className="mt-4 text-sm font-semibold text-navy-800">External systems</p>
                    <p className="mt-1 text-xs leading-relaxed text-navy-500">Applications and platforms your business already uses.</p>
                  </div>
                  <div className="flex shrink-0 items-center justify-center text-brand-orange sm:px-2">
                    <ArrowRight className="hidden h-5 w-5 sm:block" />
                    <span className="h-5 w-px bg-brand-orange sm:hidden" />
                  </div>
                  <div className="flex flex-1 flex-col justify-center rounded-2xl bg-navy-800 p-5 text-center sm:text-left">
                    <img src="/Minchi_Logo.png" alt="" className="mx-auto h-7 w-7 object-contain sm:mx-0" aria-hidden="true" />
                    <p className="mt-3 text-sm font-semibold text-white">Minchi APIs</p>
                    <p className="mt-1 text-xs leading-relaxed text-navy-200">A connection layer for supported information exchange.</p>
                  </div>
                  <div className="flex shrink-0 items-center justify-center text-brand-orange sm:px-2">
                    <ArrowRight className="hidden h-5 w-5 sm:block" />
                    <span className="h-5 w-px bg-brand-orange sm:hidden" />
                  </div>
                  <div className="flex flex-1 flex-col justify-center rounded-2xl border border-brand-orange/20 bg-brand-orange/5 p-5 text-center sm:text-left">
                    <FileText className="mx-auto h-5 w-5 text-brand-orange sm:mx-0" />
                    <p className="mt-4 text-sm font-semibold text-navy-800">MinchiHQ Records</p>
                    <p className="mt-1 text-xs leading-relaxed text-navy-500">Business information and documents in one headquarters.</p>
                  </div>
                </div>
                <p className="mt-7 text-center text-xs font-medium text-navy-400">The relevant connection is developed and supported for the systems and information involved.</p>
              </div>
            </Reveal>
          </div>

          <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {headquartersBenefits.map((benefit, index) => (
              <Reveal key={benefit} delay={((index % 4) + 1) as 1 | 2 | 3 | 4}>
                <div className="flex h-full items-start gap-3 rounded-2xl border border-navy-100 bg-white px-5 py-5">
                  <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full gradient-brand">
                    <Check className="h-3 w-3 text-white" />
                  </span>
                  <span className="text-sm leading-relaxed text-navy-700">{benefit}</span>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-navy-50/40 py-24 lg:py-32" aria-labelledby="connected-title">
        <div className="absolute -right-24 top-0 h-72 w-72 rounded-full bg-brand-orange opacity-[0.06] blur-3xl" aria-hidden="true" />
        <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="grid items-center gap-12 lg:grid-cols-[1fr_1.1fr]">
            <div>
              <Reveal>
                <span className="text-xs font-semibold uppercase tracking-[0.2em] text-navy-400">Built for connected businesses</span>
              </Reveal>
              <Reveal delay={1}>
                <h2 id="connected-title" className="mt-5 font-display text-4xl font-bold leading-[1.05] tracking-tightest text-navy-800 lg:text-5xl">
                  Enterprise connectivity, shaped around your business.
                </h2>
              </Reveal>
              <Reveal delay={2}>
                <p className="mt-6 text-lg leading-relaxed text-navy-500">
                  Minchi APIs are for businesses that need to connect their existing technology environment with MinchiHQ. Integration requirements differ depending on the business, systems and information involved, so each connection starts with understanding what needs to move and why.
                </p>
              </Reveal>
            </div>
            <Reveal delay={2}>
              <div className="rounded-3xl bg-navy-800 p-7 sm:p-9">
                <div className="flex items-center gap-3">
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-white/10">
                    <ShieldCheck className="h-5 w-5 text-brand-yellow" />
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-white">A considered connection</p>
                    <p className="mt-1 text-xs text-navy-300">Built around the systems and information that matter to you.</p>
                  </div>
                </div>
                <div className="mt-7 space-y-3">
                  {['Understand the business context', 'Define the information exchange', 'Develop and support the relevant integration'].map((item) => (
                    <div key={item} className="flex items-start gap-3 border-t border-white/10 pt-3">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-brand-orange" />
                      <span className="text-sm text-navy-100">{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-navy-800 py-24 lg:py-32" aria-labelledby="apis-cta-title">
        <div className="absolute inset-0 grid-bg-navy opacity-40" aria-hidden="true" />
        <div className="relative mx-auto max-w-4xl px-5 text-center sm:px-8 lg:px-10">
          <Reveal>
            <Sparkles className="mx-auto h-7 w-7 text-brand-yellow" />
            <h2 id="apis-cta-title" className="mt-6 font-display text-4xl font-bold tracking-tightest text-white lg:text-5xl">Bring Your Business Systems Together.</h2>
          </Reveal>
          <Reveal delay={1}>
            <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-navy-200">Talk to us about connecting your existing business systems with MinchiHQ.</p>
          </Reveal>
          <Reveal delay={2}>
            <Link to="/contact" className="group mt-10 inline-flex items-center gap-2 rounded-full gradient-brand px-7 py-4 text-sm font-semibold text-white transition-all duration-300 hover:gap-3 hover:shadow-[0_16px_40px_-12px_rgba(255,92,26,0.5)]">
              Discuss an Integration
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
            </Link>
          </Reveal>
        </div>
      </section>

      <SolutionCrossLinks />
    </>
  );
}
