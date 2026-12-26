import React, { useState } from 'react';
import { ChevronRight, Menu, Moon, Search, Sun, X } from 'lucide-react';
import { Link, useRouter } from '../lib/router';
import { usePreferences } from '../lib/theme-currency';
import { CURRENCY_LIST } from '../lib/regions';
import { CONTACT_INFO } from '../lib/contact';
import type { BreadcrumbItem, CurrencyCode } from '../lib/types';

export function SiteLayout({ children }: { children: React.ReactNode }) {
  const { pathname, navigate } = useRouter();
  const { theme, toggleTheme, currency, setCurrency } = usePreferences();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [quickQuery, setQuickQuery] = useState('');

  const handleQuickSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = quickQuery.trim();
    navigate(trimmed ? `/tools/?q=${encodeURIComponent(trimmed)}` : '/tools/');
    setMobileOpen(false);
  };

  const navItems = [
    { label: 'Tools', path: '/tools/' },
    { label: 'Guides', path: '/guides/' },
    { label: 'Templates', path: '/templates/' },
    { label: 'Methodology', path: '/sources-methodology/' },
    { label: 'About', path: '/about/' },
  ];

  const isActive = (target: string) => {
    if (target === '/tools/') return pathname.startsWith('/tools') || pathname.startsWith('/calculators');
    return pathname === target || (target !== '/' && pathname.startsWith(target));
  };

  return (
    <div className="flex min-h-screen flex-col bg-white text-slate-900 dark:bg-[#0b1120] dark:text-slate-100">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:rounded-lg focus:bg-blue-700 focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-white"
      >
        Skip to main content
      </a>

      {/* Strict 3-Zone Top Bar */}
      <header className="sticky top-0 z-40 border-b border-slate-200 dark:border-slate-800 bg-white/95 dark:bg-[#0b1120]/95 backdrop-blur-sm no-print">
        <div className="mx-auto flex h-16 max-w-[1200px] items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
          {/* Zone 1: Single text wordmark */}
          <Link
            to="/"
            className="font-display text-lg font-bold tracking-tight text-slate-900 dark:text-white whitespace-nowrap shrink-0"
          >
            WorkQuoteLab
          </Link>

          {/* Zone 2: 5 concise single-line nav links */}
          <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-6">
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={`text-sm font-medium whitespace-nowrap shrink-0 transition-colors ${
                  isActive(item.path)
                    ? 'text-blue-700 dark:text-blue-400 underline underline-offset-8 decoration-2'
                    : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:underline underline-offset-8'
                }`}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          {/* Zone 3: 1 primary action (desktop) + mobile menu toggle */}
          <div className="flex items-center gap-2 shrink-0">
            <Link to="/calculators/job-profitability/" className="hidden md:inline-flex btn-primary text-xs py-2 px-4">
              Quote Builder
            </Link>
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="inline-flex md:hidden items-center justify-center rounded-lg border border-slate-200 dark:border-slate-700 p-2 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile drawer */}
        {mobileOpen && (
          <div className="border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0f172a] md:hidden">
            <div className="mx-auto max-w-[1200px] space-y-4 px-4 py-4">
              <form onSubmit={handleQuickSearch} className="relative">
                <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input
                  type="search"
                  value={quickQuery}
                  onChange={(e) => setQuickQuery(e.target.value)}
                  placeholder="Search calculators..."
                  className="calc-input pl-9"
                  aria-label="Search calculators"
                />
              </form>
              <nav aria-label="Mobile navigation" className="grid gap-1">
                {navItems.map((item) => (
                  <Link
                    key={item.path}
                    to={item.path}
                    onClick={() => setMobileOpen(false)}
                    className={`rounded-lg px-3 py-2.5 text-sm font-medium ${
                      isActive(item.path)
                        ? 'bg-blue-50 dark:bg-blue-950/60 text-blue-700 dark:text-blue-300'
                        : 'text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800'
                    }`}
                  >
                    {item.label}
                  </Link>
                ))}
                <Link
                  to="/contact/"
                  onClick={() => setMobileOpen(false)}
                  className="rounded-lg px-3 py-2.5 text-sm font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800"
                >
                  Contact
                </Link>
              </nav>
              <div className="flex items-center justify-between gap-3 border-t border-slate-200 dark:border-slate-800 pt-3">
                <label className="flex items-center gap-2 text-xs font-medium text-slate-600 dark:text-slate-300">
                  <span>Region</span>
                  <select
                    value={currency}
                    onChange={(e) => setCurrency(e.target.value as CurrencyCode)}
                    className="rounded-md border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-2 py-1 text-xs text-slate-900 dark:text-slate-100"
                  >
                    {CURRENCY_LIST.map((code) => (
                      <option key={code} value={code}>
                        {code}
                      </option>
                    ))}
                  </select>
                </label>
                <button
                  type="button"
                  onClick={toggleTheme}
                  className="inline-flex items-center gap-1.5 rounded-md border border-slate-300 dark:border-slate-700 px-3 py-1.5 text-xs font-medium text-slate-700 dark:text-slate-200"
                >
                  {theme === 'dark' ? <Sun className="h-3.5 w-3.5" /> : <Moon className="h-3.5 w-3.5" />}
                  {theme === 'dark' ? 'Light mode' : 'Dark mode'}
                </button>
              </div>
              <Link
                to="/calculators/job-profitability/"
                onClick={() => setMobileOpen(false)}
                className="btn-primary w-full"
              >
                Open Quote Builder
              </Link>
            </div>
          </div>
        )}
      </header>

      {/* Non-sticky utility strip below header: keeps 3-zone header pure while making currency, theme & search effortless */}
      <div className="border-b border-slate-100 dark:border-slate-800/80 bg-slate-50/70 dark:bg-[#0d1425] no-print">
        <div className="mx-auto flex max-w-[1200px] flex-wrap items-center justify-between gap-3 px-4 py-2 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
            <span className="hidden sm:inline">Currency &amp; tax benchmarks:</span>
            <div role="group" aria-label="Select currency" className="inline-flex items-center gap-0.5 rounded-md border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-0.5">
              {CURRENCY_LIST.map((code) => (
                <button
                  key={code}
                  type="button"
                  onClick={() => setCurrency(code)}
                  className={`rounded px-2 py-0.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    currency === code
                      ? 'bg-[#0f172a] dark:bg-blue-600 text-white'
                      : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                  }`}
                >
                  {code}
                </button>
              ))}
            </div>
          </div>

          <div className="flex items-center gap-3">
            {pathname !== '/' && (
              <form onSubmit={handleQuickSearch} className="hidden sm:flex items-center relative">
                <Search className="pointer-events-none absolute left-2.5 h-3.5 w-3.5 text-slate-400" />
                <input
                  type="search"
                  value={quickQuery}
                  onChange={(e) => setQuickQuery(e.target.value)}
                  placeholder="Find a calculator..."
                  aria-label="Find a calculator"
                  className="w-44 rounded-md border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 py-1 pl-8 pr-2.5 text-xs text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none"
                />
              </form>
            )}
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
              className="inline-flex items-center gap-1.5 rounded-md border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-2.5 py-1 text-xs font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {theme === 'dark' ? <Sun className="h-3.5 w-3.5" /> : <Moon className="h-3.5 w-3.5" />}
              <span className="hidden sm:inline">{theme === 'dark' ? 'Light' : 'Dark'}</span>
            </button>
          </div>
        </div>
      </div>

      <main id="main-content" className="flex-1">
        {children}
      </main>

      <footer className="border-t border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#090e1a] no-print">
        <div className="mx-auto max-w-[1200px] px-4 py-12 sm:px-6 lg:px-8">
          <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
            <div className="space-y-3">
              <Link to="/" className="font-display text-lg font-bold tracking-tight text-slate-900 dark:text-white">
                WorkQuoteLab
              </Link>
              <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed max-w-xs">
                Know Your Costs. Quote With Confidence. Practical pricing, job costing, travel, and operational decision tools for English-speaking service businesses.
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-500">
                USD · GBP · CAD · AUD · Educational planning tools only
              </p>
              <div className="pt-1 space-y-1 text-xs text-slate-600 dark:text-slate-400">
                <p className="font-medium text-slate-800 dark:text-slate-200">{CONTACT_INFO.person}</p>
                <p>
                  <a href={`mailto:${CONTACT_INFO.email}`} className="hover:text-blue-700 dark:hover:text-blue-400 break-all">
                    {CONTACT_INFO.email}
                  </a>
                </p>
                <p>
                  <a href={`tel:${CONTACT_INFO.phone}`} className="font-mono tabular-nums hover:text-blue-700 dark:hover:text-blue-400">
                    {CONTACT_INFO.phone}
                  </a>
                </p>
              </div>
            </div>

            <div>
              <h2 className="text-sm font-semibold text-slate-900 dark:text-white mb-3">Calculators</h2>
              <ul className="space-y-2 text-sm text-slate-600 dark:text-slate-400">
                <li><Link to="/tools/" className="hover:text-blue-700 dark:hover:text-blue-400">All 12 Calculators</Link></li>
                <li><Link to="/tools/service-cost/" className="hover:text-blue-700 dark:hover:text-blue-400">Service Cost</Link></li>
                <li><Link to="/tools/pricing-profit/" className="hover:text-blue-700 dark:hover:text-blue-400">Pricing &amp; Profit</Link></li>
                <li><Link to="/tools/travel-vehicle/" className="hover:text-blue-700 dark:hover:text-blue-400">Travel &amp; Vehicle</Link></li>
                <li><Link to="/tools/job-management/" className="hover:text-blue-700 dark:hover:text-blue-400">Job Management</Link></li>
                <li><Link to="/tools/quotes-invoices/" className="hover:text-blue-700 dark:hover:text-blue-400">Quotes &amp; Invoices</Link></li>
                <li><Link to="/tools/business-planning/" className="hover:text-blue-700 dark:hover:text-blue-400">Business Planning</Link></li>
              </ul>
            </div>

            <div>
              <h2 className="text-sm font-semibold text-slate-900 dark:text-white mb-3">Resources</h2>
              <ul className="space-y-2 text-sm text-slate-600 dark:text-slate-400">
                <li><Link to="/guides/" className="hover:text-blue-700 dark:hover:text-blue-400">30 Practical Guides</Link></li>
                <li><Link to="/templates/" className="hover:text-blue-700 dark:hover:text-blue-400">Free Downloadable Templates</Link></li>
                <li><Link to="/sources-methodology/" className="hover:text-blue-700 dark:hover:text-blue-400">Sources &amp; Methodology</Link></li>
                <li><Link to="/editorial-policy/" className="hover:text-blue-700 dark:hover:text-blue-400">Editorial Policy</Link></li>
                <li><Link to="/sitemap/" className="hover:text-blue-700 dark:hover:text-blue-400">HTML Sitemap</Link></li>
              </ul>
            </div>

            <div>
              <h2 className="text-sm font-semibold text-slate-900 dark:text-white mb-3">Site Information</h2>
              <ul className="space-y-2 text-sm text-slate-600 dark:text-slate-400">
                <li><Link to="/about/" className="hover:text-blue-700 dark:hover:text-blue-400">About WorkQuoteLab</Link></li>
                <li><Link to="/contact/" className="hover:text-blue-700 dark:hover:text-blue-400">Contact</Link></li>
                <li><Link to="/privacy-policy/" className="hover:text-blue-700 dark:hover:text-blue-400">Privacy Policy</Link></li>
                <li><Link to="/terms/" className="hover:text-blue-700 dark:hover:text-blue-400">Terms of Use</Link></li>
                <li><Link to="/disclaimer/" className="hover:text-blue-700 dark:hover:text-blue-400">Disclaimer</Link></li>
              </ul>
            </div>
          </div>

          <div className="mt-10 flex flex-col gap-3 border-t border-slate-200 dark:border-slate-800 pt-6 text-xs text-slate-500 dark:text-slate-400 sm:flex-row sm:items-center sm:justify-between">
            <p>&copy; {new Date().getFullYear()} WorkQuoteLab (workquotelab.online). All calculations are provided for educational planning only.</p>
            <div className="flex items-center gap-4">
              <a href="/sitemap.xml" className="hover:text-slate-900 dark:hover:text-white">XML Sitemap</a>
              <a href="/robots.txt" className="hover:text-slate-900 dark:hover:text-white">robots.txt</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

export function Breadcrumbs({ items }: { items: BreadcrumbItem[] }) {
  return (
    <nav aria-label="Breadcrumb" className="mb-4 no-print">
      <ol className="flex flex-wrap items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400">
        {items.map((item, idx) => {
          const isLast = idx === items.length - 1;
          return (
            <li key={item.path} className="inline-flex items-center gap-1.5">
              {idx > 0 && <ChevronRight className="h-3 w-3 text-slate-400 dark:text-slate-600" aria-hidden="true" />}
              {isLast ? (
                <span className="font-medium text-slate-800 dark:text-slate-200" aria-current="page">
                  {item.label}
                </span>
              ) : (
                <Link to={item.path} className="hover:text-blue-700 dark:hover:text-blue-400 transition-colors">
                  {item.label}
                </Link>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
