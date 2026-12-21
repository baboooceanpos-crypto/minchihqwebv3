import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUp, Building2, Globe2, Cpu, Handshake, Compass, ShieldCheck, Crown, TrendingUp, Plus } from 'lucide-react';
import PageHero from '../components/PageHero';
import Reveal from '../components/Reveal';
import Seo from '../components/Seo';
import LeaderModal, { type Leader } from '../components/LeaderModal';
import { AboutIllustration } from '../components/Illustrations';
import { baseSchemas, webPageSchema, breadcrumbSchema } from '../lib/seo';

const values = [
  {
    title: 'Technology-enabled',
    body: 'Proprietary technology sits at the core of everything we do — from gathering information to delivering organised records and reports.',
  },
  {
    title: 'People-powered',
    body: 'A dedicated operational team works alongside the technology, handling the processes that require human judgement and care.',
  },
  {
    title: 'Business-focused',
    body: 'We exist to help businesses stay informed and in control, so owners can spend more time running their business and less time managing information.',
  },
];

const teamGroups = [
  {
    id: 'team-create',
    icon: Cpu,
    name: 'Create Team',
    leaderId: 'leader-cio',
    leaderName: 'the CIO',
    desc: 'Engineers and product builders who design and maintain the Minchi platform — the systems that collect, process and organise business information.',
  },
  {
    id: 'team-operate',
    icon: BriefcaseIcon,
    name: 'Operate Team',
    leaderId: 'leader-coo',
    leaderName: 'the COO',
    desc: 'Information professionals who work directly with businesses: gathering records, verifying data and preparing the reports Minchi is known for.',
  },
  {
    id: 'team-accelerate',
    icon: Handshake,
    name: 'Accelerate Team',
    leaderId: 'leader-cro',
    leaderName: 'the CRO',
    desc: 'Growth professionals who connect Minchi with businesses, build meaningful partnerships and turn market opportunities into customers.',
  },
];

function BriefcaseIcon(props: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={props.className}>
      <rect width="20" height="14" x="2" y="7" rx="2" />
      <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
    </svg>
  );
}

const managementTeam = [
  {
    name: 'Founder & CEO',
    role: 'Chief Executive Officer',
    icon: 'crown',
    isCEO: true,
    bio: 'Sets the vision and overall direction of Minchi — bringing technology and professional services together to refresh how businesses manage information.',
  },
  {
    name: 'COO',
    role: 'Chief Operating Officer',
    icon: 'compass',
    leaderId: 'leader-coo',
    leads: 'team-operate',
    bio: 'Leads day-to-day operations and the information processing team, ensuring every business receives consistent, high-quality service.',
  },
  {
    name: 'CIO',
    role: 'Chief Information Officer',
    icon: 'cpu',
    leaderId: 'leader-cio',
    leads: 'team-create',
    bio: 'Oversees the technology platform and AI capabilities — the systems that collect, process and organise business information at scale.',
  },
  {
    name: 'CRO',
    role: 'Chief Revenue Officer',
    icon: 'trending',
    leaderId: 'leader-cro',
    leads: 'team-accelerate',
    open: true,
    bio: 'Leads growth, partnerships and revenue as Minchi scales into its next chapter.',
  },
];

const CEO_PROFILE: Leader = {
  name: 'Founder & CEO',
  role: 'Chief Executive Officer',
  icon: 'crown',
  fullBio:
    'Sets the vision and overall direction of Minchi — bringing technology and professional services together to refresh how businesses manage information. From the first service in 2023 through every product since, the CEO has led Minchi step by step: building the operations team, shaping the ecosystem, and keeping every product aligned around one goal — a better way to manage business.',
  socials: {
    linkedin: 'https://linkedin.com/company/minchihq',
    email: 'minchihq@gmail.com',
  },
};

