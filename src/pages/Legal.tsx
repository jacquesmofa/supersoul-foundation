import privacy from '../content/pages/privacy.json';
import access from '../content/pages/accessibility.json';
import PageHero from '../components/PageHero';

export default function Legal({ kind }: { kind: 'privacy' | 'accessibility' }) {
  const d = kind === 'privacy' ? privacy : access;
  const updated = (d as { updated?: string }).updated;
  return (
    <>
      <PageHero eyebrow="SuperSoul Foundation" title={d.title} text={updated ? `Last updated ${updated}.` : undefined} />
      <section className="on-ivory bg-ivory py-20 md:py-24">
        <div className="wrap max-w-3xl space-y-10">
          {d.sections.map((s) => (
            <div key={s.h}>
              <h2 className="font-display text-3xl text-night">{s.h}</h2>
              <p className="mt-4 text-lg leading-relaxed text-cocoa">{s.p}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
