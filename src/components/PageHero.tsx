import Img from './Img';

/**
 * Inner-page opener: warm night with a golden glow. The title's last line glows gold.
 * With a photo, it hangs from a golden thread and swings gently (the site's signature).
 */
export default function PageHero({ eyebrow, title, text, image, imageAlt, children }: { eyebrow?: string; title: string; text?: string; image?: string; imageAlt?: string; children?: React.ReactNode }) {
  const parts = title.split(/(?<=[.!?])\s+/);
  const last = parts.length > 1 ? parts.pop() : '';
  return (
    <section className="grain relative overflow-hidden bg-night pt-20 text-cream">
      <div className="halo halo-pulse -right-32 -top-24 h-[36rem] w-[36rem]" aria-hidden="true" />
      <div className="halo left-[-12rem] top-[60%] h-[24rem] w-[24rem] opacity-60" aria-hidden="true" />
      <div className={`wrap relative grid items-center gap-12 pb-20 pt-14 md:pb-24 ${image ? 'lg:grid-cols-12' : ''}`}>
        <div className={image ? 'lg:col-span-7' : 'max-w-4xl'}>
          {eyebrow && <p className="eyebrow rise text-gold">{eyebrow}</p>}
          <h1 className="rise rise-2 mt-6 text-[clamp(2.6rem,6.4vw,5.2rem)] text-cream">
            {parts.join(' ')} {last && <span className="gold-text">{last}</span>}
          </h1>
          {text && <p className="rise rise-3 mt-7 max-w-2xl text-lg leading-relaxed text-mist md:text-xl">{text}</p>}
          {children && <div className="rise rise-4 mt-9">{children}</div>}
        </div>
        {image && (
          <div className="relative hidden lg:col-span-5 lg:block">
            <div className="absolute inset-x-0 top-0 h-[3px] rounded-full bg-gradient-to-r from-transparent via-gold-bright to-transparent shadow-[0_0_18px_#F7D77E]" aria-hidden="true" />
            <div className="drop-in mx-auto w-[19rem]">
              <div className="pendant" style={{ ['--amp' as string]: '2.2deg', ['--dur' as string]: '6.5s' }}>
                <div className="pin mx-auto -mt-1.5" aria-hidden="true" />
                <div className="thread mx-auto h-10" aria-hidden="true" />
                <div className="frame">
                  <div className="aspect-[4/5] bg-night-3">
                    <Img src={image} alt={imageAlt || ''} priority width={600} ratio={1.25} sizes="19rem" className="h-full w-full object-cover" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
        {image && (
          <div className="rise rise-4 -mb-6 overflow-hidden rounded-3xl border border-gold/40 lg:hidden">
            <Img src={image} alt={imageAlt || ''} priority width={900} ratio={0.6} sizes="100vw" className="aspect-[5/3] w-full object-cover" />
          </div>
        )}
      </div>
      <div className="gold-rule" aria-hidden="true" />
    </section>
  );
}
