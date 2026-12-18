import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { CATEGORIES_LIST } from '../../data/navigation';
import { PRODUCTS_CATALOG } from '../../data/products';

export const categoryPhoto = (id) => '/campaign-editorial/categories/' + id + '.webp';

const countFor = (id) => PRODUCTS_CATALOG.filter((product) => product.category === id).length;

/** Photo tiles for browsing categories. Pass `onPick` to filter in place, or `exclude` to hide one. */
export default function CategoryTiles({ onPick, activeId, exclude, className = '' }) {
  const items = CATEGORIES_LIST.filter((category) => category.id !== exclude);

  return (
    <ul className={'grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-4 ' + className}>
      {items.map((category) => {
        const active = activeId === category.id;
        const body = (
          <>
            <img
              src={categoryPhoto(category.id)}
              alt=""
              width={1536}
              height={1024}
              loading="lazy"
              decoding="async"
              className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 motion-safe:group-hover:scale-105"
            />
            <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-transparent" />
            <div className="relative flex h-full flex-col justify-end p-3 text-white sm:p-4">
              <p className="font-display text-base font-semibold leading-tight sm:text-lg">
                {category.id === 'biscuits' ? 'Biscuits & Crackers' : category.name}
              </p>
              <p className="mt-0.5 flex items-center justify-between text-[11px] font-medium text-white/80">
                {countFor(category.id)} products
                <ArrowUpRight size={14} aria-hidden="true" className="transition-transform motion-safe:group-hover:-translate-y-0.5 motion-safe:group-hover:translate-x-0.5" />
              </p>
            </div>
          </>
        );
        const cls =
          'group relative block aspect-[4/3] w-full overflow-hidden rounded-2xl bg-cream-200 text-left shadow-warm transition-shadow hover:shadow-warm-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-maroon-700 ' +
          (active ? 'ring-4 ring-gold-400 ring-offset-2 ring-offset-cream-100' : '');
        return (
          <li key={category.id}>
            {onPick ? (
              <button type="button" aria-pressed={active} onClick={() => onPick(category.id)} className={cls}>
                {body}
              </button>
            ) : (
              <Link to={category.path} className={cls}>
                {body}
              </Link>
            )}
          </li>
        );
      })}
    </ul>
  );
}

const categoryOrder = ['biscuits', 'cookies', 'wafers', 'papad', 'rusk', 'corn-popcorn', 'coated', 'excellence'];

const cardTreatments = {
  red: {
    overlay: 'bg-[linear-gradient(0deg,#790007_0%,rgba(136,0,8,0.9)_30%,rgba(136,0,8,0.5)_55%,rgba(136,0,8,0.08)_100%)]',
    text: 'text-white',
    secondary: 'text-cream-50',
    action: 'bg-gold-400 text-espresso-900',
  },
  cream: {
    overlay: 'bg-[linear-gradient(0deg,#fff8eb_0%,rgba(255,248,235,0.94)_30%,rgba(255,248,235,0.55)_55%,rgba(255,248,235,0.06)_100%)]',
    text: 'text-espresso-800',
    secondary: 'text-espresso-700',
    action: 'bg-maroon-950 text-white',
  },
  dark: {
    overlay: 'bg-[linear-gradient(0deg,#21150f_0%,rgba(33,21,15,0.92)_30%,rgba(33,21,15,0.5)_55%,rgba(33,21,15,0.08)_100%)]',
    text: 'text-white',
    secondary: 'text-cream-50',
    action: 'bg-cream-50 text-espresso-900',
  },
};

/** The original overlay cards (editorial image, tinted gradient, tagline). Click filters in place. */
export function OverlayCategoryCards({ onPick, activeId }) {
  const byId = new Map(CATEGORIES_LIST.map((category) => [category.id, category]));

  return (
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-12">
      {categoryOrder.map((id, index) => {
        const category = byId.get(id);
        const featured = index < 2;
        const treatment = cardTreatments[index % 3 === 0 ? 'red' : index % 3 === 1 ? 'cream' : 'dark'];
        const title = id === 'biscuits' ? 'Biscuits & Crackers' : category.name;
        const titleId = 'hub-category-' + id;
        const active = activeId === id;

        return (
          <button
            key={id}
            type="button"
            aria-pressed={active}
            aria-labelledby={titleId}
            onClick={() => onPick(id)}
            className={'group relative isolate flex min-h-[290px] flex-col justify-end overflow-hidden rounded-3xl border border-cream-300/60 bg-cream-200 text-left shadow-warm transition-shadow hover:shadow-warm-hover ' + (
              featured ? 'lg:min-h-[350px] ' + (index === 0 ? 'lg:col-span-7' : 'lg:col-span-5') : 'lg:col-span-4'
            ) + ' ' + treatment.text + (active ? ' ring-4 ring-gold-400 ring-offset-2 ring-offset-cream-100' : '')}
          >
            <img
              src={'/category-editorial/' + id + '.webp'}
              alt=""
              width={1448}
              height={1086}
              loading="lazy"
              decoding="async"
              className="absolute inset-0 -z-20 h-full w-full object-cover object-center transition-transform duration-500 motion-safe:group-hover:scale-[1.03]"
            />
            <div aria-hidden="true" className={'absolute inset-0 -z-10 ' + treatment.overlay} />
            <div className="flex flex-col gap-4 px-5 pb-5 pt-28 sm:px-6 sm:pb-6 lg:pt-36">
              <div>
                <h3 id={titleId} className={'font-display font-semibold leading-[1.1] tracking-tight ' + (featured ? 'text-3xl lg:text-4xl' : 'text-2xl')}>
                  {title}
                </h3>
                <p className={'mt-2 max-w-md text-sm leading-relaxed ' + treatment.secondary}>{category.tagline}</p>
              </div>
              <div className={'flex items-center justify-between gap-3 border-t pt-3 ' + (treatment === cardTreatments.cream ? 'border-espresso-800/20' : 'border-white/25')}>
                <span className={'text-xs font-semibold ' + treatment.secondary}>{countFor(id)} products</span>
                <span className={'inline-flex shrink-0 items-center gap-1.5 rounded-full px-3 py-2 text-xs font-bold ' + treatment.action}>
                  {active ? 'Showing' : 'View range'}
                  <ArrowUpRight size={16} aria-hidden="true" className="transition-transform motion-safe:group-hover:-translate-y-0.5 motion-safe:group-hover:translate-x-0.5" />
                </span>
              </div>
            </div>
          </button>
        );
      })}
    </div>
  );
}
