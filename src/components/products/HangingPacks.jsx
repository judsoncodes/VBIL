import React, { useRef, useState } from 'react';
import { AnimatePresence, motion, useMotionValue, useReducedMotion, useSpring, useTransform } from 'framer-motion';
import { PRODUCTS_CATALOG } from '../../data/products';
import { THEMES } from '../common/ProductStage';

const clamp = (v, a, b) => Math.min(b, Math.max(a, v));

/**
 * Packs hang only along the left and right sides of the banner, leaning slightly toward the
 * centre. `tier` 1 is nearest the edge; higher tiers sit closer to the middle and only show on
 * wider screens, so the heading is never covered. One pack from every product type, plus
 * extra confectionery.
 */
const TIER_VISIBILITY = { 1: '', 2: 'hidden md:block', 3: 'hidden xl:block' };
const TIER_X = { 1: 4, 2: 13, 3: 22 }; // % in from the edge of the (max 1500px) stage
const LENGTHS = [70, 132, 92];         // same on both sides, so the two sides mirror each other

const LEFT = ['marie-delite', 'wafer-roll-strawberry', 'biryani-papad'];
const RIGHT = ['plain-rusk', 'popcorn-cheese-tomato', 'coconut-cookie'];

const ITEMS = [
  ...LEFT.map((id, i) => ({ id, side: 'left', tier: i + 1, len: LENGTHS[i], tilt: -(3 + i) })),
  ...RIGHT.map((id, i) => ({ id, side: 'right', tier: i + 1, len: LENGTHS[i], tilt: 3 + i })),
];

