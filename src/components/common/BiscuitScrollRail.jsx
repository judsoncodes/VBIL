import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion';
import { PRODUCTS_CATALOG } from '../../data/products';

// Photographic cut-outs from the ROSE product photography (public/scroll-biscuits).
// One is picked at random per page load; the rail takes on that flavour's colour.
// `productId` links each biscuit to its entry in PRODUCTS_CATALOG so the popup name always matches.
const BISCUITS = [
  { id: 'marie',      productId: 'marie-delite',          from: '#E2B65E', to: '#B77F2A' },
  { id: 'cookie',     productId: 'butter-cookie',         from: '#E8C27E', to: '#C49132' },
  { id: 'glucose',    productId: 'glucose',               from: '#E2B65E', to: '#C98F36' },
  { id: 'coconut',    productId: 'coconut-cookie',        from: '#E8C27E', to: '#9C7041' },
  { id: 'rusk',       productId: 'plain-rusk',            from: '#E0A030', to: '#B8741E' },
  { id: 'choco',      productId: 'dark-choco-bounty',     from: '#9A6446', to: '#4A2A1A' },
  { id: 'strawberry', productId: 'wafer-roll-strawberry', from: '#EFA9B1', to: '#C9606C' },
];
const SIZE = 52; // px, thumb box

/**
 * Custom scrollbar for the landing page. The thumb is a cut-out ROSE biscuit that rolls as you
 * scroll. Drag it or click the track to jump. Native scrolling (wheel, keys, touch) is untouched.
 */
export default function BiscuitScrollRail() {
  const reduce = useReducedMotion();
  const [biscuit] = useState(() => BISCUITS[Math.floor(Math.random() * BISCUITS.length)]);
  const [dragging, setDragging] = useState(false);
  const [hovering, setHovering] = useState(false);
  const trackRef = useRef(null);
  const product = PRODUCTS_CATALOG.find((p) => p.id === biscuit.productId);
  const showTip = dragging || hovering;
  const { scrollY, scrollYProgress } = useScroll();
  const smooth = useSpring(scrollYProgress, { stiffness: 220, damping: 30, restDelta: 0.0005 });
  const progress = reduce ? scrollYProgress : smooth;
  const top = useTransform(progress, (v) => {
    const p = Math.min(Math.max(v, 0), 1);
    return `calc(${p * 100}% - ${p * SIZE}px)`;
  });
  // Rolls continuously with scroll distance (about one turn per 1,800px).
  const spin = useSpring(useTransform(scrollY, (y) => (reduce ? 0 : y * 0.2)), { stiffness: 160, damping: 24 });

  // Match the wide-screen scrollbar styling while the landing page is mounted.
  useEffect(() => {
    document.documentElement.classList.add('hide-native-scrollbar');
    return () => document.documentElement.classList.remove('hide-native-scrollbar');
  }, []);

  function scrollToPointer(clientY) {
    const el = trackRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const p = Math.min(Math.max((clientY - rect.top - SIZE / 2) / (rect.height - SIZE), 0), 1);
    const max = document.documentElement.scrollHeight - window.innerHeight;
    window.scrollTo({ top: p * max, behavior: 'auto' });
  }

  return (
    <div
      ref={trackRef}
      aria-hidden="true"
      onPointerDown={(e) => { e.currentTarget.setPointerCapture(e.pointerId); setDragging(true); scrollToPointer(e.clientY); }}
      onPointerMove={(e) => { if (e.currentTarget.hasPointerCapture(e.pointerId)) scrollToPointer(e.clientY); }}
      onPointerUp={() => setDragging(false)}
      onPointerCancel={() => setDragging(false)}
      className="fixed bottom-4 right-0 top-24 z-30 hidden w-14 touch-none select-none xl:block"
      style={{ cursor: dragging ? 'grabbing' : 'pointer' }}
    >
      <div className="absolute inset-y-0 right-[24px] w-[3px] rounded-full bg-espresso-900/10" />
      <motion.div
        style={{ scaleY: progress, backgroundImage: `linear-gradient(to bottom, ${biscuit.from}, ${biscuit.to})` }}
        className="absolute inset-y-0 right-[24px] w-[3px] origin-top rounded-full"
      />

      <motion.div
        style={{ top, width: SIZE, height: SIZE }}
        className="absolute right-0 flex items-center justify-center"
      >
        {/* Product name shown while interacting with the biscuit. */}
        <AnimatePresence>
          {showTip && product && (
            <motion.div
              initial={{ opacity: 0, x: 8, scale: 0.96 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, x: 8, scale: 0.96 }}
              transition={{ duration: reduce ? 0 : 0.2, ease: 'easeOut' }}
              className="absolute right-full mr-2 whitespace-nowrap rounded-md bg-espresso-900 px-2.5 py-1 text-xs font-semibold text-cream-100 shadow-md"
            >
              {product.name}
            </motion.div>
          )}
        </AnimatePresence>
        {/* shadow stays fixed while the biscuit turns inside */}
        <div
          onPointerEnter={(e) => { if (e.pointerType === 'mouse') setHovering(true); }}
          onPointerLeave={() => setHovering(false)}
          className="flex size-full items-center justify-center transition-transform duration-200"
          style={{ filter: 'drop-shadow(0 6px 5px rgba(36,26,21,0.4))', transform: dragging ? 'scale(1.14)' : 'scale(1)' }}
        >
          <motion.img
            src={`/scroll-biscuits/${biscuit.id}.png`}
            alt=""
            draggable="false"
            style={{ rotate: spin }}
            className="max-h-full max-w-full object-contain"
          />
        </div>
      </motion.div>
    </div>
  );
}