const CHIEF_PROFILES: Record<string, Leader> = {
  COO: {
    name: 'COO',
    role: 'Chief Operating Officer',
    icon: 'compass',
    fullBio:
      'Leads day-to-day operations and the information processing team, ensuring every business receives consistent, high-quality service. The COO heads the Operate Team — the information professionals who gather records, verify data and prepare the reports Minchi is known for.',
    socials: {
      linkedin: 'https://linkedin.com/company/minchihq',
      email: 'minchihq@gmail.com',
    },
  },
  CIO: {
    name: 'CIO',
    role: 'Chief Information Officer',
    icon: 'cpu',
    fullBio:
      'Oversees the technology platform and AI capabilities — the systems that collect, process and organise business information at scale. The CIO heads the Create Team, the engineers and product builders behind the Minchi platform.',
    socials: {
      linkedin: 'https://linkedin.com/company/minchihq',
      email: 'minchihq@gmail.com',
    },
  },
  CRO: {
    name: 'CRO',
    role: 'Chief Revenue Officer',
    icon: 'trending',
    fullBio:
      'Leads growth, partnerships and revenue as Minchi scales into its next chapter. The CRO heads the Accelerate Team — the growth professionals who connect Minchi with businesses, build meaningful partnerships and turn market opportunities into customers. This is an open position: we are hiring.',
    socials: {
      linkedin: 'https://linkedin.com/company/minchihq',
      email: 'careers@minchihq.com',
    },
  },
};

const roadmap = [
  { year: '2023', title: 'Keen For Business', status: 'The Beginning', done: false },
  { year: '2024', title: 'US POS Company', status: 'Strategic Partnership', done: false },
  { year: '2025', title: 'Keenfor (Pvt) Ltd', status: 'Incorporation', done: false },
  { year: '2026', title: 'Minchi HQ', status: 'Digital Headquarters', done: false },
  { year: '2026', title: 'Minchi Apps', status: 'Everyday Business Operations', done: false },
  { year: '2026', title: 'Minchi Business', status: 'Connected Business Management', done: false },
  { year: '2026', title: 'Minchi AI', status: 'Intelligent Business Insights', done: true},
  { year: '2027', title: 'Minchi Pro', status: 'Professional Services Network', done: true, next: true  },
  { year: '2028', title: 'Beyond Borders', status: 'Global Expansion', done: true },
];

