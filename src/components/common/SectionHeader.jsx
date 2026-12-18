import React from 'react';
import VbilDivider from './VbilDivider';

/**
 * Standardized Section Title Header with optional badge, subtitle, and signature divider.
 * `dark` switches to light text for use on espresso / maroon bands.
 */
export default function SectionHeader({
  badge = "ROSE Bakery Heritage",
  title,
  subtitle,
  center = true,
  withDivider = false,
  dividerLight = false,
  dark = false,
  className = ""
}) {
  return (
    <div className={`mb-8 ${center ? 'text-center' : 'text-left'} ${className}`}>
      {badge && (
        <span className={`inline-block px-3 py-1 rounded-full border text-xs font-bold uppercase tracking-widest mb-3 ${
          dark ? 'bg-white/5 border-gold-500/40 text-gold-400' : 'bg-gold-100 border-gold-500/30 text-maroon-600'
        }`}>
          {badge}
        </span>
      )}
      <h2 className={`text-3xl md:text-4xl lg:text-5xl font-serif font-bold tracking-tight leading-tight ${dark ? 'text-cream-50' : 'text-espresso-800'}`}>
        {title}
      </h2>
      {/* two-tone accent bar */}
      <span aria-hidden="true" className={`mt-4 flex h-[3px] w-16 overflow-hidden rounded-full ${center ? 'mx-auto' : ''}`}>
        <span className="w-2/3 bg-gold-500" />
        <span className="w-1/3 bg-maroon-600" />
      </span>
      {subtitle && (
        <p className={`mt-4 text-base md:text-lg max-w-2xl ${center ? 'mx-auto' : ''} font-sans leading-relaxed ${dark ? 'text-cream-300' : 'text-espresso-600'}`}>
          {subtitle}
        </p>
      )}
      {withDivider && (
        <VbilDivider size="sm" light={dividerLight} className="my-4" />
      )}
    </div>
  );
}
