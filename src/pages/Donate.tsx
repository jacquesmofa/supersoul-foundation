import page from '../content/pages/donate.json';
import site from '../content/site.json';
import PageHero from '../components/PageHero';
import Heading from '../components/Heading';
import { contact, mailHref } from '../lib/contact';
import { programs } from '../lib/programs';
import { Link } from 'react-router-dom';

export default function Donate() {
  const link = (site.donate?.link ?? '').trim();
  const mail = (subject: string) => (contact.email ? `${mailHref(contact.email)}?subject=${encodeURIComponent(subject)}` : '/contact');
  return (
    <>
      <PageHero eyebrow={page.hero.eyebrow} title={page.hero.title} text={page.hero.text} image={page.hero.image} imageAlt={page.hero.imageAlt}>
        <a href={link || mail('Donation Enquiry')} className="btn-gold" {...(link ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>
          {link ? 'Donate now' : 'Email us to give'} <i className="ri-hand-heart-line" aria-hidden="true" />
        </a>
      </PageHero>

      <section className="on-ivory bg-ivory py-24 md:py-32">
        <div className="wrap">
          <Heading eyebrow="Ways to give" heading="Every gift carries hope further." />
          <ul className="mt-14 grid gap-6 md:grid-cols-3">
            {page.ways.map((w, i) => (
              <li key={w.t} data-reveal data-reveal-delay={String(i)}>
                <a href={mail(w.subject)} className="group flex h-full flex-col rounded-[2rem] border border-ivory-line bg-white p-9 transition-all duration-500 hover:-translate-y-1.5 hover:border-gold hover:shadow-[0_30px_60px_-34px_rgba(138,98,19,.7)]">
                  <span className="flex h-16 w-16 items-center justify-center rounded-full bg-night text-3xl text-gold-bright shadow-[0_0_30px_-8px_#E4B43F]"><i className={w.icon} aria-hidden="true" /></span>
                  <span className="mt-7 font-display text-3xl text-night">{w.t}</span>
                  <span className="mt-3 flex-1 text-lg leading-relaxed text-cocoa">{w.d}</span>
                  <span className="mt-7 inline-flex items-center gap-2 font-semibold text-gold-deep">Talk to us <i className="ri-arrow-right-up-line transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" /></span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="relative overflow-hidden bg-night py-24 text-cream md:py-32">
        <div className="halo halo-pulse -left-24 top-0 h-[32rem] w-[32rem]" aria-hidden="true" />
        <div className="wrap relative grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <Heading dark eyebrow="Your impact" heading={page.impact.heading} />
            <ul className="mt-10 space-y-4">
              {page.impact.items.map((t, i) => (
                <li key={t} className="flex items-start gap-4 text-lg text-cream" data-reveal data-reveal-delay={String(i)}>
                  <i className="ri-sparkling-2-fill mt-1 text-gold" aria-hidden="true" /> {t}
                </li>
              ))}
            </ul>
          </div>
          <div className="lg:col-span-6">
            <div className="rounded-[2rem] border border-gold/40 bg-night-2 p-9 shadow-[0_0_80px_-30px_#E4B43F] md:p-12" data-reveal>
              <h2 className="font-display text-3xl text-gold-bright">{page.how.heading}</h2>
              <p className="mt-4 text-lg leading-relaxed text-mist">{link ? 'Give securely online, or email us to sponsor a program or give in kind.' : page.how.text}</p>
              {contact.email && <a href={mail('Donation Enquiry')} className="mt-7 block [overflow-wrap:anywhere] font-display text-2xl text-cream hover:text-gold-bright">{contact.email}</a>}
              <div className="mt-9 flex flex-wrap gap-3">
                {link && <a href={link} target="_blank" rel="noopener noreferrer" className="btn-gold">Donate now</a>}
                <a href={mail('Donation Enquiry')} className={link ? 'btn-ghost' : 'btn-gold'}>Email about giving</a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="on-ivory bg-ivory-2 py-20">
        <div className="wrap">
          <p className="eyebrow text-gold-deep" data-reveal>Sponsor a program</p>
          <ul className="mt-8 flex flex-wrap gap-3">
            {programs.map((p) => (
              <li key={p.slug}><Link to={`/programs/${p.slug}`} className="inline-flex items-center gap-2 rounded-full border border-ivory-line bg-white px-5 py-3 font-medium text-night transition-colors hover:border-gold-deep hover:text-gold-deep"><i className={`${p.icon} text-gold-deep`} aria-hidden="true" />{p.name}</Link></li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
