import help from '../content/pages/help.json';

/** Free 24/7 services. SuperSoul is not a crisis service: this box makes that clear and points to the right door. */
export default function HelpLines({ dark = false }: { dark?: boolean }) {
  return (
    <aside aria-labelledby="help-title" className={`rounded-[1.75rem] border p-7 md:p-10 ${dark ? 'border-gold/30 bg-night-2 text-cream' : 'border-rose/40 bg-rose-pale/50 text-night'}`}>
      <div className="flex items-start gap-4">
        <span className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-full text-2xl ${dark ? 'bg-gold text-night' : 'bg-rose-deep text-white'}`}><i className="ri-lifebuoy-line" aria-hidden="true" /></span>
        <div>
          <h2 id="help-title" className="font-display text-2xl md:text-3xl">{help.heading}</h2>
          <p className={`mt-2 max-w-2xl ${dark ? 'text-mist' : 'text-cocoa'}`}>{help.text}</p>
        </div>
      </div>
      <ul className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {help.lines.map((l) => (
          <li key={l.name}>
            <a href={`tel:${l.tel}`} className={`flex h-full flex-col rounded-2xl border p-5 transition-colors ${dark ? 'border-night-line hover:border-gold' : 'border-ivory-line bg-white/80 hover:border-rose-deep'}`}>
              <span className="font-semibold">{l.name}</span>
              <span className={`mt-1 font-display text-2xl ${dark ? 'text-gold-bright' : 'text-rose-deep'}`}>{l.number}</span>
              <span className={`mt-1 text-sm ${dark ? 'text-mist' : 'text-cocoa'}`}>{l.detail}</span>
            </a>
          </li>
        ))}
      </ul>
    </aside>
  );
}