export default function About() {
  const [activeLeader, setActiveLeader] = useState<Leader | null>(null);
  return (
    <>
      <Seo
        title="About Minchi | Business, Technology & Professional Services"
        description="Minchi, by Keenfor (Pvt) Ltd, combines technology and professional services to help businesses manage information and operations more effectively."
        path="/about"
        structuredData={[
          ...baseSchemas(),
          webPageSchema(
            'About Minchi | Business, Technology & Professional Services',
            '/about',
            'Minchi combines technology and professional services to help businesses manage information and operations more effectively.'
          ),
          breadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'About', path: '/about' },
          ]),
        ]}
      />
      <PageHero
        eyebrow="About Minchi"
        title={<>Technology and professional services, working together.</>}
        subtitle="Minchi combines technology and professional services to help businesses manage information and operations more effectively."
      >
        <Reveal delay={4}>
          <div className="mt-0 max-w-none">
            <AboutIllustration className="w-full" />
          </div>
        </Reveal>
      </PageHero>

      {/* Mission */}
      <section className="relative py-24 lg:py-32 bg-navy-50/40">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="grid gap-12 lg:grid-cols-3">
            {values.map((item, i) => (
              <Reveal key={item.title} delay={(i + 1) as 1 | 2 | 3}>
                <div className="border-t border-navy-200 pt-6">
                  <span className="font-display text-sm font-bold gradient-brand-text">0{i + 1}</span>
                  <h3 className="mt-3 font-display text-2xl font-semibold text-navy-800">{item.title}</h3>
                  <p className="mt-4 text-navy-500 leading-relaxed">{item.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* MinchiHQ */}
      <section className="relative py-24 lg:py-32">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="grid gap-12 lg:grid-cols-2 items-start">
            <div>
              <Reveal>
                <span className="text-xs font-semibold uppercase tracking-[0.2em] text-navy-400">MinchiHQ</span>
              </Reveal>
              <Reveal delay={1}>
                <h2 className="mt-5 font-display text-4xl lg:text-5xl font-bold leading-[1.05] tracking-tightest text-navy-800">
                  The home of Minchi.
                </h2>
              </Reveal>
              <Reveal delay={2}>
                <p className="mt-6 text-lg text-navy-500 leading-relaxed">
                  MinchiHQ is where the company behind the Minchi products comes together — strategy, technology, operations and partnerships. It is the centre that keeps every Minchi product aligned around one goal: a better way to manage business.
                </p>
              </Reveal>
              <Reveal delay={3}>
                <div className="mt-8 space-y-4">
                  {[
                    { icon: Building2, text: 'One company, One product, One Ecosystem' },
                    { icon: Compass, text: 'Product direction and partnerships guided from one place' },
                    { icon: ShieldCheck, text: 'Standards for quality, security and service across everything we deliver' },
                  ].map((f) => (
                    <div key={f.text} className="flex items-start gap-3 rounded-2xl border border-navy-100 bg-white px-5 py-4">
                      <f.icon className="mt-0.5 h-5 w-5 shrink-0 text-brand-orange" />
                      <span className="text-sm text-navy-700">{f.text}</span>
                    </div>
                  ))}
                </div>
              </Reveal>
            </div>

            <Reveal delay={2}>
              <div className="rounded-3xl bg-navy-800 p-8 lg:p-10 relative overflow-hidden">
                <div className="absolute inset-0 grid-bg-navy opacity-40" aria-hidden />
                <div className="relative">
                  <div className="flex items-center gap-2">
                    <Globe2 className="h-5 w-5 text-brand-orange" />
                    <span className="text-xs font-semibold uppercase tracking-[0.18em] text-navy-300">The company</span>
                  </div>
                  <h3 className="mt-4 font-display text-2xl font-semibold text-white">Built on one belief.</h3>
                  <p className="mt-4 text-navy-200 leading-relaxed">
                    Businesses shouldn't drown in unorganised information. With the right mix of technology and people, every business — and every professional who serves them — can work from records they trust.
                  </p>
                  <p className="mt-4 text-navy-200 leading-relaxed">
                    Minchi exists to make that the default: organised information, shared freely between the people who earn it and the professionals who put it to work.
                  </p>
                  <p className="mt-6 font-display text-2xl font-semibold tracking-tightest text-white">
                    Business. <span className="gradient-brand-text">Refreshed.</span>
                  </p>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Roadmap */}
      <section className="relative py-24 lg:py-32">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="max-w-2xl">
            <Reveal>
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-navy-400">Roadmap</span>
            </Reveal>
            <Reveal delay={1}>
              <h2 className="mt-5 font-display text-4xl lg:text-5xl font-bold leading-[1.05] tracking-tightest text-navy-800">
                Built step by step. Planned for years ahead.
              </h2>
            </Reveal>
            <Reveal delay={2}>
              <p className="mt-5 text-lg text-navy-500">
                Minchi has grown one careful step at a time — and the next steps are already mapped out.
              </p>
            </Reveal>
          </div>

          <div className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {roadmap.map((m, i) => (
              <Reveal key={m.year} delay={((i % 3) + 1) as 1 | 2 | 3}>
                <div
                  className={`group relative h-full overflow-hidden rounded-3xl p-8 transition-all duration-500 hover:-translate-y-1 ${
                    m.done
                      ? 'bg-navy-800 text-white shadow-[0_24px_60px_-20px_rgba(21,22,42,0.35)]'
                      : m.next
                        ? 'bg-white border-2 border-brand-orange/40 shadow-[0_24px_60px_-24px_rgba(255,92,26,0.35)]'
                        : 'bg-white border border-navy-100 hover:shadow-[0_20px_50px_-20px_rgba(21,22,42,0.15)]'
                  }`}
                >
                  {m.done && <div className="absolute inset-0 grid-bg-navy opacity-40" aria-hidden />}
                  {m.next && (
                    <span className="absolute top-6 right-6 rounded-full gradient-brand px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-white">
                      Next up
                    </span>
                  )}
                  <div className="relative">
                    <span className={`font-display text-5xl font-bold tracking-tightest ${m.done ? 'text-white/90' : m.next ? 'gradient-brand-text' : 'text-navy-200'}`}>
                      {m.year}
                    </span>
                    <p className={`mt-3 text-xs font-semibold uppercase tracking-[0.18em] ${m.done ? 'text-navy-300' : 'text-navy-400'}`}>
                      {m.status}
                    </p>
                    <h3 className={`mt-2 font-display text-xl font-semibold tracking-tightest ${m.done ? 'text-white' : 'text-navy-800'}`}>
                      {m.title}
                    </h3>
                    <div className="mt-6 flex items-center gap-2">
                      {roadmap.map((x, xi) => (
                        <span
                          key={x.year}
                          className={`h-1.5 flex-1 rounded-full transition-colors duration-300 ${
                            xi < i ? 'bg-navy-800' : xi === i ? (m.done ? 'gradient-brand' : 'gradient-brand') : m.done || m.next ? 'bg-navy-100' : 'bg-navy-100'
                          }`}
                          aria-hidden
                        />
                      ))}
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal>
            <div className="mt-10 flex flex-wrap items-center gap-6 text-xs font-medium text-navy-400">
              <span className="inline-flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-sm bg-navy-800" aria-hidden /> Delivered
              </span>
              <span className="inline-flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-sm gradient-brand" aria-hidden /> In progress
              </span>
              <span className="inline-flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-sm border border-navy-200 bg-white" aria-hidden /> Planned
              </span>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Management team */}
      <section className="relative py-24 lg:py-32">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="max-w-2xl">
            <Reveal>
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-navy-400">Leadership</span>
            </Reveal>
            <Reveal delay={1}>
              <h2 className="mt-5 font-display text-4xl lg:text-5xl font-bold leading-[1.05] tracking-tightest text-navy-800">
                The management team.
              </h2>
            </Reveal>
            <Reveal delay={2}>
              <p className="mt-5 text-lg text-navy-500">
                The leadership that sets the direction of Minchi — across strategy, technology, operations and partnerships.
              </p>
            </Reveal>
          </div>

          {/* CEO featured on top */}
          <div className="mt-14">
            <Reveal>
              <button
                type="button"
                onClick={() => setActiveLeader(CEO_PROFILE)}
                className="group relative block w-full cursor-pointer overflow-hidden rounded-3xl bg-navy-800 p-8 text-left transition-all duration-500 hover:shadow-[0_24px_60px_-20px_rgba(21,22,42,0.4)] lg:p-10"
                aria-haspopup="dialog"
              >
                <div className="absolute inset-0 grid-bg-navy opacity-40" aria-hidden />
                <div className="relative flex flex-col items-start gap-6 sm:flex-row sm:items-center">
                  <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-2xl bg-white/10">
                    <Crown className="h-9 w-9 text-brand-orange" />
                  </div>
                  <div className="flex-1">
                    <div className="flex flex-wrap items-center gap-3">
                      <h3 className="font-display text-2xl font-semibold text-white">Founder & CEO</h3>
                      <span className="rounded-full bg-white/10 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-navy-200">
                        Chief Executive Officer
                      </span>
                    </div>
                    <p className="mt-3 max-w-2xl text-sm leading-relaxed text-navy-200">
                      Sets the vision and overall direction of Minchi — bringing technology and professional services together to refresh how businesses manage information.
                    </p>
                  </div>
                  <span className="group/lnk inline-flex items-center gap-2 rounded-full border border-white/20 px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-white transition-all duration-300 group-hover:gap-3 group-hover:bg-white/10">
                    View profile
                    <Plus className="h-3.5 w-3.5 transition-transform duration-300 group-hover/lnk:rotate-90" />
                  </span>
                </div>
              </button>
            </Reveal>
          </div>

          {/* COO, CIO, CRO second layer */}
          <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {managementTeam.filter((m) => !m.isCEO).map((m) => (
              <Reveal key={m.name}>
                <button
                  type="button"
                  id={m.leaderId}
                  onClick={() => setActiveLeader(CHIEF_PROFILES[m.name])}
                  className="group relative block h-full w-full cursor-pointer scroll-mt-32 rounded-3xl bg-white border border-navy-100 p-8 text-left transition-all duration-500 hover:shadow-[0_20px_50px_-20px_rgba(21,22,42,0.15)] hover:-translate-y-1"
                  aria-haspopup="dialog"
                >
                  <div className="relative mb-6 flex h-20 w-20 items-center justify-center rounded-2xl bg-navy-50 transition-colors duration-300 group-hover:bg-navy-800">
                    {m.icon === 'compass' && <Compass className="h-8 w-8 text-navy-800 transition-colors duration-300 group-hover:text-white" />}
                    {m.icon === 'cpu' && <Cpu className="h-8 w-8 text-navy-800 transition-colors duration-300 group-hover:text-white" />}
                    {m.icon === 'trending' && <TrendingUp className="h-8 w-8 text-navy-800 transition-colors duration-300 group-hover:text-white" />}
                  </div>
                  {m.open && (
                    <span className="absolute top-8 right-8 rounded-full border border-navy-100 bg-navy-50 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-navy-400">
                      Open position
                    </span>
                  )}
                  <h3 className="font-display text-lg font-semibold text-navy-800">{m.name}</h3>
                  <p className="mt-1 text-sm font-semibold gradient-brand-text">{m.role}</p>
                  <p className="mt-3 text-sm leading-relaxed text-navy-500">{m.bio}</p>
                  <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-navy-800 transition-all duration-300 group-hover:gap-3">
                    View full profile
                    <Plus className="h-4 w-4 transition-transform duration-300 group-hover:rotate-90" />
                  </span>
                </button>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Team groups */}
      <section className="relative py-24 lg:py-32 bg-navy-50/40">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="max-w-2xl">
            <Reveal>
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-navy-400">The team</span>
            </Reveal>
            <Reveal delay={1}>
              <h2 className="mt-5 font-display text-4xl lg:text-5xl font-bold leading-[1.05] tracking-tightest text-navy-800">
                The people behind Minchi.
              </h2>
            </Reveal>
            <Reveal delay={2}>
              <p className="mt-5 text-lg text-navy-500">
                Minchi is delivered by three groups working as one — technology, operations and a support team.
              </p>
            </Reveal>
          </div>

      <div className="mt-14 grid gap-6 lg:grid-cols-3">
            {teamGroups.map((t, i) => (
              <Reveal key={t.name} delay={(i + 1) as 1 | 2 | 3}>
                <div id={t.id} className="group relative h-full scroll-mt-32 rounded-3xl bg-white border border-navy-100 p-8 transition-all duration-500 hover:shadow-[0_20px_50px_-20px_rgba(21,22,42,0.15)]">
                  <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-navy-50 transition-colors duration-300 group-hover:bg-navy-800">
                    <t.icon className="h-5 w-5 text-navy-800 transition-colors duration-300 group-hover:text-white" />
                  </div>
                  <h3 className="mt-6 font-display text-xl font-semibold text-navy-800">{t.name}</h3>
                  <a
                    href={`#${t.leaderId}`}
                    className="mt-2 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-navy-400 transition-all duration-300 hover:gap-2.5 hover:text-navy-800"
                  >
                    Led by {t.leaderName}
                    <ArrowUp className="h-3.5 w-3.5" />
                  </a>
                  <p className="mt-3 text-sm leading-relaxed text-navy-500">{t.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {activeLeader && <LeaderModal leader={activeLeader} onClose={() => setActiveLeader(null)} />}

      {/* Closing */}
      <section className="relative py-24 lg:py-32 bg-navy-800 overflow-hidden">
        <div className="absolute inset-0 grid-bg-navy opacity-40" aria-hidden />
        <div className="relative mx-auto max-w-4xl px-5 sm:px-8 lg:px-10 text-center">
          <Reveal>
            <p className="font-display text-4xl lg:text-5xl font-bold tracking-tightest text-white">
              Business. <span className="gradient-brand-text">Refreshed.</span>
            </p>
          </Reveal>
          <Reveal delay={1}>
            <Link
              to="/contact"
              className="group mt-8 inline-flex items-center gap-2 rounded-full gradient-brand px-7 py-4 text-sm font-semibold text-white transition-all duration-300 hover:gap-3"
            >
              Let's Talk
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
            </Link>
          </Reveal>
        </div>
      </section>
    </>
  );
}
