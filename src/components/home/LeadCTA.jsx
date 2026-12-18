import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { COMPANY_DETAILS } from '../../data/company';

const phoneDigits = COMPANY_DETAILS.phone.replace(/\D/g, '');
const BUYER_TYPES = ['Distributor / Super-stockist', 'Retail chain', 'Importer / Exporter', 'Other'];

const fieldClass =
  'mt-1.5 w-full rounded-md border border-espresso-900/20 bg-white px-3.5 py-2.5 text-sm font-normal normal-case tracking-normal text-espresso-900 placeholder:text-espresso-400 focus:border-maroon-600 focus:outline-none focus:ring-1 focus:ring-maroon-600';
const labelClass = 'block text-xs font-semibold uppercase tracking-wider text-espresso-700';

export default function LeadCTA() {
  const [sent, setSent] = useState(false);

  // No backend yet: opens the visitor's mail app pre-filled for the marketing desk.
  function handleSubmit(e) {
    e.preventDefault();
    const d = Object.fromEntries(new FormData(e.currentTarget));
    const body = [
      `Name: ${d.name}`, `Company: ${d.company}`, `Buyer type: ${d.type}`,
      `City / Country: ${d.location}`, `Phone: ${d.phone}`, '', d.message,
    ].join('\n');
    window.location.href = `mailto:${COMPANY_DETAILS.emails.marketing}?subject=${encodeURIComponent('Trade enquiry from ' + d.company)}&body=${encodeURIComponent(body)}`;
    setSent(true);
  }

  return (
    <section id="trade-enquiry" className="border-t-4 border-gold-500 bg-maroon-950 py-14 text-white sm:py-16">
      <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-5 lg:gap-16 lg:px-8">
        <div className="lg:col-span-2">
          <h2 className="font-display text-3xl leading-tight md:text-4xl">Request trade prices</h2>
          <p className="mt-4 max-w-md text-base leading-relaxed text-white/85">
            Tell us what you stock and where. Our trade desk will reply with pricing, a proforma invoice and a dispatch plan.
          </p>

          <ul className="mt-8 space-y-2 text-sm">
            <li><a href={`tel:+${phoneDigits}`} className="font-semibold hover:underline">{COMPANY_DETAILS.phone}</a></li>
            <li><a href={`https://wa.me/${phoneDigits}`} target="_blank" rel="noopener noreferrer" className="hover:underline">WhatsApp</a></li>
            <li><a href={`mailto:${COMPANY_DETAILS.emails.marketing}`} className="hover:underline">{COMPANY_DETAILS.emails.marketing}</a></li>
          </ul>

          <p className="mt-8 text-sm text-white/80">
            Want ROSE in your territory?{' '}
            <Link to="/distributors" className="font-semibold underline underline-offset-4">Apply as a distributor</Link>
          </p>
        </div>

        <form onSubmit={handleSubmit} className="rounded-lg bg-cream-50 p-6 text-espresso-900 sm:p-8 lg:col-span-3">
          <div className="grid gap-4 sm:grid-cols-2">
            <label className={labelClass}>Name
              <input required name="name" autoComplete="name" className={fieldClass} />
            </label>
            <label className={labelClass}>Company
              <input required name="company" autoComplete="organization" className={fieldClass} />
            </label>
            <label className={labelClass}>Phone / WhatsApp
              <input required name="phone" type="tel" autoComplete="tel" className={fieldClass} />
            </label>
            <label className={labelClass}>City / Country
              <input required name="location" className={fieldClass} />
            </label>
            <label className={`${labelClass} sm:col-span-2`}>I am a
              <select name="type" className={fieldClass}>
                {BUYER_TYPES.map((t) => <option key={t}>{t}</option>)}
              </select>
            </label>
            <label className={`${labelClass} sm:col-span-2`}>What do you need?
              <textarea name="message" rows={3} className={fieldClass} placeholder="Products, approximate volumes, delivery location" />
            </label>
          </div>

          <button
            type="submit"
            className="mt-6 w-full rounded-full bg-maroon-600 px-8 py-3.5 text-sm font-bold uppercase tracking-widest text-white transition-colors hover:bg-maroon-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-500 focus-visible:ring-offset-2"
          >
            Send enquiry
          </button>
          {sent && (
            <p role="status" className="mt-3 text-center text-sm text-espresso-600">
              Your email app should have opened with the enquiry ready to send. If not, write to {COMPANY_DETAILS.emails.marketing}.
            </p>
          )}
        </form>
      </div>
    </section>
  );
}
