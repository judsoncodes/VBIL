import React from 'react';
import { Link } from 'react-router-dom';
import Layout from '../components/layout/Layout';
import SectionHeader from '../components/common/SectionHeader';
import ProcessSteps from '../components/common/ProcessSteps';
import RoseMotif from '../components/common/RoseMotif';
import RoseCTAButton from '../components/common/RoseCTAButton';
import { Scale, Thermometer, PackageCheck } from 'lucide-react';

// Figures and wording come from the original page copy.
const CHECKPOINTS = [
  {
    icon: Scale,
    title: 'Rotary Moulding Weight Check',
    text: 'Precision roller dies ensure uniform biscuit dimensions, crisp shape, and exact weight consistency before entering continuous band ovens.',
    spec: 'Uniform size and weight',
    img: '/factory/rotary_moulding_line.jpg',
    overlay: 'bg-gradient-to-t from-maroon-950 via-maroon-900/60 to-maroon-800/20',
    tile: 'bg-maroon-100 text-maroon-700',
  },
  {
    icon: Thermometer,
    title: 'Continuous Oven Moisture Control',
    text: 'Multi-zone gas-fired continuous band ovens maintain optimal bake temperatures (180°C) to guarantee golden color and perfect crunch.',
    spec: '180°C controlled bake',
    img: '/factory/continuous_band_oven.jpg',
    overlay: 'bg-gradient-to-t from-espresso-900 via-espresso-800/65 to-gold-600/25',
    tile: 'bg-gold-200 text-gold-600',
  },
  {
    icon: PackageCheck,
    title: 'Hygienic Flow-Wrap Packaging',
    text: 'Nitrogen-flushed metallic foil wrapping preserves crispness and aroma for extended shelf life during domestic distribution and export.',
    spec: 'Nitrogen-flushed foil',
    img: '/factory/flow_wrapping_line.jpg',
    overlay: 'bg-gradient-to-t from-maroon-950 via-maroon-950/65 to-rosePink-600/25',
    tile: 'bg-rosePink-300 text-maroon-950',
  },
];

const STATS = [
  { value: '100%', label: 'FSSAI Certified' },
  { value: '180°C', label: 'Controlled Oven Bake' },
  { value: '0%', label: 'Hand Contact Packaging' },
  { value: '20+', label: 'Export Nations Approved' },
];

