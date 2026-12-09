/** Section heading: eyebrow + display heading; the words after the last full stop glow (gold on night, deep gold on ivory). */
export default function Heading({ eyebrow, heading, text, dark = false, center = false, as: As = 'h2' }: { eyebrow?: string; heading: string; text?: string; dark?: boolean; center?: boolean; as?: 'h1' | 'h2' }) {
  const parts = heading.split(/(?<=[.!?:])\s+/);
  const last = parts.length > 1 ? parts.pop() : '';
  return (
    <div className={center ? 'mx-auto max-w-3xl text-center' : 'max-w-3xl'} data-reveal>
      {eyebrow && <p className={`eyebrow ${dark ? 'text-gold' : 'text-gold-deep'}`}>{eyebrow}</p>}
      <As className={`mt-5 text-[clamp(2.1rem,4.6vw,3.7rem)] ${dark ? 'text-cream' : 'text-night'}`}>
        {parts.join(' ')} {last && <span className={dark ? 'gold-text' : 'italic-gold'}>{last}</span>}
      </As>
      {text && <p className={`mt-6 text-lg leading-relaxed ${dark ? 'text-mist' : 'text-cocoa'}`}>{text}</p>}
    </div>
  );
}
