import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  CheckCircle2,
  FlaskConical,
  RotateCw,
  Flame,
  ShieldCheck,
  PackageCheck
} from 'lucide-react';
import SectionHeader from './SectionHeader';

// Cycles through the brand accents so the grid has rhythm without getting loud.
const ACCENTS = [
  { edge: 'border-maroon-600', tile: 'bg-maroon-100 text-maroon-700' },
  { edge: 'border-gold-500', tile: 'bg-gold-200 text-gold-600' },
  { edge: 'border-maroon-950', tile: 'bg-rosePink-300 text-maroon-950' },
];

const MANUFACTURING_STEPS = [
  {
    step: "01",
    title: "Raw Material Selection",
    icon: FlaskConical,
    description: "Every shipment of premium wheat flour, butter, sugar, and natural spices undergoes strict laboratory testing before entering dough mixers."
  },
  {
    step: "02",
    title: "Automated Mixing",
    icon: RotateCw,
    description: "High-precision automated dough mixers combine ingredients to exact moisture and elasticity tolerances for recipe batch consistency."
  },
  {
    step: "03",
    title: "Rotary Cutting & Moulding",
    icon: CheckCircle2,
    description: "Specialized rotary cutter and rotary moulder rollers shape Marie, Saltino, and Osmania cookies with uniform thickness and embossed branding."
  },
  {
    step: "04",
    title: "Continuous Band Baking",
    icon: Flame,
    description: "Multi-zone gas-fired continuous band ovens deliver precision temperature control, producing golden-brown bake color and optimal crispness."
  },
  {
    step: "05",
    title: "Quality & Hygiene Testing",
    icon: ShieldCheck,
    description: "Expert lab technicians test every batch for moisture levels, sensory texture, and strict micro-biological hygiene compliance."
  },
  {
    step: "06",
    title: "Untouched Foil Packaging",
    icon: PackageCheck,
    description: "High-speed automated flow-wrapping packs biscuits into nitrogen-flushed, moisture-proof foil seals for extended shelf life across domestic and export transit."
  }
];

export default function ProcessSteps({ className = "" }) {
  const shouldReduceMotion = useReducedMotion();

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: shouldReduceMotion ? 0 : 0.1,
        delayChildren: shouldReduceMotion ? 0 : 0.05
      }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: shouldReduceMotion ? 0 : 24 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: shouldReduceMotion ? 0 : 0.45, ease: [0.22, 1, 0.36, 1] }
    }
  };

  return (
    <section className={`bg-gradient-to-b from-cream-50 to-cream-100 py-14 sm:py-16 ${className}`}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          badge="Behind the Bake"
          title="From Raw Ingredients to Oven-Fresh Crunch"
          subtitle="Discover the 6-stage automated manufacturing process that guarantees pure taste and hygiene in every ROSE bite."
          center={true}
        />

        <motion.ol
          role="list"
          className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
        >
          {MANUFACTURING_STEPS.map((item, i) => {
            const Icon = item.icon;
            const accent = ACCENTS[i % ACCENTS.length];

            return (
              <motion.li
                key={item.step}
                variants={cardVariants}
                className={`relative overflow-hidden rounded-xl border-t-4 bg-white p-6 shadow-[0_14px_30px_-18px_rgba(36,26,21,0.3)] transition-shadow duration-300 hover:shadow-[0_18px_36px_-16px_rgba(36,26,21,0.38)] ${accent.edge}`}
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute right-4 top-2 select-none font-display text-6xl leading-none text-espresso-900/[0.06]"
                >
                  {item.step}
                </span>

                <span className={`relative grid size-12 place-items-center rounded-xl ${accent.tile}`}>
                  <Icon className="size-6" aria-hidden="true" />
                </span>

                <p className="relative mt-5 text-xs font-bold uppercase tracking-widest text-espresso-400">
                  Stage {item.step}
                </p>
                <h3 className="relative mt-1 font-serif text-xl font-bold text-espresso-900">
                  {item.title}
                </h3>
                <p className="relative mt-2.5 text-sm leading-relaxed text-espresso-600">
                  {item.description}
                </p>
              </motion.li>
            );
          })}
        </motion.ol>
      </div>
    </section>
  );
}
