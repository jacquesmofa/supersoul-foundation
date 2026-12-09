import { Link } from 'react-router-dom';
import nf from '../content/pages/notfound.json';
import Mark from '../components/Mark';

export default function NotFound() {
  return (
    <section className="relative flex min-h-[80vh] items-center overflow-hidden bg-night pt-20 text-cream">
      <div className="halo halo-pulse left-1/2 top-1/2 h-[36rem] w-[36rem] -translate-x-1/2 -translate-y-1/2" aria-hidden="true" />
      <div className="wrap relative py-20 text-center">
        <div className="pendant mx-auto w-fit" style={{ ['--amp' as string]: '6deg', ['--dur' as string]: '3.2s' }}><Mark className="h-24 w-24" id="nf" /></div>
        <p className="mt-8 font-display text-7xl gold-text">404</p>
        <h1 className="mx-auto mt-4 max-w-2xl text-[clamp(2.2rem,5vw,3.6rem)]">{nf.title}</h1>
        <p className="mx-auto mt-5 max-w-lg text-lg text-mist">{nf.text}</p>
        <Link to={nf.cta.to} className="btn-gold mt-10">{nf.cta.label}</Link>
      </div>
    </section>
  );
}
