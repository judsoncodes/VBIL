import React from 'react';

/**
 * Signature VBIL Heritage Emblem Section Divider & Break Element
 * Refined, understated, and elegant.
 */
export default function VbilDivider({ 
  className = "", 
  light = false, 
  size = "md",
  lineMaxWidth = "max-w-[100px] sm:max-w-[160px] md:max-w-[220px]",
  withDots = true 
}) {
  const emblemSizes = {
    sm: "w-6 h-6",
    md: "w-7 h-7 md:w-8 md:h-8",
    lg: "w-9 h-9 md:w-10 md:h-10"
  };

  const dotSizes = {
    sm: "w-1 h-1",
    md: "w-1.5 h-1.5",
    lg: "w-2 h-2"
  };

  // Delicate fading gradient lines
  const lineGradientLeft = light 
    ? "bg-gradient-to-r from-transparent via-gold-400/25 to-gold-400/60" 
    : "bg-gradient-to-r from-transparent via-rose-300/50 to-rose-300/80";

  const lineGradientRight = light 
    ? "bg-gradient-to-l from-transparent via-gold-400/25 to-gold-400/60" 
    : "bg-gradient-to-l from-transparent via-rose-300/50 to-rose-300/80";

  const dotColor = light 
    ? "bg-[#D4AF37]/90 shadow-[0_0_4px_rgba(212,175,55,0.4)]" 
    : "bg-[#C59B27]/90 shadow-[0_0_4px_rgba(197,155,39,0.3)]";

  return (
    <div 
      className={`flex items-center justify-center gap-2.5 sm:gap-3.5 my-6 sm:my-8 select-none ${className}`} 
      aria-hidden="true"
    >
      {/* Left fading subtle line */}
      <div className={`h-[1px] flex-1 ${lineMaxWidth} ${lineGradientLeft}`}></div>
      
      {/* Left Gold Accent Dot */}
      {withDots && (
        <span className={`${dotSizes[size] || dotSizes.md} rounded-full ${dotColor} shrink-0 opacity-80`}></span>
      )}

      {/* Center Circular VBIL Monogram Emblem */}
      <div 
        className={`${emblemSizes[size] || emblemSizes.md} shrink-0 rounded-full shadow-xs flex items-center justify-center overflow-hidden border ${
          light ? 'border-gold-400/40 bg-maroon-950' : 'border-rose-200/80 bg-white'
        } p-0.5`}
      >
        <img 
          src="/logo/vbi-logo.png" 
          alt="VBIL" 
          className="w-full h-full object-contain rounded-full"
          loading="lazy"
          onError={(e) => {
            e.currentTarget.src = "/logotab.png";
          }}
        />
      </div>

      {/* Right Gold Accent Dot */}
      {withDots && (
        <span className={`${dotSizes[size] || dotSizes.md} rounded-full ${dotColor} shrink-0 opacity-80`}></span>
      )}

      {/* Right fading subtle line */}
      <div className={`h-[1px] flex-1 ${lineMaxWidth} ${lineGradientRight}`}></div>
    </div>
  );
}
