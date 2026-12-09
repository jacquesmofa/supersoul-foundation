import { Link } from 'react-router-dom';
import page from '../content/pages/programs.json';
import PageHero from '../components/PageHero';
import Img from '../components/Img';
import { programs } from '../lib/programs';
import { CtaBand } from './About';

export default function Programs() {
  return (
    <>
      <PageHero eyebrow={page.hero.eyebrow} title={page.hero.title} text={page.hero.text} />
      <section className="on-ivory bg-ivory py-20 md:py-28">
        <div className="wrap space-y-20 md:space-y-28">
          {programs.map((p, i) => (
            <article key={p.slug} className="grid items-center gap-10 lg:grid-cols-12 lg:gap-16">
              <Link to={`/programs/${p.slug}`} tabIndex={-1} aria-hidden="true" className={`zoom-img group relative block overflow-hidden rounded-[2rem] shadow-[0_40px_80px_-40px_rgba(43,36,34,.7)] lg:col-span-6 ${i % 2 ? 'lg:order-2' : ''}`} data-reveal>
                <Img src={p.image} alt="" width={1000} ratio={0.75} sizes="(min-width:1024px) 45vw, 100vw" className="aspect-[4/3] w-full object-cover" />
                <span className="absolute left-6 top-6 flex h-16 w-16 items-center justify-center rounded-full bg-night font-display text-xl text-gold-bright shadow-[0_0_30px_-4px_#E4B43F]">{p.number}</span>
              </Link>
              <div className={`lg:col-span-6 ${i % 2 ? 'lg:order-1' : ''}`} data-reveal data-reveal-delay="1">
                <p className="eyebrow text-gold-deep">{p.number} / {p.tag}</p>
                <h2 className="mt-4 text-[clamp(2rem,4vw,3.2rem)] text-night">{p.name}</h2>
                <p className="mt-5 font-display text-xl leading-snug text-night/90">{p.lead}</p>
                <p className="mt-4 text-lg leading-relaxed text-cocoa">{p.short}</p>
                <Link to={`/programs/${p.slug}`} className="btn-ink mt-8">Explore {p.name} <i className="ri-arrow-right-line" aria-hidden="true" /></Link>
              </div>
            </article>
          ))}
        </div>
      </section>
      <CtaBand heading={page.cta.heading} text={page.cta.text} primary={{ label: 'Get involved', to: '/get-involved' }} secondary={{ label: 'Support a program', to: '/donate' }} />
    </>
  );
}
