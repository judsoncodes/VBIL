import React, { useEffect, useState } from 'react';
import { animate, motion, useMotionValue, useReducedMotion, useTransform } from 'framer-motion';

const KEY = 'rose_splash_seen';
const DURATION = 1.9; // seconds of "loading" before the curtain opens
const EASE_CURTAIN = [0.76, 0, 0.24, 1];

function alreadySeen() {
  try { return sessionStorage.getItem(KEY) === '1'; } catch { return false; }
}

/**
 * Brand intro: deep-red curtain, ROSE wordmark, and a biscuit that rolls along a gold line as the
 * counter climbs to 100. Then the curtain splits open. Shown once per browser session, skipped for
 * reduced-motion users, and dismissable at any time (click, Esc or the Skip link).
 */
export default function SplashScreen() {
  const reduce = useReducedMotion();
  const [visible, setVisible] = useState(() => !alreadySeen());
  const [closing, setClosing] = useState(false);

  const progress = useMotionValue(0);
  const left = useTransform(progress, (v) => `${v}%`);
  const spin = useTransform(progress, (v) => v * 7.2); // two full turns
  const count = useTransform(progress, (v) => String(Math.round(v)).padStart(3, '0'));
  const fill = useTransform(progress, (v) => `${v}%`);

  const finish = () => setClosing(true);

  // run the progress, then open the curtain
  useEffect(() => {
    if (!visible || reduce) return;
    const controls = animate(progress, 100, { duration: DURATION, ease: [0.45, 0.05, 0.25, 1], onComplete: () => setTimeout(finish, 180) });
    return () => controls.stop();
  }, [visible, reduce, progress]);

  // lock scroll while the splash is up; Esc skips
  useEffect(() => {
    if (!visible) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e) => { if (e.key === 'Escape') finish(); };
    window.addEventListener('keydown', onKey);
    return () => { document.body.style.overflow = prev; window.removeEventListener('keydown', onKey); };
  }, [visible]);

  if (reduce && visible) {
    // no animation for reduced-motion users: skip it entirely
    try { sessionStorage.setItem(KEY, '1'); } catch { /* ignore */ }
    return null;
  }
  if (!visible) return null;

  const done = () => {
    try { sessionStorage.setItem(KEY, '1'); } catch { /* ignore */ }
    setVisible(false);
  };

  return (
    <div
      role="dialog"
      aria-label="Welcome to ROSE Biscuits"
      onClick={finish}
      className="fixed inset-0 z-[9999] cursor-pointer select-none overflow-hidden"
    >
      {/* curtain halves */}
      <motion.div
        aria-hidden="true"
        animate={{ y: closing ? '-100%' : '0%' }}
        transition={{ duration: 0.95, ease: EASE_CURTAIN }}
        onAnimationComplete={() => { if (closing) done(); }}
        className="absolute inset-x-0 top-0 h-1/2 border-b border-gold-500/30 bg-maroon-950"
      />
      <motion.div
        aria-hidden="true"
        animate={{ y: closing ? '100%' : '0%' }}
        transition={{ duration: 0.95, ease: EASE_CURTAIN }}
        className="absolute inset-x-0 bottom-0 h-1/2 bg-maroon-950"
      />

      {/* soft light + drifting biscuits for depth */}
      <motion.div aria-hidden="true" animate={{ opacity: closing ? 0 : 1 }} transition={{ duration: 0.4 }} className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_45%,rgba(217,164,65,0.22),transparent_60%)]" />
        {[
          { n: 'marie',   cls: 'left-[8%] top-[16%] size-32 sm:size-44',     rot: -20, dur: 9,  blur: 'blur-[2px]', o: 0.35 },
          { n: 'cookie',  cls: 'right-[9%] top-[22%] size-28 sm:size-40',    rot: 18,  dur: 11, blur: 'blur-[3px]', o: 0.3 },
          { n: 'glucose', cls: 'bottom-[14%] left-[14%] size-24 sm:size-36', rot: 12,  dur: 10, blur: 'blur-[4px]', o: 0.25 },
          { n: 'choco',   cls: 'bottom-[18%] right-[12%] size-24 sm:size-32', rot: -14, dur: 12, blur: 'blur-[3px]', o: 0.3 },
        ].map((b, i) => (
          <motion.img
            key={b.n}
            src={`/scroll-biscuits/${b.n}.png`}
            alt=""
            draggable="false"
            initial={{ opacity: 0, scale: 0.6, rotate: b.rot - 40 }}
            animate={{ opacity: b.o, scale: 1, rotate: [b.rot, b.rot + 12, b.rot], y: [0, -12, 0] }}
            transition={{ opacity: { duration: 0.8, delay: 0.1 * i }, scale: { duration: 0.8, delay: 0.1 * i }, rotate: { duration: b.dur, repeat: Infinity, ease: 'easeInOut' }, y: { duration: b.dur * 0.7, repeat: Infinity, ease: 'easeInOut' } }}
            className={`absolute object-contain ${b.cls} ${b.blur}`}
          />
        ))}
      </motion.div>

      {/* content */}
      <motion.div
        animate={{ opacity: closing ? 0 : 1, scale: closing ? 1.06 : 1 }}
        transition={{ duration: 0.45, ease: 'easeIn' }}
        className="relative z-10 flex h-full flex-col items-center justify-center px-6 text-center"
      >
        <motion.p
          initial={{ opacity: 0, letterSpacing: '0.1em' }}
          animate={{ opacity: 1, letterSpacing: '0.42em' }}
          transition={{ duration: 1.2, ease: 'easeOut' }}
          className="mb-5 text-[11px] font-semibold uppercase text-gold-400"
        >
          Est. 1987
        </motion.p>

        <motion.img
          src="/rose_text_white.png"
          alt="ROSE"
          width={720}
          height={255}
          initial={{ opacity: 0, y: 24, scale: 0.92 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          className="h-20 w-auto drop-shadow-[0_10px_30px_rgba(0,0,0,0.4)] sm:h-28"
        />

        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.55 }}
          className="mt-4 font-display text-lg italic text-cream-200 sm:text-xl"
        >
          Spreading sweetness &amp; delight
        </motion.p>

        {/* progress track with a biscuit rolling along it */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.7 }}
          className="relative mt-12 w-64 sm:w-80"
        >
          <div className="h-px w-full bg-white/20" />
          <motion.div style={{ width: fill }} className="absolute left-0 top-0 h-px bg-gradient-to-r from-gold-600 to-gold-300" />
          <motion.div style={{ left, x: '-50%', y: '-50%' }} className="absolute top-0">
            <motion.img
              src="/scroll-biscuits/marie.png"
              alt=""
              draggable="false"
              style={{ rotate: spin, filter: 'drop-shadow(0 6px 5px rgba(0,0,0,0.5))' }}
              className="size-9 object-contain sm:size-11"
            />
          </motion.div>
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.9 }}
          className="mt-6 flex items-baseline gap-2 text-gold-400"
        >
          <motion.span className="font-display text-3xl tabular-nums tracking-wider sm:text-4xl">{count}</motion.span>
          <span className="text-xs font-semibold uppercase tracking-[0.25em] text-cream-300">Baking fresh</span>
        </motion.p>
      </motion.div>

      <button
        type="button"
        onClick={(e) => { e.stopPropagation(); finish(); }}
        className="absolute bottom-6 right-6 z-20 text-xs font-semibold uppercase tracking-[0.2em] text-cream-300 transition-colors hover:text-gold-400 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold-400"
      >
        Skip →
      </button>
    </div>
  );
}