export default function Quality() {
  return (
    <Layout
      title="Quality Control & Food Safety | Veeramani Biscuit Industries Pvt. Ltd."
      description="Quality assurance standards, laboratory testing, automated baking, and hygiene controls at Veeramani Biscuit Industries Pvt. Ltd. (ROSE)."
    >
      {/* 1. Hero Section matching Homepage Visual Tier */}
      <section className="py-20 lg:py-24 bg-gradient-to-b from-maroon-950 via-maroon-900 to-maroon-950 text-cream-100 text-center relative overflow-hidden tactile-paper-grain border-b border-gold-500/30">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-gold-500/10 via-transparent to-transparent pointer-events-none"></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-[0.04] pointer-events-none text-gold-400">
          <RoseMotif size={480} strokeWidth={1} />
        </div>

        <div className="max-w-4xl mx-auto px-4 relative z-10">
          {/* Navigation & Breadcrumb Row */}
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
            <span className="text-xs text-gold-400 font-bold">Quality Control</span>
          </div>

          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest text-gold-400 bg-maroon-950/80 border border-gold-500/30 shadow-xs mb-4">
            <span>UNCOMPROMISING FOOD SAFETY • FSSAI CERTIFIED</span>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-display font-normal text-cream-100 tracking-tight leading-tight">
            Quality Control &amp; Food Safety
          </h1>

          <p className="mt-4 text-cream-200 font-sans text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
            In-house laboratory testing, automated continuous band baking ovens, and nitrogen-sealed foil packaging ensuring purity in every bite.
          </p>
        </div>
      </section>

      {/* 2. Manufacturing Process Sequence */}
      <ProcessSteps />

      {/* 3. Laboratory Testing Protocols */}
      <section className="bg-gradient-to-b from-cream-100 to-gold-100 py-14 sm:py-16">
        <div className="mx-auto max-w-7xl space-y-12 px-4 sm:px-6 lg:px-8">

          <SectionHeader
            badge="Laboratory Testing Protocols"
            title="Raw Material, In-Process &amp; Final Batch Quality Checks"
            subtitle="Every single batch of ROSE biscuits, wafers, and papads undergoes rigorous sensory, moisture, and micro-biological testing at our Turkayamjal plant labs."
            center={true}
            className="!mb-0"
          />

          {/* The three checkpoints: factory photos under a colour overlay */}
          <ol role="list" className="grid gap-6 md:grid-cols-3">
            {CHECKPOINTS.map(({ icon: Icon, title, text, spec, img, overlay, tile }, i) => (
              <li key={title} className="group overflow-hidden rounded-xl bg-white shadow-[0_14px_30px_-16px_rgba(36,26,21,0.35)]">
                <div className="relative h-48 overflow-hidden sm:h-52">
                  <img
                    src={img}
                    alt=""
                    loading="lazy"
                    className="absolute inset-0 size-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className={`absolute inset-0 ${overlay}`} />
                  <span className="absolute left-4 top-4 rounded-full border border-white/40 bg-black/25 px-3 py-1 text-[11px] font-bold uppercase tracking-widest text-white backdrop-blur-sm">
                    Checkpoint {i + 1}
                  </span>
                  <span className={`absolute bottom-4 right-4 grid size-11 place-items-center rounded-xl shadow-md ring-2 ring-white/80 ${tile}`}>
                    <Icon className="size-6" aria-hidden="true" />
                  </span>
                  <h3 className="absolute inset-x-5 bottom-4 pr-14 font-serif text-xl font-bold leading-snug text-white">{title}</h3>
                </div>
                <div className="px-5 pb-6 pt-5">
                  <p className="text-sm leading-relaxed text-espresso-600">{text}</p>
                  <span className="mt-4 inline-block rounded-full border border-gold-500/40 bg-gold-100 px-3 py-1 text-xs font-bold text-maroon-700">
                    {spec}
                  </span>
                </div>
              </li>
            ))}
          </ol>

          {/* Quality Stats & Certifications Bar */}
          <dl className="grid grid-cols-2 overflow-hidden rounded-xl border-t-2 border-gold-500 bg-maroon-950 text-center text-cream-100 shadow-[0_26px_50px_-22px_rgba(0,0,0,0.6)] md:grid-cols-4">
            {STATS.map(({ value, label }, i) => (
              <div
                key={label}
                className={`px-4 py-8 border-white/10 ${i % 2 === 1 ? 'border-l' : ''} ${i > 1 ? 'border-t md:border-t-0' : ''} ${i > 0 ? 'md:border-l' : ''}`}
              >
                <dd className="font-display text-4xl text-gold-400 sm:text-5xl">{value}</dd>
                <dt className="mt-2 text-xs font-semibold uppercase tracking-widest text-cream-200">{label}</dt>
              </div>
            ))}
          </dl>

          {/* Trade Partnership Callout */}
          <div className="flex flex-col items-start justify-between gap-6 rounded-xl border-l-4 border-maroon-600 bg-white p-6 shadow-[0_12px_26px_-16px_rgba(36,26,21,0.3)] sm:flex-row sm:items-center sm:p-8">
            <div>
              <h3 className="font-serif text-xl font-bold text-espresso-900 sm:text-2xl">
                Request Certified Product Samples &amp; Quality Specifications
              </h3>
              <p className="mt-1.5 max-w-xl text-sm leading-relaxed text-espresso-600">
                Our QA laboratory provides batch certificates of analysis for wholesale stockists and export containers.
              </p>
            </div>

            <div className="flex shrink-0 flex-wrap items-center gap-3">
              <RoseCTAButton label="Request B2B Quote" to="/order-request" />
              <RoseCTAButton variant="ghost" label="Contact Quality Desk" to="/contact" />
            </div>
          </div>

        </div>
      </section>
    </Layout>
  );
}
