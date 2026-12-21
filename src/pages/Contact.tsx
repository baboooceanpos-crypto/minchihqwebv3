import { useState, type FormEvent } from 'react';
import { ArrowRight, ArrowUpRight, Check, Loader2, MessageCircle, Zap } from 'lucide-react';
import PageHero from '../components/PageHero';
import Reveal from '../components/Reveal';
import Seo from '../components/Seo';
import { whatsappLink, WHATSAPP_DISPLAY } from '../components/SocialLinks';
import { baseSchemas, webPageSchema, breadcrumbSchema } from '../lib/seo';

type Status = 'idle' | 'submitting' | 'success' | 'error';

const interestOptions = [
  'Business Management',
  'Apps',
  'AI',
  'Professional Services',
  'Investment / New Business Setup',
  'Multi-location Businesses',
  'Not sure',
] as const;

const CONTACT_EMAIL = 'minchihq@gmail.com';

export default function Contact() {
  const [status, setStatus] = useState<Status>('idle');
  const [interest, setInterest] = useState<string>('Business Management');
  const [openedAt] = useState(() => Date.now());

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus('submitting');
    const form = e.currentTarget;
    const data = new FormData(form);

    // Bot protection: hidden honeypot field plus a minimum fill-out time.
    const honeypot = data.get('company_website');
    if ((typeof honeypot === 'string' && honeypot.length > 0) || Date.now() - openedAt < 2000) {
      // Silently accept so bots do not learn the form is protected.
      setStatus('success');
      form.reset();
      setInterest('Business Management');
      return;
    }

    const payload = {
      name: data.get('name'),
      business: data.get('business'),
      email: data.get('email'),
      phone: data.get('phone'),
      interest: data.get('interest'),
      message: data.get('message'),
      _subject: 'New contact form message — minchihq.com',
      _template: 'table',
      _captcha: 'false',
    };
    try {
      const res = await fetch(`https://formsubmit.co/ajax/${CONTACT_EMAIL}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(payload),
      });
      if (!res.ok) throw new Error('Submission failed');
      setStatus('success');
      form.reset();
      setInterest('Business Management');
    } catch {
      setStatus('error');
    }
  };

  return (
    <>
      <Seo
        title="Contact Minchi | Let's Talk"
        description="Talk to the Minchi team about business management, apps, AI, professional services, investment and new business setup, or multi-location operations."
        path="/contact"
        structuredData={[
          ...baseSchemas(),
          webPageSchema(
            "Contact Minchi | Let's Talk",
            '/contact',
            'Talk to the Minchi team about business management, apps, AI, professional services and investment.'
          ),
          breadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'Contact', path: '/contact' },
          ]),
        ]}
      />
      <PageHero
        eyebrow="Contact"
        title={<>Let's talk.</>}
        subtitle="Tell us about your business and which Minchi solution you're interested in. Our team will get back to you."
      />

      <section className="relative pb-24 lg:pb-32">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr] items-start">
            {/* Form */}
            <Reveal delay={1}>
              <div className="rounded-3xl bg-white border border-navy-100 p-8 lg:p-10">
                {status === 'success' ? (
                  <div className="flex flex-col items-center justify-center py-16 text-center">
                    <div className="inline-flex h-16 w-16 items-center justify-center rounded-full gradient-brand">
                      <Check className="h-8 w-8 text-white" />
                    </div>
                    <h2 className="mt-6 font-display text-2xl font-bold text-navy-800">Message sent.</h2>
                    <p className="mt-3 text-navy-500 max-w-sm">
                      Thank you for reaching out. Our team will be in touch shortly.
                    </p>
                    <button
                      onClick={() => setStatus('idle')}
                      className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-navy-800 hover:gap-3 transition-all duration-300"
                    >
                      Send another message
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-5">
                    <div className="grid gap-5 sm:grid-cols-2">
                      <Field id="contact-name" label="Name" name="name" required placeholder="Jane Doe" />
                      <Field id="contact-business" label="Business name" name="business" placeholder="Acme Ltd." />
                    </div>
                    <div className="grid gap-5 sm:grid-cols-2">
                      <Field id="contact-email" label="Email" name="email" type="email" required placeholder="jane@acme.com" />
                      <Field id="contact-phone" label="WhatsApp" name="phone" type="tel" placeholder="+356 9999 0000" />
                    </div>

                    {/* Honeypot — hidden from people, filled by bots */}
                    <div className="absolute -left-[9999px] top-auto h-px w-px overflow-hidden" aria-hidden="true">
                      <label htmlFor="company_website">Company website</label>
                      <input type="text" id="company_website" name="company_website" tabIndex={-1} autoComplete="off" />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-[0.14em] text-navy-400 mb-3">
                        Interested in
                      </label>
                      <div className="flex flex-wrap gap-2">
                        {interestOptions.map((opt) => (
                          <button
                            key={opt}
                            type="button"
                            onClick={() => setInterest(opt)}
                            className={`rounded-full px-5 py-2.5 text-sm font-medium transition-all duration-300 ${
                              interest === opt
                                ? 'bg-navy-800 text-white'
                                : 'bg-navy-50 text-navy-600 hover:bg-navy-100'
                            }`}
                          >
                            {opt}
                          </button>
                        ))}
                        <input type="hidden" name="interest" value={interest} />
                      </div>
                    </div>

                    <div>
                      <label htmlFor="contact-message" className="block text-xs font-semibold uppercase tracking-[0.14em] text-navy-400 mb-2">
                        Message
                      </label>
                      <textarea
                        id="contact-message"
                        name="message"
                        rows={4}
                        required
                        placeholder="Tell us about your business and what you need..."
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
                          Let's Talk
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

            {/* WhatsApp side panel */}
            <Reveal delay={2}>
              <div className="lg:sticky lg:top-28">
                <div className="relative overflow-hidden rounded-3xl bg-navy-800 p-8 border border-navy-100">
                  <div className="pointer-events-none absolute -top-16 -right-16 h-48 w-48 rounded-full bg-brand-orange/20 blur-2xl" />
                  <div className="pointer-events-none absolute -bottom-20 -left-10 h-40 w-40 rounded-full bg-brand-yellow/10 blur-2xl" />

                  <div className="relative">
                    <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-white/90">
                      <span className="relative flex h-2 w-2">
                        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-brand-orange opacity-75" />
                        <span className="relative inline-flex h-2 w-2 rounded-full bg-brand-orange" />
                      </span>
                      Usually replies within minutes
                    </div>

                    <h3 className="mt-5 font-display text-xl font-semibold text-white leading-snug">
                      Prefer to talk first?
                      <br />
                      Chat with us on WhatsApp.
                    </h3>

                    <div className="mt-5 max-w-xs rounded-2xl rounded-bl-md bg-white px-4 py-3 shadow-[0_8px_24px_-12px_rgba(0,0,0,0.5)]">
                      <p className="text-sm text-navy-800 leading-relaxed">
                        Hi Minchi! I'd like to learn more about your solutions.
                      </p>
                      <p className="mt-1 text-right text-[10px] text-navy-400">now <span className="inline-block align-middle text-brand-orange">&#10003;&#10003;</span></p>
                    </div>

                    <a
                      href={whatsappLink("Hi Minchi! I'd like to learn more about your solutions.")}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group mt-6 flex items-center justify-between gap-4 rounded-2xl gradient-brand px-5 py-4 text-white transition-all duration-300 hover:shadow-[0_16px_40px_-12px_rgba(255,92,26,0.5)] hover:brightness-105"
                    >
                      <span className="flex items-center gap-3">
                        <MessageCircle className="h-6 w-6" />
                        <span>
                          <span className="block font-display text-sm font-bold leading-tight">{WHATSAPP_DISPLAY}</span>
                          <span className="block text-xs text-white/85">Tap to open WhatsApp</span>
                        </span>
                      </span>
                      <ArrowUpRight className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </a>

                    <p className="mt-4 flex items-center gap-1.5 text-xs text-white/70">
                      <Zap className="h-3.5 w-3.5 text-brand-yellow" />
                      No forms, no waiting — straight to a real person.
                    </p>
                  </div>
                </div>
                <div className="mt-6 rounded-2xl bg-navy-800 p-6 text-white">
                  <p className="text-xs uppercase tracking-[0.18em] text-navy-300">Headquarters</p>
                  <p className="mt-2 font-display text-lg font-semibold">Minchi HQ</p>
                  <p className="mt-1 text-sm text-navy-200">Business. Refreshed.</p>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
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
