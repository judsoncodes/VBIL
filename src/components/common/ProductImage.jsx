import React from 'react';

export default function ProductImage({ product, variant, className = '' }) {
  const src = (variant?.image || product.image).replace('/products/', '/product-campaign/cutouts/');
  const alt = variant?.image ? product.name + ' ' + variant.weight : product.name + ' packaging';

  return (
    <div className={'overflow-hidden rounded-xl bg-white ' + className}>
      <img
        src={src}
        alt={alt}
        width={800}
        height={620}
        loading="lazy"
        decoding="async"
        className="h-full w-full object-contain"
      />
    </div>
  );
}
