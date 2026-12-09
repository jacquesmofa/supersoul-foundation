import { useState } from 'react';
import page from '../content/pages/involved.json';
import PageHero from '../components/PageHero';
import Heading from '../components/Heading';
import Img from '../components/Img';
import ContactForm from '../components/ContactForm';
import { contact, mailHref } from '../lib/contact';
import { Link } from 'react-router-dom';

const LABELS = { name: 'Your name', email: 'Email address', phone: 'Phone (optional)', message: 'Your message', send: 'Send message', sending: 'Sending…', sent: 'Thank you! Your message is on its way. We will be in touch soon.', sentEmailApp: 'Your email app should now be open with your message ready. Press send there and we will be in touch.', unavailable: '' };

export default function Involved() {
  const [open, setOpen] = useState(0);
  return (
    <>
      <PageHero eyebrow={page.hero.eyebrow} title={page.hero.title} text={page.hero.text} image={page.hero.image} imageAlt={page.hero.imageAlt}>
        <div className="flex flex-wrap gap-3">
          <a href="#volunteer" className="btn-gold">Volunteer</a>
          <a href="#partner" className="btn-ghost">Partner</a>
          <Link to="/donate" className="btn-ghost">Donate</Link>
        </div>
      </PageHero>

      <section id="volunteer" className="on-ivory scroll-mt-20 bg-ivory py-24 md:py-32">
        <div className="wrap grid gap-16 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <Heading eyebrow={page.volunteer.eyebrow} heading={page.volunteer.heading} text={page.volunteer.text} />
            <ul className="mt-12 grid gap-5 sm:grid-cols-2">
              {page.volunteer.roles.map((r, i) => (
                <li key={r.t} className="group rounded-[1.75rem] border border-ivory-line bg-white p-7 transition-all duration-500 hover:-translate-y-1 hover:border-gold hover:shadow-[0_24px_50px_-30px_rgba(138,98,19,.6)]" data-reveal data-reveal-delay={String(i % 2)}>
                  <span className="flex h-12 w-12 items-center justify-center rounded-full bg-night text-xl text-gold-bright transition-shadow group-hover:shadow-[0_0_24px_-4px_#E4B43F]"><i className={r.icon} aria-hidden="true" /></span>
                  <h3 className="mt-5 font-display text-2xl text-night">{r.t}</h3>
                  <p className="mt-2 leading-relaxed text-cocoa">{r.d}</p>
                </li>
              ))}
            </ul>
          </div>
          <div className="lg:col-span-5">
            <div className="zoom-img sticky top-28 overflow-hidden rounded-t-full rounded-b-[2rem]" data-reveal>
              <Img src={page.volunteer.image} alt={page.volunteer.imageAlt} width={800} ratio={1.3} sizes="(min-width:1024px) 34vw, 90vw" className="aspect-[10/13] w-full object-cover" />
            </div>
          </div>
        </div>
      </section>

      <section id="partner" className="relative scroll-mt-20 overflow-hidden bg-night py-24 text-cream md:py-32">
        <div className="halo halo-pulse -right-32 top-10 h-[32rem] w-[32rem]" aria-hidden="true" />
        <div className="wrap relative grid items-center gap-16 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="zoom-img overflow-hidden rounded-[2rem] border border-gold/30" data-reveal>
              <Img src={page.partner.image} alt={page.partner.imageAlt} width={800} ratio={1.1} sizes="(min-width:1024px) 34vw, 90vw" className="aspect-[10/11] w-full object-cover" />
            </div>
          </div>
          <div className="lg:col-span-7">
            <Heading dark eyebrow={page.partner.eyebrow} heading={page.partner.heading} text={page.partner.text} />
            <ul className="mt-10 space-y-4">
              {page.partner.types.map((t, i) => (
                <li key={t.t} className="card-night flex gap-5 p-6" data-reveal data-reveal-delay={String(i)}>
                  <span className="font-display text-2xl text-gold">{String(i + 1).padStart(2, '0')}</span>
                  <span><span className="block font-display text-xl text-cream">{t.t}</span><span className="mt-1 block text-mist">{t.d}</span></span>
                </li>
              ))}
            </ul>
            {contact.email && <a href={`${mailHref(contact.email)}?subject=${encodeURIComponent('Partnership Enquiry')}`} className="btn-gold mt-10" data-reveal>Explore partnership <i className="ri-arrow-right-up-line" aria-hidden="true" /></a>}
          </div>
        </div>
      </section>

      <section className="on-ivory bg-ivory-2 py-24 md:py-28">
        <div className="wrap grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Heading eyebrow="Questions" heading="Good to know." />
          </div>
          <div className="lg:col-span-7">
            {page.faq.map((f, i) => (
              <div key={f.q} className="border-b border-ivory-line" data-reveal>
                <h3>
                  <button type="button" aria-expanded={open === i} aria-controls={`faq-${i}`} onClick={() => setOpen(open === i ? -1 : i)} className="flex w-full items-center justify-between gap-6 py-6 text-left font-display text-xl text-night md:text-2xl">
                    {f.q}
                    <i className={`ri-add-line shrink-0 text-2xl text-gold-deep transition-transform duration-500 ${open === i ? 'rotate-45' : ''}`} aria-hidden="true" />
                  </button>
                </h3>
                <div id={`faq-${i}`} className={`grid transition-all duration-500 ${open === i ? 'grid-rows-[1fr] pb-6' : 'grid-rows-[0fr]'}`}>
                  <p className="overflow-hidden text-lg leading-relaxed text-cocoa">{f.a}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="message" className="scroll-mt-20 bg-night py-24 text-cream md:py-28">
        <div className="wrap grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Heading dark eyebrow="Get in touch" heading={page.form.heading} text={page.form.text} />
          </div>
          <div className="rounded-[2rem] border border-night-line bg-night-2 p-7 md:p-10 lg:col-span-7" data-reveal>
            <ContactForm dark labels={LABELS} subject="Get involved with SuperSoul" choices={page.form.choices} choiceLabel="I am interested in" />
          </div>
        </div>
      </section>
    </>
  );
}
export { LABELS };
