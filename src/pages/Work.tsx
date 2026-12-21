import { useRef, useState, type FormEvent } from 'react';
import { ArrowRight, Check, Loader2, MapPin, Clock, HeartHandshake, TrendingUp, X, Plus } from 'lucide-react';
import { useEffect } from 'react';
import PageHero from '../components/PageHero';
import Reveal from '../components/Reveal';
import Seo from '../components/Seo';
import { WorkHeroIllustration } from '../components/Illustrations';
import { baseSchemas, webPageSchema, breadcrumbSchema } from '../lib/seo';

type Status = 'idle' | 'submitting' | 'success' | 'error';

interface Vacancy {
  title: string;
  team: string;
  type: string;
  location: string;
  summary: string;
  about: string;
  responsibilities: string[];
  lookingFor: string[];
}

const vacancies: Vacancy[] = [
  {
    title: 'Chief Revenue Officer (CRO)',
    team: 'Accelerate Team',
    type: 'Full-time',
    location: 'Galle, Sri Lanka',
    summary: 'Lead growth, partnerships and revenue as Minchi scales into its next chapter — building the network that connects Minchi with businesses.',
    about: 'As CRO you own the growth engine of Minchi. You will head the Accelerate Team, set the go-to-market strategy, and build the partnerships that bring the ecosystem to more businesses — while working directly with the CEO on how Minchi scales.',
    responsibilities: [
      'Own the revenue strategy and growth targets for the whole ecosystem',
      'Lead and grow the Accelerate Team — partnerships, sales and marketing',
      'Build lasting relationships with business owners, investors and partners',
      'Shape pricing, positioning and the story of the Minchi products',
    ],
    lookingFor: [
      'Several years in revenue, growth or partnership leadership roles',
      'A builder\u2019s mindset — comfortable shaping strategy, not just executing it',
      'Strong relationships in the Sri Lankan business community (a plus)',
      'Clear communicator who can lead a small team with big ambitions',
    ],
  },
  {
    title: 'Operate Associate',
    team: 'Operate Team',
    type: 'Part-time',
    location: 'Galle, Sri Lanka (Hybrid)',
    summary: 'Work directly with businesses — gathering records, verifying data and preparing the organised reports Minchi is known for.',
    about: 'Operate Associates are the heart of the Operate Team and the reason Minchi clients trust their records. You work directly with businesses — on-site and remote — turning scattered documents into organised, verified information their professionals can rely on.',
    responsibilities: [
      'Gather, organise and verify business records — sales, bills, staff and documents',
      'Prepare the regular reports Minchi delivers to owners and their professionals',
      'Work hands-on with client teams to keep information flowing and accurate',
      'Spot gaps and inconsistencies before they become problems',
    ],
    lookingFor: [
      'Sharp eye for detail and pride in accurate, tidy work',
      'Comfortable working directly with client staff and management',
      'Good with tools and systems — training on the Minchi platform provided',
      'Fluent English; Sinhala and/or Tamil a plus',
    ],
  },
  {
    title: 'Software Developer',
    team: 'Create Team',
    type: 'Full-time',
    location: 'Galle, Sri Lanka (Remote)',
    summary: 'Design and maintain the Minchi platform — the systems that collect, process and organise business information at scale.',
    about: 'Engineers in the Create Team build and run the Minchi platform — the apps, pipelines and systems that collect, process and organise business information for every client. You will ship real features that the Operate Team and clients use daily.',
    responsibilities: [
      'Build and maintain features across the Minchi Apps and platform',
      'Design reliable data flows — from apps to organised reports',
      'Work closely with the Operate Team to automate manual work',
      'Keep the platform secure, fast and dependable',
    ],
    lookingFor: [
      'Solid software engineering fundamentals and a portfolio of real work',
      'Experience with web technologies and APIs (stack flexibility respected)',
      'Comfort with ownership — you build it, you run it',
      'Self-driven, clear in writing, happy in a small remote team',
    ],
  },
  {
    title: 'Growth Associate',
    team: 'Accelerate Team',
    type: 'Full-time',
    location: 'Galle, Sri Lanka',
    summary: 'Connect Minchi with businesses, build meaningful partnerships and turn market opportunities into customers.',
    about: 'Growth Associates are on the front line of Minchi\u2019s expansion. You meet business owners, understand their pain with unorganised information, and show them what the ecosystem can do — then walk with them into their first 28 days.',
    responsibilities: [
      'Reach out to and meet prospective businesses across segments we serve',
      'Run demos and walk owners through the Minchi ecosystem',
      'Support new clients through onboarding alongside the Operate Team',
      'Feed market insight back into positioning and product direction',
    ],
    lookingFor: [
      'Confident communicator who enjoys meeting people',
      'Interest in business operations — hospitality experience a plus',
      'Self-starter who can build a pipeline from day one',
      'Fluent English; Sinhala and/or Tamil a plus',
    ],
  },
];

