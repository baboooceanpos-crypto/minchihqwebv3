import PageHero from '../components/PageHero';
import Reveal from '../components/Reveal';
import Seo from '../components/Seo';
import { baseSchemas, webPageSchema } from '../lib/seo';

const LAST_UPDATED = '7 November 2026';

type Inline = { b?: string; text?: string; a?: { label: string; href: string; external?: boolean } };

function Rich({ parts }: { parts: Inline[] }) {
  return (
    <>
      {parts.map((part, i) => {
        if (part.a) {
          const link = part.a;
          return link.external ? (
            <a key={i} href={link.href} target="_blank" rel="noopener noreferrer" className="font-medium text-navy-800 underline decoration-navy-300 underline-offset-2 hover:decoration-brand-orange">
              {link.label}
            </a>
          ) : (
            <a key={i} href={link.href} className="font-medium text-navy-800 underline decoration-navy-300 underline-offset-2 hover:decoration-brand-orange">
              {link.label}
            </a>
          );
        }
        if (part.b) {
          return <strong key={i} className="font-semibold text-navy-700">{part.b}</strong>;
        }
        return <span key={i}>{part.text}</span>;
      })}
    </>
  );
}

type Block =
  | { type: 'p'; parts?: Inline[]; text?: string }
  | { type: 'ul'; items: (Inline[] | string)[] };

type Section = { id: string; title: string; blocks: Block[] };

