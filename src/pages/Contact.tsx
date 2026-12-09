import page from '../content/pages/contact.json';
import site from '../content/site.json';
import PageHero from '../components/PageHero';
import ContactForm from '../components/ContactForm';
import HelpLines from '../components/HelpLines';
import { contact, mailHref, socials } from '../lib/contact';
import { LABELS } from './Involved';

export default function Contact() {
  return (
    <>
      <PageHero eyebrow={page.hero.eyebrow} title={page.hero.title} text={page.hero.text} />
      <section className="on-ivory bg-ivory py-20 md:py-28">
        <div className="wrap grid gap-12 lg:grid-cols-12">
          <aside className="space-y-5 lg:col-span-4">
            {contact.email && (
              <a href={mailHref(contact.email)} className="group block rounded-[1.75rem] bg-night p-8 text-cream transition-shadow hover:shadow-[0_0_60px_-20px_#E4B43F]" data-reveal>
                <i className="ri-mail-open-line text-3xl text-gold" aria-hidden="true" />
                <span className="mt-4 block text-xs font-semibold uppercase tracking-[0.24em] text-gold">Email</span>
                <span className="mt-1 block font-display text-lg [overflow-wrap:anywhere] group-hover:text-gold-bright">{contact.email}</span>
              </a>
            )}
            <div className="rounded-[1.75rem] border border-ivory-line bg-white p-8" data-reveal data-reveal-delay="1">
              <i className="ri-map-pin-2-line text-3xl text-gold-deep" aria-hidden="true" />
              <span className="mt-4 block text-xs font-semibold uppercase tracking-[0.24em] text-gold-deep">Community</span>
              <span className="mt-1 block font-display text-xl text-night">{site.city}</span>
            </div>
            {socials.length > 0 && (
              <ul className="flex gap-3">
                {socials.map((s) => <li key={s.label}><a href={s.url} target="_blank" rel="noopener noreferrer" aria-label={s.label} className="flex h-12 w-12 items-center justify-center rounded-full bg-night text-xl text-gold-bright"><i className={s.icon} aria-hidden="true" /></a></li>)}
              </ul>
            )}
          </aside>
          <div className="rounded-[2rem] border border-ivory-line bg-white p-7 shadow-[0_40px_80px_-50px_rgba(43,36,34,.6)] md:p-10 lg:col-span-8" data-reveal>
            <h2 className="font-display text-3xl text-night">Send us a message</h2>
            <div className="mt-8">
              <ContactForm labels={LABELS} subject="Message from the SuperSoul website" choices={page.form.choices} choiceLabel="I am interested in" />
            </div>
            <p className="mt-6 text-sm text-cocoa">{page.form.note}</p>
          </div>
        </div>
        <div className="wrap mt-16" data-reveal><HelpLines /></div>
      </section>
    </>
  );
}
