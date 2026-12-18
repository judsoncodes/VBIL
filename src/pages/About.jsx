import React from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, Settings, Microscope, PackageCheck, Quote } from 'lucide-react';
import Layout from '../components/layout/Layout';
import SectionHeader from '../components/common/SectionHeader';
import HeritageBadge from '../components/common/HeritageBadge';
import RoseMotif from '../components/common/RoseMotif';
import { COMPANY_DETAILS } from '../data/company';

const FACILITY_FEATURES = [
  {
    icon: Settings,
    image: '/factory/continuous_band_oven.jpg',
    title: 'Continuous Band Ovens',
    description: 'Automated 180°C continuous band ovens ensure precise temperature baking and uniform crispness across all 100+ tons per day.'
  },
  {
    icon: Microscope,
    image: '/factory/rotary_moulding_line.jpg',
    title: 'In-House QA Laboratory',
    description: 'Every batch undergoes rigorous quality testing for moisture levels, sensory taste profile, and microbiological purity before packaging.'
  },
  {
    icon: PackageCheck,
    image: '/factory/flow_wrapping_line.jpg',
    title: 'Export-Grade Seals',
    description: 'Nitrogen-flushed, moisture-proof metallic foil wrapping preserves crispness during domestic distribution and long export container transit.'
  }
];

const STATS = [
  { value: '35+', label: 'Years of heritage' },
  { value: '50+', label: 'Product varieties' },
  { value: '20+', label: 'Export nations' },
  { value: '100+', label: 'Tons per day' }
];

