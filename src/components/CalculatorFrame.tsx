import React, { useState } from 'react';
import {
  ArrowLeft,
  Check,
  Copy,
  Download,
  ExternalLink,
  FileSpreadsheet,
  Printer,
  RotateCcw,
  Sparkles,
} from 'lucide-react';
import { Link } from '../lib/router';
import { usePreferences } from '../lib/theme-currency';
import { CALCULATORS, getCalculatorById, getCategoryById } from '../data/catalog';
import { GUIDES_BY_SLUG } from '../data/guides';
import { Breadcrumbs } from './Shell';
import { ToolIcon } from './Charts';
import { copyTextToClipboard, triggerPrint } from '../lib/export';
import type { CalculatorMeta } from '../lib/types';

interface CalculatorFrameProps {
  meta: CalculatorMeta;
  formulaItems: { label: string; formula: string }[];
  assumptions: string[];
  validationErrors?: string[];
  onLoadExample: () => void;
  onReset: () => void;
  onCopySummary: () => string;
  onDownloadPdf?: () => void;
  onDownloadCsv?: () => void;
  onDownloadXlsx?: () => void;
  inputs: React.ReactNode;
  results: React.ReactNode;
  extraContent?: React.ReactNode;
}

export function CalculatorFrame({
  meta,
  formulaItems,
  assumptions,
  validationErrors = [],
  onLoadExample,
  onReset,
  onCopySummary,
  onDownloadPdf,
  onDownloadCsv,
  onDownloadXlsx,
  inputs,
  results,
  extraContent,
}: CalculatorFrameProps) {
  const { region } = usePreferences();
  const [copied, setCopied] = useState(false);
  const category = getCategoryById(meta.category);
  const relatedCalcs = meta.relatedCalculators
    .map((id) => getCalculatorById(id))
    .filter((c): c is CalculatorMeta => Boolean(c));
  const relatedGuideList = meta.relatedGuides
    .map((slug) => GUIDES_BY_SLUG[slug])
    .filter(Boolean);

  const handleCopy = async () => {
    const ok = await copyTextToClipboard(onCopySummary());
    if (ok) {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="mx-auto max-w-[1200px] px-4 py-8 sm:px-6 lg:px-8 print-container">
      <Breadcrumbs
        items={[
          { label: 'Home', path: '/' },
          { label: 'Tools', path: '/tools/' },
          ...(category ? [{ label: category.shortTitle, path: category.path }] : []),
          { label: meta.shortTitle, path: meta.path },
        ]}
      />

      {/* Print-only branded heading */}
      <div className="print-only mb-6 border-b border-slate-300 pb-4">
        <p className="text-xs font-semibold text-slate-500">WorkQuoteLab · workquotelab.online</p>
        <h1 className="text-2xl font-bold text-slate-900">{meta.title}</h1>
        <p className="text-xs text-slate-600 mt-1">
          Currency: {region.code} ({region.country}) · Generated {new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' })}
        </p>
      </div>

      {/* Header */}
      <div className="mb-8 flex flex-col gap-4 border-b border-slate-200 dark:border-slate-800 pb-6 lg:flex-row lg:items-end lg:justify-between no-print">
        <div className="max-w-2xl space-y-2">
          <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
            <Link
              to="/tools/"
              className="inline-flex items-center gap-1 font-medium text-blue-700 dark:text-blue-400 hover:underline"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Back to Tools
            </Link>
            <span aria-hidden="true">·</span>
            <span>{category?.title || 'Calculator'}</span>
            <span aria-hidden="true">·</span>
            <span>{region.shortLabel}</span>
          </div>
          <h1 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
            {meta.title}
          </h1>
          <p className="text-base text-slate-600 dark:text-slate-400 leading-relaxed">
            {meta.summary}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <button type="button" onClick={onLoadExample} className="btn-secondary text-xs py-2 px-3">
            <Sparkles className="h-3.5 w-3.5" />
            Load Example
          </button>
          <button type="button" onClick={onReset} className="btn-secondary text-xs py-2 px-3">
            <RotateCcw className="h-3.5 w-3.5" />
            Reset
          </button>
        </div>
      </div>

      {/* Validation Alert */}
      {validationErrors.length > 0 && (
        <div
          role="alert"
          className="mb-6 rounded-xl border border-amber-300 dark:border-amber-700 bg-amber-50 dark:bg-amber-950/40 p-4 text-sm text-amber-900 dark:text-amber-200"
        >
          <p className="font-semibold mb-1">Please check your inputs:</p>
          <ul className="list-disc pl-5 space-y-0.5 text-xs">
            {validationErrors.map((err) => (
              <li key={err}>{err}</li>
            ))}
          </ul>
        </div>
      )}

      {/* Main 2-column workspace */}
      <div className="grid gap-8 lg:grid-cols-12 items-start">
        <section aria-label="Calculator inputs" className="lg:col-span-6 space-y-6">
          <div className="surface-card p-5 sm:p-6 space-y-5">{inputs}</div>
        </section>

        <section aria-label="Calculated results" className="lg:col-span-6 space-y-5 lg:sticky lg:top-20">
          <div className="surface-card p-5 sm:p-6 space-y-5">
            {results}

            {/* Action toolbar */}
            <div className="flex flex-wrap items-center gap-2 border-t border-slate-200 dark:border-slate-800 pt-4 no-print">
              <button type="button" onClick={handleCopy} className="btn-secondary text-xs py-1.5 px-3">
                {copied ? <Check className="h-3.5 w-3.5 text-emerald-600" /> : <Copy className="h-3.5 w-3.5" />}
                {copied ? 'Copied' : 'Copy Results'}
              </button>
              <button type="button" onClick={triggerPrint} className="btn-secondary text-xs py-1.5 px-3">
                <Printer className="h-3.5 w-3.5" />
                Print
              </button>
              {onDownloadPdf && (
                <button type="button" onClick={onDownloadPdf} className="btn-primary text-xs py-1.5 px-3">
                  <Download className="h-3.5 w-3.5" />
                  Export PDF
                </button>
              )}
              {onDownloadCsv && (
                <button type="button" onClick={onDownloadCsv} className="btn-secondary text-xs py-1.5 px-3">
                  <FileSpreadsheet className="h-3.5 w-3.5" />
                  CSV
                </button>
              )}
              {onDownloadXlsx && (
                <button type="button" onClick={onDownloadXlsx} className="btn-secondary text-xs py-1.5 px-3">
                  <FileSpreadsheet className="h-3.5 w-3.5" />
                  XLSX
                </button>
              )}
            </div>
          </div>

          {/* Regional note */}
          <div className="surface-muted p-4 text-xs text-slate-600 dark:text-slate-400 leading-relaxed no-print">
            <p className="font-semibold text-slate-800 dark:text-slate-200 mb-1">
              {region.country} benchmark ({region.code})
            </p>
            <p>
              {region.taxNote}{' '}
              <a
                href={region.sourceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-0.5 font-medium text-blue-700 dark:text-blue-400 hover:underline"
              >
                {region.sourceTitle}
                <ExternalLink className="h-3 w-3" />
              </a>
              .
            </p>
          </div>
        </section>
      </div>

      {extraContent && <div className="mt-10">{extraContent}</div>}

      {/* Formulas & Assumptions */}
      <div className="mt-12 grid gap-6 md:grid-cols-2">
        <div className="surface-card p-6 space-y-4">
          <h2 className="text-lg font-semibold text-slate-900 dark:text-white">Formula Explanations</h2>
          <dl className="space-y-3">
            {formulaItems.map((item) => (
              <div key={item.label} className="border-b border-slate-100 dark:border-slate-800 pb-3 last:border-b-0 last:pb-0">
                <dt className="text-sm font-medium text-slate-800 dark:text-slate-200">{item.label}</dt>
                <dd className="mt-1 font-mono text-xs text-slate-600 dark:text-slate-400 leading-relaxed">{item.formula}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="surface-card p-6 space-y-4">
          <h2 className="text-lg font-semibold text-slate-900 dark:text-white">Assumptions &amp; Limitations</h2>
          <ul className="space-y-2.5 text-sm text-slate-600 dark:text-slate-400 leading-relaxed list-disc pl-5">
            {assumptions.map((text) => (
              <li key={text}>{text}</li>
            ))}
          </ul>
          <p className="text-xs text-slate-500 dark:text-slate-500 border-t border-slate-100 dark:border-slate-800 pt-3">
            Educational estimate only. WorkQuoteLab does not provide tax, legal, or accounting advice. Verify rates and rules with a qualified adviser in {region.country}.
          </p>
        </div>
      </div>

      {/* Related Guides & Calculators */}
      <div className="mt-12 grid gap-8 md:grid-cols-2 no-print">
        <div>
          <h2 className="text-lg font-semibold text-slate-900 dark:text-white mb-4">Related Practical Guides</h2>
          <div className="space-y-3">
            {relatedGuideList.length > 0 ? (
              relatedGuideList.map((guide) => (
                <Link
                  key={guide.slug}
                  to={guide.path}
                  className="block surface-card p-4 hover:border-blue-500 dark:hover:border-blue-500 transition-colors"
                >
                  <p className="text-xs text-slate-500 dark:text-slate-400 mb-1">
                    {guide.readMinutes} min read · Reviewed {guide.lastReviewed}
                  </p>
                  <h3 className="text-sm font-semibold text-slate-900 dark:text-white">{guide.title}</h3>
                  <p className="mt-1 text-xs text-slate-600 dark:text-slate-400 line-clamp-2">{guide.summary}</p>
                </Link>
              ))
            ) : (
              <p className="text-sm text-slate-500">Explore our <Link to="/guides/" className="text-blue-700 dark:text-blue-400 underline">Guide Library</Link>.</p>
            )}
          </div>
        </div>

        <div>
          <h2 className="text-lg font-semibold text-slate-900 dark:text-white mb-4">Related Calculators</h2>
          <div className="space-y-3">
            {(relatedCalcs.length > 0 ? relatedCalcs : CALCULATORS.slice(0, 3)).map((calc) => (
              <Link
                key={calc.id}
                to={calc.path}
                className="flex items-start gap-3 surface-card p-4 hover:border-blue-500 dark:hover:border-blue-500 transition-colors"
              >
                <span className="mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200">
                  <ToolIcon iconKey={calc.iconKey} className="h-4 w-4" />
                </span>
                <div className="min-w-0">
                  <h3 className="text-sm font-semibold text-slate-900 dark:text-white">{calc.title}</h3>
                  <p className="mt-1 text-xs text-slate-600 dark:text-slate-400 line-clamp-2">{calc.summary}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export function NumberField({
  label,
  value,
  onChange,
  prefix,
  suffix,
  min = 0,
  max,
  step = 'any',
  hint,
  id,
}: {
  label: string;
  value: number;
  onChange: (next: number) => void;
  prefix?: string;
  suffix?: string;
  min?: number;
  max?: number;
  step?: number | 'any';
  hint?: string;
  id?: string;
}) {
  const inputId = id || label.toLowerCase().replace(/[^a-z0-9]+/g, '-');
  return (
    <div>
      <label htmlFor={inputId} className="calc-label">
        {label}
      </label>
      <div className="relative flex items-center">
        {prefix && (
          <span className="pointer-events-none absolute left-3 text-xs font-medium text-slate-500 dark:text-slate-400">
            {prefix}
          </span>
        )}
        <input
          id={inputId}
          type="number"
          inputMode="decimal"
          min={min}
          max={max}
          step={step}
          value={Number.isNaN(value) ? '' : value}
          onChange={(e) => {
            const parsed = e.target.value === '' ? 0 : parseFloat(e.target.value);
            onChange(Number.isFinite(parsed) ? parsed : 0);
          }}
          className={`calc-input tabular-nums font-mono ${prefix ? 'pl-9' : ''} ${suffix ? 'pr-12' : ''}`}
        />
        {suffix && (
          <span className="pointer-events-none absolute right-3 text-xs font-medium text-slate-500 dark:text-slate-400">
            {suffix}
          </span>
        )}
      </div>
      {hint && <p className="calc-hint">{hint}</p>}
    </div>
  );
}

export function MetricBox({
  label,
  value,
  note,
  emphasize = false,
  tone = 'default',
}: {
  label: string;
  value: string;
  note?: string;
  emphasize?: boolean;
  tone?: 'default' | 'positive' | 'warning' | 'negative';
}) {
  const toneText =
    tone === 'positive'
      ? 'text-emerald-700 dark:text-emerald-400'
      : tone === 'warning'
      ? 'text-amber-700 dark:text-amber-400'
      : tone === 'negative'
      ? 'text-rose-700 dark:text-rose-400'
      : emphasize
      ? 'text-slate-900 dark:text-white'
      : 'text-slate-900 dark:text-slate-100';

  return (
    <div
      className={`rounded-lg border p-3.5 ${
        emphasize
          ? 'border-blue-200 dark:border-blue-800/80 bg-blue-50/60 dark:bg-blue-950/30'
          : 'border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-900/60'
      }`}
    >
      <p className="text-xs text-slate-600 dark:text-slate-400">{label}</p>
      <p className={`mt-1 font-mono font-semibold tabular-nums ${emphasize ? 'text-2xl' : 'text-lg'} ${toneText}`}>
        {value}
      </p>
      {note && <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">{note}</p>}
    </div>
  );
}
