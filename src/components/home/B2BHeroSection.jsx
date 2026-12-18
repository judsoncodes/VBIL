import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react';
import RoseCTAButton from '../common/RoseCTAButton';
import RoseMotif from '../common/RoseMotif';
import { useB2BCart } from '../../context/B2BCartContext';

const carouselButtonClass =
  'grid size-9 shrink-0 place-items-center rounded-full border border-white/60 bg-espresso-900/80 text-white transition-colors hover:bg-white hover:text-espresso-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:size-10';

const heroActionClass =
  'min-h-11 max-w-full !whitespace-normal !px-4 !py-2.5 !text-[11px] tracking-[0.09em] 2xl:!px-5 2xl:!text-xs';

const slides = [
  ['A1', 'Rotary-cut biscuits', 'biscuits'],
  ['A2a', 'Rotary-moulded biscuits', 'biscuits'],
  ['B1', 'Bakery cookie packs', 'cookies'],
  ['B2', 'Bakery cookie cartons', 'cookies'],
  ['B3', 'Specialty cookies & biscuits'],
  ['B4', 'Bakery cookie jars', 'cookies'],
  ['C1', 'Papad favourites', 'papad'],
  ['C2', 'Papad rings, wheels & chips', 'papad'],
  ['D2', 'Pop Hooray! popcorn', 'corn-popcorn'],
  ['E2', 'Wafer biscuits · 90g', 'wafers'],
  ['E3', 'Wafer biscuits · 160g', 'wafers'],
  ['F1', 'Wafer rolls · 225g', 'wafers'],
  ['F2', 'Wafer rolls · 450g', 'wafers'],
  ['G1', 'Chocolate-coated snacks', 'coated'],
  ['H1', 'Excellence Foods namkeen', 'excellence'],
  ['H2', 'Excellence Foods sweets', 'excellence']
].map(([id, name, category]) => ({
  id,
  name,
  path: category ? `/products/${category}` : '/products',
  heroImage: `/campaign-editorial/studio-slides/${id}.webp`
}));

