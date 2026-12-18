import React from 'react';
import { Link } from 'react-router-dom';

import { PRODUCTS_CATALOG } from '../../data/products';

const featuredIds = ['marie-delite', 'osmania-cookie', 'hyderabadi-chocobullets', 'plain-rusk', 'biryani-papad', 'butter-popcorn'];
const featuredProducts = featuredIds.map(id => PRODUCTS_CATALOG.find(product => product.id === id));

export default function TopSellingTicker({ className = "" }) {
  // Triple duplicated list for seamless, unbroken edge-to-edge infinite loop
  const tickerList = [...featuredProducts, ...featuredProducts, ...featuredProducts];

  return (
    <div 
      aria-label="Featured Products"
      className={`w-full bg-gradient-to-r from-maroon-950 via-maroon-900 to-maroon-950 text-cream-100 border-y border-gold-500/30 overflow-hidden select-none py-2.5 sm:py-3 relative ${className}`}
    >
      {/* Edge-to-edge unboxed continuous ticker track */}
      <div className="flex w-max items-center animate-ticker hover:[animation-play-state:paused] cursor-pointer">
        {tickerList.map((item, idx) => (
          <Link
            key={`${item.name}-${idx}`}
            to={'/products/' + item.category}
            className="flex items-center gap-2.5 sm:gap-3.5 px-4 sm:px-6 group transition-transform duration-200"
          >
            {/* Funky separator star */}
            <span className="text-gold-400/70 text-xs sm:text-sm group-hover:text-gold-300 group-hover:scale-125 transition-transform duration-200">
              ✦
            </span>

            {/* Product Title - Bold & Punchy */}
            <span className="text-[11px] sm:text-xs md:text-[13px] font-sans font-extrabold uppercase tracking-widest text-cream-50 group-hover:text-gold-300 transition-colors whitespace-nowrap">
              {item.name}
            </span>

            {/* Editorial flavor descriptor - Funky warm italic serif */}
            <span className="text-[11px] sm:text-xs md:text-[13px] font-serif italic text-gold-300/80 group-hover:text-cream-100 transition-colors whitespace-nowrap">
              — {item.categoryName}
            </span>
          </Link>
        ))}
      </div>
    </div>
  );
}
