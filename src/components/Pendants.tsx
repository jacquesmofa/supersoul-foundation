import { useEffect, useRef } from 'react';
import Img from './Img';

export type PendantPhoto = { src: string; alt: string };

// Where each photo hangs: left %, thread length (rem), width (rem), swing amplitude, speed and delay.
const LAYOUT = [
  { left: 0, thread: 1.5, w: 30, amp: 3.2, dur: 6.2, delay: -1.2, ratio: 1.3, z: 3 },
  { left: 35, thread: 4.5, w: 30, amp: 2.4, dur: 7.4, delay: -3.1, ratio: 1.25, z: 3 },
  { left: 70, thread: 2.5, w: 30, amp: 3.6, dur: 5.6, delay: -0.4, ratio: 1.32, z: 3 },
  { left: 9, thread: 19, w: 28, amp: 2.2, dur: 6.8, delay: -2.4, ratio: 1.2, z: 2 },
  { left: 43, thread: 22.5, w: 27, amp: 2.6, dur: 5.9, delay: -4.2, ratio: 1.22, z: 2 },
  { left: 76, thread: 18.5, w: 24, amp: 2.0, dur: 7.1, delay: -1.8, ratio: 1.28, z: 2 },
];

/**
 * Signature of the SuperSoul site: photos hang from a glowing golden rail and swing gently,
 * each at its own pace. They lean toward the pointer, pause on hover and stand still for
 * visitors who prefer reduced motion.
 */
export default function Pendants({ photos }: { photos: PendantPhoto[] }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let raf = 0;
    const onMove = (e: PointerEvent) => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const r = el.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - 0.5;
        el.style.setProperty('--lean', `${(x * 5).toFixed(2)}deg`);
      });
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => {
      window.removeEventListener('pointermove', onMove);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div ref={ref} className="relative mx-auto aspect-[10/11] w-full max-w-[36rem] [font-size:clamp(9px,2.6vw,16px)]" style={{ ['--lean' as string]: '0deg' }}>
      {/* the golden rail */}
      <div className="absolute inset-x-0 top-0 h-[3px] rounded-full bg-gradient-to-r from-transparent via-gold-bright to-transparent shadow-[0_0_18px_#F7D77E]" aria-hidden="true" />
      {photos.slice(0, LAYOUT.length).map((p, i) => {
        const l = LAYOUT[i];
        return (
          <div key={p.src} className="absolute top-0" style={{ left: `${l.left}%`, width: `${l.w}%`, zIndex: l.z, transform: 'rotate(var(--lean))', transformOrigin: '50% 0', transition: 'transform 1.2s cubic-bezier(.2,.7,.2,1)' }}>
            <div className="drop-in" style={{ animationDelay: `${0.15 + i * 0.12}s`, ['--from' as string]: `${i % 2 ? 7 : -7}deg` }}>
              <div className="pendant" style={{ ['--amp' as string]: `${l.amp}deg`, ['--dur' as string]: `${l.dur}s`, ['--delay' as string]: `${l.delay}s` }}>
                <div className="pin mx-auto -mt-1.5" aria-hidden="true" />
                <div className="thread mx-auto" style={{ height: `${l.thread}em` }} aria-hidden="true" />
                <div className="frame">
                  <div className="aspect-[4/5] bg-night-3">
                    <Img src={p.src} alt={p.alt} width={420} ratio={l.ratio} priority={i < 3} sizes="(min-width: 640px) 11rem, 30vw" className="h-full w-full object-cover" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
