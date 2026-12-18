import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ChevronRight } from 'lucide-react';
import RoseCTAButton from '../common/RoseCTAButton';

/**
 * Executive profile layout shared by the Chairman and Leadership pages.
 * Props: eyebrow, name, role, image, imageAlt, facts [{label,value}], bio [string],
 * quote {text, by}, milestones [{era,title}], next {to,label,name,role,image}, ctas.
 */
export default function LeaderProfile({
  crumb,
  eyebrow,
  name,
  role,
  image,
  facts = [],
  bio = [],
  quote,
  milestonesTitle = 'Milestones',
  milestones = [],
  next,
  primaryCta,
  secondaryCta,
}) {
  return (
    <>
      {/* breadcrumb */}
      <nav aria-label="Breadcrumb" className="border-b border-espresso-900/10 bg-cream-50">
        <ol className="mx-auto flex max-w-7xl items-center gap-1.5 px-4 py-3 text-xs font-medium text-espresso-600 sm:px-6 lg:px-8">
          <li><Link to="/" className="hover:text-maroon-600">Home</Link></li>
          <ChevronRight aria-hidden="true" className="size-3.5 text-espresso-400" />
          <li><Link to="/about" className="hover:text-maroon-600">About</Link></li>
          <ChevronRight aria-hidden="true" className="size-3.5 text-espresso-400" />
          <li aria-current="page" className="font-semibold text-espresso-900">{crumb}</li>
        </ol>
      </nav>

      <section className="bg-gradient-to-b from-cream-50 to-cream-100 py-12 sm:py-16 lg:py-20">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-16 lg:px-8">
          {/* portrait */}
          <div className="lg:col-span-5">
            <div className="mx-auto max-w-sm lg:sticky lg:top-28 lg:max-w-none">
              <div className="relative">
                <span aria-hidden="true" className="absolute -bottom-3 -right-3 size-full rounded-lg border-2 border-gold-500/60" />
                <img
                  src={image}
                  alt={`${name}, ${role}`}
                  className="relative aspect-[4/5] w-full rounded-lg object-cover object-top shadow-[0_24px_50px_-20px_rgba(36,26,21,0.5)]"
                />
              </div>
              <div className="mt-8 flex items-center gap-3 border-l-[3px] border-maroon-600 pl-4">
                <div>
                  <p className="font-serif text-lg font-bold text-espresso-900">{name}</p>
                  <p className="text-sm text-espresso-600">{role}</p>
                </div>
              </div>
            </div>
          </div>

          {/* profile */}
          <div className="lg:col-span-7">
            <p className="flex items-center gap-3 text-xs font-bold uppercase tracking-[0.2em] text-maroon-600">
              <span aria-hidden="true" className="h-px w-8 bg-gold-500" />
              {eyebrow}
            </p>
            <h1 className="mt-4 font-display text-4xl leading-tight tracking-tight text-espresso-900 sm:text-5xl">
              {name}
            </h1>
            <p className="mt-2 text-base text-espresso-600">{role}</p>

            {/* key facts */}
            <dl className="mt-8 grid grid-cols-2 gap-px overflow-hidden rounded-lg border border-espresso-900/10 bg-espresso-900/10 sm:grid-cols-3">
              {facts.map(({ label, value }) => (
                <div key={label} className="bg-white px-4 py-4">
                  <dt className="text-[11px] font-bold uppercase tracking-widest text-espresso-400">{label}</dt>
                  <dd className="mt-1 font-serif text-base font-bold text-espresso-900">{value}</dd>
                </div>
              ))}
            </dl>

            {/* biography */}
            <div className="mt-8 max-w-2xl space-y-4 text-base leading-relaxed text-espresso-700">
              {bio.map((p) => <p key={p.slice(0, 24)}>{p}</p>)}
            </div>

            {quote && (
              <figure className="mt-8 max-w-2xl border-l-4 border-gold-500 bg-gold-100/60 py-4 pl-6 pr-5">
                <blockquote className="font-display text-xl italic leading-snug text-espresso-900">
                  &ldquo;{quote.text}&rdquo;
                </blockquote>
                <figcaption className="mt-3 text-xs font-bold uppercase tracking-widest text-espresso-600">
                  {quote.by}
                </figcaption>
              </figure>
            )}

            {/* milestones */}
            {milestones.length > 0 && (
              <div className="mt-10 max-w-2xl">
                <h2 className="font-serif text-xl font-bold text-espresso-900">{milestonesTitle}</h2>
                <ol className="mt-4 space-y-5 border-l border-espresso-900/15 pl-6">
                  {milestones.map((m) => (
                    <li key={m.era + m.title} className="relative">
                      <span aria-hidden="true" className="absolute -left-[31px] top-1.5 size-2.5 rounded-full border-2 border-cream-50 bg-maroon-600 ring-1 ring-maroon-600/40" />
                      <p className="text-xs font-bold uppercase tracking-widest text-gold-600">{m.era}</p>
                      <p className="mt-0.5 font-medium text-espresso-900">{m.title}</p>
                    </li>
                  ))}
                </ol>
              </div>
            )}

            <div className="mt-10 flex flex-wrap items-center gap-3">
              {primaryCta && <RoseCTAButton label={primaryCta.label} to={primaryCta.to} />}
              {secondaryCta && <RoseCTAButton variant="ghost" label={secondaryCta.label} to={secondaryCta.to} />}
            </div>
          </div>
        </div>
      </section>

      {/* next leader */}
      {next && (
        <section className="border-t-4 border-gold-500 bg-maroon-950 py-10 text-white">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <Link to={next.to} className="group flex items-center justify-between gap-6 rounded-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold-400">
              <span className="flex items-center gap-5">
                <img src={next.image} alt="" className="size-16 rounded-full border-2 border-gold-500/60 object-cover object-top sm:size-20" />
                <span>
                  <span className="block text-xs font-bold uppercase tracking-[0.2em] text-gold-400">{next.label}</span>
                  <span className="mt-1 block font-display text-2xl sm:text-3xl">{next.name}</span>
                  <span className="block text-sm text-white/75">{next.role}</span>
                </span>
              </span>
              <span className="grid size-12 shrink-0 place-items-center rounded-full border border-gold-500/60 text-gold-400 transition-colors group-hover:bg-gold-500 group-hover:text-maroon-950">
                <ArrowRight className="size-5" aria-hidden="true" />
              </span>
            </Link>
          </div>
        </section>
      )}
    </>
  );
}
