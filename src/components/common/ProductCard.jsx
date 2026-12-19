import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import ProductImage from './ProductImage';
import { CategoryTag, THEMES } from './ProductStage';

export default function ProductCard({ product }) {
  const { name, variants } = product;
  const [selectedVariantIndex, setSelectedVariantIndex] = useState(0);
  const selectedVariant = variants[selectedVariantIndex];
  const inquiry = new URLSearchParams({ product: name, variant: selectedVariant.weight });
  const theme = THEMES[product.category] || THEMES.biscuits;

  return (
    <article
      className="flex h-full min-w-0 flex-col rounded-xl bg-white p-2 shadow-[0_14px_30px_-18px_rgba(36,26,21,0.35)] ring-1 ring-espresso-900/5 sm:rounded-2xl sm:p-3 transition-[transform,box-shadow] duration-300 motion-safe:[@media(hover:hover)]:hover:-translate-y-1.5 hover:shadow-[0_26px_44px_-18px_var(--glow)]"
      style={{ '--glow': theme.disc }}
    >
      <ProductImage product={product} variant={selectedVariant} className="aspect-[4/3.1] max-sm:aspect-[1/0.8]" />

      <div className="mt-2 flex-1 px-0.5 sm:mt-4 sm:px-1.5">
        <div className="hidden sm:block"><CategoryTag product={product} /></div>
        <h3 className="mt-1 line-clamp-2 break-words font-serif text-[13px] font-bold leading-tight text-espresso-900 sm:line-clamp-none sm:text-lg">{name}</h3>
      </div>

      <div className="mt-2 border-t border-dashed border-espresso-900/15 px-0.5 pb-0.5 pt-2 sm:mt-4 sm:px-1.5 sm:pb-1 sm:pt-3">
        {variants.length > 1 && (
          <div className="mb-2 flex flex-wrap gap-1 sm:mb-3 sm:gap-1.5" aria-label="Pack sizes" role="group">
            {variants.map((variant, index) => (
              <button
                key={variant.weight}
                type="button"
                aria-pressed={selectedVariantIndex === index}
                onClick={() => setSelectedVariantIndex(index)}
                className={'rounded-full border px-2 py-0.5 text-[10px] font-bold transition-colors sm:px-2.5 sm:py-1 sm:text-[11px] ' + (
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
        <div className="flex flex-col items-stretch gap-1.5 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between sm:gap-x-2 sm:gap-y-3">
          <div aria-live="polite">
            <span className="block text-[10px] text-espresso-600 sm:text-[11px]">
              {variants.length === 1 ? selectedVariant.weight + ' · ' : ''}Catalog price
            </span>
            <span className="font-serif text-base font-bold text-maroon-600 sm:text-xl">{selectedVariant.mrp}</span>
            {selectedVariant.detail && (
              <span className="ml-1 hidden text-[11px] text-espresso-600 sm:inline">{selectedVariant.detail}</span>
            )}
          </div>
          <Link
            to={'/contact?' + inquiry}
            className="inline-flex shrink-0 items-center justify-center gap-1 rounded-full bg-maroon-600 px-3 py-1.5 text-[11px] sm:px-4 sm:py-2 sm:text-xs font-bold text-white transition-colors hover:bg-maroon-700"
          >
            Inquire <span aria-hidden="true">→</span>
          </Link>
        </div>
      </div>
    </article>
  );
}
