import { Link, useParams } from 'react-router-dom';
import PageHero from '../components/PageHero';
import Img from '../components/Img';
import HelpLines from '../components/HelpLines';
import Heading from '../components/Heading';
import NotFound from './NotFound';
import { programBySlug, programs } from '../lib/programs';
import { contact, mailHref } from '../lib/contact';
import { CtaBand } from './About';

export default function Program() {
  const { slug } = useParams();
  const p = programBySlug(slug);
  if (!p) return <NotFound />;
  const i = programs.indexOf(p);
  const next = programs[(i + 1) % programs.length];
  const prev = programs[(i - 1 + programs.length) % programs.length];
  return (
    <>
      <PageHero eyebrow={`${p.number} / ${p.tag}`} title={p.name} text={p.lead} image={p.image} imageAlt={p.imageAlt} />

      <section className="on-ivory bg-ivory py-24 md:py-28">
        <div className="wrap grid gap-16 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="eyebrow text-gold-deep" data-reveal>Why it matters</p>
            <div className="mt-8 space-y-6 text-lg leading-relaxed text-cocoa">
              {p.story.map((t, k) => <p key={k} data-reveal className={k === 0 ? 'font-display text-[1.6rem] leading-snug text-night' : ''}>{t}</p>)}
            </div>
          </div>
          <aside className="lg:col-span-5">
            <div className="sticky top-28 rounded-[2rem] bg-night p-9 text-cream shadow-[0_40px_80px_-40px_rgba(43,36,34,.8)]" data-reveal>
              <span className="flex h-14 w-14 items-center justify-center rounded-full bg-gold text-2xl text-night shadow-[0_0_30px_-4px_#F7D77E]"><i className={p.icon} aria-hidden="true" /></span>
              <h2 className="mt-6 font-display text-2xl">How you can help</h2>
              <ul className="mt-5 space-y-3">
                {p.help.map((h) => (
                  <li key={h} className="flex gap-3 text-mist"><i className="ri-sparkling-2-fill mt-1 text-gold" aria-hidden="true" />{h}</li>
                ))}
              </ul>
              <div className="mt-8 flex flex-col gap-3">
                <Link to="/get-involved" className="btn-gold">Get involved</Link>
                {contact.email && <a href={`${mailHref(contact.email)}?subject=${encodeURIComponent(p.name)}`} className="btn-ghost">Email us about {p.name}</a>}
              </div>
            </div>
          </aside>
        </div>
      </section>

      <section className="bg-night py-24 text-cream md:py-28">
        <div className="wrap">
          <Heading dark eyebrow="What it looks like" heading={`${p.tag} in action.`} />
          <ul className="mt-12 grid gap-5 sm:grid-cols-2">
            {p.points.map((x, k) => (
              <li key={x.t} className="card-night p-8 transition-colors duration-500 hover:border-gold/60" data-reveal data-reveal-delay={String(k % 2)}>
                <span className="font-display text-gold">{String(k + 1).padStart(2, '0')}</span>
                <h3 className="mt-4 font-display text-2xl text-cream">{x.t}</h3>
                <p className="mt-3 leading-relaxed text-mist">{x.d}</p>
              </li>
            ))}
          </ul>
          {p.gallery.length > 0 && (
            <div className={`mt-14 grid gap-4 ${p.gallery.length > 2 ? 'md:grid-cols-3' : 'md:grid-cols-2'}`}>
              {p.gallery.map((g, k) => (
                <div key={g.src} className="zoom-img overflow-hidden rounded-[1.75rem]" data-reveal data-reveal-delay={String(k)}>
                  <Img src={g.src} alt={g.alt} width={800} ratio={0.8} sizes="(min-width:768px) 33vw, 100vw" className="aspect-[5/4] w-full object-cover" />
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {p.safety && (
        <section className="on-ivory bg-ivory-2 py-20">
          <div className="wrap" data-reveal><HelpLines /></div>
        </section>
      )}

      <nav aria-label="More programs" className="on-ivory border-t border-ivory-line bg-ivory">
        <div className="wrap grid sm:grid-cols-2">
          {[{ x: prev, label: 'Previous program', icon: 'ri-arrow-left-line' }, { x: next, label: 'Next program', icon: 'ri-arrow-right-line' }].map(({ x, label, icon }, k) => (
            <Link key={label} to={`/programs/${x.slug}`} className={`group flex items-center gap-5 py-10 ${k ? 'justify-end text-right sm:border-l sm:border-ivory-line sm:pl-10' : 'pr-10'}`}>
              {!k && <i className={`${icon} text-2xl text-gold-deep transition-transform group-hover:-translate-x-1`} aria-hidden="true" />}
              <span>
                <span className="block text-xs font-semibold uppercase tracking-[0.24em] text-gold-deep">{label}</span>
                <span className="mt-1 block font-display text-2xl text-night">{x.name}</span>
              </span>
              {k ? <i className={`${icon} text-2xl text-gold-deep transition-transform group-hover:translate-x-1`} aria-hidden="true" /> : null}
            </Link>
          ))}
        </div>
      </nav>

      <CtaBand heading="Stand with us." text={`Volunteer, partner or give to help ${p.name} reach further.`} primary={{ label: 'Get involved', to: '/get-involved' }} secondary={{ label: 'Support our work', to: '/donate' }} />
    </>
  );
}
