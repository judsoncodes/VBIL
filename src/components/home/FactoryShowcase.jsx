import React from 'react';
import SectionHeader from '../common/SectionHeader';
import RoseCTAButton from '../common/RoseCTAButton';
import TiltCard from '../common/TiltCard';
import { COMPANY_DETAILS } from '../../data/company';

const LINES = [
  { src: '/factory/rotary_moulding_line.jpg', title: 'Production line', text: 'Biscuits moulded and baked in a continuous flow.', accent: 'border-maroon-600' },
  { src: '/factory/continuous_band_oven.jpg', title: 'In-house quality lab', text: 'Batches tested for freshness, crispness and purity.', accent: 'border-gold-500' },
  { src: '/factory/flow_wrapping_line.jpg', title: 'Our Turkayamjal facility', text: 'Automated baking at 100+ tons a day.', accent: 'border-rosePink-600' },
];

// Figures come from company.js / heritage copy.
const STATS = [
  { value: `${new Date().getFullYear() - COMPANY_DETAILS.foundedYear}+`, label: 'Years baking' },
  { value: '100+', label: 'Tons per day' },
  { value: '50+', label: 'Product SKUs' },
  { value: '20+', label: 'Export countries' },
];

export default function FactoryShowcase() {
  return (
    <section className="relative overflow-hidden bg-espresso-900 py-14 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          dark
          badge="Our factory"
          title="Made in our own Turkayamjal plant"
          subtitle="Automated mixing, moulding and baking, with an in-house quality lab and sealed packing."
        />

        <div className="grid gap-6 md:grid-cols-3">
          {LINES.map((l) => (
            <TiltCard key={l.title} max={5} className="rounded-xl">
              <figure className="h-full overflow-hidden rounded-xl bg-white shadow-[0_18px_40px_-18px_rgba(36,26,21,0.35)] ring-1 ring-espresso-900/5">
                <img
                  src={l.src}
                  alt={l.title}
                  loading="lazy"
                  className="aspect-[4/3] w-full object-cover"
                />
                <figcaption className={`border-t-[3px] px-5 py-4 ${l.accent}`}>
                  <p className="font-serif text-lg font-bold text-espresso-900">{l.title}</p>
                  <p className="text-sm text-espresso-600">{l.text}</p>
                </figcaption>
              </figure>
            </TiltCard>
          ))}
        </div>

        {/* Raised stats panel overlapping the photo row */}
        <dl className="relative z-10 mx-auto mt-8 grid max-w-5xl grid-cols-2 overflow-hidden rounded-2xl border-t-2 border-gold-500 bg-maroon-950 text-center shadow-[0_30px_60px_-20px_rgba(0,0,0,0.7)] md:mt-10 md:grid-cols-4">
          {STATS.map(({ value, label }, i) => (
            <div
              key={label}
              className={`px-4 py-8 ${i % 2 === 1 ? 'border-l' : ''} ${i > 1 ? 'border-t md:border-t-0' : ''} ${i > 0 ? 'md:border-l' : ''} border-white/10`}
            >
              <dd className="font-display text-4xl text-gold-400 sm:text-5xl">{value}</dd>
              <dt className="mt-2 text-xs font-semibold uppercase tracking-widest text-cream-200">{label}</dt>
            </div>
          ))}
        </dl>

        <div className="mt-8 text-center">
          <RoseCTAButton variant="outline" label="Explore the factory" to="/infrastructure" />
        </div>
      </div>
    </section>
  );
}
