import { Link } from 'react-router-dom';
import home from '../content/pages/home.json';
import about from '../content/pages/about.json';
import site from '../content/site.json';
import Pendants from '../components/Pendants';
import Heading from '../components/Heading';
import Img from '../components/Img';
import ProgramExplorer from '../components/ProgramExplorer';
import Mark from '../components/Mark';
import { contact, mailHref } from '../lib/contact';
import { programBySlug } from '../lib/programs';
import { useSpotlight } from '../lib/spotlight';

export default function Home() {
  const h = home.hero;
  const spot = useSpotlight<HTMLElement>();
  const walk = programBySlug('walk-it-off-sis');
  return (
    <>
      {/* ── Hero: words on the left, photos swinging from a golden rail on the right ── */}
      <section className="grain relative overflow-hidden bg-night pt-20 text-cream">
        <div className="halo halo-pulse right-[-10rem] top-[-6rem] h-[44rem] w-[44rem]" aria-hidden="true" />
        <div className="halo left-[-14rem] bottom-[-14rem] h-[30rem] w-[30rem] opacity-70" aria-hidden="true" />
        <div className="wrap relative grid items-start gap-6 pb-16 pt-10 lg:grid-cols-12 lg:gap-10 lg:pb-24 lg:pt-16">
          <div className="lg:col-span-6 lg:pt-16">
            <p className="eyebrow rise text-gold">{h.eyebrow}</p>
            <h1 className="mt-7 text-[clamp(3rem,8vw,6.4rem)] leading-[1.02]">
              <span className="rise rise-2 block text-cream">{h.line1}</span>
              <span className="rise rise-3 block gold-text">{h.line2}</span>
            </h1>
            <p className="rise rise-4 mt-8 max-w-xl text-lg leading-relaxed text-mist md:text-xl">{h.text}</p>
            <div className="rise rise-5 mt-10 flex flex-wrap gap-4">
              <Link to={h.primary.to} className="btn-gold">{h.primary.label} <i className="ri-arrow-right-line" aria-hidden="true" /></Link>
              <Link to={h.secondary.to} className="btn-ghost">{h.secondary.label}</Link>
            </div>
            <dl className="rise rise-5 mt-12 flex flex-wrap gap-x-10 gap-y-4 text-sm">
              <div><dt className="text-gold">Founded</dt><dd className="mt-1 font-display text-2xl text-cream">{site.founded}</dd></div>
              <div><dt className="text-gold">Based in</dt><dd className="mt-1 font-display text-2xl text-cream">Toronto</dd></div>
              <div><dt className="text-gold">Programs</dt><dd className="mt-1 font-display text-2xl text-cream">Six</dd></div>
            </dl>
          </div>
          <div className="lg:col-span-6">
            <Pendants photos={h.photos} />
          </div>
        </div>
      </section>

      {/* ── Values ribbon ── */}
      <div className="relative overflow-hidden border-y border-gold/30 bg-night-2 py-5" aria-label="Our values">
        <div className="marquee" aria-hidden="true">
          {[0, 1].map((k) => (
            <div key={k} className="flex shrink-0 items-center">
              {home.ribbon.map((w) => (
                <span key={w + k} className="flex items-center gap-8 px-8 font-display text-2xl text-cream md:text-3xl">
                  {w} <span className="text-gold">✦</span>
                </span>
              ))}
            </div>
          ))}
        </div>
        <p className="sr-only">{home.ribbon.join(', ')}</p>
      </div>

      {/* ── Who we are: editorial, offset photos, founding medallion ── */}
      <section className="on-ivory relative overflow-hidden bg-ivory py-24 md:py-32">
        <div className="wrap grid items-center gap-16 lg:grid-cols-12">
          <div className="relative order-2 lg:order-1 lg:col-span-6">
            <div className="relative mx-auto max-w-lg">
              <div className="zoom-img overflow-hidden rounded-[2rem] shadow-[0_40px_80px_-40px_rgba(43,36,34,.7)]" data-reveal>
                <Img src={home.who.imageA} alt={home.who.imageAltA} width={900} ratio={1.2} sizes="(min-width:1024px) 40vw, 90vw" className="aspect-[5/6] w-full object-cover" />
              </div>
              <div className="zoom-img absolute -bottom-12 -right-4 w-[46%] overflow-hidden rounded-[1.5rem] border-[6px] border-ivory shadow-[0_30px_60px_-30px_rgba(43,36,34,.8)] md:-right-12" data-reveal data-reveal-delay="2">
                <Img src={home.who.imageB} alt={home.who.imageAltB} width={500} ratio={1.25} sizes="20vw" className="aspect-[4/5] w-full object-cover" />
              </div>
              <div className="absolute -left-4 -top-8 flex h-32 w-32 flex-col items-center justify-center rounded-full bg-night text-center shadow-[0_0_50px_-6px_rgba(228,180,63,.7)] md:-left-10" data-reveal data-reveal-delay="3">
                <span className="text-[0.6rem] font-semibold uppercase tracking-[0.3em] text-gold">Est.</span>
                <span className="font-display text-3xl text-gold-bright">{site.founded}</span>
                <span className="text-[0.6rem] font-semibold uppercase tracking-[0.3em] text-gold">Toronto</span>
              </div>
            </div>
          </div>
          <div className="order-1 lg:order-2 lg:col-span-6">
            <Heading eyebrow={home.who.eyebrow} heading={home.who.heading} />
            {home.who.text.map((t, i) => (
              <p key={i} className="mt-6 text-lg leading-relaxed text-cocoa" data-reveal data-reveal-delay={String(i + 1)}>{t}</p>
            ))}
            <Link to={home.who.link.to} className="link-gold mt-8 inline-flex items-center gap-2" data-reveal>{home.who.link.label} <i className="ri-arrow-right-line" aria-hidden="true" /></Link>
          </div>
        </div>
      </section>

      {/* ── Mission + values, under a light that follows the pointer ── */}
      <section ref={spot} className="spotlight relative overflow-hidden bg-night py-24 text-cream md:py-32">
        <div className="wrap relative">
          <p className="eyebrow text-gold" data-reveal>{home.mission.eyebrow}</p>
          <blockquote className="mt-8 max-w-5xl font-display text-[clamp(1.8rem,3.8vw,3.1rem)] leading-[1.22] text-cream" data-reveal>
            <span className="gold-text">“</span>{home.mission.text}<span className="gold-text">”</span>
          </blockquote>
          <ul className="mt-16 grid gap-px overflow-hidden rounded-[1.75rem] border border-night-line bg-night-line sm:grid-cols-2 lg:grid-cols-4">
            {about.values.map((v, i) => (
              <li key={v.name} className="group bg-night-2 p-8 transition-colors duration-500 hover:bg-night-3" data-reveal data-reveal-delay={String(i)}>
                <span className="font-display text-sm text-gold">0{i + 1}</span>
                <h3 className="mt-6 font-display text-3xl text-cream transition-colors group-hover:text-gold-bright">{v.name}</h3>
                <p className="mt-3 text-mist">{v.short}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ── Programs: browse the six ── */}
      <section className="on-ivory bg-ivory py-24 md:py-32">
        <div className="wrap">
          <div className="flex flex-wrap items-end justify-between gap-8">
            <Heading eyebrow={home.programs.eyebrow} heading={home.programs.heading} text={home.programs.text} />
            <Link to="/programs" className="btn-line" data-reveal>All programs <i className="ri-arrow-right-line" aria-hidden="true" /></Link>
          </div>
          <ProgramExplorer />
        </div>
      </section>

      {/* ── Walk It Off Sis!: campaign poster ── */}
      {walk && (
        <section className="relative overflow-hidden bg-night-2 py-24 text-cream md:py-32">
          <div className="halo halo-pulse left-1/2 top-1/2 h-[40rem] w-[40rem] -translate-x-1/2 -translate-y-1/2 opacity-70" aria-hidden="true" />
          <div className="wrap relative grid items-center gap-14 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="eyebrow text-gold" data-reveal>{home.walk.eyebrow}</p>
              <h2 className="mt-6 text-[clamp(3rem,7vw,5.6rem)] leading-[0.95] text-cream" data-reveal>
                {home.walk.heading}
                <span className="block font-script text-[1.25em] leading-[1.1] gold-text">{home.walk.script}</span>
              </h2>
              <p className="mt-6 max-w-md text-lg leading-relaxed text-mist" data-reveal>{home.walk.text}</p>
              <Link to={home.walk.cta.to} className="btn-gold mt-9" data-reveal>{home.walk.cta.label} <i className="ri-walk-line" aria-hidden="true" /></Link>
            </div>
            <div className="relative grid grid-cols-6 gap-4 lg:col-span-7">
              <div className="relative col-span-4" data-reveal>
                <div className="zoom-img overflow-hidden rounded-[2rem]">
                  <Img src={walk.image} alt={walk.imageAlt} width={900} ratio={1.3} sizes="(min-width:1024px) 38vw, 66vw" className="aspect-[10/13] w-full object-cover" />
                </div>
                <span className="absolute -bottom-5 left-5 rounded-full bg-gold px-5 py-3 text-sm font-semibold text-night shadow-[0_0_40px_-6px_#F7D77E] md:left-8 md:px-6 md:text-base">No sister walks alone</span>
              </div>
              <div className="col-span-2 flex flex-col gap-4 pt-16">
                {walk.gallery.slice(0, 2).map((g, i) => (
                  <div key={g.src} className="zoom-img overflow-hidden rounded-[1.5rem]" data-reveal data-reveal-delay={String(i + 1)}>
                    <Img src={g.src} alt={g.alt} width={420} ratio={1.3} sizes="18vw" className="aspect-[10/13] w-full object-cover" />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* ── Commitment: a trail of glowing steps ── */}
      <section className="on-ivory bg-ivory-2 py-24 md:py-32">
        <div className="wrap grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Heading eyebrow={home.commitment.eyebrow} heading={home.commitment.heading} text={home.commitment.text} />
          </div>
          <ol className="relative lg:col-span-6 lg:col-start-7">
            <span className="absolute bottom-6 left-[1.3rem] top-6 w-px bg-gradient-to-b from-gold via-gold-deep/40 to-gold" aria-hidden="true" />
            {home.commitment.items.map((t, i) => (
              <li key={t} className="relative flex items-center gap-6 py-5" data-reveal data-reveal-delay={String(i)}>
                <span className="relative z-10 flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-night font-display text-gold-bright shadow-[0_0_24px_-4px_#E4B43F]">{i + 1}</span>
                <span className="font-display text-[clamp(1.35rem,2.4vw,1.9rem)] text-night">{t}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ── Three ways to stand with us: panels that open on hover ── */}
      <section className="bg-night py-24 text-cream md:py-32">
        <div className="wrap">
          <Heading dark eyebrow={home.ways.eyebrow} heading={home.ways.heading} text={home.ways.text} />
          <div className="mt-14 flex flex-col gap-4 lg:h-[34rem] lg:flex-row">
            {home.ways.items.map((w, i) => (
              <Link key={w.title} to={w.to} className="group relative min-h-[22rem] flex-1 overflow-hidden rounded-[2rem] transition-[flex-grow] duration-700 ease-[cubic-bezier(.2,.7,.2,1)] lg:hover:flex-[1.9] lg:focus-visible:flex-[1.9]" data-reveal data-reveal-delay={String(i)}>
                <Img src={w.image} alt={w.imageAlt} width={900} ratio={0.9} sizes="(min-width:1024px) 45vw, 100vw" className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1.4s] group-hover:scale-105" />
                <span className="absolute inset-0 bg-gradient-to-t from-night via-night/55 to-night/5" aria-hidden="true" />
                <span className="absolute inset-0 rounded-[2rem] border border-gold/0 transition-colors duration-500 group-hover:border-gold/70" aria-hidden="true" />
                <span className="absolute inset-x-0 bottom-0 p-8">
                  <span className="font-display text-sm text-gold">0{i + 1}</span>
                  <span className="mt-2 block font-display text-3xl text-cream md:text-4xl">{w.title}</span>
                  <span className="mt-3 block max-w-sm text-cream/85">{w.text}</span>
                  <span className="mt-5 inline-flex items-center gap-2 font-semibold text-gold-bright">{w.cta} <i className="ri-arrow-right-up-line transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" /></span>
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── Let's connect ── */}
      <section className="on-ivory relative overflow-hidden bg-ivory py-24 md:py-28">
        <div className="wrap relative grid items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <Heading eyebrow={home.connect.eyebrow} heading={home.connect.heading} text={home.connect.text} />
          </div>
          <div className="lg:col-span-5" data-reveal>
            <div className="relative rounded-[2rem] bg-night p-9 text-cream shadow-[0_40px_80px_-40px_rgba(43,36,34,.8)]">
              <Mark className="absolute -top-8 right-8 h-16 w-16 drop-shadow-[0_0_24px_rgba(247,215,126,.6)]" id="cn" />
              {contact.email && (
                <>
                  <p className="text-sm font-semibold uppercase tracking-[0.24em] text-gold">Email</p>
                  <a href={mailHref(contact.email)} className="mt-2 block [overflow-wrap:anywhere] font-display text-lg text-cream hover:text-gold-bright md:text-xl">{contact.email}</a>
                </>
              )}
              <p className="mt-6 text-sm font-semibold uppercase tracking-[0.24em] text-gold">Community</p>
              <p className="mt-2 font-display text-xl">{site.city}</p>
              <Link to={home.connect.cta.to} className="btn-gold mt-8 w-full">{home.connect.cta.label} <i className="ri-send-plane-2-line" aria-hidden="true" /></Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
