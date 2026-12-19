import React, { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Minus, Plus, Search } from 'lucide-react';
import { PRODUCTS_CATALOG } from '../../data/products';
import { CATEGORIES_LIST } from '../../data/navigation';
import ProductImage from '../common/ProductImage';
import { CategoryTag, THEMES } from '../common/ProductStage';
import SectionHeader from '../common/SectionHeader';
import { useB2BCart } from '../../context/B2BCartContext';
import RoseCTAButton from '../common/RoseCTAButton';

const showcaseCategories = [{ id: 'all', name: 'All Products' }, ...CATEGORIES_LIST];

function QuoteCard({ product, index }) {
  const reduce = useReducedMotion();
  const [variantIndex, setVariantIndex] = useState(0);
  const [cases, setCases] = useState(5);
  const { addToCart, cartItems } = useB2BCart();
  const variant = product.variants[variantIndex];
  const quotedItem = cartItems.find(item => item.productId === product.id && item.variant === variant.weight);
  const theme = THEMES[product.category] || THEMES.biscuits;

  return (
    <motion.article
      initial={reduce ? false : { opacity: 0, y: 28, scale: 0.94 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ type: 'spring', stiffness: 260, damping: 22, delay: Math.min(index, 8) * 0.045 }}
      whileHover={reduce ? undefined : { y: -6 }}
      className="group snap-start flex flex-col shrink-0 sm:w-[calc((100%-1.5rem)/2)] lg:w-[calc((100%-4.5rem)/4)] rounded-xl bg-white p-2 sm:rounded-2xl sm:p-3 shadow-[0_14px_30px_-18px_rgba(36,26,21,0.35)] ring-1 ring-espresso-900/5 transition-shadow duration-300 hover:shadow-[0_26px_44px_-18px_var(--glow)]"
      style={{ '--glow': theme.disc }}
    >
      <ProductImage product={product} variant={variant} className="aspect-[4/3.1] max-sm:aspect-[1/0.8]" />

      <div className="flex flex-1 flex-col px-0.5 pb-0.5 pt-2 sm:px-1.5 sm:pb-1 sm:pt-4">
        <div className="hidden sm:block"><CategoryTag product={product} /></div>
        <h3 className="mt-1 line-clamp-2 font-serif text-[13px] font-bold leading-tight text-espresso-900 sm:line-clamp-none sm:text-lg">{product.name}</h3>

        {product.variants.length > 1 && (
          <div className="mt-2 flex flex-wrap items-center gap-1 sm:mt-3 sm:gap-1.5" role="group" aria-label="Pack sizes">
            {product.variants.map((pack, i) => (
              <button
                key={pack.weight}
                type="button"
                aria-pressed={variantIndex === i}
                onClick={() => setVariantIndex(i)}
                className={'rounded-full border px-2 py-0.5 text-[10px] font-bold transition-colors sm:px-2.5 sm:py-1 sm:text-[11px] ' + (
                  variantIndex === i
                    ? 'border-espresso-900 bg-espresso-900 text-white'
                    : 'border-espresso-900/15 bg-cream-50 text-espresso-700 hover:border-espresso-900/40'
                )}
              >
                {pack.weight}
              </button>
            ))}
          </div>
        )}

        <div className="mt-2 flex items-end justify-between gap-2 sm:mt-3" aria-live="polite">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-wider text-espresso-400">{variant.weight}</p>
            {variant.detail && <p className="hidden text-[11px] text-espresso-600 sm:block">{variant.detail}</p>}
          </div>
          <p className="font-serif text-lg font-bold leading-none text-maroon-600 sm:text-2xl">{variant.mrp}</p>
        </div>

        <div className="mt-2 space-y-2 border-t border-dashed border-espresso-900/15 pt-2 sm:mt-4 sm:space-y-2.5 sm:pt-3">
          <div className="flex items-center justify-between gap-2 text-xs">
            <span className="hidden font-bold text-espresso-700 sm:inline">Inquiry volume</span>
            <div className="flex items-center overflow-hidden rounded-full border border-espresso-900/15 bg-cream-50">
              <button
                type="button"
                onClick={() => setCases(current => Math.max(1, current - 5))}
                aria-label="Decrease by five cases"
                className="px-2 py-1 transition-colors hover:bg-maroon-600 hover:text-white sm:px-2.5 sm:py-1.5"
              >
                <Minus size={13} aria-hidden="true" />
              </button>
              <span className="min-w-[3.5rem] text-center text-[11px] sm:min-w-[4.5rem] sm:text-xs font-bold tabular-nums">{cases} cases</span>
              <button
                type="button"
                onClick={() => setCases(current => current + 5)}
                aria-label="Increase by five cases"
                className="px-2 py-1 transition-colors hover:bg-maroon-600 hover:text-white sm:px-2.5 sm:py-1.5"
              >
                <Plus size={13} aria-hidden="true" />
              </button>
            </div>
          </div>
          <RoseCTAButton
            variant="primary"
            size="compact"
            label={'Add ' + cases + ' Cases to Quote'}
            className="w-full justify-center"
            onClick={() => addToCart(product, variant.weight, cases)}
          />
          {quotedItem && (
            <p className="text-center text-xs font-semibold text-maroon-700" role="status">
              {quotedItem.cases} cases in your quote
            </p>
          )}
        </div>
      </div>
    </motion.article>
  );
}

