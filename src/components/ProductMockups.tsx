/**
 * Product mockups of the Minchi Business interface, used in heroes and
 * product sections. Pure SVG+HTML compositions — no screenshots required.
 */

export function BusinessAppWindow() {
  return (
    <div className="overflow-hidden rounded-2xl border border-navy-100 bg-white shadow-[0_40px_80px_-32px_rgba(21,22,42,0.25)]">
      {/* Window chrome */}
      <div className="flex items-center gap-2 border-b border-navy-100 bg-navy-50/60 px-4 py-3">
        <span className="h-2.5 w-2.5 rounded-full bg-navy-200" />
        <span className="h-2.5 w-2.5 rounded-full bg-navy-200" />
        <span className="h-2.5 w-2.5 rounded-full bg-navy-200" />
        <span className="ml-3 rounded-md bg-white px-3 py-1 text-[11px] font-medium text-navy-400 ring-1 ring-navy-100">
          app.minchihq.com
        </span>
      </div>

      <div className="flex">
        {/* Sidebar */}
        <div className="hidden w-44 shrink-0 flex-col gap-1 border-r border-navy-100 p-4 sm:flex">
          <span className="rounded-lg bg-navy-800 px-3 py-2 text-[11px] font-semibold text-white">Overview</span>
          {['Records', 'Accounts', 'Documents', 'Bank Matching', 'Reports'].map((item) => (
            <span key={item} className="rounded-lg px-3 py-2 text-[11px] font-medium text-navy-400">
              {item}
            </span>
          ))}
        </div>

        {/* Main panel */}
        <div className="flex-1 p-4 sm:p-5">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-[11px] font-medium text-navy-400">Financial overview</p>
              <p className="font-display text-xl font-bold tracking-tightest text-navy-800">LKR 2,845,000</p>
            </div>
            <span className="rounded-full bg-navy-50 px-3 py-1 text-[10px] font-semibold text-navy-500">This month</span>
          </div>

          {/* Bar chart */}
          <div className="mt-4 flex h-24 items-end gap-2">
            {[38, 55, 42, 68, 50, 78, 62, 88, 72, 95, 80, 100].map((h, i) => (
              <div key={i} className={`flex-1 rounded-t ${i === 11 ? 'gradient-brand' : 'bg-navy-100'}`} style={{ height: `${h}%` }} />
            ))}
          </div>
          <div className="mt-2 flex justify-between text-[9px] font-medium text-navy-300">
            <span>Jan</span><span>Dec</span>
          </div>

          {/* Summary chips */}
          <div className="mt-4 grid grid-cols-3 gap-2">
            {[
              { label: 'Income', value: '4,820,000' },
              { label: 'Expenses', value: '1,975,000' },
              { label: 'Records', value: '312' },
            ].map((chip) => (
              <div key={chip.label} className="rounded-xl border border-navy-100 px-3 py-2.5">
                <p className="text-[9px] font-semibold uppercase tracking-[0.12em] text-navy-400">{chip.label}</p>
                <p className="mt-0.5 font-display text-sm font-bold text-navy-800">{chip.value}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export function RecordsCard() {
  const rows = [
    { name: 'Invoice 0042 — Ocean View Villa', account: 'Sales', amount: '+ LKR 145,000', positive: true },
    { name: 'Utility payment — Electricity', account: 'Utilities', amount: '- LKR 38,400', positive: false },
    { name: 'Supplier payment — Freshmart', account: 'Purchases', amount: '- LKR 92,750', positive: false },
  ];
  return (
    <div className="overflow-hidden rounded-2xl border border-navy-100 bg-white shadow-[0_24px_60px_-24px_rgba(21,22,42,0.2)]">
      <div className="flex items-center justify-between border-b border-navy-100 px-5 py-3.5">
        <p className="text-xs font-semibold text-navy-800">Recent records</p>
        <span className="rounded-full bg-navy-50 px-2.5 py-1 text-[10px] font-semibold text-navy-500">Reviewed</span>
      </div>
      <div className="divide-y divide-navy-100">
        {rows.map((r) => (
          <div key={r.name} className="flex items-center justify-between gap-4 px-5 py-3">
            <div>
              <p className="text-xs font-medium text-navy-800">{r.name}</p>
              <p className="text-[10px] text-navy-400">{r.account}</p>
            </div>
            <p className={`shrink-0 font-display text-xs font-bold ${r.positive ? 'text-emerald-500' : 'text-navy-800'}`}>{r.amount}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export function AiAssistCard() {
  return (
    <div className="rounded-2xl border border-navy-100 bg-white p-5 shadow-[0_24px_60px_-24px_rgba(21,22,42,0.2)]">
      <div className="flex items-center gap-2">
        <span className="inline-flex h-7 w-7 items-center justify-center rounded-lg gradient-brand">
          <svg viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-3.5 w-3.5">
            <path d="M12 3l1.9 5.8a2 2 0 0 0 1.3 1.3L21 12l-5.8 1.9a2 2 0 0 0-1.3 1.3L12 21l-1.9-5.8a2 2 0 0 0-1.3-1.3L3 12l5.8-1.9a2 2 0 0 0 1.3-1.3L12 3z" />
          </svg>
        </span>
        <p className="text-xs font-semibold text-navy-800">Minchi AI</p>
        <span className="ml-auto rounded-full bg-navy-50 px-2.5 py-1 text-[10px] font-semibold text-navy-500">Suggestion</span>
      </div>
      <div className="mt-4 space-y-2.5">
        <div className="rounded-xl bg-navy-50/70 px-4 py-3">
          <p className="text-[11px] leading-relaxed text-navy-600">
            Receipt <span className="font-semibold text-navy-800">INV-1188</span> matched to <span className="font-semibold text-navy-800">Accounts Payable</span>. Suggested category: <span className="font-semibold text-navy-800">Supplies</span>.
          </p>
        </div>
        <div className="flex gap-2">
          <span className="rounded-full bg-navy-800 px-4 py-1.5 text-[10px] font-semibold text-white">Accept</span>
          <span className="rounded-full border border-navy-100 px-4 py-1.5 text-[10px] font-semibold text-navy-500">Review</span>
        </div>
      </div>
    </div>
  );
}

export function BankMatchCard() {
  return (
    <div className="rounded-2xl border border-navy-100 bg-white p-5 shadow-[0_24px_60px_-24px_rgba(21,22,42,0.2)]">
      <div className="flex items-center justify-between">
        <p className="text-xs font-semibold text-navy-800">Bank statement matching</p>
        <span className="rounded-full bg-emerald-50 px-2.5 py-1 text-[10px] font-semibold text-emerald-600">12 of 14 matched</span>
      </div>
      <div className="mt-4 space-y-2">
        {[
          { label: 'Card settlement — 12 Nov', status: 'Matched', ok: true },
          { label: 'Bank transfer — 11 Nov', status: 'Matched', ok: true },
          { label: 'Cash deposit — 10 Nov', status: 'Suggested match', ok: false },
        ].map((row) => (
          <div key={row.label} className="flex items-center justify-between rounded-xl border border-navy-100 px-4 py-2.5">
            <p className="text-[11px] font-medium text-navy-700">{row.label}</p>
            <span className={`rounded-full px-2.5 py-0.5 text-[10px] font-semibold ${row.ok ? 'bg-emerald-50 text-emerald-600' : 'bg-brand-yellow/10 text-navy-600'}`}>
              {row.status}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

export function AiAnswerCard() {
  return (
    <div className="rounded-2xl border border-navy-100 bg-white p-5 shadow-[0_24px_60px_-24px_rgba(21,22,42,0.2)]">
      <div className="flex items-center gap-2">
        <span className="inline-flex h-7 w-7 items-center justify-center rounded-lg gradient-brand">
          <svg viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-3.5 w-3.5">
            <path d="M12 3l1.9 5.8a2 2 0 0 0 1.3 1.3L21 12l-5.8 1.9a2 2 0 0 0-1.3 1.3L12 21l-1.9-5.8a2 2 0 0 0-1.3-1.3L3 12l5.8-1.9a2 2 0 0 0 1.3-1.3L12 3z" />
          </svg>
        </span>
        <p className="text-xs font-semibold text-navy-800">Minchi AI</p>
      </div>
      <div className="mt-4 rounded-xl bg-navy-800 px-4 py-3">
        <p className="text-[11px] font-medium text-white">Which expense grew the most this quarter?</p>
      </div>
      <div className="mt-2.5 rounded-xl bg-navy-50/70 px-4 py-3">
        <p className="text-[11px] leading-relaxed text-navy-600">
          Marketing grew <span className="font-semibold text-navy-800">+38%</span> — from <span className="font-semibold text-navy-800">LKR 214,000</span> to <span className="font-semibold text-navy-800">LKR 295,000</span>. Based on <span className="font-semibold text-navy-800">26 approved records</span> this quarter.
        </p>
        <p className="mt-2 text-[10px] text-navy-400">Every answer traces back to verified records.</p>
      </div>
    </div>
  );
}

export function AppGridMockup({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={`relative overflow-hidden rounded-2xl border border-navy-100 bg-white p-5 shadow-[0_24px_60px_-24px_rgba(21,22,42,0.2)] ${className}`}>
      {children}
    </div>
  );
}
