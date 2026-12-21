import { BarChart, Card, LineChart, ListRow, ProgressBar, Sidebar, StatCard, TopBar } from './ProductUI';

/** Reusable window chrome that wraps every module screen. */
export function Screen({
  title,
  active,
  children,
  className = '',
}: {
  title: string;
  active: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={`overflow-hidden rounded-2xl bg-white shadow-[0_24px_70px_-30px_rgba(21,22,42,0.25)] ring-1 ring-navy-100 ${className}`}>
      <TopBar title={title} />
      <div className="flex h-full">
        <Sidebar activeLabel={active} />
        <div className="min-w-0 flex-1 bg-navy-50/40 p-3 sm:p-4">{children}</div>
      </div>
    </div>
  );
}

export function DashboardScreen() {
  return (
    <Screen title="Dashboard" active="Dashboard">
      <div className="grid grid-cols-3 gap-2">
        <StatCard label="Open records" value="128" delta="+12 this week" />
        <StatCard label="Needs review" value="9" delta="-3 vs last week" />
        <StatCard label="Shared items" value="31" delta="+5 this month" />
      </div>
      <div className="mt-2 grid grid-cols-5 gap-2">
        <Card className="col-span-3 p-3">
          <p className="text-[9px] font-semibold text-navy-800">Activity summary</p>
          <div className="mt-2 h-20">
            <BarChart bars={[35, 55, 40, 70, 60, 85, 75]} highlight={5} />
          </div>
        </Card>
        <Card className="col-span-2 space-y-2 p-3">
          <p className="text-[9px] font-semibold text-navy-800">Needs attention</p>
          <ListRow name="Invoice #1042" meta="Missing receipt" status="Review" tone="warn" />
          <ListRow name="Supplier bill" meta="Unmatched entry" status="Match" tone="warn" />
        </Card>
      </div>
    </Screen>
  );
}

export function RecordsScreen() {
  return (
    <Screen title="Records" active="Records">
      <div className="flex items-center gap-2">
        <div className="flex h-6 flex-1 items-center rounded-lg bg-white px-2.5 ring-1 ring-navy-100">
          <span className="text-[9px] text-navy-300">Search transactions…</span>
        </div>
        <span className="rounded-full bg-navy-800 px-2.5 py-1 text-[8px] font-semibold text-white">All</span>
        <span className="rounded-full bg-white px-2.5 py-1 text-[8px] font-medium text-navy-500 ring-1 ring-navy-100">Sales</span>
        <span className="hidden rounded-full bg-white px-2.5 py-1 text-[8px] font-medium text-navy-500 ring-1 ring-navy-100 sm:block">Purchases</span>
      </div>
      <div className="mt-2 space-y-1.5">
        <ListRow name="Txn #1042 — POS sale" meta="Sales · 12 Jun · 46,800" status="Posted" tone="good" />
        <ListRow name="Txn #1043 — Card payment" meta="Sales · 13 Jun · 12,500" status="Posted" tone="good" />
        <ListRow name="Txn #1044 — Coffee beans order" meta="Purchase · 14 Jun · 78,200" status="Pending" />
        <ListRow name="Txn #1045 — Delivery fuel" meta="Purchase · 15 Jun · 6,400" status="Needs info" tone="warn" />
      </div>
    </Screen>
  );
}

export function MatchScreen() {
  return (
    <Screen title="Match" active="Match">
      <div className="flex items-center justify-between">
        <p className="text-[9px] font-semibold text-navy-800">Bank statement — June</p>
        <span className="rounded-full bg-navy-50 px-2 py-0.5 text-[8px] font-medium text-navy-500">Reconciliation</span>
      </div>
      <div className="mt-2 grid grid-cols-3 gap-2">
        <StatCard label="Statement lines" value="226" delta="this month" />
        <StatCard label="Matched" value="212" delta="94% reconciled" />
        <StatCard label="Unmatched" value="14" delta="review needed" positive={false} />
      </div>
      <div className="mt-2 space-y-1.5">
        <ListRow name="Line 118 — POS deposit" meta="Matches Txn #1042 · 46,800" status="Matched" tone="good" />
        <ListRow name="Line 119 — Card settlement" meta="Matches Txn #1043 · 12,500" status="Matched" tone="good" />
        <ListRow name="Line 120 — Unknown debit" meta="No transaction found · 9,750" status="Unmatched" tone="warn" />
        <ListRow name="Line 121 — Supplier transfer" meta="Differs from Txn #1044 by 1,200" status="Difference" tone="warn" />
      </div>
    </Screen>
  );
}

