import { Link } from 'react-router-dom';
import footer from '../content/layout/footer.json';
import site from '../content/site.json';
import { contact, mailHref, socials } from '../lib/contact';
import { Brand } from './Header';

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-night text-mist">
      <div className="halo halo-pulse -left-40 -top-40 h-[34rem] w-[34rem]" aria-hidden="true" />
      <div className="wrap relative pt-20">
        <p className="max-w-4xl font-display text-[clamp(2.2rem,5.5vw,4.6rem)] leading-[1.05] text-cream">
          {footer.promise.split(',')[0]},<br />
          <span className="gold-text">{footer.promise.split(',').slice(1).join(',').trim()}</span>
        </p>
        <div className="gold-rule mt-14" />
        <div className="grid gap-12 py-14 md:grid-cols-12">
          <div className="md:col-span-5">
            <Link to="/" aria-label={`${site.name}, home`} className="inline-block"><Brand /></Link>
            <p className="mt-6 max-w-sm leading-relaxed">{footer.blurb}</p>
            {contact.email && (
              <a href={mailHref(contact.email)} className="mt-6 inline-flex items-center gap-2 [overflow-wrap:anywhere] text-cream transition-colors hover:text-gold-bright">
                <i className="ri-mail-line text-gold" aria-hidden="true" /> {contact.email}
              </a>
            )}
            <p className="mt-2 flex items-center gap-2"><i className="ri-map-pin-2-line text-gold" aria-hidden="true" /> {site.city}</p>
            {socials.length > 0 && (
              <ul className="mt-6 flex gap-3">
                {socials.map((s) => (
                  <li key={s.label}>
                    <a href={s.url} target="_blank" rel="noopener noreferrer" aria-label={s.label} className="flex h-11 w-11 items-center justify-center rounded-full border border-night-line text-xl text-cream hover:border-gold hover:text-gold-bright">
                      <i className={s.icon} aria-hidden="true" />
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </div>
          {footer.columns.map((c) => (
            <div key={c.title} className="md:col-span-3">
              <h2 className="font-sans text-xs font-semibold uppercase tracking-[0.28em] text-gold">{c.title}</h2>
              <ul className="mt-5 space-y-3">
                {c.links.map((l) => (
                  <li key={l.to}><Link to={l.to} className="text-cream/85 transition-colors hover:text-gold-bright">{l.label}</Link></li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="flex flex-col gap-3 border-t border-night-line py-7 text-sm sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} {site.name} All rights reserved.</p>
          <ul className="flex gap-6">
            {footer.legal.map((l) => (
              <li key={l.to}><Link to={l.to} className="hover:text-gold-bright">{l.label}</Link></li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
