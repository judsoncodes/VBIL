import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import ProductImage from './ProductImage';
import { CategoryTag, THEMES } from './ProductStage';

export default function ProductCard({ product }) {
  const { name, variants } = product;
  const [selectedVariantIndex, setSelectedVariantIndex] = useState(0);
  const selectedVariant = variants[selectedVariantIndex];
  const shouldReduceMotion = useReducedMotion();
  const inquiry = new URLSearchParams({ product: name, variant: selectedVariant.weight });
  const theme = THEMES[product.category] || THEMES.biscuits;

  return (
    <motion.article
      whileHover={{ y: shouldReduceMotion ? 0 : -6 }}
      className="flex h-full flex-col rounded-2xl bg-white p-3 shadow-[0_14px_30px_-18px_rgba(36,26,21,0.35)] ring-1 ring-espresso-900/5 transition-shadow duration-300 hover:shadow-[0_26px_44px_-18px_var(--glow)]"
      style={{ '--glow': theme.disc }}
    >
      <ProductImage product={product} variant={selectedVariant} className="aspect-[4/3.1]" />

      <div className="mt-4 flex-1 px-1.5">
        <CategoryTag product={product} />
        <h3 className="mt-1 font-serif text-lg font-bold leading-tight text-espresso-900">{name}</h3>
      </div>

      <div className="mt-4 border-t border-dashed border-espresso-900/15 px-1.5 pb-1 pt-3">
        {variants.length > 1 && (
          <div className="mb-3 flex flex-wrap gap-1.5" aria-label="Pack sizes" role="group">
            {variants.map((variant, index) => (
              <button
                key={variant.weight}
                type="button"
                aria-pressed={selectedVariantIndex === index}
                onClick={() => setSelectedVariantIndex(index)}
                className={'rounded-full border px-2.5 py-1 text-[11px] font-bold transition-colors ' + (
                  selectedVariantIndex === index
                    ? 'border-espresso-900 bg-espresso-900 text-white'
                    : 'border-espresso-900/15 bg-cream-50 text-espresso-700 hover:border-espresso-900/40'
                )}
              >
                {variant.weight}
              </button>
            ))}
          </div>
        )}
        <div className="flex items-center justify-between gap-2">
          <div aria-live="polite">
            <span className="block text-[11px] text-espresso-600">
              {variants.length === 1 ? selectedVariant.weight + ' · ' : ''}Catalog price
            </span>
            <span className="font-serif text-xl font-bold text-maroon-600">{selectedVariant.mrp}</span>
            {selectedVariant.detail && (
              <span className="ml-1.5 text-[11px] text-espresso-600">{selectedVariant.detail}</span>
            )}
          </div>
          <Link
            to={'/contact?' + inquiry}
            className="inline-flex items-center gap-1 rounded-full bg-maroon-600 px-4 py-2 text-xs font-bold text-white transition-colors hover:bg-maroon-700"
          >
            Inquire <span aria-hidden="true">→</span>
          </Link>
        </div>
      </div>
    </motion.article>
  );
}
