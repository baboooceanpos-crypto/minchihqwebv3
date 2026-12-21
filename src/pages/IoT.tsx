import { Link } from 'react-router-dom';
import { ArrowRight, Check, Wifi, Thermometer, Zap, DoorOpen, Snowflake, Gauge, Signal, ShieldCheck, Wrench } from 'lucide-react';
import PageHero from '../components/PageHero';
import Reveal from '../components/Reveal';
import Seo from '../components/Seo';
import SolutionCrossLinks from '../components/SolutionCrossLinks';
import { IoTHeroIllustration } from '../components/Illustrations';
import { baseSchemas, webPageSchema, breadcrumbSchema } from '../lib/seo';

const outcomes = [
  {
    icon: Snowflake,
    title: 'Cut waste',
    body: 'Connected sensors watch cold rooms, fridges and food storage around the clock — catching temperature drift, door-left-open events and spoilage risks before product is lost.',
  },
  {
    icon: Zap,
    title: 'Save energy',
    body: 'Smart metering of appliances, lighting and air conditioning shows exactly where power goes — with automated schedules and alerts that trim the monthly bill without touching guest comfort.',
  },
  {
    icon: Gauge,
    title: 'Faster, personal guest experiences',
    body: 'Room and table conditions, service calls and preferences flow in real time — so staff respond quicker and guests get a stay tailored to them.',
  },
];

const sensors = [
  { icon: Thermometer, title: 'Temperature & humidity', body: 'Cold rooms, freezers, fridges and storage areas monitored continuously, with instant alerts when anything drifts out of range.' },
  { icon: DoorOpen, title: 'Door & access sensors', body: 'Know when cold-room or back-of-house doors are left open — one of the biggest hidden causes of food waste.' },
  { icon: Zap, title: 'Energy meters', body: 'Per-appliance and per-zone power metering that shows which equipment drives the bill — and when it runs unnecessarily.' },
  { icon: Wifi, title: 'Occupancy & environment', body: 'Guest-area sensors help balance comfort, lighting and air conditioning against real usage, room by room.' },
];

const capabilities = [
  'Live dashboards for every connected sensor and appliance',
  'Instant alerts to your team the moment something needs attention',
  'Automatic temperature and compliance logs for food safety records',
  'Energy reports that show savings month over month',
  'Automated schedules for lighting, air conditioning and equipment',
  'Guest-service signals routed to the right staff member instantly',
];