const sections: Section[] = [
  {
    id: 'agreement',
    title: 'About these terms',
    blocks: [
      { type: 'p', text: 'These terms are an agreement between Keenfor (Pvt) Ltd (“Keenfor”, “we”, “us”) and the business that subscribes to Minchi Business (the “Business”, “you”). If you accept them for a Business, you confirm that you are authorised to bind it.' },
      {
        type: 'p',
        parts: [
          { text: 'If you use Minchi because your employer has given you access, you must follow the rules for acceptable use in these terms. Your employment, pay and leave remain matters between you and your employer. Our ' },
          { a: { label: 'Privacy Policy', href: '/privacy' } },
          { text: ' explains how information is handled.' },
        ],
      },
    ],
  },
  {
    id: 'services',
    title: 'The services',
    blocks: [
      { type: 'p', text: 'Depending on your subscription, Minchi includes:' },
      {
        type: 'ul',
        items: [
          [{ b: 'Foods:' }, { text: ' orders, checkout, kitchen display, printing and day close, including through the Minchi Foods app;' }] as Inline[],
          [{ b: 'Staff:' }, { text: ' employee records, attendance, rosters, leave, payroll and payslips, including through the Minchi Staff app;' }] as Inline[],
          [{ b: 'Stock, Bills and Stays:' }, { text: ' inventory, bills and expenses, and reservations; and' }] as Inline[],
          [{ b: 'Minchi AI:' }, { text: ' an optional AI-powered business assistant.' }] as Inline[],
        ],
      },
      { type: 'p', text: 'We may improve or change the services, and the apps may update automatically. If a change significantly reduces a feature you pay for, we will try to give you reasonable notice.' },
    ],
  },
  {
    id: 'accounts',
    title: 'Accounts and security',
    blocks: [
      {
        type: 'ul',
        items: [
          'Provide accurate account details and keep them up to date.',
          'Give access only to people who need it, assign suitable roles and remove access promptly when someone leaves.',
          'Keep passwords, PINs, pairing codes and activated devices secure. Tell us promptly if you suspect unauthorised use.',
          'You are responsible for what your users do in your account, and for their compliance with these terms.',
        ],
      },
    ],
  },
  {
    id: 'fees',
    title: 'Subscription, fees and payment',
    blocks: [
      {
        type: 'ul',
        items: [
          [{ b: 'Fees:' }, { text: ' fees are in Sri Lankan Rupees (LKR) unless stated otherwise, and are based on your business type, modules, add-ons and capacity, such as devices, employees, locations and rooms. They are as shown on our pricing page or in your written order.' }] as Inline[],
          [{ b: 'Invoices:' }, { text: ' we invoice monthly. Invoices reflect the modules and capacity you have in use, so they may change as you add capacity. Please tell us promptly if you believe an invoice is wrong.' }] as Inline[],
          [{ b: 'Saved cards:' }, { text: ' if you save a card through PayHere, you authorise us to charge it for issued invoices until you remove the authorisation or your subscription ends. PayHere’s terms also apply.' }] as Inline[],
          [{ b: 'Taxes:' }, { text: ' fees exclude any applicable taxes unless stated otherwise.' }] as Inline[],
          [{ b: 'Late payment:' }, { text: ' if an invoice remains unpaid after its due date, we may give you notice and then suspend access until it is paid.' }] as Inline[],
          [{ b: 'Price changes:' }, { text: ' we will give you at least 30 days’ notice of a fee increase. It applies from your next billing period after the notice ends.' }] as Inline[],
          [{ b: 'Refunds:' }, { text: ' fees already paid are non-refundable, unless the law requires a refund or we agree otherwise in writing.' }] as Inline[],
        ],
      },
    ],
  },
  {
    id: 'your-data',
    title: 'Your data and your responsibilities',
    blocks: [
      { type: 'p', text: 'You keep ownership of the information you and your users put into Minchi (“Your Data”). You allow us to host, copy, process and transmit it as needed to provide, secure and support the services, and as described in our Privacy Policy, including through our service providers.' },
      { type: 'p', text: 'Because Your Data can include sensitive information about other people, you are responsible for:' },
      {
        type: 'ul',
        items: [
          'having a lawful basis to collect and use it, and giving people any notices or obtaining any consents the law requires;',
          'using identity documents, bank details, biometric attendance and photos only where necessary and lawful;',
          'making sure Your Data is accurate, and handling requests from your staff, customers and guests; and',
          'deciding who in your Business can see it, and how long it should be kept.',
        ],
      },
    ],
  },
  {
    id: 'payroll',
    title: 'Payroll, tax and records',
    blocks: [
      { type: 'p', text: 'Minchi is a tool and does not provide legal, tax, accounting or employment advice. Payroll, EPF, ETF, APIT, service charge, overtime, deduction, sales, tax and other calculations depend on your settings and data. You are responsible for reviewing them before you pay or file anything, and for meeting your legal, tax and record-keeping duties.' },
    ],
  },
  {
    id: 'operations',
    title: 'Offline use, devices and payments',
    blocks: [
      {
        type: 'ul',
        items: [
          [{ b: 'Offline use:' }, { text: ' Minchi Foods can queue work on a device while it is offline. These records are not on our servers until they sync, so they may be lost if a device is reset, damaged or lost before syncing. Reconnect regularly and check your day-close figures.' }] as Inline[],
          [{ b: 'Hardware and networks:' }, { text: ' you are responsible for your phones, tablets, printers, biometric devices, networks and internet connection. We do not guarantee that all third-party hardware will be compatible.' }] as Inline[],
          [{ b: 'Customer payments:' }, { text: ' unless we agree otherwise, Minchi Foods records the payments you take from your customers, but does not process them. You are responsible for your dealings with your customers.' }] as Inline[],
        ],
      },
    ],
  },
  {
    id: 'ai',
    title: 'AI features',
    blocks: [
      { type: 'p', text: 'AI features, including bill scanning, menu import and Minchi AI, send information to a third-party AI provider, and their results can be incomplete or wrong. Review results before relying on them, and do not use them as the only basis for a decision about a person’s employment, pay or legal rights.' },
    ],
  },
  {
    id: 'acceptable-use',
    title: 'Acceptable use',
    blocks: [
      { type: 'p', text: 'You must not, and must not allow anyone else to:' },
      {
        type: 'ul',
        items: [
          'use Minchi unlawfully, fraudulently or to violate anyone’s privacy or other rights;',
          'falsify attendance, payroll, sales or tax records;',
          'upload malware or anything you have no right to upload;',
          'access another Business’s data, bypass security or licensing limits, or test our systems’ vulnerabilities without our written permission;',
          'overload or disrupt the services; or',
          'copy, resell or reverse engineer the services, except where the law does not allow this restriction.',
        ],
      },
    ],
  },
  {
    id: 'ip',
    title: 'Our intellectual property',
    blocks: [
      { type: 'p', text: 'Keenfor and its licensors own Minchi, including its software, design and branding. While your subscription is active, we give you a limited, non-exclusive, non-transferable right to use the services for your internal business operations. If you send us feedback, we may use it without any obligation to you.' },
    ],
  },
  {
    id: 'third-parties',
    title: 'Third-party services',
    blocks: [
      { type: 'p', text: 'Minchi relies on third parties, including hosting, app store, notification, payment and AI providers. We are not responsible for third-party products or services that you choose to use with Minchi, and their own terms may apply.' },
    ],
  },
  {
    id: 'availability',
    title: 'Availability and support',
    blocks: [
      { type: 'p', text: 'We aim to keep Minchi available and to provide the remote setup, training and support included in your subscription. Minchi may sometimes be unavailable because of maintenance, updates, internet or provider failures, or events outside our control. Unless we agree a service level with you in writing, we do not guarantee uninterrupted availability. You should keep any separate copies of records that you are legally required to hold.' },
    ],
  },
  {
    id: 'termination',
    title: 'Suspension, cancellation and your data',
    blocks: [
      {
        type: 'ul',
        items: [
          [{ b: 'Cancelling:' }, { text: ' you can cancel by written notice to ' }, { a: { label: 'hi@minchihq.com', href: 'mailto:hi@minchihq.com' } }, { text: '. Fees already due remain payable.' }] as Inline[],
          [{ b: 'Suspension or termination by us:' }, { text: ' we may suspend or terminate access for unpaid fees, a serious or repeated breach of these terms, a security risk or a legal requirement. Where reasonable, we will give you notice first.' }] as Inline[],
          [{ b: 'Your data afterwards:' }, { text: ' please ask us for an export of Your Data before your account closes. Your Data is permanently erased 30 days after closure and removed from backups within a further 30 days. We keep invoices issued to you as billing records.' }] as Inline[],
        ],
      },
      { type: 'p', text: 'Terms that are meant to continue, including those about fees, data, liability and disputes, remain in effect after termination.' },
    ],
  },
  {
    id: 'liability',
    title: 'Disclaimers and liability',
    blocks: [
      { type: 'p', text: 'To the extent the law allows, the services are provided “as is” and “as available”, without implied warranties of fitness for a particular purpose or uninterrupted, error-free operation.' },
      { type: 'p', text: 'To the extent the law allows, we are not liable for indirect or consequential loss, or for lost profits, revenue, goodwill or data. Our total liability arising from these terms or the services in any 12-month period is limited to the fees you paid us for the services in that period.' },
      { type: 'p', text: 'Nothing in these terms limits liability that cannot legally be limited, including liability for fraud.' },
    ],
  },
  {
    id: 'indemnity',
    title: 'Your responsibility for claims',
    blocks: [
      { type: 'p', text: 'You will compensate Keenfor for reasonable losses and costs arising from a third-party claim, including a claim by your staff, customers or guests, to the extent it is caused by Your Data, your unlawful use of the services or your breach of these terms.' },
    ],
  },
  {
    id: 'law',
    title: 'Governing law and disputes',
    blocks: [
      { type: 'p', text: 'The laws of Sri Lanka govern these terms. Please contact us first so we can try to resolve any dispute informally. If that does not resolve it, the courts of Sri Lanka will have jurisdiction, and either party may seek urgent relief from them at any time.' },
    ],
  },
  {
    id: 'general',
    title: 'Changes and general terms',
    blocks: [
      { type: 'p', text: 'We may update these terms. We will change the date at the top of this page and, for significant changes, give notice through the service or by email. If you keep using Minchi after changes take effect, you accept them. If you do not agree, you may cancel your subscription.' },
      { type: 'p', text: 'You may not transfer this agreement without our written consent. We may transfer it as part of a reorganisation, merger or sale. If part of these terms is unenforceable, the rest continues to apply. A signed written agreement between you and Keenfor takes priority over these terms where they conflict.' },
    ],
  },
  {
    id: 'contact',
    title: 'Contact us',
    blocks: [
      {
        type: 'p',
        parts: [
          { text: 'For questions about these terms, contact our Product support team at ' },
          { a: { label: 'help@minchihq.com', href: 'mailto:help@minchihq.com' } },
          { text: ', or by phone at +94 777 640 240.' },
        ],
      },
    ],
  },
];

