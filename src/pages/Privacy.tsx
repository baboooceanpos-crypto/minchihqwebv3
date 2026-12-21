import { Link } from 'react-router-dom';
import PageHero from '../components/PageHero';
import Reveal from '../components/Reveal';
import Seo from '../components/Seo';
import { baseSchemas, webPageSchema } from '../lib/seo';

const LAST_UPDATED = '7 November 2026';

type Inline = { b?: string; text?: string; a?: { label: string; to?: string; href?: string } };

function Rich({ parts }: { parts: Inline[] }) {
  return (
    <>
      {parts.map((part, i) => {
        if (part.a) {
          const link = part.a;
          if (link.href) {
            return (
              <a key={i} href={link.href} target="_blank" rel="noopener noreferrer" className="font-medium text-navy-800 underline decoration-navy-300 underline-offset-2 hover:decoration-brand-orange">
                {link.label}
              </a>
            );
          }
          return (
            <Link key={i} to={link.to ?? '/contact'} className="font-medium text-navy-800 underline decoration-navy-300 underline-offset-2 hover:decoration-brand-orange">
              {link.label}
            </Link>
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
  | { type: 'ul'; items: (Inline[] | string)[] }
  | { type: 'table'; headers: string[]; rows: string[][] };

type Section = { id: string; title: string; blocks: Block[] };

const sections: Section[] = [
  {
    id: 'scope',
    title: 'Who this policy covers',
    blocks: [
      { type: 'p', text: 'Minchi is operated by Keenfor (Pvt) Ltd (“Keenfor”, “we”, “us”). This policy applies to:' },
      {
        type: 'ul',
        items: [
          [{ b: 'Minchi Foods' }, { text: ' app, used for orders, checkout, kitchen display and day close;' } as Inline] as Inline[],
          [{ b: 'Minchi Staff' }, { text: ' app, used for HR, attendance, leave, payroll and payslips;' } as Inline] as Inline[],
          [{ b: 'Minchi Business' }, { text: ' web platform, including staff, sales, stock, bills and reservations tools, and the optional Minchi AI assistant; and' } as Inline] as Inline[],
          'this website.',
        ],
      },
      { type: 'p', text: 'Other Minchi products may come with their own privacy notice.' },
    ],
  },
  {
    id: 'roles',
    title: 'Our role and the role of each business',
    blocks: [
      { type: 'p', text: 'Minchi Business is used by businesses such as restaurants and hotels (each a “Business”). A Business decides what information about its staff, customers and guests to enter into Minchi and why. For that information, the Business is the party responsible for it and we handle it on the Business’s behalf and on its instructions.' },
      { type: 'p', text: 'We are responsible for the information we use to run our own operations, such as Business account contacts, subscription billing, security records and messages sent directly to us.' },
      { type: 'p', text: 'If you are an employee, customer or guest of a Business, please contact that Business first about your information. It controls your records and can usually view, correct or remove them. If you contact us, we may need to pass your request to the Business.' },
    ],
  },
  {
    id: 'information',
    title: 'Information we handle',
    blocks: [
      { type: 'p', text: 'Which of these apply depends on the features a Business uses.' },
      {
        type: 'table',
        headers: ['Category', 'Examples'],
        rows: [
          ['Business account', 'Business and branch names, logo, contact name, email address, phone and WhatsApp numbers, and address.'],
          ['Sign-in and users', 'Name, email address, role, branch, a hashed password, sign-in PIN details and device activation records.'],
          ['Employee profiles', 'Full name, National Identity Card (NIC) number, phone number, address, photo, emergency contact, job title, department, joining and termination dates, and copies of NIC and proof-of-address documents.'],
          ['Pay information', 'Bank name, branch and account number, EPF number, salary, pay type, allowances, deductions, salary advances, reimbursements, service charge, statutory contribution settings and payslips.'],
          ['Work records', 'Clock-in and clock-out times, rosters, shifts, leave and short leave, overtime and attendance deductions.'],
          ['Biometric attendance devices', 'If a Business connects a Hikvision or similar device, we receive the person’s ID number, name and punch time. Fingerprint and face data stay on the Business’s device. We do not store fingerprint or face templates.'],
          ['Customers and guests', 'Names on orders and self-orders; credit customers’ names, phone numbers, notes, credit limits, balances and optional photos; reservation guests’ names, phone numbers, email addresses, notes and stay details; and, where a Business records them, guests’ identity numbers and images of identity documents.'],
          ['Business operations', 'Orders, sales, payment methods and amounts, cash drawer records, menus, stock, suppliers, purchase orders, bills, images of bills, expenses and claims. Staff names can appear in these records, for example who created or cancelled an order.'],
          ['Subscription billing', 'Invoices, payment history and a saved-card token, with the card brand, last four digits, expiry date and cardholder name. Full card numbers are entered with our payment provider, PayHere, and are not stored by us.'],
          ['Devices and technical data', 'Device identifiers, platform, push notification tokens, last-seen times, IP addresses, and server and error logs.'],
          ['AI and support', 'Questions asked of Minchi AI, files uploaded to AI features, and messages or attachments sent to our support team.'],
          ['Website', 'If you contact us, the details you send. Your browser stores your light or dark theme choice on your device. We do not use advertising or analytics cookies on this website. Fonts are loaded from Google Fonts, which receives your IP address when they load.'],
        ],
      },
    ],
  },
  {
    id: 'app-permissions',
    title: 'App permissions and data on your device',
    blocks: [
      {
        type: 'ul',
        items: [
          [{ b: 'Camera and photos:' }, { text: ' only when you choose to attach an image, such as a credit customer photo in Minchi Foods or an employee document in Minchi Staff.' } as Inline] as Inline[],
          [{ b: 'Files:' }, { text: ' Minchi Staff lets you choose documents to upload, and you can save or share items such as payslips.' } as Inline] as Inline[],
          [{ b: 'Notifications:' }, { text: ' used for updates such as new orders, approvals and HR activity. You can turn these off in your device settings.' } as Inline] as Inline[],
          [{ b: 'Network access:' }, { text: ' used to connect to Minchi, check connectivity and reach printers on the Business’s local network.' } as Inline] as Inline[],
        ],
      },
      { type: 'p', text: 'The Minchi Foods and Minchi Staff apps do not access your location, microphone or contacts, and they do not contain advertising.' },
      { type: 'p', text: 'Minchi Foods keeps working offline, so orders, menu details and the staff sign-in list can be stored on the device until they sync. Sign-in tokens are held in the device’s secure storage. Businesses should secure shared devices with a screen lock and control who can use them.' },
    ],
  },
  {
    id: 'use',
    title: 'How we use information',
    blocks: [
      {
        type: 'ul',
        items: [
          'To provide Minchi features, including payroll, attendance, orders, printing, stock, bills, reservations and reports.',
          'To create accounts, sign people in, apply role-based permissions and activate devices.',
          'To sync offline records and send notifications.',
          'To invoice Businesses and collect subscription payments.',
          'To provide setup, training and support.',
          'To protect Minchi, including by preventing misuse, investigating errors and keeping backups.',
          'To maintain and improve the reliability and usability of our services.',
          'To send service messages and to meet legal obligations.',
        ],
      },
      { type: 'p', text: 'We use information on the basis of the Business’s instructions, our contract, legal obligations, our legitimate interests in running a secure service, or consent where consent is required. Each Business is responsible for having its own lawful basis, and for informing its staff, customers and guests, before entering their information into Minchi.' },
    ],
  },
  {
    id: 'ai',
    title: 'AI features',
    blocks: [
      { type: 'p', text: 'Some features use Google’s Gemini AI service. Information is sent to Google to produce a result only when someone uses one of these features:' },
      {
        type: 'ul',
        items: [
          [{ b: 'Bill scanning and menu import:' }, { text: ' the uploaded images or files, along with relevant category and supplier names.' } as Inline] as Inline[],
          [{ b: 'Minchi AI assistants:' }, { text: ' the question asked and the business information needed to answer it. This can include sales, stock, expense and billing figures, ' }, { b: 'staff names with job and department details, the names and net pay of the highest-paid staff in a payroll month, and guest names with booking details' }, { text: '.' } as Inline] as Inline[],
        ],
      },
      { type: 'p', text: 'AI answers can be wrong, so please check them before relying on them. We do not use AI features to make automatic decisions about a person’s employment or pay.' },
    ],
  },
  {
    id: 'sharing',
    title: 'Who we share information with',
    blocks: [
      { type: 'p', parts: [{ b: 'We do not sell personal information.' }, { text: ' We share it only as described here.' }] },
      {
        type: 'table',
        headers: ['Recipient', 'Purpose'],
        rows: [
          ['The Business and its authorised users', 'People at the Business can see information according to their role. For example, an admin or manager can see staff records.'],
          ['Railway', 'Hosting for our application and database.'],
          ['S3-compatible cloud storage providers', 'Storage for uploaded files and database backups.'],
          ['PayHere', 'Saving payment cards and processing subscription payments.'],
          ['Google', 'Gemini for AI features, Firebase Cloud Messaging for notifications, and Google Fonts for this website.'],
          ['Expo', 'Delivering push notifications and app updates.'],
          ['Authorities and advisers', 'Where required by law, or where needed to protect rights and safety, or to obtain professional advice.'],
          ['A successor business', 'If Keenfor or Minchi is reorganised, merged or sold, subject to the protections in this policy.'],
        ],
      },
      { type: 'p', text: 'These providers may process information outside Sri Lanka. Where we transfer personal information internationally, we take the steps required by applicable law.' },
    ],
  },
  {
    id: 'retention',
    title: 'How long we keep information',
    blocks: [
      { type: 'p', text: 'We keep information for as long as a Business has an active account, unless it is deleted sooner. Businesses control much of their own retention, and can remove or purge certain records.' },
      { type: 'p', text: 'When a staff member’s details are deleted at the employer’s request, their personal details are erased and the employer keeps pay and attendance records without their name.' },
      { type: 'p', text: 'When a Business closes its account, its data is permanently erased after 30 days. Deleted data is removed from backups within a further 30 days. We keep invoices issued to a Business as billing records.' },
    ],
  },
  {
    id: 'security',
    title: 'How we protect information',
    blocks: [
      {
        type: 'p',
        parts: [
          { text: 'Our safeguards include encrypted connections, hashed passwords, role-based permissions, separation of each Business’s data, time-limited links for private files and regular database backups. No system is completely secure, so please use strong credentials and report any suspected problem to ' },
          { a: { label: 'help@minchihq.com', href: 'mailto:help@minchihq.com' } },
          { text: '. If a breach affects you, we or the relevant Business will notify you where the law requires it.' },
        ],
      },
    ],
  },
  {
    id: 'rights',
    title: 'Your rights',
    blocks: [
      { type: 'p', text: 'Subject to applicable law, including Sri Lanka’s Personal Data Protection Act, No. 9 of 2022 (as amended), you may be able to:' },
      {
        type: 'ul',
        items: [
          'ask for access to your personal information;',
          'ask us to correct or complete it;',
          'ask us to erase it;',
          'withdraw consent, where we rely on consent;',
          'object to certain uses; and',
          'ask for a review of a decision made solely by automated means.',
        ],
      },
      {
        type: 'p',
        parts: [
          { text: 'To make a request, email ' },
          { a: { label: 'hi@minchihq.com', href: 'mailto:hi@minchihq.com' } },
          { text: '. We may need to verify your identity, and some requests must be handled by the Business that controls your record or may be limited by legal duties. You may also complain to the Data Protection Authority of Sri Lanka.' },
        ],
      },
    ],
  },
  {
    id: 'deletion',
    title: 'Deleting your account and data',
    blocks: [
      {
        type: 'ul',
        items: [
          [{ b: 'Staff:' }, { text: ' staff accounts are managed by the employer, so to have your details deleted, ask your employer. When they do, your personal details are erased, and your employer keeps pay and attendance records without your name.' } as Inline] as Inline[],
          [{ b: 'Business owners:' }, { text: ' to close your Business account, email ' }, { a: { label: 'hi@minchihq.com', href: 'mailto:hi@minchihq.com' } }, { text: ' from your registered address with the subject “Close account”. Your Business’s data is permanently erased after 30 days, and deleted data is removed from backups within a further 30 days. We keep invoices issued to your Business as billing records.' } as Inline] as Inline[],
          [{ b: 'Customers and guests:' }, { text: ' contact the restaurant or hotel that holds your details.' } as Inline] as Inline[],
        ],
      },
    ],
  },
  {
    id: 'children',
    title: 'Children',
    blocks: [
      { type: 'p', text: 'Minchi Business is made for businesses and their working staff, and is not directed at children. If you believe a child’s information has been provided to us improperly, please contact us or the relevant Business.' },
    ],
  },
  {
    id: 'changes',
    title: 'Changes to this policy',
    blocks: [
      { type: 'p', text: 'We may update this policy as our services or legal duties change. We will change the date at the top of this page and, for significant changes, give notice through the service or by email.' },
    ],
  },
  {
    id: 'contact',
    title: 'Contact us',
    blocks: [
      {
        type: 'p',
        parts: [
          { text: 'For privacy questions, contact our Product support team at ' },
          { a: { label: 'help@minchihq.com', href: 'mailto:help@minchihq.com' } },
          { text: ', or by phone at +94 777 640 240.' },
        ],
      },
    ],
  },
];

export default function Privacy() {
  return (
    <>
      <Seo
        title="Privacy Policy | Minchi"
        description="How Minchi, by Keenfor (Pvt) Ltd, handles personal information across Minchi Business, Minchi Foods, Minchi Staff, Minchi AI and this website — and the choices you have."
        path="/privacy"
        structuredData={[
          ...baseSchemas(),
          webPageSchema(
            'Privacy Policy | Minchi',
            '/privacy',
            'How Minchi handles personal information and the choices you have.'
          ),
        ]}
      />
      <PageHero eyebrow="Legal" title={<>Privacy Policy.</>} subtitle="What information Minchi Business collects, why we use it, who it is shared with, and the choices you have." />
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
                      if (block.type === 'ul') {
                        return (
                          <ul key={bi} className="list-disc list-outside pl-5 space-y-2 marker:text-brand-orange">
                            {block.items.map((item, ii) => (
                              <li key={ii} className="text-navy-500 leading-relaxed pl-1">
                                {typeof item === 'string' ? item : <Rich parts={item} />}
                              </li>
                            ))}
                          </ul>
                        );
                      }
                      return (
                        <div key={bi} className="mt-4 overflow-x-auto rounded-xl border border-navy-100">
                          <table className="w-full min-w-[560px] text-left text-sm">
                            <thead>
                              <tr className="bg-navy-50/70">
                                {block.headers.map((h) => (
                                  <th key={h} className="px-4 py-3 text-xs font-semibold uppercase tracking-[0.12em] text-navy-500">
                                    {h}
                                  </th>
                                ))}
                              </tr>
                            </thead>
                            <tbody className="divide-y divide-navy-100">
                              {block.rows.map((row, ri) => (
                                <tr key={ri} className="align-top">
                                  {row.map((cell, ci) => (
                                    <td key={ci} className={`px-4 py-3 leading-relaxed ${ci === 0 ? 'font-medium text-navy-700' : 'text-navy-500'}`}>
                                      {cell}
                                    </td>
                                  ))}
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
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
