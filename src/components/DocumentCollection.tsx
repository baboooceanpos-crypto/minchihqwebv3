import { Link as RouterLink } from 'react-router-dom';
import {
  ArrowRight,
  Camera,
  Check,
  Code2,
  FileText,
  FileUp,
  Link2,
  QrCode,
  ScanLine,
  Send,
  Smartphone,
} from 'lucide-react';
import Reveal from './Reveal';

const collectionMethods = [
  {
    number: '01',
    label: 'Capture',
    title: 'Capture What You Have.',
    description:
      'Take a photo or scan business documents directly using MinchiHQ. Quickly capture receipts, invoices and other business documents whenever they come your way.',
    availability: 'Available to all users.',
    icon: Camera,
  },
  {
    number: '02',
    label: 'Upload',
    title: 'Upload Your Documents.',
    description:
      'Upload existing documents and files directly into your MinchiHQ Records. Bring scattered business documents together without complicated processes.',
    availability: 'Available to all users.',
    icon: FileUp,
  },
  {
    number: '04',
    label: 'APIs',
    title: 'Connect Your Business Systems.',
    description:
      'For businesses requiring deeper integration, Minchi APIs enable external applications, platforms and business systems to exchange documents and information with MinchiHQ.',
    availability: 'Enterprise feature.',
    icon: Code2,
  },
];

const receiveMethods = [
  { icon: Link2, title: 'Share Your Link', description: 'Send your unique Minchi receiving link.' },
  { icon: Smartphone, title: 'Send Through the App', description: 'Other users send documents from MinchiHQ.' },
  { icon: QrCode, title: 'Scan QR Codes', description: 'Identify the recipient and send with confidence.' },
];

function CaptureVisual() {
  return (
    <div className="relative h-48 overflow-hidden rounded-2xl bg-navy-50/80 p-5" aria-hidden="true">
      <div className="absolute -right-8 -top-8 h-28 w-28 rounded-full bg-brand-yellow/20 blur-2xl" />
      <div className="absolute bottom-4 left-6 h-36 w-24 rotate-[-7deg] rounded-[1.35rem] border-[5px] border-navy-800 bg-white shadow-[0_18px_30px_-18px_rgba(21,22,42,0.45)] animate-float-slow">
        <div className="mx-auto mt-2 h-1 w-8 rounded-full bg-navy-200" />
        <div className="mx-3 mt-4 flex h-20 items-center justify-center rounded-lg bg-navy-50">
          <div className="relative h-12 w-10 rounded border border-navy-300 bg-white">
            <span className="absolute left-1.5 right-1.5 top-3 h-1 rounded-full bg-navy-200" />
            <span className="absolute left-1.5 right-3 top-6 h-1 rounded-full bg-navy-100" />
            <span className="absolute bottom-2 left-1.5 h-1 w-5 rounded-full bg-brand-orange" />
          </div>
        </div>
        <div className="mx-3 mt-3 flex items-center justify-between">
          <span className="h-1.5 w-8 rounded-full bg-navy-100" />
          <Camera className="h-4 w-4 text-brand-orange" />
        </div>
      </div>
      <div className="absolute bottom-7 left-28 h-14 w-14 rounded-full border border-brand-orange/30 bg-white/90 p-3 shadow-[0_12px_24px_-16px_rgba(21,22,42,0.35)] animate-float-medium">
        <ScanLine className="h-full w-full text-brand-orange" />
      </div>
      <div className="absolute right-5 top-8 rounded-full border border-white bg-white px-3 py-2 text-[10px] font-semibold text-navy-600 shadow-[0_12px_24px_-16px_rgba(21,22,42,0.35)] animate-float-slow">
        Ready to capture
      </div>
    </div>
  );
}

