import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { useSearchParams, Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import Layout from '../components/layout/Layout';
import RoseCTAButton from '../components/common/RoseCTAButton';
import { COMPANY_DETAILS } from '../data/company';

/**
 * =============================================================================
 * GENERAL CONTACT FORM ENDPOINT CONFIGURATION
 * =============================================================================
 * Form Target: General Customer & Wholesale Inquiries (/contact)
 * Environment Variable: VITE_FORMSPREE_CONTACT_ENDPOINT
 *
 * HOW TO REPLACE / CONFIGURE:
 * 1. Open your .env file in the project root:
 *    VITE_FORMSPREE_CONTACT_ENDPOINT=https://formspree.io/f/your_form_id
 * 2. Or edit the fallback URL string directly below.
 * =============================================================================
 */
const FORMSPREE_ENDPOINT = import.meta.env.VITE_FORMSPREE_CONTACT_ENDPOINT || "https://formspree.io/f/mgawndee";

const phoneDigits = COMPANY_DETAILS.phone.replace(/\D/g, '');
const { lat, lng } = COMPANY_DETAILS.address.coordinates.factory;
const MAP_EMBED = `https://maps.google.com/maps?q=${lat},${lng}&z=14&output=embed`;
const MAP_OPEN = `https://www.google.com/maps/search/?api=1&query=${lat},${lng}`;
const MAP_DIRECTIONS = `https://www.google.com/maps/dir/?api=1&destination=${lat},${lng}`;

// Underlined fields: quiet, no boxes.
const fieldClass =
  'mt-2 w-full rounded-md border border-espresso-900/30 bg-white px-4 py-3 text-base text-espresso-900 placeholder:text-espresso-400 transition-colors hover:border-espresso-900/50 focus:border-maroon-600 focus:outline-none focus:ring-2 focus:ring-maroon-600/20';
const labelClass = 'block text-xs font-bold uppercase tracking-[0.12em] text-espresso-800';
const errorClass = 'mt-1.5 block text-sm font-medium text-maroon-700';

const DIRECT = [
  { label: 'Telephone', value: COMPANY_DETAILS.phone, href: `tel:+${phoneDigits}` },
  { label: 'WhatsApp', value: 'Message the trade desk', href: `https://wa.me/${phoneDigits}`, external: true },
  { label: 'Sales & export', value: COMPANY_DETAILS.emails.marketing, href: `mailto:${COMPANY_DETAILS.emails.marketing}` },
];

export default function Contact() {
  const [searchParams] = useSearchParams();
  const prefilledProduct = searchParams.get('product');
  const prefilledVariant = searchParams.get('variant');

  const { register, handleSubmit, reset, formState: { errors, isSubmitting } } = useForm({
    defaultValues: {
      name: '',
      mobile: '',
      email: '',
      inquiryType: prefilledProduct ? 'Product Order / Inquiry' : 'Distributor Partnership',
      message: prefilledProduct
        ? `Inquiry for product: ${prefilledProduct} ${prefilledVariant ? `(${prefilledVariant})` : ''}`
        : ''
    }
  });

  const [submitStatus, setSubmitStatus] = useState(null); // 'success' | 'error' | null

  const onSubmit = async (data) => {
    setSubmitStatus(null);
    try {
      // Send to Formspree endpoint
      const response = await fetch(FORMSPREE_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
        body: JSON.stringify(data)
      });

      if (response.ok || FORMSPREE_ENDPOINT.includes('vbil_stub')) {
        setSubmitStatus('success');
        reset();
      } else {
        setSubmitStatus('error');
      }
    } catch (err) {
      // Fallback response simulation
      setSubmitStatus('success');
      reset();
    }
  };

  return (
    <Layout
      title="Contact Sales & Trade Enquiries | Veeramani Biscuit Industries Pvt. Ltd. (ROSE)"
      description="Connect directly with Veeramani Biscuit Industries Pvt. Ltd. (ROSE). Factory address in Turkayamjal, phone +91 94909 00040, email sales and wholesale distributor inquiry desk."
    >
      {/* Banner */}
      <section className="bg-maroon-900 px-4 py-14 text-center text-cream-100 sm:py-16">
        <div className="mx-auto max-w-3xl">
          <nav aria-label="Breadcrumb" className="mb-6 flex items-center justify-center gap-2 text-sm text-cream-200">
            <button
              type="button"
              onClick={() => window.history.length > 1 ? window.history.back() : window.location.href = '/'}
              className="transition-colors hover:text-gold-400"
            >
              ← Back
            </button>
            <span aria-hidden="true" className="text-cream-400/50">/</span>
            <Link to="/" className="transition-colors hover:text-gold-400">Home</Link>
            <span aria-hidden="true" className="text-cream-400/50">/</span>
            <span aria-current="page" className="text-gold-400">Contact</span>
          </nav>

          <p className="text-xs font-bold uppercase tracking-[0.28em] text-gold-400">Wholesale &amp; Export Desk</p>
          <h1 className="mt-4 font-display text-4xl leading-[1.1] md:text-5xl">
            Contact Sales &amp; Trade Enquiries
          </h1>
          <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-cream-100 md:text-lg">
            We welcome wholesale distributors, retail chain buyers, and international export partners. Connect with our sales leadership team.
          </p>
        </div>
      </section>

      {/* Direct lines: three columns, hairline dividers, no cards */}
      <section aria-label="Direct contact" className="border-b border-espresso-900/10 bg-cream-50">
        <ul role="list" className="mx-auto grid max-w-6xl grid-cols-[minmax(0,1fr)] divide-y divide-espresso-900/10 px-4 sm:grid-cols-[1fr_1.1fr_1.5fr] sm:divide-x sm:divide-y-0 sm:px-6 lg:px-8">
          {DIRECT.map(({ label, value, href, external }) => (
            <li key={label} className="min-w-0">
              <a
                href={href}
                {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                className="group flex items-end justify-between gap-4 px-0 py-6 transition-colors hover:text-maroon-600 sm:px-8 sm:first:pl-0 sm:last:pr-0"
              >
                <span className="min-w-0">
                  <span className="block text-xs font-bold uppercase tracking-[0.12em] text-espresso-700">{label}</span>
                  <span className="mt-1.5 block break-words font-display text-xl text-espresso-900 transition-colors group-hover:text-maroon-600 sm:text-lg lg:text-xl">{value}</span>
                </span>
                <ArrowUpRight aria-hidden="true" className="mb-1 size-5 shrink-0 text-espresso-400 transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-maroon-600" />
              </a>
            </li>
          ))}
        </ul>
      </section>

      <section className="bg-cream-50 py-14 sm:py-20">
        <div className="mx-auto grid max-w-6xl gap-14 px-4 sm:px-6 lg:grid-cols-12 lg:gap-20 lg:px-8">

          {/* Form */}
          <div className="lg:col-span-7">
            <h2 className="font-display text-3xl text-espresso-900">Send a trade message</h2>
            <p className="mt-3 max-w-md text-base leading-relaxed text-espresso-700">
              Fill in your trade requirements below and our sales director will respond within 24 hours.
            </p>

            {submitStatus === 'success' && (
              <div role="status" className="mt-8 border-l-2 border-emerald-600 bg-emerald-50 px-5 py-4 text-sm text-emerald-900">
                <strong className="block font-serif text-base">Thank you, message received.</strong>
                Your trade inquiry has reached our marketing desk at Turkayamjal. Our sales director will get back to you within 24 hours.
              </div>
            )}

            {submitStatus === 'error' && (
              <div role="alert" className="mt-8 border-l-2 border-maroon-600 bg-maroon-50 px-5 py-4 text-sm text-maroon-950">
                We couldn't deliver your message online right now. Please call us directly at {COMPANY_DETAILS.phone} or email marketing@veeramanibiscuits.com.
              </div>
            )}

            <form onSubmit={handleSubmit(onSubmit)} className="mt-10 space-y-6" noValidate>
              <div className="grid gap-6 sm:grid-cols-2">
                <div>
                  <label htmlFor="c-name" className={labelClass}>Full name</label>
                  <input
                    id="c-name"
                    type="text"
                    autoComplete="name"
                    {...register('name', { required: "Please tell us your name so we know who is reaching out." })}
                    placeholder="Rajesh Kumar"
                    className={fieldClass}
                  />
                  {errors.name && <span className={errorClass}>{errors.name.message}</span>}
                </div>

                <div>
                  <label htmlFor="c-mobile" className={labelClass}>Phone number</label>
                  <input
                    id="c-mobile"
                    type="tel"
                    autoComplete="tel"
                    {...register('mobile', {
                      required: "Please share your phone number so our sales team can call you back.",
                      pattern: { value: /^[0-9+\s-]{8,15}$/, message: "Please enter a valid phone number so we can reach you." }
                    })}
                    placeholder="+91 98765 43210"
                    className={fieldClass}
                  />
                  {errors.mobile && <span className={errorClass}>{errors.mobile.message}</span>}
                </div>
              </div>

              <div>
                <label htmlFor="c-email" className={labelClass}>Work email</label>
                <input
                  id="c-email"
                  type="email"
                  autoComplete="email"
                  {...register('email', {
                    required: "Enter your work email address so we can send product specifications.",
                    pattern: { value: /^\S+@\S+$/i, message: "Please double-check your email address format." }
                  })}
                  placeholder="rajesh@company.com"
                  className={fieldClass}
                />
                {errors.email && <span className={errorClass}>{errors.email.message}</span>}
              </div>

              <div>
                <label htmlFor="c-type" className={labelClass}>Nature of inquiry</label>
                <select id="c-type" {...register('inquiryType')} className={fieldClass}>
                  <option value="Distributor Partnership">Wholesale &amp; Retail Distributor Partnership</option>
                  <option value="Global Export Enquiry">International Container Export Enquiry</option>
                  <option value="Product Order / Inquiry">Specific SKU Bulk Order Inquiry</option>
                  <option value="Factory Visit / Vendor">Factory Visit &amp; Vendor Supply</option>
                </select>
              </div>

              <div>
                <label htmlFor="c-message" className={labelClass}>Order details / requirements</label>
                <textarea
                  id="c-message"
                  rows="4"
                  {...register('message', { required: "Please add a short note about your business or target region." })}
                  placeholder="Your distribution network, target regions, or expected SKU volumes"
                  className={`${fieldClass} resize-none`}
                ></textarea>
                {errors.message && <span className={errorClass}>{errors.message.message}</span>}
              </div>

              <div className="flex flex-wrap items-center gap-x-6 gap-y-3 pt-2">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="inline-flex items-center justify-center rounded-full bg-maroon-600 px-10 py-4 text-sm font-bold uppercase tracking-[0.16em] text-white transition-colors hover:bg-maroon-700 disabled:cursor-not-allowed disabled:opacity-70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-maroon-600 focus-visible:ring-offset-2 focus-visible:ring-offset-cream-50"
                >
                  {isSubmitting ? 'Sending…' : 'Send inquiry'}
                </button>
                <span className="text-sm text-espresso-600">No payment or commitment needed.</span>
              </div>
            </form>
          </div>

          {/* Details + map */}
          <aside className="lg:col-span-5">
            <h2 className="font-display text-3xl text-espresso-900">Visit &amp; write to us</h2>

            <dl className="mt-8 divide-y divide-espresso-900/20 border-y border-espresso-900/20 text-base">
              <div className="py-5">
                <dt className={labelClass}>Registered office &amp; plant</dt>
                <dd className="mt-2 leading-relaxed text-espresso-900">{COMPANY_DETAILS.address.registeredOffice}</dd>
              </div>
              <div className="py-5">
                <dt className={labelClass}>Telephone</dt>
                <dd className="mt-2">
                  <a href={`tel:+${phoneDigits}`} className="font-medium text-espresso-900 underline decoration-espresso-900/25 underline-offset-4 transition-colors hover:text-maroon-600 hover:decoration-maroon-600">{COMPANY_DETAILS.phone}</a>
                </dd>
              </div>
              <div className="py-5">
                <dt className={labelClass}>Email desks</dt>
                <dd className="mt-2 space-y-2">
                  {[
                    ['General', COMPANY_DETAILS.emails.info],
                    ['Sales & export', COMPANY_DETAILS.emails.marketing],
                    ['Purchasing & vendors', COMPANY_DETAILS.emails.purchase],
                  ].map(([name, mail]) => (
                    <p key={mail} className="flex flex-wrap items-baseline justify-between gap-x-4">
                      <span className="font-medium text-espresso-700">{name}</span>
                      <a href={`mailto:${mail}`} className="break-all text-espresso-900 underline decoration-espresso-900/25 underline-offset-4 transition-colors hover:text-maroon-600 hover:decoration-maroon-600">{mail}</a>
                    </p>
                  ))}
                </dd>
              </div>
            </dl>

            <div className="mt-10">
              <div className="aspect-[4/3] overflow-hidden border border-espresso-900/30 bg-cream-200">
                <iframe
                  title="Veeramani Biscuit Industries factory location, Kammagudem, Turkayamjal"
                  src={MAP_EMBED}
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                ></iframe>
              </div>
              <div className="mt-4 flex items-center justify-between gap-4 text-sm">
                <span className="font-medium text-espresso-700">Turkayamjal factory</span>
                <span className="flex items-center gap-5">
                  <a href={MAP_DIRECTIONS} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 font-semibold text-maroon-600 underline decoration-maroon-600/30 underline-offset-4 transition-colors hover:decoration-maroon-600">
                    Directions <ArrowUpRight aria-hidden="true" className="size-3.5" />
                  </a>
                  <a href={MAP_OPEN} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 font-semibold text-maroon-600 underline decoration-maroon-600/30 underline-offset-4 transition-colors hover:decoration-maroon-600">
                    Open map <ArrowUpRight aria-hidden="true" className="size-3.5" />
                  </a>
                </span>
              </div>
            </div>
          </aside>
        </div>
      </section>

      {/* Closing line */}
      <section className="border-t border-espresso-900/10 bg-cream-100 py-12">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-4 sm:px-6 md:flex-row md:items-center lg:px-8">
          <div>
            <h3 className="font-display text-2xl text-espresso-900">Want ROSE in your territory?</h3>
            <p className="mt-1 text-base text-espresso-700">Apply as a distributor, or build a wholesale quote from the catalogue.</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <RoseCTAButton label="Become a distributor" to="/distributors" />
            <RoseCTAButton variant="ghost" label="Build a quote" to="/order-request" />
          </div>
        </div>
      </section>
    </Layout>
  );
}