export default function Terms() {
  return (
    <>
      <Seo
        title="Terms of Service | Minchi"
        description="The terms that apply when a business or its team uses Minchi Business, Minchi Foods and Minchi Staff, provided by Keenfor (Pvt) Ltd."
        path="/terms"
        structuredData={[
          ...baseSchemas(),
          webPageSchema(
            'Terms of Service | Minchi',
            '/terms',
            'The agreement that applies when a business or its team uses Minchi Business, Minchi Foods and Minchi Staff.'
          ),
        ]}
      />
      <PageHero eyebrow="Legal" title={<>Terms of Service.</>} subtitle="The agreement that applies when a business or its team uses Minchi Business, Minchi Foods and Minchi Staff." />
      <section className="relative pb-24 lg:pb-32">
        <div className="mx-auto max-w-3xl px-5 sm:px-8 lg:px-10">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-navy-400">Last updated: {LAST_UPDATED}</p>

          <nav aria-label="Contents" className="mt-6 rounded-2xl bg-navy-50/60 border border-navy-100 p-6">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-navy-400">Contents</p>
            <ol className="mt-3 grid gap-x-8 gap-y-2 sm:grid-cols-2 list-decimal list-inside">
              {sections.map((s) => (
                <li key={s.id}>
                  <a href={`#${s.id}`} className="text-sm text-navy-600 hover:text-navy-800 transition-colors">
                    {s.title}
                  </a>
                </li>
              ))}
            </ol>
          </nav>

          <div className="mt-12 space-y-10">
            {sections.map((s, i) => (
              <Reveal key={s.id} delay={((i % 4) + 1) as 1 | 2 | 3 | 4}>
                <article id={s.id} className="border-t border-navy-100 pt-6 scroll-mt-24">
                  <h2 className="font-display text-xl font-semibold text-navy-800">{s.title}</h2>
                  <div className="mt-3 space-y-3">
                    {s.blocks.map((block, bi) => {
                      if (block.type === 'p') {
                        return (
                          <p key={bi} className="text-navy-500 leading-relaxed">
                            {block.parts ? <Rich parts={block.parts} /> : block.text}
                          </p>
                        );
                      }
                      return (
                        <ul key={bi} className="list-disc list-outside pl-5 space-y-2 marker:text-brand-orange">
                          {block.items.map((item, ii) => (
                            <li key={ii} className="text-navy-500 leading-relaxed pl-1">
                              {typeof item === 'string' ? item : <Rich parts={item} />}
                            </li>
                          ))}
                        </ul>
                      );
                    })}
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
