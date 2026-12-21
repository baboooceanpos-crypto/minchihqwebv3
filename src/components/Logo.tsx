interface LogoProps {
  className?: string;
  showWordmark?: boolean;
  variant?: 'navy' | 'white';
}

export default function Logo({ className = '', showWordmark = true, variant = 'navy' }: LogoProps) {
  const text = variant === 'white' ? 'text-white' : 'text-navy-800';

  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <img
        src="/Minchi_Logo.png"
        alt=""
        width="32"
        height="32"
        className="h-8 w-8 shrink-0 object-contain"
        aria-hidden="true"
      />
      {showWordmark && (
        <span className={`inline-flex items-baseline gap-2.5 ${text}`}>
          <span className="font-display text-xl font-bold tracking-tightest">
            Minchi HQ
          </span>
          <span className="hidden md:inline text-[11px] font-medium tracking-wide text-navy-400 whitespace-nowrap">
            | <span className={variant === 'white' ? 'text-navy-300' : 'text-navy-400'}>A Keenfor Company</span>
          </span>
        </span>
      )}
    </span>
  );
}
