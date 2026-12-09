import { Link } from 'react-router-dom';
import about from '../content/pages/about.json';
import PageHero from '../components/PageHero';
import Heading from '../components/Heading';
import Img from '../components/Img';
import Mark from '../components/Mark';
import { useSpotlight } from '../lib/spotlight';

export default function About() {
  const spot = useSpotlight<HTMLElement>();
  return (
    <>
      <PageHero eyebrow={about.hero.eyebrow} title={about.hero.title} text={about.hero.text} image={about.hero.image} imageAlt={about.hero.imageAlt} />

      <section className="on-ivory bg-ivory py-24 md:py-32">
        <div className="wrap grid gap-16 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <Heading eyebrow={about.story.eyebrow} heading={about.story.heading} />
            <div className="mt-8 space-y-6 text-lg leading-relaxed text-cocoa">
              {about.story.text.map((t, i) => <p key={i} data-reveal data-reveal-delay={String(i)} className={i === 0 ? 'first-letter:float-left first-letter:mr-3 first-letter:font-display first-letter:text-7xl first-letter:leading-[0.8] first-letter:text-gold-deep' : ''}>{t}</p>)}
            </div>
          </div>
          <div className="lg:col-span-5">
            <div className="zoom-img sticky top-28 overflow-hidden rounded-t-full rounded-b-[2rem] shadow-[0_40px_80px_-40px_rgba(43,36,34,.7)]" data-reveal>
              <Img src={about.story.image} alt={about.story.imageAlt} width={800} ratio={1.3} sizes="(min-width:1024px) 34vw, 90vw" className="aspect-[10/13] w-full object-cover" />
            </div>
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-night-2 py-24 text-cream md:py-28">
        <div className="halo halo-pulse -left-20 top-0 h-[30rem] w-[30rem]" aria-hidden="true" />
        <div className="wrap relative grid items-center gap-12 lg:grid-cols-12">
          <div className="flex justify-center lg:col-span-4" data-reveal>
            <Mark className="h-44 w-44 drop-shadow-[0_0_50px_rgba(247,215,126,.55)] md:h-56 md:w-56" id="ab" />
          </div>
          <div className="lg:col-span-8">
            <Heading dark eyebrow={about.name.eyebrow} heading={about.name.heading} text={about.name.text} />
          </div>
        </div>
      </section>

      <section ref={spot} className="spotlight bg-night py-24 text-cream md:py-32">
        <div className="wrap grid gap-6 md:grid-cols-2">
          {[{ k: 'Our Mission', v: about.mission }, { k: 'What We Hope to See', v: about.hope }].map((b, i) => (
            <div key={b.k} className="card-night relative overflow-hidden p-9 md:p-12" data-reveal data-reveal-delay={String(i)}>
              <p className="eyebrow text-gold">{b.k}</p>
              <p className="mt-6 font-display text-[clamp(1.5rem,2.6vw,2.1rem)] leading-snug text-cream">{b.v}</p>
            </div>
          ))}
        </div>
        <div className="wrap mt-20">
          <Heading dark eyebrow="Our Values" heading="What we stand on. What we stand for." />
          <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {about.values.map((v, i) => (
              <li key={v.name} className="group rounded-[1.75rem] border border-night-line bg-night-2 p-8 transition-all duration-500 hover:-translate-y-1 hover:border-gold/60 hover:shadow-[0_0_50px_-16px_#E4B43F]" data-reveal data-reveal-delay={String(i)}>
                <span className="flex h-14 w-14 items-center justify-center rounded-full border border-gold/50 text-2xl text-gold-bright"><i className={v.icon || 'ri-team-line'} aria-hidden="true" /></span>
                <h3 className="mt-7 font-display text-3xl text-cream">{v.name}</h3>
                <p className="mt-2 font-semibold text-gold">{v.short}</p>
                <p className="mt-4 leading-relaxed text-mist">{v.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="on-ivory bg-ivory py-24 md:py-32">
        <div className="wrap">
          <Heading eyebrow={about.how.eyebrow} heading={about.how.heading} />
          <ol className="mt-14 grid gap-x-12 gap-y-2 md:grid-cols-2">
            {about.how.items.map((x, i) => (
              <li key={x.t} className="flex gap-6 border-t border-ivory-line py-8" data-reveal data-reveal-delay={String(i % 2)}>
                <span className="font-display text-4xl text-gold-deep">{String(i + 1).padStart(2, '0')}</span>
                <span>
                  <span className="block font-display text-2xl text-night">{x.t}</span>
                  <span className="mt-2 block text-lg leading-relaxed text-cocoa">{x.d}</span>
                </span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <CtaBand heading={about.cta.heading} text={about.cta.text} primary={about.cta.primary} secondary={about.cta.secondary} />
    </>
  );
}

export function CtaBand({ heading, text, primary, secondary }: { heading: string; text: string; primary: { label: string; to: string }; secondary?: { label: string; to: string } }) {
  return (
    <section className="relative overflow-hidden bg-night py-24 text-center text-cream md:py-28">
      <div className="halo halo-pulse left-1/2 top-1/2 h-[34rem] w-[34rem] -translate-x-1/2 -translate-y-1/2" aria-hidden="true" />
      <div className="wrap relative">
        <h2 className="mx-auto max-w-3xl text-[clamp(2.3rem,5vw,4rem)]" data-reveal><span className="gold-text">{heading}</span></h2>
        <p className="mx-auto mt-6 max-w-xl text-lg text-mist" data-reveal>{text}</p>
        <div className="mt-10 flex flex-wrap justify-center gap-4" data-reveal>
          <Link to={primary.to} className="btn-gold">{primary.label} <i className="ri-arrow-right-line" aria-hidden="true" /></Link>
          {secondary && <Link to={secondary.to} className="btn-ghost">{secondary.label}</Link>}
        </div>
      </div>
    </section>
  );
}
