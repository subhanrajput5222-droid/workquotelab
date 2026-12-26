import React, { useMemo, useState } from 'react';
import { ArrowRight, ChevronDown, Download, ExternalLink, Search } from 'lucide-react';
import { Link, useRouter } from '../lib/router';
import { CALCULATORS, HOMEPAGE_FAQS, IMAGES, TOOL_CATEGORIES, getCategoryById } from '../data/catalog';
import { ALL_GUIDES } from '../data/guides';
import { TEMPLATES, triggerTemplateDownload } from '../data/templates';
import { ToolIcon } from '../components/Charts';
import { REGIONS, CURRENCY_LIST, formatCurrency } from '../lib/regions';
import { usePreferences } from '../lib/theme-currency';

export function HomePage() {
  const { navigate } = useRouter();
  const { currency } = usePreferences();
  const [searchQuery, setSearchQuery] = useState('');
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [downloadedNote, setDownloadedNote] = useState<string | null>(null);

  const featuredCalculators = CALCULATORS.filter((c) => c.featured);
  const featuredGuides = ALL_GUIDES.filter((g) => g.featured).slice(0, 3);
  const previewTemplates = TEMPLATES.slice(0, 4);

  const instantMatches = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return [];
    return CALCULATORS.filter(
      (c) =>
        c.title.toLowerCase().includes(q) ||
        c.summary.toLowerCase().includes(q) ||
        c.keywords.some((k) => k.toLowerCase().includes(q))
    ).slice(0, 5);
  }, [searchQuery]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const q = searchQuery.trim();
    navigate(q ? `/tools/?q=${encodeURIComponent(q)}` : '/tools/');
  };

  const handleDownload = (template: (typeof TEMPLATES)[number], format: 'XLSX' | 'CSV' | 'PDF') => {
    triggerTemplateDownload(template, format, currency);
    setDownloadedNote(`Downloaded ${template.title} (${format}, ${currency}).`);
    setTimeout(() => setDownloadedNote(null), 3500);
  };

  const guideImg = (key?: 'costing' | 'fleet' | 'quoting') => {
    if (key === 'fleet') return IMAGES.fleet;
    if (key === 'quoting') return IMAGES.quoting;
    return IMAGES.costing;
  };

  return (
    <div>
      {/* 2. Hero Section */}
      <section className="border-b border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0b1120]">
        <div className="mx-auto max-w-[1200px] px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
          <div className="grid gap-10 lg:grid-cols-12 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-center space-y-6">
              <div className="space-y-4">
                <p className="text-xs font-medium text-blue-700 dark:text-blue-400">
                  Mobile &amp; field-service decision platform · USD, GBP, CAD, AUD
                </p>
                <h1 className="text-[clamp(2.2rem,4vw,3.4rem)] font-bold leading-[1.08] tracking-tight text-slate-900 dark:text-white">
                  Know Your Costs. Quote With Confidence.
                </h1>
                <p className="text-base text-slate-600 dark:text-slate-300 leading-relaxed max-w-xl">
                  Calculate true service call costs, vehicle travel expenses, minimum profitable prices, and realistic billable rates—backed by transparent formulas and official 2026 government mileage benchmarks.
                </p>
              </div>

              {/* 3. Prominent Tool Search */}
              <div className="relative max-w-xl">
                <form onSubmit={handleSearchSubmit} className="flex flex-col sm:flex-row gap-2">
                  <div className="relative flex-1">
                    <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400" />
                    <input
                      type="search"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="Search calculators (e.g. mileage, markup, callback, hourly rate)"
                      aria-label="Search WorkQuoteLab calculators"
                      className="calc-input py-3 pl-10 pr-4 text-sm"
                    />
                  </div>
                  <button type="submit" className="btn-primary py-3 px-5">
                    Find Tools
                  </button>
                </form>

                {instantMatches.length > 0 && (
                  <div className="absolute z-20 mt-2 w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#111a2e] shadow-lg overflow-hidden">
                    <ul className="divide-y divide-slate-100 dark:divide-slate-800">
                      {instantMatches.map((calc) => (
                        <li key={calc.id}>
                          <Link
                            to={calc.path}
                            className="flex items-start gap-3 px-4 py-3 hover:bg-slate-50 dark:hover:bg-slate-800/70 transition-colors"
                          >
                            <ToolIcon iconKey={calc.iconKey} className="mt-0.5 h-4 w-4 text-blue-700 dark:text-blue-400 shrink-0" />
                            <div>
                              <p className="text-sm font-medium text-slate-900 dark:text-white">{calc.title}</p>
                              <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-1">{calc.summary}</p>
                            </div>
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-4 text-sm">
                <Link
                  to="/calculators/true-service-call-cost/"
                  className="inline-flex items-center gap-1.5 font-medium text-blue-700 dark:text-blue-400 hover:underline"
                >
                  Start with True Service Call Cost
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <span className="text-slate-300 dark:text-slate-700" aria-hidden="true">|</span>
                <Link to="/templates/" className="font-medium text-slate-700 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white">
                  Browse free templates
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="relative h-full min-h-[260px] overflow-hidden rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-100 dark:bg-slate-900">
                <img
                  src={IMAGES.hero}
                  alt="Field service technician reviewing a job estimate on a tablet next to an organized commercial service van"
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover object-center"
                />
              </div>
            </div>
          </div>

          {/* 4-column plain summary strip below hero split */}
          <div className="mt-10 grid grid-cols-2 gap-6 border-t border-slate-200 dark:border-slate-800 pt-8 lg:grid-cols-4">
            <div>
              <p className="font-mono text-2xl font-semibold text-slate-900 dark:text-white tabular-nums">12</p>
              <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">Working calculators &amp; quote builder</p>
            </div>
            <div>
              <p className="font-mono text-2xl font-semibold text-slate-900 dark:text-white tabular-nums">30</p>
              <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">Practical guides with worked math</p>
            </div>
            <div>
              <p className="font-mono text-2xl font-semibold text-slate-900 dark:text-white tabular-nums">8</p>
              <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">Free XLSX, CSV &amp; PDF templates</p>
            </div>
            <div>
              <p className="font-mono text-2xl font-semibold text-slate-900 dark:text-white tabular-nums">4</p>
              <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">Jurisdictions (IRS, HMRC, CRA, ATO)</p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Six Calculator Categories */}
      <section className="mx-auto max-w-[1200px] px-4 py-16 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between mb-8">
          <div>
            <h2 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-3xl">
              Six decision categories
            </h2>
            <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-400">
              Jump straight to the operational area where your quote or schedule needs clarity.
            </p>
          </div>
          <Link to="/tools/" className="inline-flex items-center gap-1 text-sm font-medium text-blue-700 dark:text-blue-400 hover:underline whitespace-nowrap shrink-0">
            View all 12 tools <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {TOOL_CATEGORIES.map((cat, idx) => {
            const count = CALCULATORS.filter((c) => c.category === cat.id).length;
            return (
              <Link
                key={cat.id}
                to={cat.path}
                className="group surface-card p-6 flex flex-col justify-between gap-4 hover:border-blue-500 dark:hover:border-blue-500 transition-colors"
              >
                <div>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mb-2">
                    0{idx + 1}. {count} tool{count === 1 ? '' : 's'}
                  </p>
                  <h3 className="text-lg font-semibold text-slate-900 dark:text-white group-hover:text-blue-700 dark:group-hover:text-blue-400 transition-colors">
                    {cat.title}
                  </h3>
                  <p className="mt-2 text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                    {cat.description}
                  </p>
                </div>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Best for: {cat.bestFor}
                </p>
              </Link>
            );
          })}
        </div>
      </section>

      {/* 5. Featured Calculators */}
      <section className="border-y border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-[#0d1425]">
        <div className="mx-auto max-w-[1200px] px-4 py-16 sm:px-6 lg:px-8">
          <div className="mb-8 max-w-2xl">
            <h2 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-3xl">
              Featured calculators
            </h2>
            <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-400">
              Every calculator runs live in your browser with validation, unit conversions, example data, copy results, and printable PDF or spreadsheet exports.
            </p>
          </div>

          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {featuredCalculators.map((calc) => {
              const cat = getCategoryById(calc.category);
              return (
                <Link
                  key={calc.id}
                  to={calc.path}
                  className="group surface-card p-6 flex flex-col gap-3 hover:border-blue-500 dark:hover:border-blue-500 transition-colors"
                >
                  <div className="flex items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
                    <span>{cat?.title}</span>
                    <ToolIcon iconKey={calc.iconKey} className="h-4 w-4 text-slate-400 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors" />
                  </div>
                  <h3 className="text-base font-semibold text-slate-900 dark:text-white group-hover:text-blue-700 dark:group-hover:text-blue-400 transition-colors">
                    {calc.title}
                  </h3>
                  <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed flex-1">
                    {calc.summary}
                  </p>
                  <span className="inline-flex items-center gap-1 text-xs font-medium text-blue-700 dark:text-blue-400 pt-1">
                    Open tool <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* 6. How WorkQuoteLab Helps */}
      <section className="mx-auto max-w-[1200px] px-4 py-16 sm:px-6 lg:px-8">
        <div className="mb-10 max-w-2xl">
          <h2 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-3xl">
            How WorkQuoteLab helps you protect margin
          </h2>
          <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-400">
            Designed as a connected workflow from pre-job cost checks to post-job review—not isolated formulas.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-3 border-t border-slate-200 dark:border-slate-800 pt-8">
          <div className="space-y-2.5">
            <p className="font-mono text-xs font-semibold text-blue-700 dark:text-blue-400">01. Capture real costs</p>
            <h3 className="text-lg font-semibold text-slate-900 dark:text-white">Include labor burden, travel, and overhead</h3>
            <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
              Account for payroll taxes, paid leave, van depreciation, parking, consumables, and non-billable hours before setting your walk-away floor.
            </p>
          </div>
          <div className="space-y-2.5">
            <p className="font-mono text-xs font-semibold text-blue-700 dark:text-blue-400">02. Quote clearly</p>
            <h3 className="text-lg font-semibold text-slate-900 dark:text-white">Keep internal margins private</h3>
            <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
              Convert target margins accurately, factor payment fees, attach written exclusions, and export customer-ready PDF proposals cleanly.
            </p>
          </div>
          <div className="space-y-2.5">
            <p className="font-mono text-xs font-semibold text-blue-700 dark:text-blue-400">03. Review variance</p>
            <h3 className="text-lg font-semibold text-slate-900 dark:text-white">Turn completed jobs into better estimates</h3>
            <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
              Measure estimate vs. actual expenses, callback losses, and recurring renewal scenarios so every pricing cycle becomes sharper.
            </p>
          </div>
        </div>
      </section>

      {/* 7. Practical Guides */}
      <section className="border-y border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-[#0d1425]">
        <div className="mx-auto max-w-[1200px] px-4 py-16 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between mb-8">
            <div>
              <h2 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-3xl">
                Practical pricing &amp; costing guides
              </h2>
              <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-400">
                30 original guides across 6 categories—each with worked math, tables, checklists, and official references.
              </p>
            </div>
            <Link to="/guides/" className="inline-flex items-center gap-1 text-sm font-medium text-blue-700 dark:text-blue-400 hover:underline whitespace-nowrap shrink-0">
              Browse all 30 guides <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {featuredGuides.map((guide) => (
              <Link
                key={guide.slug}
                to={guide.path}
                className="group surface-card overflow-hidden flex flex-col hover:border-blue-500 dark:hover:border-blue-500 transition-colors"
              >
                <div className="aspect-[4/3] w-full overflow-hidden bg-slate-100 dark:bg-slate-900">
                  <img
                    src={guideImg(guide.imageKey)}
                    alt={guide.title}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                  />
                </div>
                <div className="p-5 flex flex-col flex-1 gap-2">
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    {guide.readMinutes} min read · Reviewed {guide.lastReviewed}
                  </p>
                  <h3 className="text-base font-semibold text-slate-900 dark:text-white group-hover:text-blue-700 dark:group-hover:text-blue-400 transition-colors">
                    {guide.title}
                  </h3>
                  <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed flex-1">
                    {guide.summary}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Free Downloadable Templates */}
      <section className="mx-auto max-w-[1200px] px-4 py-16 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between mb-6">
          <div>
            <h2 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-3xl">
              Free downloadable templates
            </h2>
            <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-400">
              Original XLSX, CSV, and PDF workbooks ready for immediate field and office use in {currency}.
            </p>
          </div>
          <Link to="/templates/" className="inline-flex items-center gap-1 text-sm font-medium text-blue-700 dark:text-blue-400 hover:underline whitespace-nowrap shrink-0">
            See all 8 templates <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        {downloadedNote && (
          <div role="status" className="mb-4 rounded-lg border border-emerald-200 dark:border-emerald-800 bg-emerald-50 dark:bg-emerald-950/40 px-4 py-2.5 text-xs font-medium text-emerald-800 dark:text-emerald-300">
            {downloadedNote}
          </div>
        )}

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {previewTemplates.map((tpl) => (
            <div key={tpl.id} className="surface-card p-5 flex flex-col justify-between gap-4">
              <div className="space-y-2">
                <p className="text-xs text-slate-500 dark:text-slate-400">{tpl.category}</p>
                <h3 className="text-sm font-semibold text-slate-900 dark:text-white">{tpl.title}</h3>
                <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">{tpl.summary}</p>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {tpl.formats.map((fmt) => (
                  <button
                    key={fmt}
                    type="button"
                    onClick={() => handleDownload(tpl, fmt)}
                    className="inline-flex items-center gap-1 rounded-md border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 px-2.5 py-1 text-xs font-medium text-slate-700 dark:text-slate-200 hover:border-blue-500 hover:text-blue-700 dark:hover:text-blue-400 cursor-pointer"
                  >
                    <Download className="h-3 w-3" />
                    {fmt}
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 9. Why Users Can Trust the Calculations */}
      <section className="border-y border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-[#0d1425]">
        <div className="mx-auto max-w-[1200px] px-4 py-16 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12 items-start">
            <div className="lg:col-span-5 space-y-4">
              <h2 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-3xl">
                Transparent formulas &amp; official 2026 benchmarks
              </h2>
              <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                Every calculator displays its exact mathematical formula, assumptions, and limitations right below the results. We never bury black-box multipliers or present tax benchmarks as legal advice.
              </p>
              <Link to="/sources-methodology/" className="inline-flex items-center gap-1.5 text-sm font-medium text-blue-700 dark:text-blue-400 hover:underline">
                Read full methodology &amp; sources <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="lg:col-span-7 overflow-x-auto surface-card">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-slate-200 dark:border-slate-800 text-left text-xs text-slate-500 dark:text-slate-400">
                    <th className="px-4 py-3 font-medium">Region</th>
                    <th className="px-4 py-3 font-medium">Official Agency</th>
                    <th className="px-4 py-3 font-medium">2026 Benchmark Rate</th>
                    <th className="px-4 py-3 font-medium">Source</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800/70">
                  {CURRENCY_LIST.map((code) => {
                    const r = REGIONS[code];
                    return (
                      <tr key={code}>
                        <td className="px-4 py-3 font-medium text-slate-900 dark:text-white">{r.country}</td>
                        <td className="px-4 py-3 text-slate-600 dark:text-slate-300">{r.agencyName}</td>
                        <td className="px-4 py-3 font-mono text-xs tabular-nums text-slate-800 dark:text-slate-200">
                          {formatCurrency(r.defaultMileageRate, code)}/{r.defaultDistanceUnit}
                          {r.secondaryMileageRate && (
                            <span className="block text-slate-500">
                              then {formatCurrency(r.secondaryMileageRate, code)}/{r.defaultDistanceUnit}
                            </span>
                          )}
                        </td>
                        <td className="px-4 py-3">
                          <a
                            href={r.sourceUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 text-xs font-medium text-blue-700 dark:text-blue-400 hover:underline whitespace-nowrap"
                          >
                            Official <ExternalLink className="h-3 w-3" />
                          </a>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* 10. Genuine FAQs */}
      <section className="mx-auto max-w-[900px] px-4 py-16 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h2 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-3xl">
            Frequently asked questions
          </h2>
          <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-400">
            Straightforward answers about how WorkQuoteLab works, privacy, and regional benchmarks.
          </p>
        </div>

        <div className="divide-y divide-slate-200 dark:divide-slate-800 border-y border-slate-200 dark:border-slate-800">
          {HOMEPAGE_FAQS.map((faq, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div key={faq.question}>
                <button
                  type="button"
                  onClick={() => setOpenFaq(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-4 py-4 text-left cursor-pointer"
                >
                  <span className="text-sm sm:text-base font-medium text-slate-900 dark:text-white">{faq.question}</span>
                  <ChevronDown className={`h-4 w-4 shrink-0 text-slate-500 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`} />
                </button>
                {isOpen && (
                  <p className="pb-4 text-sm text-slate-600 dark:text-slate-400 leading-relaxed max-w-2xl">
                    {faq.answer}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
