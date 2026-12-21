import { Link } from 'react-router-dom';
import Logo from './Logo';
import SocialLinks from './SocialLinks';
import { ArrowUpRight } from 'lucide-react';

type FooterLink = { label: string; to?: string; href?: string };

const columns: { title: string; links: FooterLink[] }[] = [
  {
    title: 'Solutions',
    links: [
      { label: 'Minchi Business', to: '/business' },
      { label: 'Minchi Apps', to: '/apps' },
      { label: 'Minchi AI', to: '/ai' },
      { label: 'Minchi APIs', to: '/apis' },
      { label: 'Minchi Pro', to: '/pro' },
    ],
  },
  {
    title: 'Discover',
    links: [
      { label: 'Who We Serve', to: '/serve' },
      { label: 'How It Works', to: '/how-it-works' },
    ],
  },
  {
    title: 'Company',
    links: [
      { label: 'About Us', to: '/about' },
      { label: 'Work With Us', to: '/work' },
      { label: 'Contact Us', to: '/contact' },
    ],
  },
  {
    title: 'Access',
    links: [
      { label: 'Privacy', to: '/privacy' },
      { label: 'Terms', to: '/terms' },
      { label: 'Log in', href: 'https://business.minchihq.com/login' },
      { label: 'Sign up', href: 'https://business.minchihq.com/signup' },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="bg-navy-800 text-white">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10 py-16 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-[1.3fr_1fr_0.8fr_1fr_0.8fr]">
          <div>
            <Logo variant="white" />
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-navy-200">
              A modern business management company powered by technology. We help businesses manage information and operations more effectively.
            </p>
            <p className="mt-6 font-display text-2xl font-semibold tracking-tightest">
              Business. <span className="gradient-brand-text">Refreshed.</span>
            </p>
            <SocialLinks className="mt-8" />
          </div>

          {columns.map((col) => (
            <div key={col.title}>
              <h4 className="text-xs font-semibold uppercase tracking-[0.18em] text-navy-300">{col.title}</h4>
              <ul className="mt-4 space-y-3">
                {col.links.map((l) => {
                  const inner = (
                    <>
                      {l.label}
                      <ArrowUpRight className="h-3.5 w-3.5 opacity-0 -translate-x-1 transition-all duration-300 group-hover:opacity-100 group-hover:translate-x-0" />
                    </>
                  );
                  const cls = 'group inline-flex items-center gap-1 text-sm text-navy-100 transition-colors hover:text-white';
                  return (
                    <li key={l.label}>
                      {l.href ? (
                        <a href={l.href} className={cls}>{inner}</a>
                      ) : (
                        <Link to={l.to ?? '/'} className={cls}>{inner}</Link>
                      )}
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-14 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <p className="text-xs text-navy-300">
  © {new Date().getFullYear()}-{new Date().getFullYear() + 1} Minchi. All rights reserved.
</p>
          <div className="flex items-center gap-2 text-xs text-navy-300">
            <span className="inline-block h-1.5 w-1.5 rounded-full gradient-brand animate-pulse-soft" />
            <span>Business. Refreshed.</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
