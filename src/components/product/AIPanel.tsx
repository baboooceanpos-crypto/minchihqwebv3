import { Card, ListRow, Sidebar, TopBar } from './ProductUI';

/**
 * Refined AI panel: document reading, classification and matching assistance.
 * Deliberately practical — no robots or glowing brains.
 */
export default function AIPanel() {
  return (
    <div className="overflow-hidden rounded-2xl bg-white shadow-[0_24px_70px_-30px_rgba(21,22,42,0.25)] ring-1 ring-navy-100">
      <TopBar title="Minchi AI" />
      <div className="flex">
        <Sidebar activeLabel="Dashboard" />
        <div className="min-w-0 flex-1 space-y-2 bg-navy-50/40 p-3 sm:p-4">
          <Card className="p-3">
            <div className="flex items-center justify-between">
              <p className="text-[9px] font-semibold text-navy-800">Reading document…</p>
              <span className="rounded-full bg-navy-50 px-2 py-0.5 text-[8px] font-medium text-navy-500">
                invoice-1042.pdf
              </span>
            </div>
            <div className="mt-2 space-y-1.5">
              <span className="block h-1.5 w-full rounded-full bg-navy-100" />
              <span className="block h-1.5 w-5/6 rounded-full bg-navy-100" />
              <span className="block h-1.5 w-2/3 rounded-full gradient-brand" />
            </div>
          </Card>

          <Card className="p-3">
            <p className="text-[9px] font-semibold text-navy-800">Extracted & classified</p>
            <div className="mt-2 grid grid-cols-2 gap-1.5">
              <ListRow name="Supplier" meta="Coastal Foods" status="Sales" tone="good" />
              <ListRow name="Amount" meta="184,500" status="Verified" tone="good" />
              <ListRow name="Date" meta="12 Jun 2026" status="Ready" />
              <ListRow name="Reference" meta="missing" status="Needs info" tone="warn" />
            </div>
          </Card>

          <Card className="p-3">
            <p className="text-[9px] font-semibold text-navy-800">Suggestions</p>
            <p className="mt-1.5 text-[9px] leading-relaxed text-navy-500">
              This invoice matches a pending record. Add the payment reference to complete it.
            </p>
            <div className="mt-2 flex gap-1.5">
              <span className="rounded-full bg-navy-800 px-2.5 py-1 text-[8px] font-semibold text-white">
                Apply match
              </span>
              <span className="rounded-full bg-navy-50 px-2.5 py-1 text-[8px] font-medium text-navy-500">
                Later
              </span>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
