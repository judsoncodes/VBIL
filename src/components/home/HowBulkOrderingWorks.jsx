import React from 'react';
import { ChevronRight, ClipboardList, PackageSearch, Truck } from 'lucide-react';
import RoseCTAButton from '../common/RoseCTAButton';

const STEPS = [
  {
    icon: PackageSearch,
    title: 'Choose products and cases',
    description: 'Browse the ROSE range and add the products and quantities you want to your quote.',
    accent: 'border-maroon-600',
    tile: 'bg-maroon-100 text-maroon-700',
  },
  {
    icon: ClipboardList,
    title: 'Review and request a quote',
    description: 'Check your selection, add your company details and send the request. No upfront payment is required.',
    accent: 'border-gold-500',
    tile: 'bg-gold-200 text-gold-600',
  },
  {
    icon: Truck,
    title: 'Get pricing and a timeline',
    description: 'Our trade team checks stock, applies volume pricing and sends you a proforma invoice with the delivery timeline.',
    accent: 'border-maroon-950',
    tile: 'bg-rosePink-300 text-maroon-950',
  },
];

export default function HowBulkOrderingWorks() {
  return (
    <section
      aria-labelledby="bulk-ordering-title"
      className="border-t border-gold-500/20 bg-rosePink-100 py-12 sm:py-14"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto mb-8 max-w-2xl text-center sm:mb-10">
          <h2 id="bulk-ordering-title" className="font-display text-3xl leading-tight tracking-tight text-espresso-900 sm:text-4xl lg:text-5xl">
            How bulk ordering works
          </h2>
          <p className="mx-auto mt-3 max-w-lg text-sm leading-relaxed text-espresso-600 sm:text-base">
            Request a wholesale quote directly from ROSE in three steps.
          </p>
        </div>

        <ol role="list" className="grid gap-4 md:grid-cols-3 md:gap-8">
          {STEPS.map(({ icon: Icon, title, description, accent, tile }, index) => (
            <li
              key={title}
              className={`relative grid grid-cols-[2.5rem_minmax(0,1fr)] items-start gap-3.5 rounded-xl border-t-4 bg-cream-50 p-4 shadow-warm sm:gap-4 sm:p-6 md:flex md:flex-col ${accent}`}
            >
              <span className={`grid size-10 place-items-center rounded-lg md:size-12 ${tile}`}>
                <Icon aria-hidden="true" className="size-5 md:size-6" />
              </span>

              <div>
                <p className="text-[11px] font-bold uppercase tracking-widest text-espresso-600">Step {index + 1}</p>
                <h3 className="mt-1 font-display text-xl font-semibold leading-snug text-espresso-900 lg:text-2xl">
                  {title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-espresso-600">{description}</p>
              </div>

              {index < STEPS.length - 1 && (
                <span
                  aria-hidden="true"
                  className="absolute -right-7 top-1/2 z-10 hidden size-6 -translate-y-1/2 place-items-center rounded-full border border-gold-500/40 bg-cream-50 text-maroon-950 md:grid"
                >
                  <ChevronRight className="size-4" />
                </span>
              )}
            </li>
          ))}
        </ol>

        <div className="mt-7 text-center sm:mt-8">
          <RoseCTAButton label="Build a wholesale quote" href="#b2b-food-showcase" className="max-w-full !whitespace-normal" />
        </div>
      </div>
    </section>
  );
}