function HangingPack({ item, index }) {
  const reduce = useReducedMotion();
  const product = PRODUCTS_CATALOG.find((p) => p.id === item.id);
  const theme = THEMES[product?.category] || THEMES.biscuits;

  // Curtain-like: a soft, well-damped spring around a resting lean toward the centre.
  const target = useMotionValue(item.tilt);
  const angle = useSpring(target, { stiffness: 26, damping: 9, mass: 1 });
  const counter = useTransform(angle, (v) => -v);

  const pivot = useRef(null);
  const calm = useRef();
  const hide = useRef();
  const [active, setActive] = useState(false);
  const [dragging, setDragging] = useState(false);
  const [burst, setBurst] = useState(0);

  if (!product) return null;

  const wake = () => { clearTimeout(hide.current); setActive(true); };
  const sleep = () => { clearTimeout(hide.current); hide.current = setTimeout(() => setActive(false), 1200); };
  const settle = () => { clearTimeout(calm.current); calm.current = setTimeout(() => target.set(item.tilt), 160); };

  function onPointerMove(e) {
    if (reduce) return;
    if (dragging) {
      const r = pivot.current.getBoundingClientRect();
      const deg = clamp((Math.atan2(e.clientX - r.left, e.clientY - r.top) * 180) / Math.PI, -50, 50);
      angle.jump(deg);
      target.set(deg);
    } else if (e.pointerType === 'mouse') {
      target.set(clamp(target.get() + e.movementX * 0.3, item.tilt - 16, item.tilt + 16)); // a gentle push
      settle();
    }
  }
  function onPointerDown(e) {
    e.currentTarget.setPointerCapture(e.pointerId);
    setDragging(true);
    setBurst((b) => b + 1);
    wake();
  }
  function endDrag() {
    if (!dragging) return;
    setDragging(false);
    target.set(item.tilt);
    sleep();
  }

  const delay = 0.15 + index * 0.1;

  return (
    <div
      ref={pivot}
      className={`pointer-events-auto absolute top-0 w-0 ${TIER_VISIBILITY[item.tier]}`}
      style={item.side === 'left' ? { left: `max(${TIER_X[item.tier]}%, 3rem)` } : { right: `max(${TIER_X[item.tier]}%, 3rem)` }}
    >
      {/* constant, barely-there breeze */}
      <div
        className="origin-top motion-safe:animate-[curtain-sway_var(--dur)_ease-in-out_var(--delay)_infinite_alternate]"
        style={{ '--dur': `${5 + (index % 4)}s`, '--delay': `${-index * 0.9}s` }}
      >
        <motion.div
          style={{ x: '-50%', rotate: angle, transformOrigin: '50% 0' }}
          className="relative flex w-max flex-col items-center"
        >
          {/* pin fixing the thread to the rail */}
          <span aria-hidden="true" className="absolute -top-1 left-1/2 z-10 size-2.5 -translate-x-1/2 rounded-full bg-gold-400 shadow ring-2 ring-maroon-950/60" />

          {/* the thread stays attached to the rail; the pack is lowered by lengthening it */}
          <motion.span
            aria-hidden="true"
            initial={reduce ? false : { height: 0 }}
            animate={{ height: item.len }}
            transition={{ type: 'spring', stiffness: 38, damping: 11, delay }}
            className="block w-[1.5px] bg-gradient-to-b from-gold-300 to-gold-500/80"
          />

          <motion.button
            type="button"
            aria-label={`${product.name}. Drag gently to sway.`}
            initial={reduce ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.4, delay: delay + 0.1 }}
            onPointerEnter={wake}
            onPointerLeave={() => { if (!dragging) sleep(); }}
            onPointerMove={onPointerMove}
            onPointerDown={onPointerDown}
            onPointerUp={endDrag}
            onPointerCancel={endDrag}
            onFocus={wake}
            onBlur={sleep}
            className="relative -mt-px grid size-16 shrink-0 touch-pan-y select-none place-items-center rounded-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold-400 sm:size-20 lg:size-24 xl:size-28"
            style={{ cursor: dragging ? 'grabbing' : 'grab' }}
          >
            <span aria-hidden="true" className="absolute -top-1 left-1/2 size-1.5 -translate-x-1/2 rounded-full bg-gold-400" />
            <img
              src={product.image}
              alt=""
              draggable="false"
              className="size-full object-contain"
              style={{
                filter:
                  'drop-shadow(1.5px 0 0 #fff) drop-shadow(-1.5px 0 0 #fff) drop-shadow(0 1.5px 0 #fff) drop-shadow(0 -1.5px 0 #fff) drop-shadow(0 10px 8px rgba(0,0,0,0.35))',
              }}
            />

            {burst > 0 && !reduce && (
              <span key={burst} aria-hidden="true" className="pointer-events-none absolute inset-0 grid place-items-center">
                <span className="absolute size-10 rounded-full border-[3px] border-white" style={{ animation: 'stage-burst 0.6s ease-out forwards' }} />
                {[0, 72, 144, 216, 288].map((deg) => (
                  <span key={deg} className="absolute h-1 w-3 rounded-full bg-white" style={{ '--a': `${deg}deg`, animation: 'stage-ray 0.55s ease-out forwards' }} />
                ))}
              </span>
            )}
          </motion.button>

          {/* name tag pops out while you play with it, stays upright */}
          <AnimatePresence>
            {active && (
              <motion.span
                role="status"
                style={{ rotate: counter, transformOrigin: '50% 0' }}
                initial={reduce ? false : { opacity: 0, scale: 0.3, y: -6 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.6, y: -4 }}
                transition={{ type: 'spring', stiffness: 520, damping: 15 }}
                className="pointer-events-none absolute left-1/2 top-full z-20 mt-1 -translate-x-1/2"
              >
                <span className="relative flex items-center gap-1 whitespace-nowrap rounded border border-espresso-900/10 bg-white px-1.5 py-0.5 text-[9.5px] font-bold leading-tight text-espresso-900 shadow-[0_5px_12px_-4px_rgba(0,0,0,0.45)]">
                  <span aria-hidden="true" className="absolute -top-[3px] left-1/2 size-1.5 -translate-x-1/2 rotate-45 border-l border-t border-espresso-900/10 bg-white" />
                  <span aria-hidden="true" className="size-1.5 rounded-full" style={{ background: theme.disc }} />
                  {product.name}
                </span>
              </motion.span>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </div>
  );
}

/** Packs hanging from a gold rail along the top of a `relative` banner. */
export default function HangingPacks() {
  return (
    <div className="pointer-events-none absolute inset-0 z-10">
      {/* the rail every thread is pinned to */}
      <span aria-hidden="true" className="absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-gold-600 via-gold-400 to-gold-600 shadow-[0_2px_6px_rgba(0,0,0,0.35)]" />
      <div className="relative mx-auto h-full max-w-[1500px]">
        {ITEMS.map((item, i) => <HangingPack key={item.side + item.id} item={item} index={i} />)}
      </div>
    </div>
  );
}
