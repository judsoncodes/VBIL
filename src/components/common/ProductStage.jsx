import React, { useEffect, useRef } from 'react';
import { motion, useAnimationControls, useMotionValue, useReducedMotion, useSpring, useTransform } from 'framer-motion';

/**
 * Layered 3D product scene.
 * back  : colour backdrop, rotating sunburst, halftone dots, colour disc
 * mid   : floor shadow
 * front : floating pack with a white "sticker" outline, sparkles, category ribbon
 * Layers drift at different depths with the cursor. `pop` (increment it) makes the pack hop.
 */
export const THEMES = {
  biscuits:       { from: '#FFF3D6', to: '#F4C973', disc: '#F0B445', ink: '#8A5A12' },
  cookies:        { from: '#FFE8D1', to: '#F2B07A', disc: '#E58F4B', ink: '#8A4417' },
  papad:          { from: '#FDE3D7', to: '#EF9A7C', disc: '#D9593E', ink: '#7E2A17' },
  rusk:           { from: '#FFF0D2', to: '#EBB152', disc: '#D4902C', ink: '#7A4E0C' },
  'corn-popcorn': { from: '#FFF4CE', to: '#F7D75E', disc: '#E9B824', ink: '#7A5C07' },
  wafers:         { from: '#FDE6EA', to: '#F2A8B8', disc: '#E27A92', ink: '#8A2F45' },
  coated:         { from: '#EBD7C8', to: '#B98568', disc: '#7B4A35', ink: '#4A2A1A' },
  excellence:     { from: '#F9EBC9', to: '#E3B95E', disc: '#C8902E', ink: '#6E4A0E' },
};

/** Small category tag that sits in the card text area, never over the product. */
export function CategoryTag({ product }) {
  const theme = THEMES[product.category] || THEMES.biscuits;
  return (
    <p className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.14em] text-espresso-600">
      <span aria-hidden="true" className="size-2 rounded-full" style={{ background: theme.disc }} />
      {product.categoryName}
    </p>
  );
}

function Sparkle({ className = '', style, delay = 0 }) {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      className={`absolute size-5 text-white drop-shadow ${className}`}
      style={{ animation: `stage-twinkle 2.4s ease-in-out ${delay}s infinite`, ...style }}
    >
      <path fill="currentColor" d="M12 0c.9 6.6 4.4 10.1 12 12-7.6 1.9-11.1 5.4-12 12-.9-6.6-4.4-10.1-12-12C7.6 10.1 11.1 6.6 12 0z" />
    </svg>
  );
}

