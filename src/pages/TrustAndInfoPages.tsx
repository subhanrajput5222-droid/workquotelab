import React, { useRef, useState } from 'react';
import { CheckCircle2, ExternalLink, Mail, Phone, Send, User } from 'lucide-react';
import { Link } from '../lib/router';
import { Breadcrumbs } from '../components/Shell';
import { CALCULATORS, GUIDE_CATEGORIES, TOOL_CATEGORIES } from '../data/catalog';
import { ALL_GUIDES } from '../data/guides';
import { CURRENCY_LIST, REGIONS, formatCurrency } from '../lib/regions';
import {
  CONTACT_INFO,
  buildMailtoHref,
  isContactEndpointConfigured,
  sendContactMessage,
  validateContactForm,
} from '../lib/contact';

function ProsePageLayout({
  title,
  path,
  subtitle,
  children,
}: {
  title: string;
  path: string;
  subtitle: string;
  children: React.ReactNode;
}) {
  return (
    <div className="mx-auto max-w-[900px] px-4 py-8 sm:px-6 lg:px-8">
      <Breadcrumbs items={[{ label: 'Home', path: '/' }, { label: title, path }]} />
      <header className="mb-8 border-b border-slate-200 dark:border-slate-800 pb-6 space-y-2">
        <h1 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl">{title}</h1>
        <p className="text-base text-slate-600 dark:text-slate-400 leading-relaxed">{subtitle}</p>
        <p className="text-xs text-slate-500 dark:text-slate-500">Last updated: December 2026</p>
      </header>
      <div className="space-y-6 text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed">
        {children}
      </div>
    </div>
  );
}

export function AboutPage() {
  return (
    <ProsePageLayout
      title="About WorkQuoteLab"
      path="/about/"
      subtitle="A practical pricing, job costing, and operational decision platform built for mobile and field-service businesses."
    >
      <p>
        WorkQuoteLab exists for a straightforward reason: skilled service businesses rarely struggle with workmanship—they struggle with invisible costs. Travel time, vehicle depreciation, payroll burdens, callbacks, consumables, card processing fees, and non-billable administration quietly erode profit when quotes are built from guesswork or copied from competitors.
      </p>
      <p>
        Our audience covers independent tradespeople, estimators, mobile technicians, and small multi-van teams across the United States, United Kingdom, Canada, Australia, and other English-speaking markets.
      </p>
      <h2 className="text-xl font-bold text-slate-900 dark:text-white pt-2">What we publish</h2>
      <ul className="list-disc pl-5 space-y-2">
        <li>12 interactive calculators covering job costing, pricing floors, mileage, billable hourly rates, quotes, multi-visit projects, capacity, maintenance agreements, variance, callbacks, card fees, and recurring renewals.</li>
        <li>30 practical guides written around worked math, checklists, and clear operational takeaways.</li>
        <li>8 downloadable spreadsheet, CSV, and PDF templates generated cleanly in your browser.</li>
        <li>Jurisdiction-separated benchmark tables referencing official government publications (IRS, HMRC, CRA, and ATO).</li>
      </ul>
      <h2 className="text-xl font-bold text-slate-900 dark:text-white pt-2">Site contact</h2>
      <div className="surface-card p-5 space-y-2 text-sm">
        <p className="text-slate-900 dark:text-white font-semibold">{CONTACT_INFO.person}</p>
        <p>
          Email:{' '}
          <a href={`mailto:${CONTACT_INFO.email}`} className="text-blue-700 dark:text-blue-400 hover:underline">
            {CONTACT_INFO.email}
          </a>
        </p>
        <p>
          Phone:{' '}
          <a href={`tel:${CONTACT_INFO.phone}`} className="font-mono tabular-nums text-blue-700 dark:text-blue-400 hover:underline">
            {CONTACT_INFO.phone}
          </a>
        </p>
        <p>
          Website:{' '}
          <a href={CONTACT_INFO.website} className="text-blue-700 dark:text-blue-400 hover:underline">
            {CONTACT_INFO.websiteDisplay}
          </a>
        </p>
        <p className="pt-1 text-xs text-slate-500 dark:text-slate-400">
          For feedback, formula corrections, or benchmark updates, use our{' '}
          <Link to="/contact/" className="text-blue-700 dark:text-blue-400 underline">contact form</Link>.
        </p>
      </div>
      <p className="text-sm text-slate-500 dark:text-slate-400">
        WorkQuoteLab does not publish fake reviews, fabricated statistics, or invented expert credentials. Every calculator runs locally without requiring an account or storing customer quote data on a server.
      </p>
    </ProsePageLayout>
  );
}