function Reveal({ children, delay = 0, className = '' }) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      initial={reduce ? false : { opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

function LeaderCard({ person, role, accent }) {
  return (
    <article className="group flex flex-col gap-6 rounded-3xl border border-espresso-950/10 bg-white p-6 shadow-warm transition-shadow hover:shadow-warm-hover sm:flex-row sm:p-8">
      <div className="h-44 w-36 shrink-0 self-center overflow-hidden rounded-2xl border-2 border-gold-500/40 bg-espresso-950 shadow-md sm:self-start">
        <img
          src={person.image}
          alt={person.name}
          loading="lazy"
          className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
        />
      </div>
      <div className="flex-1 space-y-2 text-center sm:text-left">
        <span className={'inline-block rounded px-2.5 py-1 text-[10px] font-extrabold uppercase tracking-widest ' + accent}>
          {role}
        </span>
        <h3 className="font-display text-2xl font-semibold text-espresso-950">{person.name}</h3>
        <p className="text-xs font-bold text-gold-600">{person.birthPlace || person.experience}</p>
        <p className="pt-1 text-sm leading-relaxed text-espresso-700">{person.bio}</p>
      </div>
    </article>
  );
}

export default function About() {
  const { chairman, md } = COMPANY_DETAILS.leadership;

  return (
    <Layout
      title="About Us | Veeramani Biscuit Industries Pvt. Ltd. (ROSE)"
      description="Learn about Veeramani Biscuit Industries Pvt. Ltd. (brand: ROSE), founded in 1987 in Hyderabad by Founder Sri D.S. Jabamany and Managing Director P.J.E. Rajiah."
    >
      {/* 1. Rich Textured Hero Band */}
      <section className="py-20 lg:py-24 bg-gradient-to-b from-maroon-950 via-maroon-900 to-maroon-950 text-cream-100 text-center relative overflow-hidden tactile-paper-grain border-b border-gold-500/30">

        {/* Soft Radial Ambient Glow & Rose Watermark */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-gold-500/10 via-transparent to-transparent pointer-events-none"></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-[0.04] pointer-events-none text-gold-400">
          <RoseMotif size={480} strokeWidth={1} />
        </div>

        <div className="max-w-4xl mx-auto px-4 relative z-10">

          {/* Refined Navigation & Breadcrumb Row */}
          <div className="flex items-center justify-center gap-3 mb-6">
            <button
              type="button"
              onClick={() => window.history.length > 1 ? window.history.back() : window.location.href = '/'}
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-cream-100/10 hover:bg-cream-100/20 text-cream-100 text-xs font-bold transition-all border border-cream-100/20 hover:border-gold-500/50 group cursor-pointer shadow-sm"
            >
              <svg className="w-4 h-4 text-gold-400 group-hover:-translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
              </svg>
              <span>Go Back</span>
            </button>
            <span className="text-cream-400/40 text-xs">•</span>
            <Link to="/" className="text-xs text-cream-300 hover:text-gold-400 font-semibold transition-colors">
              Home
            </Link>
            <span className="text-cream-400/40 text-xs">/</span>
            <span className="text-xs text-gold-400 font-bold">About VBIL</span>
          </div>

          {/* Restyled Small-Caps Eyebrow Chip */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest text-gold-400 bg-maroon-950/80 border border-gold-500/30 shadow-xs mb-4">
            <span>ESTD. 1987 • COMPANY OVERVIEW &amp; STORY</span>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-display font-normal text-cream-100 tracking-tight leading-tight">
            35+ Years of Bakery Excellence
          </h1>

          <p className="mt-4 text-cream-200 font-sans text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
            From humble beginnings on the outskirts of Hyderabad to an international FMCG manufacturer exporting to 20+ countries.
          </p>
        </div>
      </section>

      {/* 2. Brand story with photography */}
      <section className="relative bg-cream-100 pb-28 pt-16 sm:pt-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14">

            <Reveal className="space-y-6 text-center lg:col-span-6 lg:text-left">
              <span className="inline-block rounded-full border border-maroon-900/20 bg-maroon-900/10 px-3 py-1 text-xs font-bold uppercase tracking-widest text-maroon-900">
                Our Heritage &amp; Roots
              </span>
              <h2 className="font-display text-3xl font-normal leading-tight text-espresso-950 sm:text-4xl lg:text-5xl">
                The ROSE Brand Story
              </h2>
              <p className="text-base font-medium leading-relaxed text-espresso-700">
                Founded in 1987, Veeramani Biscuit Industries Pvt. Ltd. (formerly VBIPL/VBIL) started with a simple commitment: providing wholesome, delicious, and affordable biscuits to households across Southern India.
              </p>
              <p className="text-base leading-relaxed text-espresso-700">
                Our founder, <strong className="text-maroon-900">Sri D.S. Jabamany</strong>, started his journey as a hard-working street vendor and hand-packer from Oyangudi village in Thoothukudi District, Tamil Nadu. Through relentless dedication and insistence on pure quality, he built our Turkayamjal manufacturing facility on the outskirts of Hyderabad.
              </p>
              <p className="text-base leading-relaxed text-espresso-700">
                Today, under the leadership of Managing Director <strong className="text-maroon-900">P.J.E. Rajiah</strong> and our flagship brand <strong className="text-maroon-900">"ROSE"</strong>, we bake over 50+ product varieties including Marie, Osmania cookies, cream wafers, rusks, and spicy papads across automated continuous band oven lines.
              </p>
              <div className="flex flex-wrap justify-center gap-3 pt-2 lg:justify-start">
                <Link to="/products" className="inline-flex min-h-11 items-center gap-2 rounded-full bg-maroon-900 px-6 text-sm font-bold text-gold-400 transition-colors hover:bg-maroon-950">
                  See our products <ArrowRight size={16} aria-hidden="true" />
                </Link>
                <Link to="/infrastructure" className="inline-flex min-h-11 items-center rounded-full border border-espresso-900/25 px-6 text-sm font-semibold text-espresso-800 transition-colors hover:bg-espresso-900/5">
                  Tour the factory
                </Link>
              </div>
            </Reveal>

            {/* Photo collage: product campaign shot, factory photo, heritage seal */}
            <Reveal delay={0.1} className="relative lg:col-span-6">
              <div className="relative mx-auto max-w-xl pb-14 pr-8 sm:pr-12">
                <div className="overflow-hidden rounded-3xl border-2 border-gold-500/40 bg-espresso-950 shadow-2xl">
                  <img
                    src="/campaign-editorial/rose-favourites.webp"
                    alt="ROSE Marie Delite, Osmania Cookies, Strawberry Wafer Roll and Biryani Papad"
                    width={1536}
                    height={1024}
                    loading="lazy"
                    className="aspect-[3/2] w-full object-cover"
                  />
                </div>
                <div className="absolute -bottom-0 right-0 w-[46%] overflow-hidden rounded-2xl border-4 border-cream-100 bg-espresso-950 shadow-xl">
                  <img
                    src="/factory/rotary_moulding_line.jpg"
                    alt="Rotary moulding line at the Turkayamjal plant"
                    loading="lazy"
                    className="aspect-[4/3] w-full object-cover"
                  />
                </div>
                <div className="absolute -left-2 top-6 z-10 sm:-left-5">
                  <HeritageBadge size="md" className="border-2 border-gold-500 bg-maroon-900/95 text-gold-400 shadow-xl" />
                </div>
                <p className="absolute bottom-3 left-0 max-w-[50%] text-[11px] font-bold uppercase tracking-[0.16em] text-maroon-900">
                  Turkayamjal Plant · Hyderabad
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 3. Raised stats panel overlapping both sections */}
      <div className="relative z-10 -mt-16 bg-cream-100 pb-16">
        <dl className="mx-auto grid max-w-5xl grid-cols-2 overflow-hidden rounded-2xl border-t-2 border-gold-500 bg-maroon-950 text-center shadow-[0_30px_60px_-20px_rgba(0,0,0,0.6)] md:grid-cols-4">
          {STATS.map(({ value, label }, i) => (
            <div
              key={label}
              className={'border-white/10 px-4 py-8 ' + (i % 2 === 1 ? 'border-l ' : '') + (i > 1 ? 'border-t md:border-t-0 ' : '') + (i > 0 ? 'md:border-l' : '')}
            >
              <dd className="font-display text-4xl text-gold-400 sm:text-5xl">{value}</dd>
              <dt className="mt-2 text-xs font-semibold uppercase tracking-widest text-cream-200">{label}</dt>
            </div>
          ))}
        </dl>
      </div>

      {/* 4. Leadership */}
      <section className="relative overflow-hidden border-t border-espresso-950/10 bg-cream-100 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            badge="Leadership & Legacy"
            title="Guided by Vision &amp; Operational Excellence"
            subtitle="Meet the leaders who shaped Veeramani Biscuit Industries into a trusted FMCG bakery brand."
            center={true}
          />

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2 lg:gap-8">
            <Reveal>
              <LeaderCard person={chairman} role={chairman.title} accent="bg-gold-500 text-espresso-950" />
            </Reveal>
            <Reveal delay={0.1}>
              <LeaderCard person={md} role={`${md.title} (MD Since ${md.mdSince})`} accent="border border-gold-500/30 bg-maroon-900 text-gold-400" />
            </Reveal>
          </div>

          <div className="mt-8 flex flex-wrap justify-center gap-x-8 gap-y-3 text-sm font-bold text-maroon-800">
            <Link to="/chairman" className="inline-flex items-center gap-1.5 hover:underline">Chairman profile <ArrowRight size={15} aria-hidden="true" /></Link>
            <Link to="/leadership" className="inline-flex items-center gap-1.5 hover:underline">Executive leadership <ArrowRight size={15} aria-hidden="true" /></Link>
          </div>
        </div>
      </section>

      {/* 5. Facility: real plant photography with the capability notes */}
      <section aria-labelledby="facility-heading" className="bg-espresso-900 py-16 text-cream-50 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto mb-10 max-w-3xl text-center sm:mb-12">
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.16em] text-gold-400">Turkayamjal Facility</p>
            <h2 id="facility-heading" className="font-display text-3xl font-semibold leading-tight tracking-tight sm:text-4xl lg:text-5xl">
              State-of-the-Art Baking &amp; Quality Systems
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-cream-200 sm:text-base">
              Our automated manufacturing plant combines traditional oven recipes with modern hygienic controls.
            </p>
          </div>

          <div className="grid gap-5 md:grid-cols-3 lg:gap-6">
            {FACILITY_FEATURES.map(({ icon: Icon, image, title, description }, i) => (
              <Reveal key={title} delay={i * 0.08}>
                <article className="group relative isolate flex h-full min-h-[24rem] flex-col justify-end overflow-hidden rounded-3xl border border-white/10 bg-espresso-950">
                  <img
                    src={image}
                    alt=""
                    loading="lazy"
                    className="absolute inset-0 -z-20 h-full w-full object-cover transition-transform duration-700 motion-safe:group-hover:scale-105"
                  />
                  <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[linear-gradient(0deg,rgba(33,21,15,0.96)_0%,rgba(33,21,15,0.88)_38%,rgba(33,21,15,0.25)_75%,rgba(33,21,15,0.05)_100%)]" />
                  <div className="p-6">
                    <div className="mb-3 flex size-10 items-center justify-center rounded-lg bg-gold-400 text-espresso-900">
                      <Icon size={20} aria-hidden="true" />
                    </div>
                    <h3 className="font-display text-xl font-semibold leading-tight">{title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-cream-100/85">{description}</p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Closing CTA */}
      <section className="relative isolate overflow-hidden bg-maroon-950 py-16 text-center text-cream-50">
        <div className="pointer-events-none absolute left-1/2 top-1/2 -z-10 -translate-x-1/2 -translate-y-1/2 text-gold-400 opacity-[0.05]">
          <RoseMotif size={460} strokeWidth={1} />
        </div>
        <div className="mx-auto max-w-3xl px-4">
          <Quote size={28} aria-hidden="true" className="mx-auto mb-4 text-gold-400" />
          <h2 className="font-display text-3xl font-semibold leading-tight sm:text-4xl">
            Partner with ROSE Biscuits for Wholesale Trade &amp; Exports
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-cream-100/85 sm:text-base">
            Supplying super-stockists, regional trade distributors, and international partners across 20+ countries.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-3">
            <Link
              to="/order-request"
              className="inline-flex min-h-11 items-center justify-center rounded-full bg-gold-400 px-7 text-sm font-bold text-espresso-900 transition-colors hover:bg-gold-200"
            >
              Request B2B Quote
            </Link>
            <Link
              to="/distributors"
              className="text-sm font-semibold text-cream-50 underline decoration-cream-400 underline-offset-4 hover:text-gold-400"
            >
              Distributor Inquiry
            </Link>
          </div>
        </div>
      </section>
    </Layout>
  );
}