function UploadVisual() {
  return (
    <div className="relative h-48 overflow-hidden rounded-2xl bg-navy-50/80 p-5" aria-hidden="true">
      <div className="flex h-full flex-col justify-center rounded-xl border border-dashed border-navy-200 bg-white/80 px-5">
        <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-xl bg-brand-orange/10 animate-float-slow">
          <FileUp className="h-5 w-5 text-brand-orange" />
        </div>
        <p className="mt-3 text-center text-xs font-semibold text-navy-700">Drop documents here</p>
        <p className="mt-1 text-center text-[10px] text-navy-400">PDF, JPG, PNG and more</p>
        <div className="mt-4 space-y-2">
          {['Supplier invoice.pdf', 'March receipts.jpg'].map((file, index) => (
            <div key={file} className="flex items-center gap-2 rounded-lg bg-navy-50 px-3 py-2">
              <FileText className={`h-3.5 w-3.5 ${index === 0 ? 'text-brand-orange' : 'text-navy-400'}`} />
              <span className="min-w-0 flex-1 truncate text-[10px] font-medium text-navy-600">{file}</span>
              <Check className="h-3.5 w-3.5 text-emerald-500" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function ApiVisual() {
  return (
    <div className="relative h-48 overflow-hidden rounded-2xl bg-navy-800 p-5" aria-hidden="true">
      <div className="absolute inset-0 grid-bg-navy opacity-30" />
      <div className="relative flex h-full items-center gap-4">
        <div className="w-24 shrink-0 rounded-xl border border-white/10 bg-white/5 p-3">
          <div className="mb-3 flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-brand-orange" />
            <span className="h-1.5 w-10 rounded-full bg-white/20" />
          </div>
          <div className="space-y-2">
            <span className="block h-1.5 w-full rounded-full bg-white/10" />
            <span className="block h-1.5 w-4/5 rounded-full bg-white/10" />
            <span className="block h-1.5 w-3/5 rounded-full bg-white/10" />
          </div>
          <p className="mt-3 text-[8px] font-semibold uppercase tracking-[0.16em] text-navy-300">Your system</p>
        </div>
        <div className="relative flex flex-1 items-center justify-center">
          <span className="absolute left-0 right-0 h-px bg-gradient-to-r from-brand-orange/20 via-brand-orange to-brand-yellow/20" />
          <span className="absolute top-1/2 h-2 w-2 -translate-y-1/2 rounded-full bg-brand-yellow animate-travel-x" aria-hidden="true" />
          <span className="relative flex h-10 w-10 items-center justify-center rounded-full bg-white shadow-[0_10px_26px_-12px_rgba(255,203,1,0.8)] animate-float-slow">
            <img src="/Minchi_Logo.png" alt="" className="h-6 w-6 object-contain" />
          </span>
        </div>
        <div className="w-24 shrink-0 rounded-xl border border-white/10 bg-white/5 p-3">
          <div className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-brand-yellow" />
            <span className="h-1.5 w-10 rounded-full bg-white/20" />
          </div>
          <p className="mt-4 text-[10px] font-semibold text-white">MinchiHQ</p>
          <p className="mt-1 text-[8px] leading-relaxed text-navy-300">Records received and organised.</p>
        </div>
      </div>
    </div>
  );
}

function ReceiveVisual() {
  return (
    <div className="relative overflow-hidden rounded-[1.75rem] bg-navy-800 p-5 sm:p-7 lg:p-8" aria-label="Illustration showing a sender sending documents through Minchi Receive into MinchiHQ Records">
      <div className="absolute inset-0 grid-bg-navy opacity-30" aria-hidden="true" />
      <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-brand-orange/10 blur-3xl" aria-hidden="true" />
      <div className="relative">
        <div className="flex items-center justify-between gap-4">
          <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-navy-300">Minchi Receive</span>
          <span className="rounded-full border border-white/10 px-3 py-1.5 text-[10px] font-medium text-navy-200">One identity. One destination.</span>
        </div>

        <div className="mt-8 grid items-center gap-4 sm:grid-cols-[0.8fr_1.2fr_0.8fr]">
          <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/10">
              <Send className="h-4 w-4 text-brand-yellow" />
            </div>
            <p className="mt-4 text-sm font-semibold text-white">Sender</p>
            <p className="mt-1 text-xs leading-relaxed text-navy-300">A supplier, employee or partner has a document to share.</p>
          </div>

          <div className="relative flex min-h-36 items-center justify-center">
            <span className="absolute left-0 right-0 top-1/2 h-px bg-gradient-to-r from-brand-orange/20 via-brand-orange to-brand-yellow/20" />
            <div className="relative w-full max-w-[220px] rounded-2xl border border-brand-orange/40 bg-white p-4 shadow-[0_18px_40px_-20px_rgba(255,92,26,0.65)] animate-float-medium">
              <div className="flex items-center gap-2">
                <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-navy-800">
                  <img src="/Minchi_Logo.png" alt="" className="h-5 w-5 object-contain" />
                </span>
                <span className="text-xs font-bold text-navy-800">MinchiHQ</span>
                <span className="ml-auto rounded-full bg-brand-orange/10 px-2 py-1 text-[9px] font-semibold text-brand-orange animate-pulse-soft">Receive</span>
              </div>
              <p className="mt-4 text-[10px] font-semibold uppercase tracking-[0.14em] text-navy-400">Your Minchi ID</p>
              <p className="mt-1 font-display text-sm font-bold text-navy-800">your-business-id</p>
              <div className="mt-3 flex items-center gap-2 rounded-lg bg-navy-50 px-2.5 py-2">
                <Link2 className="h-3.5 w-3.5 text-brand-orange" />
                <span className="text-[10px] font-medium text-navy-600">your receiving link</span>
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
            <div className="flex items-center justify-between">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand-yellow/15">
                <FileText className="h-4 w-4 text-brand-yellow" />
              </div>
              <span className="text-[10px] font-semibold text-emerald-300 animate-pulse-soft">Delivered</span>
            </div>
            <p className="mt-4 text-sm font-semibold text-white">Your Records</p>
            <p className="mt-1 text-xs leading-relaxed text-navy-300">Documents arrive in your MinchiHQ Records.</p>
          </div>
        </div>

        <div className="mt-6 grid gap-2 sm:grid-cols-3">
          {receiveMethods.map((method) => (
            <div key={method.title} className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/5 px-3 py-3">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white/10">
                <method.icon className="h-4 w-4 text-brand-yellow" />
              </span>
              <span className="min-w-0">
                <span className="block text-xs font-semibold text-white">{method.title}</span>
                <span className="mt-0.5 block text-[10px] leading-relaxed text-navy-300">{method.description}</span>
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function DocumentCollection() {
  return (
    <section id="document-collection" className="relative overflow-hidden bg-navy-50/40 py-24 lg:py-32" aria-labelledby="collection-title">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="max-w-3xl">
          <Reveal>
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-navy-400">Bring information in</span>
          </Reveal>
          <Reveal delay={1}>
            <h2 id="collection-title" className="mt-5 font-display text-4xl font-bold leading-[1.05] tracking-tightest text-navy-800 sm:text-5xl">
              Everything About Your Business Starts Here.
            </h2>
          </Reveal>
          <Reveal delay={2}>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-navy-500">
              Four simple ways to bring business information into your headquarters. Capture documents yourself, upload existing files, receive them directly from others or connect your business systems.
            </p>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-5 lg:grid-cols-2">
          {collectionMethods.slice(0, 2).map((method, index) => (
            <Reveal key={method.number} delay={(index + 1) as 1 | 2}>
              <article className="group h-full rounded-3xl border border-navy-100 bg-white p-5 transition-all duration-500 hover:-translate-y-1 hover:border-navy-200 hover:shadow-[0_24px_60px_-24px_rgba(21,22,42,0.18)] sm:p-6">
                {method.number === '01' ? <CaptureVisual /> : <UploadVisual />}
                <div className="mt-6 flex items-start justify-between gap-4">
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-brand-orange">{method.number} / {method.label}</p>
                    <h3 className="mt-3 font-display text-2xl font-bold tracking-tightest text-navy-800">{method.title}</h3>
                  </div>
                  <method.icon className="mt-1 h-5 w-5 shrink-0 text-navy-300 transition-colors duration-300 group-hover:text-brand-orange" />
                </div>
                <p className="mt-4 text-sm leading-relaxed text-navy-500">{method.description}</p>
                <p className="mt-5 text-xs font-semibold text-navy-400">{method.availability}</p>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal delay={2}>
          <article className="mt-5 rounded-3xl border border-brand-orange/20 bg-white p-5 shadow-[0_24px_60px_-24px_rgba(255,92,26,0.12)] sm:p-7 lg:p-10">
            <div className="grid gap-10 lg:grid-cols-[0.82fr_1.18fr] lg:items-center">
              <div>
                <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-brand-orange">03 / Receive</p>
                <h3 className="mt-4 font-display text-4xl font-bold leading-[1.05] tracking-tightest text-navy-800 sm:text-5xl">Just Send a Minchi.</h3>
                <p className="mt-5 text-xl font-medium leading-relaxed text-navy-700">Business documents, straight to your headquarters.</p>
                <p className="mt-4 text-sm leading-relaxed text-navy-500">
                  Every MinchiHQ user gets a unique receiving identity based on their verified mobile number, with a matching Minchi ID and unique receiving link. Share your Minchi with suppliers, employees, accountants, business partners or anyone who needs to send you business documents.
                </p>
                <div className="mt-6 flex items-start gap-3 rounded-2xl bg-brand-orange/5 px-4 py-4">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-brand-orange" />
                  <p className="text-sm font-semibold leading-relaxed text-navy-700">No WhatsApp numbers, email addresses or postal addresses needed. Just share your Minchi.</p>
                </div>
                <p className="mt-6 text-xs font-semibold text-navy-400">Available to all users.</p>
              </div>
              <ReceiveVisual />
            </div>
          </article>
        </Reveal>

        <Reveal delay={3}>
          <article className="mt-5 rounded-3xl border border-navy-100 bg-white p-5 transition-all duration-500 hover:-translate-y-1 hover:border-navy-200 hover:shadow-[0_24px_60px_-24px_rgba(21,22,42,0.15)] sm:p-6">
            <div className="grid gap-8 lg:grid-cols-[1fr_1.15fr] lg:items-center">
              <div>
                <div className="flex items-center justify-between gap-4">
                  <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-brand-orange">{collectionMethods[2].number} / {collectionMethods[2].label}</p>
                  <Code2 className="h-5 w-5 text-navy-300" />
                </div>
                <h3 className="mt-4 font-display text-3xl font-bold tracking-tightest text-navy-800">{collectionMethods[2].title}</h3>
                <p className="mt-4 max-w-xl text-sm leading-relaxed text-navy-500">{collectionMethods[2].description} Bring information from supported business systems into your headquarters without changing the way your team works.</p>
                <div className="mt-6 flex flex-col items-start gap-4 sm:flex-row sm:items-center">
                  <p className="text-xs font-semibold text-navy-400">{collectionMethods[2].availability}</p>
                  <RouterLink to="/contact" className="group inline-flex items-center gap-2 text-sm font-semibold text-navy-800 transition-all duration-300 hover:gap-3">
                    Discuss API Integration
                    <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                  </RouterLink>
                </div>
              </div>
              <ApiVisual />
            </div>
          </article>
        </Reveal>

        <Reveal delay={2}>
          <p className="mt-10 text-center font-display text-xl font-semibold text-navy-700 sm:text-2xl">
            One identity. One destination. <span className="gradient-brand-text">Business documents delivered directly to your headquarters.</span>
          </p>
        </Reveal>
      </div>
    </section>
  );
}