const SUBMIT_COOLDOWN_MS = 15000;
const MIN_FORM_OPEN_MS = 2500;

export function ContactPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [honeypot, setHoneypot] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [statusNotice, setStatusNotice] = useState<'sent' | 'unconfigured' | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const loadedAtRef = useRef<number>(Date.now());
  const lastSubmitRef = useRef<number>(0);

  const endpointConfigured = isContactEndpointConfigured();
  const mailtoFallback = buildMailtoHref({ name, email, subject, message });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setStatusNotice(null);

    // Honeypot check: silently reject automated bots without giving hints
    if (honeypot.trim().length > 0) {
      setError('Submission could not be processed. Please email us directly.');
      return;
    }

    // Timing & cooldown spam protection
    const now = Date.now();
    if (now - loadedAtRef.current < MIN_FORM_OPEN_MS) {
      setError('Please take a moment to complete your message before submitting.');
      return;
    }
    if (lastSubmitRef.current && now - lastSubmitRef.current < SUBMIT_COOLDOWN_MS) {
      setError('Please wait a few seconds before sending another message.');
      return;
    }

    const validationError = validateContactForm({ name, email, subject, message });
    if (validationError) {
      setError(validationError);
      return;
    }

    setSubmitting(true);
    lastSubmitRef.current = now;
    const result = await sendContactMessage({ name, email, subject, message });
    setSubmitting(false);

    if (result.status === 'sent') {
      setStatusNotice('sent');
    } else if (result.status === 'unconfigured') {
      setStatusNotice('unconfigured');
    } else {
      setError(result.message);
    }
  };

  const resetForm = () => {
    setStatusNotice(null);
    setError(null);
    setName('');
    setEmail('');
    setSubject('');
    setMessage('');
    setHoneypot('');
    loadedAtRef.current = Date.now();
  };

  return (
    <ProsePageLayout
      title="Contact WorkQuoteLab"
      path="/contact/"
      subtitle="Send formula corrections, regional benchmark updates, calculator suggestions, or site feedback."
    >
      <div className="grid gap-4 sm:grid-cols-3">
        <div className="surface-card p-4 space-y-1">
          <div className="flex items-center gap-2 text-xs font-medium text-slate-500 dark:text-slate-400">
            <User className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Contact Person</span>
          </div>
          <p className="text-sm font-semibold text-slate-900 dark:text-white">{CONTACT_INFO.person}</p>
        </div>
        <div className="surface-card p-4 space-y-1">
          <div className="flex items-center gap-2 text-xs font-medium text-slate-500 dark:text-slate-400">
            <Mail className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Email</span>
          </div>
          <a
            href={`mailto:${CONTACT_INFO.email}`}
            className="block text-sm font-semibold text-blue-700 dark:text-blue-400 hover:underline break-all"
          >
            {CONTACT_INFO.email}
          </a>
        </div>
        <div className="surface-card p-4 space-y-1">
          <div className="flex items-center gap-2 text-xs font-medium text-slate-500 dark:text-slate-400">
            <Phone className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Phone</span>
          </div>
          <a
            href={`tel:${CONTACT_INFO.phone}`}
            className="block text-sm font-semibold font-mono tabular-nums text-blue-700 dark:text-blue-400 hover:underline"
          >
            {CONTACT_INFO.phone}
          </a>
        </div>
      </div>

      <p>
        We welcome corrections if an official tax-agency rate changes or if you spot a calculation edge case. For legal, tax, or accounting advice regarding your specific business, please consult a licensed local adviser.
      </p>

      {!endpointConfigured && statusNotice !== 'sent' && (
        <div className="rounded-lg border border-blue-200 dark:border-blue-900/60 bg-blue-50/70 dark:bg-blue-950/30 px-4 py-3 text-xs text-slate-700 dark:text-slate-300 leading-relaxed">
          Automated email delivery requires connecting a form endpoint (<code>VITE_CONTACT_ENDPOINT</code>) to forward messages to{' '}
          <a href={`mailto:${CONTACT_INFO.email}`} className="font-medium text-blue-700 dark:text-blue-400 underline">
            {CONTACT_INFO.email}
          </a>
          . Until configured, submitting validates your message and lets you open it directly in your email app.
        </div>
      )}

      {statusNotice === 'sent' ? (
        <div role="status" className="surface-card p-6 space-y-3 border-emerald-300 dark:border-emerald-800">
          <div className="flex items-center gap-2 text-emerald-700 dark:text-emerald-400 font-semibold">
            <CheckCircle2 className="h-5 w-5" aria-hidden="true" />
            Message submitted to email delivery service
          </div>
          <p className="text-sm text-slate-600 dark:text-slate-400">
            Thank you, {name}. Your message regarding “{subject}” was accepted by the configured form endpoint for delivery to {CONTACT_INFO.email}. If your inquiry is urgent, you can also email{' '}
            <a href={`mailto:${CONTACT_INFO.email}`} className="text-blue-700 dark:text-blue-400 underline">
              {CONTACT_INFO.email}
            </a>.
          </p>
          <button type="button" onClick={resetForm} className="btn-secondary text-xs">
            Send another message
          </button>
        </div>
      ) : statusNotice === 'unconfigured' ? (
        <div role="status" className="surface-card p-6 space-y-3 border-amber-300 dark:border-amber-700">
          <div className="flex items-center gap-2 text-amber-800 dark:text-amber-300 font-semibold">
            <Mail className="h-5 w-5" aria-hidden="true" />
            Ready to send via your email app
          </div>
          <p className="text-sm text-slate-600 dark:text-slate-400">
            Your message passed validation, but no live email delivery endpoint is configured in this build, so no email has been sent automatically yet. Click below to open your pre-filled email addressed to{' '}
            <strong>{CONTACT_INFO.email}</strong>.
          </p>
          <div className="flex flex-wrap gap-3 pt-1">
            <a href={mailtoFallback} className="btn-primary inline-flex items-center gap-2 text-xs">
              <Mail className="h-4 w-4" aria-hidden="true" />
              Open in Email App
            </a>
            <button type="button" onClick={() => setStatusNotice(null)} className="btn-secondary text-xs">
              Edit Message
            </button>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} noValidate className="surface-card p-6 space-y-4">
          {error && (
            <div role="alert" className="rounded-lg border border-amber-300 dark:border-amber-700 bg-amber-50 dark:bg-amber-950/40 px-4 py-2.5 text-xs font-medium text-amber-900 dark:text-amber-200">
              {error}
            </div>
          )}

          {/* Hidden honeypot field for spam protection */}
          <div className="sr-only" aria-hidden="true">
            <label htmlFor="contact-website">Leave this field empty</label>
            <input
              id="contact-website"
              type="text"
              tabIndex={-1}
              autoComplete="off"
              value={honeypot}
              onChange={(e) => setHoneypot(e.target.value)}
            />
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="contact-name" className="calc-label">Name</label>
              <input
                id="contact-name"
                type="text"
                required
                autoComplete="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="calc-input"
                placeholder="Your name"
              />
            </div>
            <div>
              <label htmlFor="contact-email" className="calc-label">Email address</label>
              <input
                id="contact-email"
                type="email"
                required
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="calc-input"
                placeholder="you@business.example"
              />
            </div>
          </div>

          <div>
            <label htmlFor="contact-subject" className="calc-label">Subject</label>
            <input
              id="contact-subject"
              type="text"
              required
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              className="calc-input"
              placeholder="e.g., Calculator feedback or mileage benchmark update"
            />
          </div>

          <div>
            <label htmlFor="contact-message" className="calc-label">Message</label>
            <textarea
              id="contact-message"
              rows={5}
              required
              maxLength={5000}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              className="calc-input"
              placeholder="Describe the calculator, benchmark rate, guide note, or question..."
            />
          </div>

          <p className="text-xs text-slate-500 dark:text-slate-400">
            Privacy notice: Do not submit sensitive customer records, tax IDs, or payment card numbers. Messages sent directly go to {CONTACT_INFO.email}. See our{' '}
            <Link to="/privacy-policy/" className="text-blue-700 dark:text-blue-400 underline">Privacy Policy</Link>.
          </p>

          <div className="flex flex-wrap items-center gap-3">
            <button type="submit" disabled={submitting} className="btn-primary inline-flex items-center gap-2 disabled:opacity-60">
              <Send className="h-4 w-4" aria-hidden="true" />
              {submitting ? 'Sending...' : 'Send Message'}
            </button>
            <a href={mailtoFallback} className="btn-secondary inline-flex items-center gap-2 text-xs">
              <Mail className="h-4 w-4" aria-hidden="true" />
              Email Directly
            </a>
          </div>
        </form>
      )}
    </ProsePageLayout>
  );
}

