import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import gallery from '../content/gallery.json';
import page from '../content/pages/gallery.json';
import PageHero from '../components/PageHero';
import Img from '../components/Img';
import Lightbox from '../components/Lightbox';

type Album = { slug: string; title: string; description: string; photos: { src: string; alt: string }[] };
const albums = gallery.albums as Album[];

export default function Gallery() {
  const { slug } = useParams();
  const current = albums.find((a) => a.slug === slug);
  const shown = current ? [current] : albums;
  const [view, setView] = useState<{ album: Album; i: number } | null>(null);
  return (
    <>
      <PageHero eyebrow={page.hero.eyebrow} title={current ? current.title : page.hero.title} text={current ? current.description : page.hero.text} />
      <section className="on-ivory bg-ivory py-16 md:py-24">
        <div className="wrap">
          <nav aria-label="Albums" className="flex flex-wrap gap-3">
            <Link to="/gallery" aria-current={!current ? 'page' : undefined} className="rounded-full border border-ivory-line bg-white px-5 py-2.5 font-medium text-night aria-[current=page]:border-night aria-[current=page]:bg-night aria-[current=page]:text-gold-bright">All</Link>
            {albums.map((a) => (
              <Link key={a.slug} to={`/gallery/${a.slug}`} aria-current={current?.slug === a.slug ? 'page' : undefined} className="rounded-full border border-ivory-line bg-white px-5 py-2.5 font-medium text-night transition-colors hover:border-gold-deep aria-[current=page]:border-night aria-[current=page]:bg-night aria-[current=page]:text-gold-bright">{a.title}</Link>
            ))}
          </nav>
          {shown.map((a) => (
            <div key={a.slug} className="mt-14">
              {!current && (
                <div className="flex flex-wrap items-end justify-between gap-4">
                  <div>
                    <h2 className="font-display text-[clamp(1.9rem,3.6vw,2.8rem)] text-night">{a.title}</h2>
                    <p className="mt-2 text-cocoa">{a.description}</p>
                  </div>
                  <Link to={`/gallery/${a.slug}`} className="link-gold">Open album</Link>
                </div>
              )}
              <ul className="mt-8 columns-2 gap-4 md:columns-3 [&>li]:mb-4">
                {a.photos.map((p, i) => (
                  <li key={p.src} className="break-inside-avoid" data-reveal data-reveal-delay={String(i % 3)}>
                    <button type="button" onClick={() => setView({ album: a, i })} className="zoom-img group relative block w-full overflow-hidden rounded-[1.5rem]" aria-label={`Open photo: ${p.alt}`}>
                      <Img src={p.src} alt={p.alt} width={700} sizes="(min-width:768px) 30vw, 48vw" className="w-full" />
                      <span className="absolute inset-0 rounded-[1.5rem] border-2 border-gold/0 transition-colors group-hover:border-gold" aria-hidden="true" />
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>
      {view && <Lightbox photos={view.album.photos} index={view.i} onClose={() => setView(null)} className="bg-[#231c1a]/[.97] backdrop-blur-md" buttonClass="flex items-center justify-center rounded-full bg-gold text-night shadow-[0_0_30px_-6px_#F7D77E] hover:bg-gold-bright" />}
    </>
  );
}