export default function IoT() {
  return (
    <>
      <Seo
        title="Minchi IoT | Connected Operations for F&B and Hospitality"
        description="Minchi IoT connects sensors, smart appliances and automated systems — helping food & beverage and hospitality businesses cut waste, save energy and deliver faster, more personal guest experiences."
        path="/iot"
        structuredData={[
          ...baseSchemas(),
          webPageSchema(
            'Minchi IoT | Connected Operations for F&B and Hospitality',
            '/iot',
            'Connected sensors, smart appliances and automated systems that cut waste, save energy and improve guest experiences.'
          ),
          breadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'Minchi IoT', path: '/iot' },
          ]),
        ]}
      />
      <PageHero
        eyebrow="Minchi IoT"
        title={<>Your business, connected.</>}
        subtitle="Connected sensors, smart appliances and automated systems that help food & beverage and hospitality businesses cut waste, save energy and deliver faster, more personal guest experiences."
        cta={{ label: 'Talk to Our Team', to: '/contact' }}
      >
        <Reveal delay={4}>
          <div className="mt-0 max-w-none">
            <IoTHeroIllustration className="w-full" />
          </div>
        </Reveal>
      </PageHero>

      {/* ===== What it does ===== */}
      <section className="relative py-24 lg:py-32 bg-navy-50/40">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="max-w-2xl">
            <Reveal>
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-navy-400">What it does</span>
            </Reveal>
            <Reveal delay={1}>
              <h2 className="mt-5 font-display text-4xl lg:text-5xl font-bold leading-[1.05] tracking-tightest text-navy-800">
                Three outcomes. One connected layer.
              </h2>
            </Reveal>
            <Reveal delay={2}>
              <p className="mt-6 text-lg text-navy-500 leading-relaxed">
                IoT (Internet of Things) brings your physical business — kitchens, cold rooms, rooms, floors and equipment — into the same organised system as your information.
              </p>
            </Reveal>
          </div>
          <div className="mt-14 grid gap-6 lg:grid-cols-3">
            {outcomes.map((o, i) => (
              <Reveal key={o.title} delay={(i + 1) as 1 | 2 | 3}>
                <div className="group h-full rounded-3xl bg-white border border-navy-100 p-8 transition-all duration-500 hover:shadow-[0_20px_50px_-20px_rgba(21,22,42,0.15)] hover:-translate-y-1">
                  <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-navy-50 transition-colors duration-300 group-hover:bg-navy-800">
                    <o.icon className="h-5 w-5 text-navy-800 transition-colors duration-300 group-hover:text-white" />
                  </div>
                  <h3 className="mt-6 font-display text-xl font-semibold text-navy-800">{o.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-navy-500">{o.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ===== Sensors ===== */}
      <section className="relative py-24 lg:py-32">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="max-w-2xl">
            <Reveal>
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-navy-400">Connected hardware</span>
            </Reveal>
            <Reveal delay={1}>
              <h2 className="mt-5 font-display text-4xl lg:text-5xl font-bold leading-[1.05] tracking-tightest text-navy-800">
                Sensors where they matter.
              </h2>
            </Reveal>
          </div>
          <div className="mt-14 grid gap-6 sm:grid-cols-2">
            {sensors.map((s, i) => (
              <Reveal key={s.title} delay={((i % 2) + 1) as 1 | 2}>
                <div className="group flex h-full items-start gap-5 rounded-3xl border border-navy-100 bg-white p-7 transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_20px_50px_-20px_rgba(21,22,42,0.15)]">
                  <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-navy-50 transition-colors duration-300 group-hover:bg-navy-800">
                    <s.icon className="h-5 w-5 text-navy-800 transition-colors duration-300 group-hover:text-white" />
                  </span>
                  <div>
                    <h3 className="font-display text-lg font-semibold text-navy-800">{s.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-navy-500">{s.body}</p>
                  </div>
                </div>
              </Reveal>
            ))}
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
                  What Minchi IoT can do.
                </h2>
              </Reveal>
              <Reveal delay={2}>
                <p className="mt-5 text-navy-500 leading-relaxed">
                  Minchi IoT runs as part of the ecosystem — sensor data flows into the same organised platform that powers your reports, apps and AI, so the whole business sees one truth.
                </p>
              </Reveal>
              <Reveal delay={3}>
                <div className="mt-8 rounded-2xl bg-navy-800 p-6">
                  <div className="flex items-center gap-2">
                    <Signal className="h-5 w-5 text-brand-orange" />
                    <span className="text-sm font-semibold text-white">Always watching</span>
                  </div>
                  <p className="mt-3 text-sm text-navy-200 leading-relaxed">
                    Sensors never sleep. Temperature, doors, energy and occupancy are monitored continuously — and your team is alerted the moment something needs attention.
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

      {/* ===== How IoT fits ===== */}
      <section className="relative py-24 lg:py-32">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="max-w-2xl">
            <Reveal>
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-navy-400">Across the ecosystem</span>
            </Reveal>
            <Reveal delay={1}>
              <h2 className="mt-5 font-display text-4xl lg:text-5xl font-bold leading-[1.05] tracking-tightest text-navy-800">
                Where Minchi IoT fits.
              </h2>
            </Reveal>
          </div>

          <div className="mt-14 grid gap-6 lg:grid-cols-3">
            <Reveal delay={1}>
              <div className="h-full rounded-3xl bg-white border border-navy-100 p-8 lg:p-10">
                <div className="flex items-center gap-2.5">
                  <Thermometer className="h-4 w-4 text-brand-orange" />
                  <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-navy-400">Minchi Business</span>
                </div>
                <h3 className="mt-4 font-display text-2xl font-semibold text-navy-800">Sensor data, organised.</h3>
                <p className="mt-3 text-navy-500 leading-relaxed">
                  Temperature logs, energy readings and alerts flow into the organised information our team manages — included in your reports and compliance records.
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
                    <Wrench className="h-4 w-4 text-brand-yellow" />
                    <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-navy-300">Minchi Apps</span>
                  </div>
                  <h3 className="mt-4 font-display text-2xl font-semibold text-white">Alerts to the right hands.</h3>
                  <p className="mt-3 text-navy-200 leading-relaxed">
                    IoT alerts arrive in the same apps your staff already use — tasks, maintenance and follow-ups are created automatically when a sensor needs action.
                  </p>
                  <Link to="/apps" className="group mt-6 inline-flex items-center gap-2 text-sm font-semibold text-white transition-all duration-300 hover:gap-3">
                    Explore Minchi Apps
                    <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                  </Link>
                </div>
              </div>
            </Reveal>
            <Reveal delay={3}>
              <div className="h-full rounded-3xl bg-white border-2 border-brand-orange/20 p-8 lg:p-10">
                <div className="flex items-center gap-2.5">
                  <ShieldCheck className="h-4 w-4 text-brand-orange" />
                  <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-navy-400">Minchi AI</span>
                </div>
                <h3 className="mt-4 font-display text-2xl font-semibold text-navy-800">Insight from the physical world.</h3>
                <p className="mt-3 text-navy-500 leading-relaxed">
                  Minchi AI can reason over sensor history too — why energy spiked, which fridge fails hardest, how guest comfort correlates with conditions.
                </p>
                <Link to="/ai" className="group mt-6 inline-flex items-center gap-2 text-sm font-semibold text-navy-800 transition-all duration-300 hover:gap-3">
                  Explore Minchi AI
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                </Link>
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
              Less waste. Less cost.
              <br />
              <span className="gradient-brand-text">More wow.</span>
            </h2>
          </Reveal>
          <Reveal delay={1}>
            <p className="mt-6 text-lg text-navy-200 max-w-2xl mx-auto">
              Connect your physical business to the Minchi ecosystem — and let sensors, systems and smart automation work for your guests and your bottom line.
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