export function EditorialPolicyPage() {
  return (
    <ProsePageLayout
      title="Editorial Policy"
      path="/editorial-policy/"
      subtitle="How WorkQuoteLab researches, verifies, reviews, and updates calculators, benchmarks, and guides."
    >
      <h2 className="text-xl font-bold text-slate-900 dark:text-white">People-first standard</h2>
      <p>
        Every guide and tool on WorkQuoteLab is created to solve a specific operational decision faced by mobile and field-service businesses. We do not publish bulk filler pages, duplicate keyword pages, fabricated testimonials, or unverified industry statistics.
      </p>
      <h2 className="text-xl font-bold text-slate-900 dark:text-white">Verification &amp; formula checks</h2>
      <ul className="list-disc pl-5 space-y-2">
        <li>All worked examples in guides match the live mathematical formulas inside the corresponding calculator.</li>
        <li>Statutory mileage benchmarks and tax notes link directly to primary government pages (IRS, HMRC, CRA, ATO) with effective dates clearly displayed.</li>
        <li>Each published page displays its last-reviewed date (December 2026).</li>
      </ul>
      <h2 className="text-xl font-bold text-slate-900 dark:text-white">Corrections procedure</h2>
      <p>
        When a tax authority issues a mid-year or annual update—or when a reader identifies a formula edge case—we update both the underlying benchmark constants and the associated reference table together, then update the last-reviewed timestamp.
      </p>
    </ProsePageLayout>
  );
}