export function AccountsScreen() {
  const accounts = [
    { name: 'Business bank', meta: 'Main account · 1,180,000', tone: 'good' as const, active: true },
    { name: 'Petty cash', meta: 'On hand · 42,500', tone: 'neutral' as const, active: false },
    { name: 'Mobile wallet', meta: 'E-wallet · 96,300', tone: 'neutral' as const, active: false },
  ];
  return (
    <Screen title="Accounts" active="Accounts">
      <div className="grid grid-cols-3 gap-2">
        {accounts.map((a) => (
          <div
            key={a.name}
            className={`rounded-xl p-3 ring-1 ${
              a.active ? 'bg-navy-800 ring-navy-800' : 'bg-white ring-navy-100'
            }`}
          >
            <p className={`text-[8px] font-semibold uppercase tracking-wider ${a.active ? 'text-navy-300' : 'text-navy-300'}`}>
              {a.name}
            </p>
            <p className={`mt-1 truncate text-[11px] font-bold ${a.active ? 'text-white' : 'text-navy-800'}`}>
              {a.meta}
            </p>
          </div>
        ))}
      </div>
      <Card className="mt-2 p-3">
        <div className="flex items-center justify-between">
          <p className="text-[9px] font-semibold text-navy-800">Business bank — transactions</p>
          <span className="rounded-full bg-navy-50 px-2 py-0.5 text-[8px] font-medium text-navy-500">Jun</span>
        </div>
        <div className="mt-2 space-y-1.5">
          <ListRow name="POS deposit" meta="12 Jun · in · 46,800" status="Posted" tone="good" />
          <ListRow name="Supplier payment" meta="14 Jun · out · 78,200" status="Posted" tone="good" />
          <ListRow name="Utilities transfer" meta="15 Jun · out · 12,000" status="Pending" />
        </div>
      </Card>
    </Screen>
  );
}

export function ReportsScreen() {
  return (
    <Screen title="Reports" active="Reports">
      <div className="grid grid-cols-5 gap-2">
        <Card className="col-span-3 p-3">
          <p className="text-[9px] font-semibold text-navy-800">Income trend</p>
          <div className="mt-2 h-24">
            <LineChart />
          </div>
        </Card>
        <div className="col-span-2 space-y-2">
          <Card className="p-3">
            <ProgressBar pct={78} label="Records updated" />
          </Card>
          <Card className="p-3">
            <ProgressBar pct={94} label="Verified entries" />
          </Card>
        </div>
      </div>
      <div className="mt-2 grid grid-cols-3 gap-2">
        <StatCard label="Report" value="Monthly" delta="Jun · draft" />
        <StatCard label="Coverage" value="92%" delta="+6 pts" />
      </div>
    </Screen>
  );
}

export function DocsScreen() {
  return (
    <Screen title="Docs" active="Docs">
      <div className="flex items-center gap-2">
        <span className="rounded-lg bg-navy-800 px-2.5 py-1 text-[8px] font-semibold text-white">All files</span>
        <span className="rounded-full bg-white px-2.5 py-1 text-[8px] font-medium text-navy-500 ring-1 ring-navy-100">Invoices</span>
        <span className="rounded-full bg-white px-2.5 py-1 text-[8px] font-medium text-navy-500 ring-1 ring-navy-100">Contracts</span>
        <span className="ml-auto hidden rounded-full bg-navy-50 px-2 py-0.5 text-[8px] font-medium text-navy-500 sm:block">Shared with 2 pros</span>
      </div>
      <div className="mt-2 grid grid-cols-2 gap-2 sm:grid-cols-3">
        {['Invoice 1042', 'Lease agreement', 'Tax certificate', 'Supplier contract', 'Insurance policy', 'Bank statement'].map((name, i) => (
          <Card key={name} className="p-2.5">
            <div className={`flex h-10 items-end gap-1 rounded-lg p-2 ${i % 3 === 0 ? 'gradient-brand' : 'bg-navy-50'}`}>
              <span className="h-2 w-2 rounded-sm bg-white/70" />
              <span className="h-4 w-2 rounded-sm bg-white/70" />
              <span className="h-3 w-2 rounded-sm bg-white/40" />
            </div>
            <p className="mt-1.5 truncate text-[9px] font-semibold text-navy-800">{name}</p>
            <p className="text-[8px] text-navy-400">{i % 2 === 0 ? 'Shared' : 'Private'}</p>
          </Card>
        ))}
      </div>
    </Screen>
  );
}
