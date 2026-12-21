import { Link } from 'react-router-dom';
import { ArrowRight, Hotel, Building2, UtensilsCrossed, Palmtree, Network, LineChart } from 'lucide-react';
import PageHero from '../components/PageHero';
import Reveal from '../components/Reveal';
import Seo from '../components/Seo';
import SolutionCrossLinks from '../components/SolutionCrossLinks';
import { ServeScene } from '../components/SceneIllustrations';
import { baseSchemas, webPageSchema, breadcrumbSchema } from '../lib/seo';

const segments = [
  {
    icon: Hotel,
    name: 'Hotels & Resorts',
    desc: 'Guest expectations are high and margins are thin. Minchi organises every invoice, shift, stock order and departmental report into one clear operational picture — so management can focus on the guest experience while ownership sees performance in real time.',
    points: ['Departmental cost visibility', 'Organised records for owners and investors', 'Professional reporting for year-end and audits'],
  },
  {
    icon: Building2,
    name: 'Villas & Private Properties',
    desc: 'Private properties run on trust, discretion and detail. Minchi keeps staffing, suppliers, maintenance and guest billing organised behind the scenes — with records always ready for owners, family offices and property managers.',
    points: ['Owner reporting without the admin chase', 'Staff and supplier information in one place', 'Prepared records for tax and compliance'],
  },
  {
    icon: UtensilsCrossed,
    name: 'Restaurants & Cafés',
    desc: 'Every cover, sale and supplier bill becomes structured information. From a single venue to a growing group, Minchi keeps daily operations flowing through Minchi Apps while our team turns the paperwork into clear reports.',
    points: ['Daily sales and stock, organised automatically', 'Supplier bills and staff records handled', 'Clear cost picture per venue'],
  },
  {
    icon: Palmtree,
    name: 'Tourism & Lifestyle Businesses',
    desc: 'Surf camps, experiences, retreats and boutique shops — lifestyle businesses live from season and story. Minchi handles the information side: bookings, sales, staff and season comparisons, organised and ready when decisions are made.',
    points: ['Season and location comparisons', 'Bookings and sales in one system', 'Records ready for investors and partners'],
  },
  {
    icon: Network,
    name: 'Business Groups & Multi-location Operations',
    desc: 'Running several venues or companies multiplies the paperwork — not the hours you have. Minchi brings every location into one system, so owners and directors see the whole group with the same clarity as a single shop.',
    points: ['One picture across all locations', 'Consistent processes in every venue', 'Group-level reporting for owners and boards'],
  },
  {
    icon: LineChart,
    name: 'Investors & New Business Developments',
    desc: 'Launching or acquiring a business means building the operational foundation from day one. Minchi sets up management, apps, professional support and reporting before the doors open — so the new venture starts organised, not improvised.',
    points: ['Management structure set up from day one', 'Apps, processes and reporting ready at launch', 'Professional network arranged for the new entity'],
  },
];

export default function Serve() {
  return (
    <>
      <Seo
        title="Who We Serve | Minchi"
        description="Minchi serves hotels, resorts, villas, restaurants and cafés, tourism and lifestyle businesses, multi-location groups and investors with a connected business management ecosystem."
        path="/serve"
        structuredData={[
          ...baseSchemas(),
          webPageSchema(
            'Who We Serve | Minchi',
            '/serve',
            'Minchi serves hotels, resorts, villas, restaurants and cafés, tourism and lifestyle businesses, multi-location groups and investors.'
          ),
          breadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'Who We Serve', path: '/serve' },
          ]),
        ]}
      />
      <PageHero
        eyebrow="Who we serve"
        title={<>Built for businesses where <span className="gradient-brand-text">quality matters.</span></>}
        subtitle="From boutique cafés to hotel groups and investor-backed ventures — Minchi supports the businesses that carry a reputation, a team and a vision."
        cta={{ label: "Let's Discuss Your Business", to: '/contact' }}
      />

      <section className="relative pb-24 lg:pb-32">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10 space-y-16 lg:space-y-20">
          {segments.map((s, i) => (
            <Reveal key={s.name} delay={1}>
              <div className={`grid items-center gap-10 lg:grid-cols-2 ${i % 2 === 1 ? 'lg:[&>*:first-child]:order-2' : ''}`}>
                <div>
                  <div className="flex items-center gap-3">
                    <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-navy-800">
                      <s.icon className="h-5 w-5 text-white" />
                    </span>
                    <span className="text-xs font-semibold uppercase tracking-[0.18em] text-navy-400">0{i + 1}</span>
                  </div>
                  <h2 className="mt-5 font-display text-3xl lg:text-4xl font-bold tracking-tightest text-navy-800">
                    {s.name}
                  </h2>
                  <p className="mt-4 text-navy-500 leading-relaxed">{s.desc}</p>
                  <ul className="mt-6 space-y-2.5">
                    {s.points.map((p) => (
                      <li key={p} className="flex items-start gap-3 text-sm text-navy-700">
                        <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-navy-50">
                          <ArrowRight className="h-3 w-3 text-navy-800" />
                        </span>
                        {p}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="relative rounded-3xl bg-white border border-navy-100 p-6 lg:p-8">
                  <div className="absolute inset-0 grid-bg opacity-40 rounded-3xl" aria-hidden />
                  <div className="relative">
                    <ServeScene index={i} className="w-full" />
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <SolutionCrossLinks />

      {/* Closing CTA */}
      <section className="relative py-24 lg:py-32 bg-navy-800 overflow-hidden">
        <div className="absolute inset-0 grid-bg-navy opacity-40" aria-hidden />
        <div className="relative mx-auto max-w-4xl px-5 sm:px-8 lg:px-10 text-center">
          <Reveal>
            <h2 className="font-display text-4xl lg:text-5xl font-bold tracking-tightest text-white">
              Your business deserves <span className="gradient-brand-text">a better way to operate.</span>
            </h2>
          </Reveal>
          <Reveal delay={1}>
            <Link
              to="/contact"
              className="group mt-10 inline-flex items-center gap-2 rounded-full gradient-brand px-7 py-4 text-sm font-semibold text-white transition-all duration-300 hover:gap-3 hover:shadow-[0_16px_40px_-12px_rgba(255,92,26,0.5)]"
            >
              Let's Discuss Your Business
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
            </Link>
          </Reveal>
        </div>
      </section>
    </>
  );
}
