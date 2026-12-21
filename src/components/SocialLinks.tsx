import { Facebook, Instagram, Linkedin, Youtube } from 'lucide-react';

export const WHATSAPP_NUMBER = '+94777640246';
export const WHATSAPP_DISPLAY = '+94 777 640 246';

export function whatsappLink(message: string) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

function TikTokIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z" />
    </svg>
  );
}

const socials = [
  { label: 'Facebook', href: 'https://facebook.com/minchihq', Icon: Facebook },
  { label: 'Instagram', href: 'https://instagram.com/minchihq', Icon: Instagram },
  { label: 'LinkedIn', href: 'https://linkedin.com/company/minchihq', Icon: Linkedin },
  { label: 'TikTok', href: 'https://tiktok.com/@minchihqlk', Icon: TikTokIcon },
  { label: 'YouTube', href: 'https://youtube.com/@minchihq', Icon: Youtube },
];

export default function SocialLinks({
  className = '',
  size = 'md',
}: {
  className?: string;
  size?: 'md' | 'lg';
}) {
  const box = size === 'lg' ? 'h-11 w-11' : 'h-9 w-9';
  const icon = size === 'lg' ? 'h-[18px] w-[18px]' : 'h-4 w-4';

  return (
    <div className={`flex items-center gap-2.5 ${className}`}>
      {socials.map(({ label, href, Icon }) => (
        <a
          key={label}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={label}
          title={label}
          className={`group inline-flex ${box} items-center justify-center rounded-full border border-white/15 text-navy-200 transition-all duration-300 hover:-translate-y-0.5 hover:border-white/40 hover:bg-white hover:text-navy-800 hover:shadow-[0_8px_24px_-8px_rgba(0,0,0,0.45)]`}
        >
          <Icon className={`${icon} transition-transform duration-300 group-hover:scale-110`} />
        </a>
      ))}
    </div>
  );
}