export default function ProductStage({ product, variant, className = '', pop = 0 }) {
  const reduce = useReducedMotion();
  const ref = useRef(null);
  const hop = useAnimationControls();
  const firstRender = useRef(true);
  useEffect(() => { firstRender.current = false; }, []);
  const theme = THEMES[product.category] || THEMES.biscuits;
  const src = variant?.image || product.image;
  const alt = variant?.image ? `${product.name} ${variant.weight}` : `${product.name} packaging`;

  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const sx = useSpring(px, { stiffness: 140, damping: 18 });
  const sy = useSpring(py, { stiffness: 140, damping: 18 });

  // depth: layers move by different amounts
  const discX = useTransform(sx, (v) => v * -14);
  const discY = useTransform(sy, (v) => v * -10);
  const rayX = useTransform(sx, (v) => v * -6);
  const rayY = useTransform(sy, (v) => v * -4);
  const packX = useTransform(sx, (v) => v * 16);
  const packY = useTransform(sy, (v) => v * 10);
  const rotY = useTransform(sx, (v) => v * 12);
  const rotX = useTransform(sy, (v) => v * -10);
  const sparkX = useTransform(sx, (v) => v * 26);
  const sparkY = useTransform(sy, (v) => v * 18);
  const shadowX = useTransform(sx, (v) => v * 8);

  function onMove(e) {
    if (reduce || e.pointerType !== 'mouse') return;
    const r = ref.current.getBoundingClientRect();
    px.set(((e.clientX - r.left) / r.width - 0.5) * 2);
    py.set(((e.clientY - r.top) / r.height - 0.5) * 2);
  }
  function onLeave() { px.set(0); py.set(0); }

  useEffect(() => {
    if (!pop || reduce) return;
    hop.start({
      y: [0, -26, 4, 0],
      scale: [1, 1.14, 0.97, 1],
      rotate: [0, -7, 3, 0],
      transition: { duration: 0.6, ease: 'easeOut' },
    });
  }, [pop, reduce, hop]);

  return (
    <div
      ref={ref}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      className={`group/stage relative isolate overflow-hidden rounded-xl ${className}`}
      style={{ background: `linear-gradient(155deg, ${theme.from}, ${theme.to})`, perspective: 900 }}
    >
      {/* sunburst rays */}
      <motion.div aria-hidden="true" style={{ x: rayX, y: rayY }} className="absolute -inset-10 -z-10">
        <div
          className="size-full opacity-40 motion-safe:animate-[stage-spin_70s_linear_infinite]"
          style={{ background: 'repeating-conic-gradient(from 0deg at 50% 58%, rgba(255,255,255,0.75) 0deg 6deg, transparent 6deg 18deg)' }}
        />
      </motion.div>

      {/* colour disc */}
      <motion.div
        aria-hidden="true"
        style={{ x: discX, y: discY, background: theme.disc }}
        className="absolute left-1/2 top-[56%] -z-10 aspect-square w-[62%] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-90 shadow-[inset_0_-14px_30px_rgba(0,0,0,0.18)]"
      />
      <span aria-hidden="true" className="absolute left-1/2 top-[56%] -z-10 aspect-square w-[74%] -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-white/60" />

      {/* halftone patch (manga-style) */}
      <span
        aria-hidden="true"
        className="absolute -left-4 -top-4 -z-10 size-28 opacity-30"
        style={{ backgroundImage: `radial-gradient(${theme.ink} 1.4px, transparent 1.6px)`, backgroundSize: '9px 9px', WebkitMaskImage: 'radial-gradient(circle at 30% 30%, #000 20%, transparent 70%)', maskImage: 'radial-gradient(circle at 30% 30%, #000 20%, transparent 70%)' }}
      />

      {/* floor shadow */}
      <motion.span
        aria-hidden="true"
        style={{ x: shadowX }}
        className="absolute bottom-[9%] left-1/2 h-3 w-[46%] -translate-x-1/2 rounded-[50%] bg-black/25 blur-md motion-safe:animate-[stage-shadow_4s_ease-in-out_infinite]"
      />

      {/* pack */}
      <motion.div
        animate={hop}
        className="relative flex size-full items-center justify-center p-4 sm:p-5"
      >
        <motion.div
          style={{ x: packX, y: packY, rotateX: rotX, rotateY: rotY, transformStyle: 'preserve-3d' }}
          className="size-full motion-safe:animate-[stage-float_4s_ease-in-out_infinite]"
        >
          <motion.img
            key={src + (variant?.weight || '')}
            initial={firstRender.current || reduce ? false : { opacity: 0, scale: 0.6, rotate: -14 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ type: 'spring', stiffness: 320, damping: 18 }}
            src={src}
            alt={alt}
            loading="lazy"
            decoding="async"
            draggable="false"
            className="size-full object-contain"
            style={{
              filter:
                'drop-shadow(2px 0 0 #fff) drop-shadow(-2px 0 0 #fff) drop-shadow(0 2px 0 #fff) drop-shadow(0 -2px 0 #fff) drop-shadow(0 14px 12px rgba(36,26,21,0.35))',
            }}
          />
        </motion.div>
      </motion.div>

      {/* sparkles */}
      <motion.div aria-hidden="true" style={{ x: sparkX, y: sparkY }} className="pointer-events-none absolute inset-0">
        <Sparkle className="left-[12%] top-[18%]" delay={0} />
        <Sparkle className="right-[14%] top-[30%] !size-4" delay={0.8} />
        <Sparkle className="bottom-[22%] left-[18%] !size-3.5" delay={1.5} />
        <Sparkle className="right-[22%] top-[10%] !size-3" delay={0.4} />
      </motion.div>

      {/* add-to-quote burst */}
      {pop > 0 && !reduce && (
        <span key={pop} aria-hidden="true" className="pointer-events-none absolute inset-0 grid place-items-center">
          <span className="absolute size-16 rounded-full border-4 border-white" style={{ animation: 'stage-burst 0.7s ease-out forwards' }} />
          {[0, 60, 120, 180, 240, 300].map((deg) => (
            <span
              key={deg}
              className="absolute h-1 w-5 rounded-full bg-white"
              style={{ '--a': `${deg}deg`, animation: 'stage-ray 0.65s ease-out forwards' }}
            />
          ))}
        </span>
      )}

    </div>
  );
}