const APPLICATION_EMAIL = 'minchihq@gmail.com';

const perks = [
  { icon: TrendingUp, title: 'Grow with the ecosystem', body: 'Join at the ground floor of a product suite that is expanding year by year — your role grows as Minchi does.' },
  { icon: HeartHandshake, title: 'People first', body: 'Technology-enabled, people-powered is how we work — judgement, care and ownership are trusted here.' },
  { icon: MapPin, title: 'Where the work happens', body: 'On-site, hybrid or remote roles across our teams — matched to how each team delivers its best work.' },
  { icon: Clock, title: 'Real ownership', body: 'Small teams, real responsibility. Your work ships, and the businesses we serve feel it.' },
];

export default function Work() {
  const [status, setStatus] = useState<Status>('idle');
  const [position, setPosition] = useState<string>(vacancies[0].title);
  const [fileName, setFileName] = useState<string>('');
  const [openedAt] = useState(() => Date.now());
  const [activeVacancy, setActiveVacancy] = useState<Vacancy | null>(null);
  const fileRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!activeVacancy) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveVacancy(null);
    };
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [activeVacancy]);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus('submitting');
    const form = e.currentTarget;
    const data = new FormData(form);

    // Bot protection: hidden honeypot field plus a minimum fill-out time.
    const honeypot = data.get('company_website');
    if ((typeof honeypot === 'string' && honeypot.length > 0) || Date.now() - openedAt < 2000) {
      setStatus('success');
      form.reset();
      setFileName('');
      setPosition(vacancies[0].title);
      return;
    }

    const payload = new FormData();
    payload.append('name', String(data.get('name') || ''));
    payload.append('email', String(data.get('email') || ''));
    payload.append('phone', String(data.get('phone') || ''));
    payload.append('position', position);
    payload.append('portfolio', String(data.get('portfolio') || ''));
    payload.append('coverNote', String(data.get('cover_note') || ''));
    payload.append('_subject', `New job application — ${position} — minchihq.com`);
    payload.append('_template', 'table');
    payload.append('_captcha', 'false');

    const cv = fileRef.current?.files?.[0];
    if (cv) payload.append('CV', cv, cv.name);

    try {
      const res = await fetch(`https://formsubmit.co/ajax/${APPLICATION_EMAIL}`, {
        method: 'POST',
        body: payload,
      });
      if (!res.ok) throw new Error('Submission failed');
      setStatus('success');
      form.reset();
      setFileName('');
      setPosition(vacancies[0].title);
    } catch {
      setStatus('error');
    }
  };

  return (
    <>
      <Seo
        title="Work With Us | Careers at Minchi"
        description="Join the Minchi team. See open positions across the Create, Operate and Accelerate teams and apply with your CV."
        path="/work"
        structuredData={[
          ...baseSchemas(),
          webPageSchema(
            'Work With Us | Careers at Minchi',
            '/work',
            'Join the Minchi team. See open positions across the Create, Operate and Accelerate teams and apply with your CV.'
          ),
          breadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'Work With Us', path: '/work' },
          ]),
        ]}
      />
      <PageHero
        eyebrow="Work With Us"
        title={<>Build the better way to operate.</>}
        subtitle="We are a team of builders, organisers and connectors — refreshing how businesses manage information. If that sounds like you, we would love to see your CV."
      >
        <Reveal delay={4}>
          <div className="mt-0 max-w-none">
            <WorkHeroIllustration className="w-full" />
          </div>
        </Reveal>
      </PageHero>

      {/* ===== Open positions ===== */}
      <section className="relative pb-8">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="max-w-2xl">
            <Reveal>
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-navy-400">Open positions</span>
            </Reveal>
            <Reveal delay={1}>
              <h2 className="mt-5 font-display text-4xl lg:text-5xl font-bold leading-[1.05] tracking-tightest text-navy-800">
                Current vacancies.
              </h2>
            </Reveal>
          </div>
          <div className="mt-12 grid gap-5 sm:grid-cols-2">
            {vacancies.map((v, i) => (
              <Reveal key={v.title} delay={((i % 2) + 1) as 1 | 2}>
                <div className="group relative flex h-full flex-col rounded-3xl border border-navy-100 bg-white p-7 transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_20px_50px_-20px_rgba(21,22,42,0.15)]">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-full bg-navy-50 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-navy-500">
                      {v.team}
                    </span>
                    <span className="rounded-full border border-navy-100 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-navy-400">
                      {v.type}
                    </span>
                    <span className="inline-flex items-center gap-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-navy-400">
                      <MapPin className="h-3 w-3" />
                      {v.location}
                    </span>
                  </div>
                  <h3 className="mt-5 font-display text-xl font-semibold text-navy-800">{v.title}</h3>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-navy-500">{v.summary}</p>
                  <div className="mt-6 flex flex-wrap items-center gap-5">
                    <button
                      type="button"
                      onClick={() => setActiveVacancy(v)}
                      className="inline-flex items-center gap-2 text-sm font-semibold text-navy-800 transition-all duration-300 hover:gap-3"
                      aria-haspopup="dialog"
                    >
                      View details
                      <Plus className="h-4 w-4 transition-transform duration-300 group-hover:rotate-90" />
                    </button>
                    <a
                      href="#apply"
                      onClick={() => setPosition(v.title)}
                      className="inline-flex items-center gap-2 text-sm font-semibold gradient-brand-text transition-all duration-300 hover:gap-3"
                    >
                      Apply now
                      <ArrowRight className="h-4 w-4" />
                    </a>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ===== Life at Minchi ===== */}
      <section className="relative py-24 lg:py-32 bg-navy-50/40">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="max-w-2xl">
            <Reveal>
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-navy-400">Why Minchi</span>
            </Reveal>
            <Reveal delay={1}>
              <h2 className="mt-5 font-display text-4xl lg:text-5xl font-bold leading-[1.05] tracking-tightest text-navy-800">
                What it's like to work here.
              </h2>
            </Reveal>
          </div>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {perks.map((p, i) => (
              <Reveal key={p.title} delay={((i % 4) + 1) as 1 | 2 | 3 | 4}>
                <div className="h-full rounded-3xl bg-white border border-navy-100 p-7 transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_20px_50px_-20px_rgba(21,22,42,0.15)]">
                  <div className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-navy-50">
                    <p.icon className="h-5 w-5 text-navy-800" />
                  </div>
                  <h3 className="mt-5 font-display text-lg font-semibold text-navy-800">{p.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-navy-500">{p.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ===== Application form ===== */}
      <section id="apply" className="relative py-24 lg:py-32 scroll-mt-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr] items-start">
            <Reveal delay={1}>
              <div className="rounded-3xl bg-white border border-navy-100 p-8 lg:p-10">
                <span className="text-xs font-semibold uppercase tracking-[0.2em] text-navy-400">Apply</span>
                <h2 className="mt-4 font-display text-3xl font-bold tracking-tightest text-navy-800">
                  Send your application.
                </h2>
                <p className="mt-3 text-navy-500">
                  Fill in the form and attach your CV — it arrives straight in our inbox, and we read every one.
                </p>

                {status === 'success' ? (
                  <div className="flex flex-col items-center justify-center py-16 text-center">
                    <div className="inline-flex h-16 w-16 items-center justify-center rounded-full gradient-brand">
                      <Check className="h-8 w-8 text-white" />
                    </div>
                    <h3 className="mt-6 font-display text-2xl font-bold text-navy-800">Application sent.</h3>
                    <p className="mt-3 text-navy-500 max-w-sm">
                      Thank you for applying. Our team will review your CV and be in touch.
                    </p>
                    <button
                      onClick={() => setStatus('idle')}
                      className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-navy-800 hover:gap-3 transition-all duration-300"
                    >
                      Apply for another position
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="mt-8 space-y-5">
                    <div className="grid gap-5 sm:grid-cols-2">
                      <Field id="work-name" label="Full name" name="name" required placeholder="Jane Doe" />
                      <Field id="work-email" label="Email" name="email" type="email" required placeholder="jane@email.com" />
                    </div>
                    <div className="grid gap-5 sm:grid-cols-2">
                      <Field id="work-phone" label="Phone / WhatsApp" name="phone" type="tel" placeholder="+94 777 000 000" />
                      <Field id="work-portfolio" label="LinkedIn / portfolio link" name="portfolio" placeholder="linkedin.com/in/janedoe" />
                    </div>

                    {/* Honeypot — hidden from people, filled by bots */}
                    <div className="absolute -left-[9999px] top-auto h-px w-px overflow-hidden" aria-hidden="true">
                      <label htmlFor="company_website">Company website</label>
                      <input type="text" id="company_website" name="company_website" tabIndex={-1} autoComplete="off" />
                    </div>

                    <div>
                      <label htmlFor="work-position" className="block text-xs font-semibold uppercase tracking-[0.14em] text-navy-400 mb-2">
                        Applying for<span className="gradient-brand-text"> *</span>
                      </label>
                      <select
                        id="work-position"
                        name="position"
                        value={position}
                        onChange={(e) => setPosition(e.target.value)}
                        className="w-full appearance-none rounded-xl border border-navy-100 bg-navy-50/40 px-4 py-3 text-navy-800 outline-none transition-all duration-300 focus:border-navy-300 focus:bg-white focus:ring-2 focus:ring-navy-100"
                      >
                        {vacancies.map((v) => (
                          <option key={v.title} value={v.title}>{v.title}</option>
                        ))}
                        <option value="General application">General application</option>
                      </select>
                    </div>

                    <div>
                      <label htmlFor="work-cv" className="block text-xs font-semibold uppercase tracking-[0.14em] text-navy-400 mb-2">
                        CV / Resume<span className="gradient-brand-text"> *</span>
                      </label>
                      <label
                        htmlFor="work-cv"
                        className="flex cursor-pointer items-center justify-between gap-4 rounded-xl border border-dashed border-navy-200 bg-navy-50/40 px-4 py-4 transition-all duration-300 hover:border-brand-orange/50 hover:bg-white"
                      >
                        <span className="text-sm text-navy-500 truncate">
                          {fileName || 'Attach your CV — PDF, DOC or DOCX'}
                        </span>
                        <span className="shrink-0 rounded-full bg-navy-800 px-4 py-2 text-xs font-semibold text-white">
                          Browse file
                        </span>
                      </label>
                      <input
                        ref={fileRef}
                        id="work-cv"
                        name="cv"
                        type="file"
                        required
                        accept=".pdf,.doc,.docx"
                        onChange={(e) => setFileName(e.target.files?.[0]?.name || '')}
                        className="sr-only"
                      />
                    </div>

                    <div>
                      <label htmlFor="work-cover" className="block text-xs font-semibold uppercase tracking-[0.14em] text-navy-400 mb-2">
                        Why Minchi? <span className="normal-case text-navy-300">(optional)</span>
                      </label>
                      <textarea
                        id="work-cover"
                        name="cover_note"
                        rows={4}
                        placeholder="Tell us briefly who you are and what draws you to Minchi..."
                        className="w-full rounded-xl border border-navy-100 bg-navy-50/40 px-4 py-3 text-navy-800 placeholder:text-navy-300 outline-none transition-all duration-300 focus:border-navy-300 focus:bg-white focus:ring-2 focus:ring-navy-100"
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={status === 'submitting'}
                      className="group inline-flex items-center gap-2 rounded-full gradient-brand px-7 py-4 text-sm font-semibold text-white transition-all duration-300 hover:gap-3 hover:shadow-[0_16px_40px_-12px_rgba(255,92,26,0.5)] disabled:opacity-70"
                    >
                      {status === 'submitting' ? (
                        <>
                          <Loader2 className="h-4 w-4 animate-spin" />
                          Sending...
                        </>
                      ) : (
                        <>
                          Submit application
                          <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
                        </>
                      )}
                    </button>

                    {status === 'error' && (
                      <p className="text-sm text-red-500">Something went wrong. Please try again.</p>
                    )}
                  </form>
                )}
              </div>
            </Reveal>

            {/* Side panel */}
            <Reveal delay={2}>
              <div className="lg:sticky lg:top-28 space-y-6">
                <div className="relative overflow-hidden rounded-3xl bg-navy-800 p-8 border border-navy-100">
                  <div className="pointer-events-none absolute -top-16 -right-16 h-48 w-48 rounded-full bg-brand-orange/20 blur-2xl" />
                  <div className="relative">
                    <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-white/90">
                      Our hiring promise
                    </span>
                    <h3 className="mt-5 font-display text-xl font-semibold text-white leading-snug">
                      Every CV is read by a real person.
                    </h3>
                    <p className="mt-4 text-sm leading-relaxed text-navy-200">
                      No automated filters, no black holes. If your profile fits, we reach out — usually within a week. If not, we will tell you that too.
                    </p>
                  </div>
                </div>
                <div className="rounded-3xl bg-white border border-navy-100 p-7">
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-navy-400">The teams</p>
                  <ul className="mt-4 space-y-4">
                    {[
                      { name: 'Create Team', body: 'Engineers and product builders behind the Minchi platform.' },
                      { name: 'Operate Team', body: 'Information professionals who work directly with businesses.' },
                      { name: 'Accelerate Team', body: 'Growth professionals building partnerships and customers.' },
                    ].map((t) => (
                      <li key={t.name}>
                        <p className="text-sm font-semibold text-navy-800">{t.name}</p>
                        <p className="mt-0.5 text-sm text-navy-500">{t.body}</p>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {activeVacancy && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-label={`${activeVacancy.title} — job description`}
          onClick={() => setActiveVacancy(null)}
        >
          <div className="absolute inset-0 bg-navy-900/60 backdrop-blur-sm" aria-hidden />
          <div
            className="relative max-h-[85vh] w-full max-w-2xl overflow-y-auto rounded-3xl bg-white shadow-[0_40px_100px_-20px_rgba(21,22,42,0.5)]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative overflow-hidden bg-navy-800 p-8">
              <div className="absolute inset-0 grid-bg-navy opacity-40" aria-hidden />
              <button
                onClick={() => setActiveVacancy(null)}
                aria-label="Close job description"
                className="absolute top-5 right-5 z-10 inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-white transition-colors duration-300 hover:bg-white/20"
              >
                <X className="h-4 w-4" />
              </button>
              <div className="relative">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-full bg-white/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-navy-200">
                    {activeVacancy.team}
                  </span>
                  <span className="rounded-full border border-white/20 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-navy-200">
                    {activeVacancy.type}
                  </span>
                  <span className="inline-flex items-center gap-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-navy-300">
                    <MapPin className="h-3 w-3" />
                    {activeVacancy.location}
                  </span>
                </div>
                <h3 className="mt-4 font-display text-2xl font-semibold text-white">{activeVacancy.title}</h3>
              </div>
            </div>

            <div className="p-8">
              <p className="text-sm leading-relaxed text-navy-600">{activeVacancy.about}</p>

              <h4 className="mt-8 text-xs font-semibold uppercase tracking-[0.18em] text-navy-400">What you'll do</h4>
              <ul className="mt-4 space-y-2.5">
                {activeVacancy.responsibilities.map((r) => (
                  <li key={r} className="flex items-start gap-2.5 text-sm leading-relaxed text-navy-600">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full gradient-brand" aria-hidden />
                    {r}
                  </li>
                ))}
              </ul>

              <h4 className="mt-8 text-xs font-semibold uppercase tracking-[0.18em] text-navy-400">What we're looking for</h4>
              <ul className="mt-4 space-y-2.5">
                {activeVacancy.lookingFor.map((r) => (
                  <li key={r} className="flex items-start gap-2.5 text-sm leading-relaxed text-navy-600">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-navy-200" aria-hidden />
                    {r}
                  </li>
                ))}
              </ul>

              <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                <a
                  href="#apply"
                  onClick={() => {
                    setPosition(activeVacancy.title);
                    setActiveVacancy(null);
                  }}
                  className="group inline-flex items-center justify-center gap-2 rounded-full gradient-brand px-7 py-4 text-sm font-semibold text-white transition-all duration-300 hover:gap-3"
                >
                  Apply for this role
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
                </a>
                <button
                  type="button"
                  onClick={() => setActiveVacancy(null)}
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-navy-100 px-7 py-4 text-sm font-semibold text-navy-800 transition-all duration-300 hover:bg-navy-50"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

function Field({
  id,
  label,
  name,
  type = 'text',
  required,
  placeholder,
}: {
  id: string;
  label: string;
  name: string;
  type?: string;
  required?: boolean;
  placeholder?: string;
}) {
  return (
    <div>
      <label htmlFor={id} className="block text-xs font-semibold uppercase tracking-[0.14em] text-navy-400 mb-2">
        {label}{required && <span className="gradient-brand-text"> *</span>}
      </label>
      <input
        id={id}
        type={type}
        name={name}
        required={required}
        placeholder={placeholder}
        className="w-full rounded-xl border border-navy-100 bg-navy-50/40 px-4 py-3 text-navy-800 placeholder:text-navy-300 outline-none transition-all duration-300 focus:border-navy-300 focus:bg-white focus:ring-2 focus:ring-navy-100"
      />
    </div>
  );
}