export default function B2BHeroSection() {
  const shouldReduceMotion = useReducedMotion();
  const { totalCases } = useB2BCart();
  const [activeIndex, setActiveIndex] = useState(0);
  const [autoplay, setAutoplay] = useState(null);
  const isPlaying = autoplay ?? !shouldReduceMotion;
  const slide = slides[activeIndex];

  useEffect(() => {
    if (!isPlaying) return;
    const nextIndex = (activeIndex + 1) % slides.length;
    const upcoming = new Image();
    upcoming.src = slides[nextIndex].heroImage;
    const timer = setTimeout(() => setActiveIndex(nextIndex), 6000);
    return () => clearTimeout(timer);
  }, [activeIndex, isPlaying]);

  // Staggered rise for the headline block (no overlay, nothing waits)
  const rise = (i) => shouldReduceMotion ? {} : {
    initial: { opacity: 0, y: 22 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.75, delay: 0.05 + i * 0.1, ease: [0.22, 1, 0.36, 1] },
  };

  function changeSlide(direction) {
    setAutoplay(false);
    setActiveIndex(index => (index + direction + slides.length) % slides.length);
  }

  return (
    <section aria-labelledby="home-hero-title" className="grid bg-cream-50 text-espresso-900 lg:grid-cols-[42%_58%] lg:min-h-[clamp(30rem,40vw,40rem)] xl:grid-cols-[40%_60%]">
      <div className="relative isolate flex min-w-0 items-center overflow-hidden bg-gradient-to-br from-cream-100 to-gold-100 px-6 py-8 max-[360px]:px-5 sm:px-10 sm:py-12 lg:py-14 lg:pl-[clamp(2rem,3.6vw,5rem)] lg:pr-7 xl:pr-8">
        <RoseMotif
          alt=""
          aria-hidden="true"
          size="clamp(19rem, 88%, 42rem)"
          className="pointer-events-none absolute -left-[12%] top-1/2 -z-10 -translate-y-[44%] select-none opacity-[0.04]"
        />

        <div className="flex w-full flex-col items-start gap-5 lg:gap-7">
          <motion.p {...rise(0)} className="inline-flex flex-wrap items-center gap-x-2.5 gap-y-1 rounded-sm border border-gold-500/45 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.1em] sm:px-3 sm:text-[11px]">
            <span className="border-r border-gold-500/40 pr-2.5 font-serif font-bold text-maroon-950">Est. 1987</span>
            <span>Direct factory B2B supply</span>
          </motion.p>

          <motion.h1 {...rise(1)} id="home-hero-title" className="max-w-[14em] font-display text-[clamp(1.875rem,7.5vw,3rem)] font-normal leading-[1.08] tracking-tight lg:text-[clamp(2rem,2.85vw,3.5rem)]">
            Oven Fresh Bakery Craft &amp; Bulk Direct Supply of{' '}
            <img
              src="/rose_text_logo.png"
              alt="ROSE"
              width={720}
              height={255}
              className="mr-[0.08em] inline-block h-[1.2em] w-auto align-[-0.21em]"
            />{' '}
            Confectionery.
          </motion.h1>

          <motion.p {...rise(2)} className="max-w-xl text-sm font-medium leading-relaxed text-espresso-700 sm:text-base 2xl:text-lg">
            Supplying super-stockists, regional trade distributors, retail chains, and international exporters from our automated Hyderabad production facility.
          </motion.p>

          <motion.div {...rise(3)} className="flex flex-wrap items-center gap-x-3 gap-y-2.5 pt-1 sm:gap-x-4">
            <RoseCTAButton
              label="Build Wholesale Quote"
              href="#b2b-food-showcase"
              showGear
              className={heroActionClass}
            />
            <RoseCTAButton
              variant="ghost"
              label="Explore 50+ Product SKUs"
              to="/products"
              badgeCount={totalCases > 0 ? totalCases : undefined}
              className={heroActionClass}
            />
          </motion.div>
        </div>
      </div>

      <div
        role="region"
        aria-label="Product slideshow"
        className="relative aspect-[4/3] min-w-0 overflow-hidden bg-cream-200 sm:aspect-[3/2] lg:aspect-auto"
      >
        <AnimatePresence initial={false}>
          <motion.div
            key={slide.id}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.55, ease: 'easeInOut' }}
            className="absolute inset-0"
          >
            <Link
              to={slide.path}
              aria-label={'Explore ' + slide.name}
              className="block h-full w-full focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-white"
            >
              <img
                src={slide.heroImage}
                alt=""
                width={1448}
                height={1086}
                className="h-full w-full bg-[#afa49b] object-cover object-[center_68%] lg:max-xl:object-contain min-[1650px]:object-contain"
                fetchpriority={activeIndex === 0 ? 'high' : 'auto'}
              />
            </Link>
          </motion.div>
        </AnimatePresence>

        <div className="pointer-events-none absolute inset-x-0 bottom-0 px-2.5 pb-2.5 text-white min-[380px]:px-4 min-[380px]:pb-4 sm:px-6 sm:pb-6 lg:px-8 xl:pr-16">
          <div className="flex items-end justify-between gap-3">
            <p className="rounded-lg bg-espresso-900/80 px-2.5 py-2 font-display text-sm leading-tight sm:px-3 sm:text-xl" aria-live={isPlaying ? 'off' : 'polite'}>
              {slide.name}
            </p>
            <div className="pointer-events-auto flex shrink-0 gap-1.5 sm:gap-2">
              <button
                type="button"
                aria-label="Previous slide"
                onClick={() => changeSlide(-1)}
                className={carouselButtonClass}
              >
                <ChevronLeft size={18} aria-hidden="true" />
              </button>
              <button
                type="button"
                aria-label={isPlaying ? 'Pause slideshow' : 'Play slideshow'}
                onClick={() => setAutoplay(!isPlaying)}
                className={carouselButtonClass}
              >
                {isPlaying ? <Pause size={15} aria-hidden="true" /> : <Play size={15} aria-hidden="true" />}
              </button>
              <button
                type="button"
                aria-label="Next slide"
                onClick={() => changeSlide(1)}
                className={carouselButtonClass}
              >
                <ChevronRight size={18} aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
