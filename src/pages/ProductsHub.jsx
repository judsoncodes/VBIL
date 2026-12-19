import React, { useState } from 'react';
import Layout from '../components/layout/Layout';
import ProductCard from '../components/common/ProductCard';
import { PRODUCTS_CATALOG } from '../data/products';
import { CATEGORIES_LIST } from '../data/navigation';
import { Link, useSearchParams } from 'react-router-dom';
import { ChevronDown, Search } from 'lucide-react';
import { OverlayCategoryCards } from '../components/products/CategoryTiles';
import HangingPacks from '../components/products/HangingPacks';
import BiscuitShelf from '../components/products/BiscuitShelf';



export default function ProductsHub() {
  const [searchParams, setSearchParams] = useSearchParams();
  const requestedCategory = searchParams.get('category');
  const selectedCategory = CATEGORIES_LIST.some(category => category.id === requestedCategory)
    ? requestedCategory
    : 'all';
  const setSelectedCategory = (id) => {
    setSearchParams(id === 'all' ? {} : { category: id }, { preventScrollReset: true });
  };

  const [query, setQuery] = useState('');
  const q = query.trim().toLowerCase();
  const filteredProducts = PRODUCTS_CATALOG
    .filter(p => selectedCategory === 'all' || p.category === selectedCategory)
    .filter(p => !q || p.name.toLowerCase().includes(q) || p.categoryName.toLowerCase().includes(q));

  return (
    <Layout
      title="Complete ROSE Products Catalog | Biscuits, Cookies, Wafers, Papad & Snacks"
      description="Explore the complete master product catalog of Veeramani Biscuit Industries Pvt. Ltd. (ROSE) - Marie Delite, Osmania cookies, rusks, cream wafers, papad, and snacks."
    >
      <section className="relative z-10 flex min-h-[26rem] flex-col items-center justify-center bg-gradient-to-b from-maroon-950 via-maroon-900 to-maroon-800 px-4 pb-10 pt-44 text-center text-cream-100 md:min-h-[28rem] md:pt-16">
        <HangingPacks />
        <div className="relative z-20 mx-auto max-w-4xl">
          <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-2 mb-6">
            <button
              type="button"
              onClick={() => window.history.length > 1 ? window.history.back() : window.location.href = '/'}
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-cream-100/10 hover:bg-cream-100/20 text-cream-100 text-xs font-bold transition-all border border-cream-100/20 hover:border-gold-500/50 group cursor-pointer shadow-sm"
            >
              <svg className="w-4 h-4 text-gold-400 group-hover:-translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
              </svg>
              <span>Go Back</span>
            </button>
            <span className="text-cream-400/40 text-xs">•</span>
            <Link to="/" className="text-xs text-cream-300 hover:text-gold-400 font-semibold transition-colors">
              Home
            </Link>
            <span className="text-cream-400/40 text-xs">/</span>
            <span className="text-xs text-gold-400 font-bold">Products Hub</span>
          </div>

          <span className="inline-block px-3 py-1 rounded-full bg-gold-500 text-espresso-900 text-xs font-bold uppercase tracking-wider mb-3">
            Oven-Fresh FMCG Catalog
          </span>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-serif font-bold text-cream-100">
            Our Products Hub
          </h1>
          <p className="mt-3 text-cream-200 font-sans text-sm md:text-base max-w-xl mx-auto">
            Browse the current ROSE and Excellence Foods range, with pack sizes and prices from the catalog.
          </p>

          {/* scroll invitation */}
          <a
            href="#catalog-grid"
            className="group mt-7 inline-flex items-center gap-2 rounded-full border border-gold-500/50 bg-white/5 px-5 py-2.5 text-xs font-bold uppercase tracking-widest text-gold-400 transition-colors hover:bg-gold-500 hover:text-espresso-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-400"
          >
            Scroll to explore {PRODUCTS_CATALOG.length} products
            <ChevronDown aria-hidden="true" className="size-4 motion-safe:animate-bounce" />
          </a>
        </div>
        {/* biscuit packs standing under the button */}
        <BiscuitShelf
          onPick={() => {
            setSelectedCategory('biscuits');
            document.getElementById('catalog-grid')?.scrollIntoView({ behavior: 'smooth' });
          }}
        />
      </section>

      <section aria-labelledby="hub-categories" className="bg-cream-100 pt-24 sm:pt-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 id="hub-categories" className="mb-5 font-display text-2xl sm:text-3xl font-semibold tracking-tight text-espresso-800">
            Shop by category
          </h2>
          <OverlayCategoryCards
            activeId={selectedCategory}
            onPick={(id) => {
              setSelectedCategory(selectedCategory === id ? 'all' : id);
              document.getElementById('catalog-grid')?.scrollIntoView({ behavior: 'smooth' });
            }}
          />
        </div>
      </section>

      <section id="catalog-grid" className="scroll-mt-24 bg-cream-100 pb-12 pt-10 sm:pt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <label className="relative mb-5 block w-full max-w-md">
            <span className="sr-only">Search products</span>
            <Search size={16} aria-hidden="true" className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-espresso-500" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search all products"
              className="h-11 w-full rounded-full border border-espresso-900/15 bg-white pl-10 pr-4 text-sm text-espresso-900 placeholder:text-espresso-400 focus:border-maroon-700 focus:outline-none focus:ring-2 focus:ring-maroon-700/20"
            />
          </label>

          {/* Category Filter Tabs */}
          <div className="-mx-4 mb-8 flex items-center gap-2 overflow-x-auto px-4 pb-4 scrollbar-none sm:mx-0 sm:px-0">
            <button
              onClick={() => setSelectedCategory('all')}
              aria-pressed={selectedCategory === 'all'}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all whitespace-nowrap ${
                selectedCategory === 'all'
                  ? 'bg-maroon-800 text-gold-400 shadow-md'
                  : 'bg-cream-200 text-espresso-800 hover:bg-cream-300'
              }`}
            >
              All Products ({PRODUCTS_CATALOG.length})
            </button>

            {CATEGORIES_LIST.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                aria-pressed={selectedCategory === cat.id}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition-all whitespace-nowrap flex items-center gap-1.5 ${
                  selectedCategory === cat.id
                    ? 'bg-maroon-800 text-gold-400 shadow-md'
                    : 'bg-cream-200 text-espresso-800 hover:bg-cream-300'
                }`}
              >
                <span>{cat.name}</span>
                {cat.badge && (
                  <span className="text-[9px] font-extrabold px-1 rounded bg-gold-500 text-espresso-900">
                    {cat.badge}
                  </span>
                )}
              </button>
            ))}
          </div>

          {/* Product Cards Grid OR Helpful Empty State */}
          {filteredProducts.length > 0 ? (
            <div className="grid grid-cols-2 gap-3 sm:gap-6 md:grid-cols-3 lg:grid-cols-4">
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <div className="text-center py-16 px-4 bg-cream-50 rounded-3xl border border-maroon-800/10 max-w-xl mx-auto space-y-4">
              <h3 className="font-serif font-bold text-2xl text-espresso-800">
                No SKUs Listed Under This Filter
              </h3>
              <p className="text-xs text-espresso-600 font-sans leading-relaxed">
                Browse the full catalog or contact our sales team for help finding a product.
              </p>
              <div className="pt-2 flex flex-wrap justify-center gap-3">
                <button
                  onClick={() => setSelectedCategory('all')}
                  className="px-5 py-2.5 rounded-xl bg-maroon-800 text-gold-400 font-bold text-xs hover:bg-maroon-900 transition-colors"
                >
                  View All Products
                </button>
                <Link
                  to="/contact"
                  className="px-5 py-2.5 rounded-xl bg-gold-500 text-espresso-900 font-bold text-xs hover:bg-gold-400 transition-colors"
                >
                  Contact Sales Team
                </Link>
              </div>
            </div>
          )}

        </div>
      </section>
    </Layout>
  );
}
