import { useMemo, useState } from 'react';
import { ArrowLeft, ArrowRight, CheckSquare, Download, ExternalLink, Search } from 'lucide-react';
import { Link } from '../lib/router';
import { GUIDE_CATEGORIES, getCalculatorById } from '../data/catalog';
import { ALL_GUIDES } from '../data/guides';
import { TEMPLATES, triggerTemplateDownload } from '../data/templates';
import { Breadcrumbs } from '../components/Shell';
import { ToolIcon } from '../components/Charts';
import { usePreferences } from '../lib/theme-currency';
import type { GuideArticle, GuideCategoryId } from '../lib/types';

export function GuidesIndexPage() {
  const [query, setQuery] = useState('');
  const [selectedCat, setSelectedCat] = useState<GuideCategoryId | 'all'>('all');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return ALL_GUIDES.filter((g) => {
      if (selectedCat !== 'all' && g.category !== selectedCat) return false;
      if (!q) return true;
      return g.title.toLowerCase().includes(q) || g.summary.toLowerCase().includes(q);
    });
  }, [query, selectedCat]);

  return (
    <div className="mx-auto max-w-[1200px] px-4 py-8 sm:px-6 lg:px-8">
      <Breadcrumbs items={[{ label: 'Home', path: '/' }, { label: 'Guides', path: '/guides/' }]} />

      <div className="mb-8 max-w-2xl space-y-2">
        <h1 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
          Practical Service Business Guide Library
        </h1>
        <p className="text-base text-slate-600 dark:text-slate-400 leading-relaxed">
          30 researched guides organized into six categories. Every guide includes original explanations, worked calculations, reference tables, checklists, and official sources.
        </p>
      </div>

      <div className="mb-8 space-y-4">
        <div className="relative max-w-md">
          <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search all 30 guides..."
            aria-label="Search guides"
            className="calc-input pl-10"
          />
        </div>
        <div className="flex flex-wrap gap-1.5">
          <button
            type="button"
            onClick={() => setSelectedCat('all')}
            className={`rounded-lg px-3 py-1.5 text-xs font-medium cursor-pointer ${
              selectedCat === 'all'
                ? 'bg-[#0f172a] dark:bg-blue-600 text-white'
                : 'border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300'
            }`}
          >
            All ({ALL_GUIDES.length})
          </button>
          {GUIDE_CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setSelectedCat(cat.id)}
              className={`rounded-lg px-3 py-1.5 text-xs font-medium cursor-pointer ${
                selectedCat === cat.id
                  ? 'bg-[#0f172a] dark:bg-blue-600 text-white'
                  : 'border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300'
              }`}
            >
              {cat.title}
            </button>
          ))}
        </div>
      </div>

      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {filtered.map((guide) => {
          const cat = GUIDE_CATEGORIES.find((c) => c.id === guide.category);
          return (
            <Link
              key={guide.slug}
              to={guide.path}
              className="group surface-card p-5 flex flex-col gap-2.5 hover:border-blue-500 dark:hover:border-blue-500 transition-colors"
            >
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {cat?.title} · {guide.readMinutes} min read
              </p>
              <h2 className="text-base font-semibold text-slate-900 dark:text-white group-hover:text-blue-700 dark:group-hover:text-blue-400 leading-snug">
                {guide.title}
              </h2>
              <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed flex-1">
                {guide.summary}
              </p>
              <p className="text-xs text-slate-400 dark:text-slate-500 pt-1">
                Reviewed {guide.lastReviewed}
              </p>
            </Link>
          );
        })}
      </div>
    </div>
  );
}

