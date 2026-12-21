import { useEffect } from 'react';
import { Crown, Compass, Cpu, TrendingUp, X, Linkedin, Twitter, Mail } from 'lucide-react';

export interface LeaderSocials {
  linkedin?: string;
  twitter?: string;
  email?: string;
}

export interface Leader {
  name: string;
  role: string;
  icon: string;
  fullBio: string;
  socials: LeaderSocials;
}

function LeaderBadge({ icon, dark }: { icon: string; dark?: boolean }) {
  const base = `flex h-20 w-20 shrink-0 items-center justify-center rounded-2xl ${dark ? 'bg-white/10' : 'bg-navy-50'}`;
  const color = dark ? 'text-brand-orange' : 'text-navy-800';
  const cls = `h-8 w-8 ${color}`;
  return (
    <div className={base}>
      {icon === 'crown' && <Crown className={cls} />}
      {icon === 'compass' && <Compass className={cls} />}
      {icon === 'cpu' && <Cpu className={cls} />}
      {icon === 'trending' && <TrendingUp className={cls} />}
    </div>
  );
}

export default function LeaderModal({ leader, onClose }: { leader: Leader; onClose: () => void }) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label={`${leader.name} profile`}
      onClick={onClose}
    >
      <div className="absolute inset-0 bg-navy-900/60 backdrop-blur-sm" aria-hidden />
      <div
        className="relative w-full max-w-lg overflow-hidden rounded-3xl bg-white shadow-[0_40px_100px_-20px_rgba(21,22,42,0.5)]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative overflow-hidden bg-navy-800 p-8">
          <div className="absolute inset-0 grid-bg-navy opacity-40" aria-hidden />
          <button
            onClick={onClose}
            aria-label="Close profile"
            className="absolute top-5 right-5 z-10 inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-white transition-colors duration-300 hover:bg-white/20"
          >
            <X className="h-4 w-4" />
          </button>
          <div className="relative flex items-center gap-5">
            <LeaderBadge icon={leader.icon} dark />
            <div>
              <h3 className="font-display text-2xl font-semibold text-white">{leader.name}</h3>
              <p className="mt-1 text-sm font-semibold text-brand-orange">{leader.role}</p>
            </div>
          </div>
        </div>

        <div className="p-8">
          <p className="text-sm leading-relaxed text-navy-600">{leader.fullBio}</p>

          <div className="mt-6 flex items-center gap-2.5">
            {leader.socials.linkedin && (
              <a
                href={leader.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${leader.name} on LinkedIn`}
                title="LinkedIn"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-navy-100 text-navy-500 transition-all duration-300 hover:-translate-y-0.5 hover:border-navy-800 hover:bg-navy-800 hover:text-white"
              >
                <Linkedin className="h-4 w-4" />
              </a>
            )}
            {leader.socials.twitter && (
              <a
                href={leader.socials.twitter}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${leader.name} on X (Twitter)`}
                title="X (Twitter)"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-navy-100 text-navy-500 transition-all duration-300 hover:-translate-y-0.5 hover:border-navy-800 hover:bg-navy-800 hover:text-white"
              >
                <Twitter className="h-4 w-4" />
              </a>
            )}
            {leader.socials.email && (
              <a
                href={`mailto:${leader.socials.email}`}
                aria-label={`Email ${leader.name}`}
                title="Email"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-navy-100 text-navy-500 transition-all duration-300 hover:-translate-y-0.5 hover:border-navy-800 hover:bg-navy-800 hover:text-white"
              >
                <Mail className="h-4 w-4" />
              </a>
            )}
            {!leader.socials.linkedin && !leader.socials.twitter && !leader.socials.email && (
              <p className="text-xs text-navy-400">Social profiles coming soon.</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
