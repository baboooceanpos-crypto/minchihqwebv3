const rows = [
  {
    name: 'Minchi Business',
    note: 'We manage your information',
    dot: 'gradient-brand',
  },
  {
    name: 'Minchi Apps',
    note: 'You manage your operations',
    dot: 'bg-navy-300',
  },
  {
    name: 'Minchi Pro',
    note: 'Professionals support businesses',
    dot: 'border-2 border-brand-orange bg-white',
  },
  {
    name: 'Minchi AI',
    note: 'Intelligent analysis on your data',
    dot: 'border-2 border-brand-yellow bg-white',
  },
];

/**
 * The Minchi Ecosystem: one platform, four products.
 * A single quiet column — hub on top, each product joined
 * by a rail with one travelling dot.
 */
export default function EcosystemDiagram() {
  return (
    <div className="mx-auto w-full max-w-md">
      <div className="rounded-[2rem] border border-navy-100 bg-white px-6 py-10 sm:px-10">
        {/* hub */}
        <div className="flex flex-col items-center text-center">
          <div className="relative flex h-16 w-16 items-center justify-center rounded-2xl bg-navy-800">
            <span className="absolute -inset-1.5 rounded-2xl border border-navy-100" aria-hidden />
            <img src="/Minchi_Logo.png" alt="Minchi" className="relative h-9 w-9 object-contain" />
          </div>
          <p className="mt-3 font-display text-lg font-semibold text-navy-800">Minchi</p>
          <p className="text-xs font-medium uppercase tracking-[0.16em] text-navy-400">One platform</p>
        </div>

        {rows.map((r, i) => (
          <div key={r.name}>
            <div className="relative mx-auto h-10 w-px bg-navy-100">
              <span
                className="animate-travel-y absolute -left-[3px] h-[7px] w-[7px] rounded-full gradient-brand"
                style={{ animationDelay: `${i * 0.8}s` }}
                aria-hidden
              />
            </div>
            <div className="flex flex-col items-center gap-1 rounded-2xl border border-navy-100 px-5 py-4 text-center sm:flex-row sm:justify-center sm:gap-3">
              <span className="flex items-center gap-2.5">
                <span className={`h-2 w-2 shrink-0 rounded-full ${r.dot}`} />
                <span className="font-display text-base font-semibold text-navy-800">{r.name}</span>
              </span>
              <span className="text-sm text-navy-400">{r.note}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
