import React, { useMemo, useState } from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';
import { ArrowRight, ChevronDown, Search } from 'lucide-react';
import Layout from '../components/layout/Layout';
import ProductCard from '../components/common/ProductCard';
import { THEMES } from '../components/common/ProductStage';
import CategoryTiles, { categoryPhoto } from '../components/products/CategoryTiles';
import { PRODUCTS_CATALOG } from '../data/products';
import { CATEGORIES_LIST } from '../data/navigation';

const price = (product) => Math.min(...product.variants.map((variant) => Number(String(variant.mrp).replace(/[^\d.]/g, '')) || Infinity));

const SORTS = {
  featured: { label: 'Catalog order', fn: () => 0 },
  az: { label: 'A to Z', fn: (a, b) => a.name.localeCompare(b.name) },
  low: { label: 'Price: low to high', fn: (a, b) => price(a) - price(b) },
  high: { label: 'Price: high to low', fn: (a, b) => price(b) - price(a) },
};

export default function CategoryPage() {
  const { categorySlug } = useParams();
  const [query, setQuery] = useState('');
  const [sort, setSort] = useState('featured');

  const category = CATEGORIES_LIST.find((c) => c.id === categorySlug);
  const categoryProducts = useMemo(
    () => PRODUCTS_CATALOG.filter((p) => p.category === categorySlug),
    [categorySlug]
  );

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    return categoryProducts
      .filter((p) => !q || p.name.toLowerCase().includes(q) || p.variants.some((v) => v.weight.toLowerCase().includes(q)))
      .sort(SORTS[sort].fn);
  }, [categoryProducts, query, sort]);

  if (!category) {
    return <Navigate to="/products" replace />;
  }

  const theme = THEMES[category.id] || THEMES.biscuits;
  const title = category.id === 'biscuits' ? 'Biscuits & Crackers' : category.name;
  const lowest = Math.min(...categoryProducts.map(price));
  const packCount = categoryProducts.reduce((sum, p) => sum + p.variants.length, 0);
  const index = CATEGORIES_LIST.findIndex((c) => c.id === category.id);
  const next = CATEGORIES_LIST[(index + 1) % CATEGORIES_LIST.length];

  return (
    <Layout
      title={`${category.name} | ROSE Product Catalog`}
      description={`${category.name} range by Veeramani Biscuit Industries Pvt. Ltd. (ROSE). ${category.description}`}
    >
      {/* Cinematic hero: the category photograph with a tinted scrim for the copy */}
      <section className="relative isolate overflow-hidden bg-espresso-900 text-white">
        <img
          src={categoryPhoto(category.id)}
          alt=""
          width={1536}
          height={1024}
          fetchpriority="high"
          className="absolute inset-0 -z-20 h-full w-full object-cover object-right"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 hidden sm:block"
          style={{ background: `linear-gradient(90deg, ${theme.ink}f2 0%, ${theme.ink}cc 38%, ${theme.ink}33 68%, transparent 100%)` }}
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 sm:hidden"
          style={{ background: `linear-gradient(180deg, ${theme.ink}e6 0%, ${theme.ink}b3 55%, ${theme.ink}e6 100%)` }}
        />
        <div className="mx-auto flex min-h-[26rem] max-w-7xl flex-col justify-center px-4 pb-24 pt-12 sm:px-6 sm:pb-28 lg:min-h-[32rem] lg:px-8">
          <nav aria-label="Breadcrumb" className="mb-5 flex items-center gap-2 text-xs font-semibold text-white/70">
            <Link to="/" className="hover:text-white">Home</Link>
            <span aria-hidden="true">/</span>
            <Link to="/products" className="hover:text-white">Products</Link>
            <span aria-hidden="true">/</span>
            <span className="text-gold-300">{title}</span>
          </nav>
          <h1 className="max-w-xl break-words font-display text-4xl font-semibold leading-[1.05] tracking-tight sm:text-5xl lg:text-6xl">
            {title}
          </h1>
          <p className="mt-4 max-w-md text-base leading-relaxed text-white/85">{category.tagline}</p>

          <dl className="mt-7 flex flex-wrap gap-x-8 gap-y-3">
            {[
              [categoryProducts.length, 'Products'],
              [packCount, 'Pack sizes'],
              [Number.isFinite(lowest) ? '₹' + lowest : '-', 'Starting MRP'],
            ].map(([value, label]) => (
              <div key={label}>
                <dt className="font-display text-3xl leading-none">{value}</dt>
                <dd className="mt-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-white/65">{label}</dd>
              </div>
            ))}
          </dl>

          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="#range"
              className="inline-flex min-h-11 items-center gap-2 rounded-full bg-gold-400 px-6 text-sm font-bold text-espresso-900 transition-colors hover:bg-gold-300"
            >
              Browse the range
              <ChevronDown size={16} aria-hidden="true" />
            </a>
            <Link
              to={'/order-request?category=' + category.id}
              className="inline-flex min-h-11 items-center gap-2 rounded-full border border-white/40 px-6 text-sm font-semibold transition-colors hover:bg-white/10"
            >
              Request a bulk quote
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* Pack shelf: every pack in the range, overlapping the hero */}
      <section aria-label={title + ' packs'} className="relative z-10 -mt-16 sm:-mt-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl border border-white/60 bg-white/90 p-4 shadow-[0_30px_60px_-30px_rgba(36,26,21,0.45)] backdrop-blur sm:p-5">
            <div className="flex snap-x gap-3 overflow-x-auto pb-1 scrollbar-none sm:gap-4">
              {categoryProducts.map((product) => (
                <a
                  key={product.id}
                  href={'#' + product.id}
                  title={product.name}
                  className="group snap-start shrink-0 basis-28 rounded-2xl p-2 text-center transition-colors hover:bg-cream-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-maroon-700 sm:basis-32"
                >
                  <div className="grid aspect-square place-items-center rounded-xl" style={{ background: `radial-gradient(circle at 50% 60%, ${theme.from}, ${theme.to}55)` }}>
                    <img
                      src={product.image}
                      alt=""
                      loading="lazy"
                      decoding="async"
                      className="max-h-[82%] max-w-[86%] object-contain drop-shadow-[0_8px_8px_rgba(0,0,0,0.25)] transition-transform duration-300 motion-safe:group-hover:-translate-y-1 motion-safe:group-hover:scale-105"
                    />
                  </div>
                  <p className="mt-2 line-clamp-2 text-[11px] font-semibold leading-tight text-espresso-800">
                    {product.name.replace(/^ROSE\s+/i, '')}
                  </p>
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Range: search, sort, and the product cards */}
      <section id="range" className="scroll-mt-24 bg-cream-100 pb-16 pt-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-7 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 className="font-display text-3xl font-semibold tracking-tight text-espresso-800">The {title} range</h2>
              <p className="mt-1 text-sm text-espresso-600" aria-live="polite">
                Showing {visible.length} of {categoryProducts.length} products
              </p>
            </div>
            <div className="flex flex-col gap-2 sm:flex-row">
              <label className="relative block">
                <span className="sr-only">Search {title}</span>
                <Search size={16} aria-hidden="true" className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-espresso-500" />
                <input
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search name or pack size"
                  className="h-11 w-full rounded-full border border-espresso-900/15 bg-white pl-10 pr-4 text-sm text-espresso-900 placeholder:text-espresso-400 focus:border-maroon-700 focus:outline-none focus:ring-2 focus:ring-maroon-700/20 sm:w-64"
                />
              </label>
              <label>
                <span className="sr-only">Sort products</span>
                <select
                  value={sort}
                  onChange={(e) => setSort(e.target.value)}
                  className="h-11 w-full rounded-full border border-espresso-900/15 bg-white px-4 text-sm font-medium text-espresso-800 focus:border-maroon-700 focus:outline-none focus:ring-2 focus:ring-maroon-700/20"
                >
                  {Object.entries(SORTS).map(([key, { label }]) => (
                    <option key={key} value={key}>{label}</option>
                  ))}
                </select>
              </label>
            </div>
          </div>

          {visible.length > 0 ? (
            <div className="grid grid-cols-2 gap-3 sm:gap-6 md:grid-cols-3 lg:grid-cols-4">
              {visible.map((product) => (
                <div key={product.id} id={product.id} className="scroll-mt-28">
                  <ProductCard product={product} />
                </div>
              ))}
            </div>
          ) : (
            <div className="mx-auto max-w-md rounded-3xl border border-espresso-900/10 bg-white px-6 py-12 text-center">
              <p className="font-display text-xl font-semibold text-espresso-800">No match for "{query}"</p>
              <button
                type="button"
                onClick={() => setQuery('')}
                className="mt-4 rounded-full bg-maroon-800 px-5 py-2.5 text-xs font-bold text-gold-400 hover:bg-maroon-900"
              >
                Clear search
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Whole range at a glance, from the shelf lineup shot */}
      <section aria-label={title + ' lineup'} className="bg-white py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-display text-3xl font-semibold tracking-tight text-espresso-800">The full lineup</h2>
          <p className="mt-1 max-w-xl text-sm text-espresso-600">Every {title.toLowerCase()} pack on one shelf, as it reaches the trade.</p>
          <img
            src={'/product-campaign/lineups/' + category.id + '.webp'}
            alt={title + ' product lineup'}
            width={1536}
            height={1024}
            loading="lazy"
            decoding="async"
            className="mt-6 w-full rounded-3xl border border-espresso-900/10 bg-cream-50"
          />
        </div>
      </section>

      {/* Keep exploring */}
      <section aria-label="More categories" className="bg-cream-100 py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-6 flex items-end justify-between gap-4">
            <h2 className="font-display text-3xl font-semibold tracking-tight text-espresso-800">Explore more of the range</h2>
            <Link to={next.path} className="hidden items-center gap-1.5 text-sm font-bold text-maroon-700 hover:underline sm:inline-flex">
              Next: {next.name} <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </div>
          <CategoryTiles exclude={category.id} />
        </div>
      </section>

      {/* Quote band */}
      <section className="relative isolate overflow-hidden bg-maroon-900 py-14 text-center text-white">
        <div className="mx-auto max-w-2xl px-4">
          <h2 className="font-display text-3xl font-semibold tracking-tight sm:text-4xl">Stocking {title.toLowerCase()}?</h2>
          <p className="mt-3 text-white/80">Tell us the products and case volumes. Our sales team replies with wholesale rates and dispatch timelines.</p>
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <Link to={'/order-request?category=' + category.id} className="inline-flex min-h-11 items-center gap-2 rounded-full bg-gold-400 px-7 text-sm font-bold text-espresso-900 hover:bg-gold-300">
              Request a quote <ArrowRight size={16} aria-hidden="true" />
            </Link>
            <Link to="/contact" className="inline-flex min-h-11 items-center rounded-full border border-white/40 px-7 text-sm font-semibold hover:bg-white/10">
              Talk to sales
            </Link>
          </div>
        </div>
      </section>
    </Layout>
  );
}