export function SourcesMethodologyPage() {
  return (
    <ProsePageLayout
      title="Sources & Methodology"
      path="/sources-methodology/"
      subtitle="Core mathematical equations, official 2026 government benchmark sources, assumptions, and limitations."
    >
      <h2 className="text-xl font-bold text-slate-900 dark:text-white">Official regional benchmarks (Checked December 2026)</h2>
      <div className="overflow-x-auto surface-card">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-slate-200 dark:border-slate-800 text-left text-xs text-slate-500">
              <th className="px-4 py-3 font-medium">Jurisdiction</th>
              <th className="px-4 py-3 font-medium">Rate &amp; Effective Date</th>
              <th className="px-4 py-3 font-medium">Limitations</th>
              <th className="px-4 py-3 font-medium">Official Link</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
            {CURRENCY_LIST.map((code) => {
              const r = REGIONS[code];
              return (
                <tr key={code}>
                  <td className="px-4 py-3 font-medium text-slate-900 dark:text-white align-top">
                    {r.country} ({code})
                  </td>
                  <td className="px-4 py-3 align-top text-xs space-y-1">
                    {r.mileagePeriods.map((p) => (
                      <div key={p.label} className="font-mono tabular-nums">
                        {p.label}: <strong>{formatCurrency(p.rate, code)}/{p.unit}</strong>
                      </div>
                    ))}
                  </td>
                  <td className="px-4 py-3 align-top text-xs text-slate-600 dark:text-slate-400">{r.limitations}</td>
                  <td className="px-4 py-3 align-top">
                    <a href={r.sourceUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-xs font-medium text-blue-700 dark:text-blue-400 hover:underline whitespace-nowrap">
                      {r.agencyName} <ExternalLink className="h-3 w-3" />
                    </a>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <h2 className="text-xl font-bold text-slate-900 dark:text-white pt-4">Core formulas used across tools</h2>
      <dl className="surface-card p-5 space-y-3 text-sm">
        <div>
          <dt className="font-semibold text-slate-900 dark:text-white">Loaded Hourly Wage</dt>
          <dd className="font-mono text-xs text-slate-600 dark:text-slate-400">Base Hourly Wage × (1 + Payroll Burden %)</dd>
        </div>
        <div>
          <dt className="font-semibold text-slate-900 dark:text-white">Margin-Based Selling Price</dt>
          <dd className="font-mono text-xs text-slate-600 dark:text-slate-400">Total Cost ÷ (1 − Target Gross Margin %)</dd>
        </div>
        <div>
          <dt className="font-semibold text-slate-900 dark:text-white">Markup-Based Selling Price</dt>
          <dd className="font-mono text-xs text-slate-600 dark:text-slate-400">Total Cost × (1 + Markup %)</dd>
        </div>
        <div>
          <dt className="font-semibold text-slate-900 dark:text-white">Unit Distance Conversion</dt>
          <dd className="font-mono text-xs text-slate-600 dark:text-slate-400">1 international mile = 1.609344 kilometres</dd>
        </div>
        <div>
          <dt className="font-semibold text-slate-900 dark:text-white">Payment Fee Gross-Up</dt>
          <dd className="font-mono text-xs text-slate-600 dark:text-slate-400">(Target Net Amount + Fixed Fee) ÷ (1 − Percentage Fee Rate)</dd>
        </div>
      </dl>
    </ProsePageLayout>
  );
}

export function PrivacyPolicyPage() {
  return (
    <ProsePageLayout
      title="Privacy Policy"
      path="/privacy-policy/"
      subtitle="Clear summary of how WorkQuoteLab handles browser storage, calculator inputs, downloads, and contact inquiries."
    >
      <h2 className="text-xl font-bold text-slate-900 dark:text-white">Local-first calculator processing</h2>
      <p>
        WorkQuoteLab calculators, quote line items, variance figures, PDF reports, CSV files, and Excel workbooks are processed directly inside your web browser. We do not transmit your customer names, job costs, or quotes to any WorkQuoteLab backend database.
      </p>
      <h2 className="text-xl font-bold text-slate-900 dark:text-white">Browser storage</h2>
      <p>
        We store only two optional preference values in your browser’s <code>localStorage</code>: your light/dark theme choice (<code>wql_theme</code>) and your selected display currency (<code>wql_currency</code>). You may clear these at any time through your browser settings.
      </p>
      <h2 className="text-xl font-bold text-slate-900 dark:text-white">Contact inquiries</h2>
      <p>
        If you email us directly or submit the contact form once an external email delivery endpoint is configured, the name, email address, subject, and message you enter are used solely to read and respond to your inquiry via {CONTACT_INFO.email}. Do not submit sensitive customer records, tax IDs, or payment card numbers.
      </p>
      <h2 className="text-xl font-bold text-slate-900 dark:text-white">External links &amp; analytics</h2>
      <p>
        Official reference links direct you to third-party government websites (such as irs.gov, gov.uk, canada.ca, and ato.gov.au) governed by their own privacy policies. This static build ships without third-party advertising trackers or cookies.
      </p>
      <p className="text-xs text-slate-500 dark:text-slate-400">
        Privacy contact: {CONTACT_INFO.person} ·{' '}
        <a href={`mailto:${CONTACT_INFO.email}`} className="text-blue-700 dark:text-blue-400 underline">
          {CONTACT_INFO.email}
        </a>
      </p>
    </ProsePageLayout>
  );
}

export function TermsPage() {
  return (
    <ProsePageLayout
      title="Terms of Use"
      path="/terms/"
      subtitle="Responsibilities and acceptable use terms for WorkQuoteLab tools and downloadable templates."
    >
      <p>
        By using WorkQuoteLab (workquotelab.online), you agree to use all calculators, guides, and downloadable templates for lawful internal planning and educational purposes.
      </p>
      <ul className="list-disc pl-5 space-y-2">
        <li>You are responsible for verifying every input, tax rate, statutory mileage limit, and contract clause before issuing binding customer quotes or filing tax returns.</li>
        <li>You may modify and use downloaded XLSX, CSV, and PDF templates inside your own service business.</li>
        <li>All tools are provided “as is” without warranty of uninterrupted availability or suitability for specific legal or financial outcomes.</li>
      </ul>
    </ProsePageLayout>
  );
}

export function DisclaimerPage() {
  return (
    <ProsePageLayout
      title="Disclaimer"
      path="/disclaimer/"
      subtitle="Educational nature of WorkQuoteLab calculators, guides, and downloadable templates."
    >
      <p>
        WorkQuoteLab is an educational resource designed to help service business owners organize job costs, pricing formulas, and operational plans. Nothing on this website constitutes tax, accounting, legal, financial, or regulatory advice.
      </p>
      <p>
        Government mileage rates, sales tax, VAT, GST/HST, payroll burdens, card-surcharge restrictions, and contract deposit caps change over time and vary across states, provinces, and countries. Always confirm your obligations with a qualified accountant, bookkeeper, or lawyer in your jurisdiction before relying on any figure in a binding agreement or tax filing.
      </p>
    </ProsePageLayout>
  );
}

export function HtmlSitemapPage() {
  return (
    <ProsePageLayout
      title="HTML Sitemap"
      path="/sitemap/"
      subtitle="Complete index of WorkQuoteLab pages, calculator categories, 12 calculators, and 30 practical guides."
    >
      <div className="grid gap-8 md:grid-cols-2">
        <div>
          <h2 className="text-lg font-bold text-slate-900 dark:text-white mb-3">Core Pages</h2>
          <ul className="space-y-1.5 text-sm">
            {[
              ['Homepage', '/'],
              ['All 12 Calculators', '/tools/'],
              ['Guide Library (30 Guides)', '/guides/'],
              ['Downloadable Templates (8)', '/templates/'],
              ['About', '/about/'],
              ['Contact', '/contact/'],
              ['Editorial Policy', '/editorial-policy/'],
              ['Sources & Methodology', '/sources-methodology/'],
              ['Privacy Policy', '/privacy-policy/'],
              ['Terms of Use', '/terms/'],
              ['Disclaimer', '/disclaimer/'],
            ].map(([label, path]) => (
              <li key={path}>
                <Link to={path} className="text-blue-700 dark:text-blue-400 hover:underline">{label}</Link>
              </li>
            ))}
            <li>
              <a href="/sitemap.xml" className="text-blue-700 dark:text-blue-400 hover:underline">XML Sitemap (/sitemap.xml)</a>
            </li>
          </ul>
        </div>

        <div>
          <h2 className="text-lg font-bold text-slate-900 dark:text-white mb-3">Calculator Categories</h2>
          <ul className="space-y-1.5 text-sm">
            {TOOL_CATEGORIES.map((c) => (
              <li key={c.id}>
                <Link to={c.path} className="text-blue-700 dark:text-blue-400 hover:underline">{c.title}</Link>
              </li>
            ))}
          </ul>

          <h2 className="text-lg font-bold text-slate-900 dark:text-white mt-6 mb-3">12 Calculators</h2>
          <ul className="space-y-1.5 text-sm">
            {CALCULATORS.map((c) => (
              <li key={c.id}>
                <Link to={c.path} className="text-blue-700 dark:text-blue-400 hover:underline">{c.title}</Link>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="pt-6 border-t border-slate-200 dark:border-slate-800">
        <h2 className="text-lg font-bold text-slate-900 dark:text-white mb-4">All 30 Guides</h2>
        <div className="grid gap-6 sm:grid-cols-2">
          {GUIDE_CATEGORIES.map((cat) => (
            <div key={cat.id}>
              <h3 className="text-sm font-semibold text-slate-900 dark:text-white mb-2">{cat.title}</h3>
              <ul className="space-y-1 text-xs">
                {ALL_GUIDES.filter((g) => g.category === cat.id).map((g) => (
                  <li key={g.slug}>
                    <Link to={g.path} className="text-blue-700 dark:text-blue-400 hover:underline">{g.title}</Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </ProsePageLayout>
  );
}
