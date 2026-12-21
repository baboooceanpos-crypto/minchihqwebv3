import { Link } from 'react-router-dom';
import {
  ArrowDownLeft,
  ArrowRight,
  ArrowUpRight,
  Banknote,
  Building2,
  Landmark,
  Vault,
  Wallet,
} from 'lucide-react';
import Reveal from './Reveal';
import useInView from '../lib/useInView';
import useCountUp from '../lib/useCountUp';
import useReplayCycle from '../lib/useReplayCycle';

type Account = {
  icon: typeof Wallet;
  name: string;
  balance: string;
  note: string;
  accent?: boolean;
};

const accounts: Account[] = [
  { icon: Vault, name: 'Main Cash Safe', balance: 'LKR 125,000', note: 'End-of-day deposits', accent: true },
  { icon: Building2, name: 'Restaurant Cash Drawer', balance: 'LKR 32,500', note: 'Counter sales today' },
  { icon: Wallet, name: 'Manager Wallet', balance: 'LKR 8,500', note: 'Float for daily purchases' },
  { icon: Landmark, name: 'Commercial Bank', balance: 'LKR 450,000', note: 'Business current account' },
  { icon: Banknote, name: 'Petty Cash', balance: 'LKR 12,000', note: 'Small purchases' },
];

const inflow = [
  { label: 'Sales to Main Cash Safe', amount: '+ LKR 14,200' },
  { label: 'Cash banked to Commercial Bank', amount: '+ LKR 25,000' },
];

const outflow = [
  { label: 'Cash Drawer to Petty Cash', amount: 'LKR 3,000' },
  { label: 'Main Safe to Manager Wallet', amount: 'LKR 5,000' },
];

const REPLAY_MS = 8000;

function AccountsVisual() {
  const { ref, inView } = useInView<HTMLDivElement>(0.25);
  const cycle = useReplayCycle(inView, REPLAY_MS);
  const total = useCountUp(628000, inView);

  return (
    <div
      ref={ref}
      className="relative rounded-3xl bg-navy-800 p-6 sm:p-8 shadow-[0_32px_80px_-32px_rgba(21,22,42,0.45)]"
    >
      <div className="absolute inset-0 grid-bg-navy opacity-30 rounded-3xl" aria-hidden />
      <div className="relative" key={cycle}>
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-navy-300">
              Accounts · illustrative
            </p>
            <p className="mt-3 font-display text-3xl font-bold tracking-tightest text-white tabular-nums">
              LKR {total.toLocaleString('en-US')}
            </p>
            <p className="mt-1 text-xs text-navy-300">Total held across your business</p>
          </div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1.5 text-[11px] font-semibold text-white">
            <span className="h-1.5 w-1.5 rounded-full bg-brand-yellow animate-pulse-soft" />
            Sample view
          </span>
        </div>

        <div className="mt-6 space-y-2.5">
          {accounts.map((a, i) => (
            <Reveal key={a.name} delay={((i % 5) + 1) as 1 | 2 | 3 | 4 | 5}>
              <div
                className={`flex items-center gap-3.5 rounded-2xl px-4 py-3.5 border transition-colors duration-300 ${
                  a.accent
                    ? 'bg-white/[0.08] border-white/15'
                    : 'bg-white/[0.04] border-white/10 hover:bg-white/[0.07]'
                }`}
              >
                <span
                  className={`inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${
                    a.accent ? 'gradient-brand' : 'bg-white/10'
                  }`}
                >
                  <a.icon className="h-4.5 w-4.5 text-white" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-sm font-semibold text-white">{a.name}</span>
                  <span className="mt-0.5 block truncate text-[11px] text-navy-300">{a.note}</span>
                </span>
                <span className="shrink-0 text-right">
                  <span className="block font-display text-sm font-bold text-white">{a.balance}</span>
                  <span className="mt-0.5 block text-[10px] uppercase tracking-[0.14em] text-navy-300">
                    {a.accent ? 'Highlighted' : 'Balance'}
                  </span>
                </span>
              </div>
            </Reveal>
          ))}
        </div>

        <div className="mt-6 grid gap-3 sm:grid-cols-2">
          <div className={`rounded-2xl bg-white/[0.04] border border-white/10 p-4 ${inView ? 'animate-chat-in' : 'opacity-0'}`}>
            <div className="flex items-center gap-2">
              <ArrowDownLeft className="h-3.5 w-3.5 text-brand-yellow" />
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-navy-200">
                Coming in
              </p>
            </div>
            <ul className="mt-3 space-y-2">
              {inflow.map((f) => (
                <li key={f.label} className="flex items-center justify-between gap-3 text-xs">
                  <span className="text-navy-200">{f.label}</span>
                  <span className="font-semibold text-brand-yellow">{f.amount}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className={`rounded-2xl bg-white/[0.04] border border-white/10 p-4 ${inView ? 'animate-chat-in' : 'opacity-0'}`} style={{ animationDelay: '250ms' }}>
            <div className="flex items-center gap-2">
              <ArrowUpRight className="h-3.5 w-3.5 text-navy-100" />
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-navy-200">
                Moving between accounts
              </p>
            </div>
            <ul className="mt-3 space-y-2">
              {outflow.map((f) => (
                <li key={f.label} className="flex items-center justify-between gap-3 text-xs">
                  <span className="text-navy-200">{f.label}</span>
                  <span className="font-semibold text-white">{f.amount}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <p className="mt-5 text-[11px] leading-snug text-navy-300">
          Illustrative view with sample balances. Figures shown are examples, not live data.
        </p>
      </div>
    </div>
  );
}

export default function CheckAccounts() {
  return (
    <section className="relative py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="grid items-center gap-12 lg:gap-16 lg:grid-cols-2">
          <div>
            <Reveal>
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-navy-400">
                Check Accounts
              </span>
            </Reveal>
            <Reveal delay={1}>
              <h2 className="mt-5 font-display text-4xl lg:text-5xl font-bold leading-[1.05] tracking-tightest text-navy-800">
                Know where your business money is.
              </h2>
            </Reveal>
            <Reveal delay={2}>
              <p className="mt-6 text-lg text-navy-500 leading-relaxed">
                From cash drawers and manager wallets to bank accounts, payment cards and cash
                safes, keep track of the money held across your business.
              </p>
              <p className="mt-4 text-lg text-navy-500 leading-relaxed">
                See account balances, monitor money coming in and going out, and understand how
                funds move between accounts — all in one place.
              </p>
            </Reveal>
            <Reveal delay={3}>
              <p className="mt-6 font-display text-xl font-semibold text-navy-800">
                Your Money. Every Account.{' '}
                <span className="gradient-brand-text">One Clear View.</span>
              </p>
            </Reveal>
            <Reveal delay={4}>
              <Link
                to="/how-it-works"
                className="group mt-8 inline-flex items-center gap-2 rounded-full gradient-brand px-7 py-4 text-sm font-semibold text-white transition-all duration-300 hover:gap-3 hover:shadow-[0_16px_40px_-12px_rgba(255,92,26,0.5)]"
              >
                Explore MinchiHQ
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
              </Link>
            </Reveal>
          </div>

          <Reveal delay={2}>
            <AccountsVisual />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
