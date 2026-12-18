import React from 'react';
import { useNavigate } from 'react-router-dom';
import { OverlayCategoryCards } from '../products/CategoryTiles';

export default function CategoryGrid() {
  const navigate = useNavigate();

  return (
    <section aria-labelledby="category-grid-title" className="bg-cream-100 py-10 sm:py-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h2 id="category-grid-title" className="mb-7 font-display text-3xl font-semibold tracking-tight text-espresso-800 sm:mb-9 sm:text-4xl">
          Shop by category
        </h2>
        <OverlayCategoryCards onPick={(id) => navigate('/products/' + id)} />
      </div>
    </section>
  );
}
