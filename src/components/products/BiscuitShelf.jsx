import React, { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { PRODUCTS_CATALOG } from '../../data/products';

// Biscuit-range packs only (category "biscuits"), arranged as an arc: tallest in the middle.
// `s` scales the pack, `r` is its resting tilt, `y` drops the outer ones slightly.
const SHELF = [
  { id: 'chaipiyo',      s: 0.82, r: -9, y: 18, mobile: false, lg: true },
  { id: 'twister',       s: 0.92, r: -6, y: 10, mobile: false },
  { id: 'milk-touch',    s: 1.0,  r: -3, y: 4,  mobile: true  },
  { id: 'saltino',       s: 1.18, r: 0,  y: 0,  mobile: true  },
  { id: 'marie-delite',  s: 1.0,  r: 3,  y: 4,  mobile: true  },
  { id: 'glucose',       s: 0.92, r: 6,  y: 10, mobile: false },
  { id: 'bourbon',       s: 0.82, r: 9,  y: 18, mobile: false, lg: true },
];
const CENTRE = 3;

const OUTLINE =
  'drop-shadow(2px 0 0 #fff) drop-shadow(-2px 0 0 #fff) drop-shadow(0 2px 0 #fff) drop-shadow(0 -2px 0 #fff) drop-shadow(0 14px 12px rgba(0,0,0,0.38))';

function ShelfPack({ item, index, onPick }) {
  const reduce = useReducedMotion();
  const [hover, setHover] = useState(false);
  const product = PRODUCTS_CATALOG.find((p) => p.id === item.id);
  if (!product) return null;

  return (
    <div
      className={`relative shrink-0 ${item.mobile ? '' : item.lg ? 'hidden md:block' : 'hidden sm:block'}`}
      style={{ marginTop: item.y, zIndex: 10 - Math.abs(index - CENTRE), scale: item.s, transformOrigin: '50% 100%' }}
    >
      <motion.button
        type="button"
        onClick={onPick}
        onHoverStart={() => setHover(true)}
        onHoverEnd={() => setHover(false)}
        onFocus={() => setHover(true)}
        onBlur={() => setHover(false)}
        initial={reduce ? false : { y: 90, opacity: 0, rotate: item.r * 2 }}
        animate={{ y: 0, opacity: 1, rotate: item.r }}
        whileHover={reduce ? undefined : { y: -16, scale: 1.1, rotate: 0 }}
        whileTap={{ scale: 0.96 }}
        transition={{ type: 'spring', stiffness: 170, damping: 15, delay: 0.5 + Math.abs(index - CENTRE) * 0.1 }}
        aria-label={`${product.name}. Show all biscuits.`}
        className="relative block cursor-pointer rounded-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold-400"
      >
        <span
          className="block motion-safe:animate-[stage-float_4.5s_ease-in-out_infinite]"
          style={{ animationDelay: `${-index * 0.6}s` }}
        >
          <img
            src={product.image}
            alt=""
            draggable="false"
            className="h-auto w-[26vw] max-w-none object-contain sm:w-[17vw] md:w-[11.5vw] lg:w-[96px] xl:w-[100px]"
            style={{ filter: OUTLINE }}
          />
        </span>

        <AnimatePresence>
          {hover && (
            <motion.span
              role="status"
              initial={reduce ? false : { opacity: 0, scale: 0.4 / item.s, y: 8 }}
              animate={{ opacity: 1, scale: 1 / item.s, y: 0 }}
              exit={{ opacity: 0, scale: 0.6 / item.s, y: 4 }}
              transition={{ type: 'spring', stiffness: 520, damping: 16 }}
              className="pointer-events-none absolute bottom-full left-1/2 z-40 mb-1.5 -translate-x-1/2"
            >
              <span className="relative block whitespace-nowrap rounded bg-white px-1.5 py-0.5 text-[9.5px] font-bold leading-tight text-espresso-900 shadow-[0_5px_12px_-4px_rgba(0,0,0,0.5)]">
                {product.name}
                <span aria-hidden="true" className="absolute -bottom-[3px] left-1/2 size-1.5 -translate-x-1/2 rotate-45 bg-white" />
              </span>
            </motion.span>
          )}
        </AnimatePresence>
      </motion.button>
    </div>
  );
}

/** Biscuit packs standing on the banner's lower edge, with real biscuits spilled in front. */
export default function BiscuitShelf({ onPick }) {
  const reduce = useReducedMotion();

  return (
    <div className="relative z-20 mx-auto mt-10 w-full max-w-4xl translate-y-1/2 px-4 sm:px-6">
      {/* warm glow behind, soft shadow underneath */}
      <span aria-hidden="true" className="pointer-events-none absolute inset-x-[8%] -top-6 bottom-0 -z-10 bg-[radial-gradient(ellipse_at_50%_70%,rgba(255,206,120,0.45),transparent_68%)]" />
      <span aria-hidden="true" className="pointer-events-none absolute inset-x-[10%] -bottom-4 h-8 rounded-[50%] bg-black/25 blur-xl" />

      <div className="relative flex items-end justify-center gap-2 sm:gap-2 md:gap-4 lg:gap-5">
        {SHELF.map((item, i) => (
          <ShelfPack key={item.id} item={item} index={i} onPick={onPick} />
        ))}

        {/* real biscuits spilled in front (cut-outs from the product photography) */}
        {['marie', 'glucose'].map((name, i) => (
          <motion.img
            key={name}
            src={`/scroll-biscuits/${name}.png`}
            alt=""
            aria-hidden="true"
            draggable="false"
            initial={reduce ? false : { scale: 0.2, opacity: 0, y: -40 }}
            animate={{ scale: 1, opacity: 1, y: 0, rotate: i === 0 ? -14 : 18 }}
            transition={{ type: 'spring', stiffness: 220, damping: 14, delay: 1.1 + i * 0.15 }}
            className={`pointer-events-none absolute -bottom-7 z-30 size-11 object-contain sm:size-14 lg:size-20 ${i === 0 ? 'left-[8%] sm:left-[16%]' : 'right-[8%] sm:right-[15%]'}`}
            style={{ filter: 'drop-shadow(0 8px 6px rgba(0,0,0,0.4))' }}
          />
        ))}
      </div>
    </div>
  );
}
