import { useState } from 'react';
import { Link } from 'react-router-dom';
import { programs } from '../lib/programs';
import Img from './Img';

/** Home: the six programs as an index you can browse. The photo changes as you move through the list. */
export default function ProgramExplorer() {
  const [active, setActive] = useState(0);
  const p = programs[active];
  return (
    <div className="mt-14 grid gap-10 lg:grid-cols-12 lg:gap-14">
      <ol className="lg:col-span-6">
        {programs.map((x, i) => (
          <li key={x.slug} data-reveal data-reveal-delay={String(Math.min(i, 5))}>
            <Link
              to={`/programs/${x.slug}`}
              onMouseEnter={() => setActive(i)}
              onFocus={() => setActive(i)}
              className={`group relative flex items-center gap-5 border-b border-ivory-line py-6 transition-colors md:gap-7 ${active === i ? 'text-night' : 'text-night/60'}`}
            >
              <span className={`font-display text-lg transition-colors ${active === i ? 'text-gold-deep' : 'text-cocoa/70'}`}>{x.number}</span>
              <span className="flex-1">
                <span className="block text-xs font-semibold uppercase tracking-[0.24em] text-gold-deep">{x.tag}</span>
                <span className="mt-1 block font-display text-[clamp(1.5rem,2.6vw,2.15rem)] leading-tight">{x.name}</span>
                <span className={`grid transition-all duration-500 lg:hidden ${active === i ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}>
                  <span className="overflow-hidden">
                    <span className="mt-3 block text-cocoa">{x.short}</span>
                    <span className="mt-4 block overflow-hidden rounded-2xl"><Img src={x.image} alt="" width={700} ratio={0.6} sizes="90vw" className="aspect-[5/3] w-full object-cover" /></span>
                  </span>
                </span>
              </span>
              <span className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-full border text-xl transition-all duration-300 ${active === i ? 'border-gold bg-gold text-night shadow-[0_0_24px_-4px_#E4B43F]' : 'border-ivory-line text-cocoa'}`}>
                <i className="ri-arrow-right-up-line" aria-hidden="true" />
              </span>
              <span className={`absolute bottom-[-1px] left-0 h-[2px] bg-gold shadow-[0_0_10px_#F7D77E] transition-all duration-700 ${active === i ? 'w-full' : 'w-0'}`} aria-hidden="true" />
            </Link>
          </li>
        ))}
      </ol>
      <div className="hidden lg:col-span-6 lg:block">
        <div className="sticky top-28">
          <div className="relative overflow-hidden rounded-[2rem] bg-night shadow-[0_40px_80px_-40px_rgba(43,36,34,.8)]">
            {programs.map((x, i) => (
              <div key={x.slug} className={`absolute inset-0 transition-all duration-700 ${active === i ? 'scale-100 opacity-100' : 'scale-105 opacity-0'}`} aria-hidden={active !== i}>
                <Img src={x.image} alt={active === i ? x.imageAlt : ''} width={900} ratio={1.15} sizes="40vw" className="h-full w-full object-cover" />
              </div>
            ))}
            <div className="aspect-[1/1.15]" />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-night via-night/80 to-transparent p-8 pt-28 text-cream">
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-gold">{p.number} / {p.tag}</p>
              <p className="mt-3 text-lg leading-relaxed text-cream/90">{p.short}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
