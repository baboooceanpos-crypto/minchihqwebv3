import { Link } from 'react-router-dom';
import { ArrowRight, Compass } from 'lucide-react';
import Reveal from '../components/Reveal';
import Seo from '../components/Seo';

export default function NotFound() {
  return (
    <>
      <Seo
        title="Page Not Found | Minchi"
        description="The page you are looking for doesn't exist or has moved."
        path="/404"
        robots="noindex, nofollow"
      />
      <section className="relative flex min-h-[70vh] items-center overflow-hidden pt-32 lg:pt-44 pb-24">
      <div className="absolute inset-0 grid-bg opacity-50" aria-hidden />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[400px] w-[400px] rounded-full opacity-[0.05] blur-3xl gradient-brand" aria-hidden />
      <div className="relative mx-auto max-w-2xl px-5 sm:px-8 lg:px-10 text-center">
        <Reveal>
          <span className="inline-flex h-16 w-16 items-center justify-center rounded-3xl bg-navy-50">
            <Compass className="h-8 w-8 text-brand-orange" />
          </span>
        </Reveal>
        <Reveal delay={1}>
          <p className="mt-8 font-display text-7xl lg:text-8xl font-bold tracking-tightest gradient-brand-text">404</p>
        </Reveal>
        <Reveal delay={2}>
          <h1 className="mt-4 font-display text-3xl lg:text-4xl font-bold tracking-tightest text-navy-800">
            This page isn't part of the journey.
          </h1>
        </Reveal>
        <Reveal delay={3}>
          <p className="mt-4 text-lg text-navy-500 leading-relaxed">
            The page you're looking for doesn't exist or has moved. Let's get you back on track.
          </p>
        </Reveal>
        <Reveal delay={4}>
          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              to="/"
              className="group inline-flex items-center gap-2 rounded-full bg-navy-800 px-7 py-4 text-sm font-semibold text-white transition-all duration-300 hover:bg-navy-700 hover:gap-3"
            >
              Back to home
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
            </Link>
            <Link
              to="/contact"
              className="group inline-flex items-center gap-2 rounded-full border border-navy-100 bg-white px-7 py-4 text-sm font-semibold text-navy-800 transition-all duration-300 hover:border-navy-200 hover:gap-3"
            >
              Contact us
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
    </>
  );
}