export function GuideDetailPage({ guide }: { guide: GuideArticle }) {
  const cat = GUIDE_CATEGORIES.find((c) => c.id === guide.category);
  const relatedCalcs = guide.relatedCalculators.map((id) => getCalculatorById(id)).filter(Boolean);

  return (
    <article className="mx-auto max-w-[900px] px-4 py-8 sm:px-6 lg:px-8">
      <Breadcrumbs
        items={[
          { label: 'Home', path: '/' },
          { label: 'Guides', path: '/guides/' },
          { label: guide.title, path: guide.path },
        ]}
      />

      <header className="mb-8 border-b border-slate-200 dark:border-slate-800 pb-6 space-y-3">
        <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
          <Link to="/guides/" className="inline-flex items-center gap-1 font-medium text-blue-700 dark:text-blue-400 hover:underline">
            <ArrowLeft className="h-3.5 w-3.5" /> All Guides
          </Link>
          <span aria-hidden="true">·</span>
          <span>{cat?.title}</span>
          <span aria-hidden="true">·</span>
          <span>{guide.readMinutes} min read</span>
        </div>

        <h1 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
          {guide.title}
        </h1>
        <p className="text-base text-slate-600 dark:text-slate-300 leading-relaxed">{guide.summary}</p>

        <p className="text-xs text-slate-500 dark:text-slate-400 pt-1">
          By {guide.author} · {guide.reviewer} · Last reviewed {guide.lastReviewed}
        </p>
      </header>

      {/* Key Takeaways */}
      <section className="surface-muted p-5 mb-8">
        <h2 className="text-sm font-semibold text-slate-900 dark:text-white mb-3">Key takeaways</h2>
        <ul className="space-y-2 text-sm text-slate-700 dark:text-slate-300 list-disc pl-5 leading-relaxed">
          {guide.keyTakeaways.map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ul>
      </section>

      {/* Main Prose */}
      <div className="space-y-8">
        {guide.sections.map((section) => (
          <section key={section.heading} className="space-y-3">
            <h2 className="text-xl font-bold text-slate-900 dark:text-white">{section.heading}</h2>
            {section.paragraphs.map((p) => (
              <p key={p.slice(0, 24)} className="text-base text-slate-700 dark:text-slate-300 leading-relaxed">
                {p}
              </p>
            ))}
          </section>
        ))}

        {/* Worked Example */}
        <section className="surface-card p-6 space-y-4">
          <div>
            <p className="text-xs font-medium text-blue-700 dark:text-blue-400 mb-1">Worked example</p>
            <h2 className="text-lg font-semibold text-slate-900 dark:text-white">{guide.workedExample.title}</h2>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">{guide.workedExample.scenario}</p>
          </div>
          <div className="divide-y divide-slate-100 dark:divide-slate-800 border-y border-slate-200 dark:border-slate-800">
            {guide.workedExample.steps.map((s) => (
              <div key={s.label} className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between py-2.5 gap-1">
                <div>
                  <span className="text-sm text-slate-800 dark:text-slate-200">{s.label}</span>
                  {s.note && <span className="ml-2 text-xs text-slate-500 dark:text-slate-400">({s.note})</span>}
                </div>
                <span className="font-mono text-sm font-semibold text-slate-900 dark:text-white tabular-nums whitespace-nowrap">
                  {s.value}
                </span>
              </div>
            ))}
          </div>
          <p className="text-sm font-medium text-slate-800 dark:text-slate-200">{guide.workedExample.conclusion}</p>
        </section>

        {/* Reference Table */}
        <section className="space-y-3">
          <h2 className="text-lg font-semibold text-slate-900 dark:text-white">{guide.table.caption}</h2>
          <div className="overflow-x-auto surface-card">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-slate-200 dark:border-slate-800 text-left text-xs text-slate-500 dark:text-slate-400">
                  {guide.table.headers.map((h) => (
                    <th key={h} className="px-4 py-3 font-medium">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800/70">
                {guide.table.rows.map((row, idx) => (
                  <tr key={idx}>
                    {row.map((cell, ci) => (
                      <td key={ci} className={`px-4 py-3 ${ci === 0 ? 'font-medium text-slate-900 dark:text-white' : 'text-slate-600 dark:text-slate-300'}`}>
                        {cell}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Practical Checklist */}
        <section className="surface-muted p-6 space-y-3">
          <h2 className="text-lg font-semibold text-slate-900 dark:text-white flex items-center gap-2">
            <CheckSquare className="h-4 w-4 text-blue-700 dark:text-blue-400" />
            Practical checklist
          </h2>
          <ul className="space-y-2 text-sm text-slate-700 dark:text-slate-300">
            {guide.checklist.map((item) => (
              <li key={item} className="flex items-start gap-2.5">
                <span className="mt-1.5 h-1.5 w-1.5 rounded-sm bg-slate-400 shrink-0" aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* Related Working Calculators */}
        {relatedCalcs.length > 0 && (
          <section className="space-y-3">
            <h2 className="text-lg font-semibold text-slate-900 dark:text-white">Apply this with a live calculator</h2>
            <div className="grid gap-4 sm:grid-cols-2">
              {relatedCalcs.map((calc) => (
                <Link
                  key={calc!.id}
                  to={calc!.path}
                  className="surface-card p-4 flex items-start gap-3 hover:border-blue-500 transition-colors"
                >
                  <ToolIcon iconKey={calc!.iconKey} className="mt-0.5 h-4 w-4 text-blue-700 dark:text-blue-400 shrink-0" />
                  <div>
                    <h3 className="text-sm font-semibold text-slate-900 dark:text-white">{calc!.title}</h3>
                    <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">{calc!.summary}</p>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}

        {/* Sources */}
        <section className="border-t border-slate-200 dark:border-slate-800 pt-6 space-y-2">
          <h2 className="text-sm font-semibold text-slate-900 dark:text-white">References &amp; further reading</h2>
          <ul className="space-y-2 text-xs text-slate-600 dark:text-slate-400">
            {guide.sources.map((src) => (
              <li key={src.label}>
                <a href={src.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 font-medium text-blue-700 dark:text-blue-400 hover:underline">
                  {src.label} <ExternalLink className="h-3 w-3" />
                </a>{' '}
                — {src.note}
              </li>
            ))}
          </ul>
          <p className="pt-2 text-xs text-slate-500 dark:text-slate-500">
            Educational guide only. Confirm jurisdiction-specific tax, licensing, and legal rules with a qualified local adviser.
          </p>
        </section>
      </div>
    </article>
  );
}

export function TemplatesPage() {
  const { currency } = usePreferences();
  const [statusMessage, setStatusMessage] = useState<string | null>(null);

  const handleDownload = (tpl: (typeof TEMPLATES)[number], format: 'XLSX' | 'CSV' | 'PDF') => {
    triggerTemplateDownload(tpl, format, currency);
    setStatusMessage(`Ready: ${tpl.title} downloaded as ${format} (${currency}).`);
    setTimeout(() => setStatusMessage(null), 4000);
  };

  return (
    <div className="mx-auto max-w-[1200px] px-4 py-8 sm:px-6 lg:px-8">
      <Breadcrumbs items={[{ label: 'Home', path: '/' }, { label: 'Templates', path: '/templates/' }]} />

      <div className="mb-8 max-w-2xl space-y-2">
        <h1 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
          Free Downloadable Templates
        </h1>
        <p className="text-base text-slate-600 dark:text-slate-400 leading-relaxed">
          Eight original spreadsheets, worksheets, and checklists for field-service businesses. Files generate immediately in your browser formatted for your active currency ({currency}).
        </p>
      </div>

      {statusMessage && (
        <div role="status" className="mb-6 rounded-xl border border-emerald-300 dark:border-emerald-800 bg-emerald-50 dark:bg-emerald-950/40 px-4 py-3 text-sm font-medium text-emerald-800 dark:text-emerald-300">
          {statusMessage}
        </div>
      )}

      <div className="grid gap-6 md:grid-cols-2">
        {TEMPLATES.map((tpl) => (
          <div key={tpl.id} className="surface-card p-6 flex flex-col justify-between gap-5">
            <div className="space-y-2.5">
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {tpl.category} · Best for: {tpl.bestFor}
              </p>
              <h2 className="text-lg font-semibold text-slate-900 dark:text-white">{tpl.title}</h2>
              <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">{tpl.summary}</p>
              <p className="text-xs text-slate-500 dark:text-slate-500">
                Columns: {tpl.columns.join(', ')}
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 dark:border-slate-800 pt-4">
              <div className="flex flex-wrap gap-2">
                {tpl.formats.map((fmt) => (
                  <button
                    key={fmt}
                    type="button"
                    onClick={() => handleDownload(tpl, fmt)}
                    className={fmt === 'XLSX' ? 'btn-primary text-xs py-1.5 px-3' : 'btn-secondary text-xs py-1.5 px-3'}
                  >
                    <Download className="h-3.5 w-3.5" />
                    {fmt}
                  </button>
                ))}
              </div>
              <Link to={tpl.relatedCalculatorPath} className="inline-flex items-center gap-1 text-xs font-medium text-blue-700 dark:text-blue-400 hover:underline">
                Pair with calculator <ArrowRight className="h-3 w-3" />
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