export default function ScrollableFoodShowcase() {
  const [activeCategory, setActiveCategory] = useState('all');
  const [progress, setProgress] = useState({ ratio: 0, thumb: 1 });
  const [query, setQuery] = useState('');
  const scrollContainerRef = useRef(null);
  const drag = useRef({ active: false, moved: false, startX: 0, startLeft: 0 });
  const q = query.trim().toLowerCase();
  const displayProducts = PRODUCTS_CATALOG
    .filter(product => activeCategory === 'all' || product.category === activeCategory)
    .filter(product => !q || product.name.toLowerCase().includes(q));

  // Mouse drag-to-scroll (touch already scrolls natively)
  const onPointerDown = (e) => {
    if (e.pointerType !== 'mouse' || e.button !== 0) return;
    const el = scrollContainerRef.current;
    drag.current = { active: true, moved: false, startX: e.clientX, startLeft: el.scrollLeft };
  };
  const onPointerMove = (e) => {
    const d = drag.current;
    if (!d.active) return;
    const dx = e.clientX - d.startX;
    if (Math.abs(dx) > 6) {
      d.moved = true;
      scrollContainerRef.current.style.scrollSnapType = 'none';
    }
    if (d.moved) scrollContainerRef.current.scrollLeft = d.startLeft - dx;
  };
  const endDrag = () => {
    if (!drag.current.active) return;
    drag.current.active = false;
    scrollContainerRef.current.style.scrollSnapType = '';
  };
  const onClickCapture = (e) => {
    if (drag.current.moved) { e.preventDefault(); e.stopPropagation(); drag.current.moved = false; }
  };
  const onKeyDown = (e) => {
    if (e.target !== e.currentTarget) return;
    if (e.key === 'ArrowRight') { e.preventDefault(); scroll(0.5); }
    if (e.key === 'ArrowLeft') { e.preventDefault(); scroll(-0.5); }
  };

  const updateProgress = useCallback(() => {
    const el = scrollContainerRef.current;
    if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    setProgress({ ratio: max > 0 ? el.scrollLeft / max : 0, thumb: Math.min(1, el.clientWidth / el.scrollWidth) });
  }, []);

  useEffect(() => { updateProgress(); }, [activeCategory, updateProgress]);

  const scroll = (direction) => {
    const container = scrollContainerRef.current;
    container.scrollBy({ left: direction * container.clientWidth, behavior: 'smooth' });
  };

  return (
    <section id="b2b-food-showcase" className="scroll-mt-32 py-12 sm:py-14 bg-gradient-to-b from-cream-100 via-cream-100 to-cream-50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap md:items-end justify-between mb-8 gap-4">
          <SectionHeader
            title="Explore the Current Product Range"
            subtitle="Browse ROSE and Excellence products, select a pack size, and build a wholesale quote."
            center={false}
            className="!mb-0"
          />
          <div className="flex items-center gap-2.5">
            <button type="button" onClick={() => scroll(-1)} aria-label="Scroll products left" className="grid size-11 place-items-center rounded-full border border-espresso-900/15 bg-white shadow-sm transition-colors hover:bg-maroon-600 hover:text-white">
              <ChevronLeft size={20} aria-hidden="true" />
            </button>
            <button type="button" onClick={() => scroll(1)} aria-label="Scroll products right" className="grid size-11 place-items-center rounded-full border border-espresso-900/15 bg-white shadow-sm transition-colors hover:bg-maroon-600 hover:text-white">
              <ChevronRight size={20} aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className="mb-5 flex items-center gap-2 overflow-x-auto pb-2">
          {showcaseCategories.map(category => {
            const active = activeCategory === category.id;
            return (
              <button
                key={category.id}
                type="button"
                aria-pressed={active}
                onClick={() => {
                  setActiveCategory(category.id);
                  scrollContainerRef.current.scrollLeft = 0;
                }}
                className={'relative whitespace-nowrap rounded-full border px-4 py-2 text-xs font-bold transition-colors ' + (
                  active ? 'border-transparent text-white' : 'border-espresso-900/10 bg-white text-espresso-800 hover:border-espresso-900/30'
                )}
              >
                {active && (
                  <motion.span
                    layoutId="showcase-pill"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    className="absolute inset-0 rounded-full bg-maroon-600 shadow-md"
                  />
                )}
                <span className="relative">{category.name}</span>
              </button>
            );
          })}
          <label className="relative ml-auto hidden shrink-0 sm:block">
            <span className="sr-only">Search products</span>
            <Search aria-hidden="true" size={14} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-espresso-400" />
            <input
              type="search"
              value={query}
              onChange={(e) => { setQuery(e.target.value); if (scrollContainerRef.current) scrollContainerRef.current.scrollLeft = 0; }}
              placeholder={`Search ${displayProducts.length} products`}
              className="w-52 rounded-full border border-espresso-900/10 bg-white py-2 pl-8 pr-3 text-xs text-espresso-900 placeholder:text-espresso-400 focus:border-maroon-600 focus:outline-none focus:ring-1 focus:ring-maroon-600"
            />
          </label>
        </div>

        <div
          ref={scrollContainerRef}
          onScroll={updateProgress}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={endDrag}
          onPointerLeave={endDrag}
          onClickCapture={onClickCapture}
          onKeyDown={onKeyDown}
          tabIndex={0}
          role="region"
          aria-label="Products. Use left and right arrow keys to scroll."
          className="flex cursor-grab snap-x snap-mandatory gap-3 max-sm:grid max-sm:auto-cols-[calc((100%-0.75rem)/2)] max-sm:grid-flow-col max-sm:grid-rows-2 sm:gap-6 overflow-x-auto px-1 pb-6 pt-4 [scrollbar-width:none] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-maroon-600 active:cursor-grabbing [&::-webkit-scrollbar]:hidden"
        >
          <AnimatePresence mode="popLayout" initial={false}>
            {displayProducts.map((product, i) => <QuoteCard key={activeCategory + product.id} product={product} index={i} />)}
          </AnimatePresence>
          {displayProducts.length === 0 && (
            <p className="w-full py-16 text-center text-sm text-espresso-600">
              No products match &ldquo;{query}&rdquo;. Try a shorter name, or <button type="button" className="font-bold text-maroon-600 underline" onClick={() => setQuery('')}>clear the search</button>.
            </p>
          )}
        </div>

        {/* scroll progress */}
        <div aria-hidden="true" className="mx-auto mt-1 h-1 max-w-xs overflow-hidden rounded-full bg-espresso-900/10">
          <div
            className="h-full rounded-full bg-gradient-to-r from-gold-500 to-maroon-600 transition-[margin] duration-150"
            style={{ width: `${progress.thumb * 100}%`, marginLeft: `${progress.ratio * (1 - progress.thumb) * 100}%` }}
          />
        </div>
      </div>
    </section>
  );
}
