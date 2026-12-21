import { Card, LineChart, ListRow, ProgressBar, Sidebar, StatCard, TopBar } from './ProductUI';

/**
 * Large hero composition: a central Minchi Business dashboard with floating
 * previews of the Records, Match, Accounts, Reports and Docs modules.
 */
export default function HeroDashboard() {
  return (
    <div className="relative mx-auto w-full max-w-5xl">
      {/* Central dashboard */}
      <div className="relative z-10 overflow-hidden rounded-2xl bg-white shadow-[0_40px_100px_-30px_rgba(21,22,42,0.3)] ring-1 ring-navy-100">
        <TopBar title="Minchi Business" />
        <div className="flex">
          <Sidebar activeLabel="Dashboard" />
          <div className="min-w-0 flex-1 bg-navy-50/40 p-3 sm:p-4">
            <div className="flex items-center justify-between">
              <p className="text-[11px] font-bold text-navy-800">Good morning — here's your overview</p>
              <span className="hidden rounded-full bg-white px-2 py-0.5 text-[8px] font-medium text-navy-500 ring-1 ring-navy-100 sm:block">
                Last updated 09:41
              </span>
            </div>
            <div className="mt-2 grid grid-cols-3 gap-2">
              <StatCard label="Open records" value="128" delta="+12 this week" />
              <StatCard label="Needs review" value="9" delta="-3 vs last week" />
              <StatCard label="Shared items" value="31" delta="+5 this month" />
            </div>
            <div className="mt-2 grid grid-cols-5 gap-2">
              <Card className="col-span-3 p-3">
                <p className="text-[9px] font-semibold text-navy-800">Activity</p>
                <div className="mt-2 h-24">
                  <LineChart />
                </div>
              </Card>
              <Card className="col-span-2 space-y-2 p-3">
                <p className="text-[9px] font-semibold text-navy-800">Recent records</p>
                <ListRow name="Invoice #1042" meta="Sales · today" status="Draft" />
                <ListRow name="Utility bill" meta="Bills · yesterday" status="Complete" tone="good" />
                <ListRow name="Supplier order" meta="Purchases · 2 days ago" status="Matched" tone="good" />
              </Card>
            </div>
          </div>
        </div>
      </div>

      {/* Floating previews */}
      <FloatCard className="absolute -left-4 top-10 w-40 animate-float-slow lg:-left-16 lg:w-52" label="Reports">
        <div className="h-16">
          <LineChart />
        </div>
      </FloatCard>

      <FloatCard className="absolute -right-3 top-24 w-36 animate-float-medium lg:-right-14 lg:w-48" label="Docs">
        <div className="space-y-1.5">
          <ListRow name="Invoice 1042" meta="PDF · shared" status="Shared" tone="good" />
          <ListRow name="Lease agreement" meta="PDF · private" status="Private" />
        </div>
      </FloatCard>

      <FloatCard className="absolute -bottom-6 left-6 w-44 animate-float-medium lg:left-14 lg:w-56" label="Records">
        <ListRow name="Txn #1042 — POS sale" meta="Sales · 12 Jun" status="Posted" tone="good" />
        <div className="mt-1.5">
          <ListRow name="Txn #1045 — fuel" meta="Purchase · needs info" status="Review" tone="warn" />
        </div>
      </FloatCard>

      <FloatCard className="absolute -bottom-8 right-4 w-40 animate-float-slow lg:-right-10 lg:w-52" label="Match — Reconciliation">
        <div className="flex items-center justify-between">
          <p className="text-[8px] font-semibold text-navy-500">Statement lines matched</p>
          <p className="text-[10px] font-bold gradient-brand-text">94%</p>
        </div>
        <div className="mt-1.5">
          <ProgressBar pct={94} label="212 of 226 lines" />
        </div>
      </FloatCard>
    </div>
  );
}

function FloatCard({
  label,
  children,
  className = '',
}: {
  label: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`hidden rounded-xl bg-white/95 p-2.5 shadow-[0_16px_40px_-16px_rgba(21,22,42,0.25)] ring-1 ring-navy-100 backdrop-blur sm:block ${className}`}
    >
      <p className="mb-1.5 flex items-center gap-1 text-[8px] font-bold uppercase tracking-wider text-navy-400">
        <span className="h-1.5 w-1.5 rounded-full gradient-brand" aria-hidden />
        {label}
      </p>
      {children}
    </div>
  );
}

/** Compact hero visual for small screens where floating cards are hidden. */
export function HeroDashboardMobile() {
  return (
    <div className="overflow-hidden rounded-2xl bg-white shadow-[0_24px_70px_-30px_rgba(21,22,42,0.3)] ring-1 ring-navy-100">
      <TopBar title="Minchi Business" />
      <div className="flex">
        <Sidebar activeLabel="Dashboard" />
        <div className="min-w-0 flex-1 bg-navy-50/40 p-3">
          <div className="grid grid-cols-2 gap-2">
            <StatCard label="Open records" value="128" delta="+12 this week" />
            <StatCard label="Needs review" value="9" delta="-3 vs last week" />
          </div>
          <Card className="mt-2 p-3">
            <p className="text-[9px] font-semibold text-navy-800">Activity</p>
            <div className="mt-2 h-20">
              <LineChart />
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
