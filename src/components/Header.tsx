import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import nav from '../content/layout/nav.json';
import site from '../content/site.json';
import Mark from './Mark';

export function Brand({ small = false }: { small?: boolean }) {
  return (
    <span className="flex items-center gap-3">
      <Mark className={small ? 'h-10 w-10' : 'h-11 w-11'} />
      <span className="leading-none">
        <span className="block font-display text-[1.35rem] tracking-wide text-cream">{site.short}</span>
        <span className="mt-1 block text-[0.6rem] font-semibold uppercase tracking-[0.42em] text-gold">{site.subline}</span>
      </span>
    </span>
  );
}

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [progress, setProgress] = useState(0);
  const { pathname } = useLocation();
  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    const on = () => {
      setScrolled(window.scrollY > 16);
      const h = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(h > 0 ? Math.min(1, window.scrollY / h) : 0);
    };
    on();
    window.addEventListener('scroll', on, { passive: true });
    window.addEventListener('resize', on);
    return () => {
      window.removeEventListener('scroll', on);
      window.removeEventListener('resize', on);
    };
  }, [pathname]);
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [open]);

  const solid = scrolled || open;
  return (
    <>
      <header className={`fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow] duration-500 ${solid ? 'bg-night shadow-[0_10px_30px_-18px_rgba(0,0,0,.7)]' : 'bg-transparent'}`}>
        <div className="wrap flex h-20 items-center justify-between gap-4">
          <Link to="/" aria-label={`${site.name}, home`}>
            <Brand />
          </Link>
          <nav aria-label="Main" className="hidden items-center gap-6 xl:gap-8 lg:flex">
            {nav.items.map((i) => (
              <NavLink key={i.to} to={i.to} end={i.to !== '/programs'} className="group relative py-2 text-[0.95rem] font-medium text-cream/85 transition-colors hover:text-gold-bright aria-[current=page]:text-gold-bright">
                {i.label}
                <span className="absolute inset-x-0 -bottom-0.5 mx-auto h-px w-0 bg-gold shadow-[0_0_8px_#F7D77E] transition-all duration-300 group-hover:w-full group-aria-[current=page]:w-full" />
              </NavLink>
            ))}
            <Link to={nav.cta.to} className="btn-gold !px-6 !py-3 text-sm">{nav.cta.label}</Link>
          </nav>
          <button
            type="button"
            className="flex h-12 w-12 items-center justify-center rounded-full border border-gold/50 text-2xl text-gold-bright lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen((v) => !v)}
          >
            <i className={open ? 'ri-close-line' : 'ri-menu-4-line'} aria-hidden="true" />
          </button>
        </div>
        <div className="progress absolute bottom-0 left-0 h-[2px] w-full bg-gradient-to-r from-gold via-gold-bright to-gold shadow-[0_0_10px_#F7D77E]" style={{ transform: `scaleX(${progress})` }} aria-hidden="true" />
      </header>
      <div id="mobile-menu" hidden={!open} className="fixed inset-x-0 bottom-0 top-20 z-40 overflow-y-auto bg-night lg:hidden">
        <div className="halo -right-24 top-10 h-80 w-80" aria-hidden="true" />
        <nav aria-label="Mobile" className="wrap relative flex flex-col py-6">
          {[{ label: 'Home', to: '/' }, ...nav.items].map((i, n) => (
            <NavLink key={i.to} to={i.to} end className="flex items-baseline gap-4 border-b border-night-line py-4 font-display text-[1.9rem] text-cream aria-[current=page]:text-gold-bright">
              <span className="font-sans text-xs text-gold">{String(n + 1).padStart(2, '0')}</span>
              {i.label}
            </NavLink>
          ))}
          <Link to={nav.cta.to} className="btn-gold mt-8">{nav.cta.label}</Link>
        </nav>
      </div>
    </>
  );
}
