import React from 'react';
import {
  Calculator,
  CreditCard,
  FileText,
  Layers,
  Repeat,
  RotateCcw,
  Scale,
  ShieldCheck,
  Tag,
  Truck,
  Users,
  Clock,
} from 'lucide-react';
import type { CalculatorMeta } from '../lib/types';

export function ToolIcon({ iconKey, className = 'h-4 w-4' }: { iconKey: CalculatorMeta['iconKey']; className?: string }) {
  switch (iconKey) {
    case 'calculator':
      return <Calculator className={className} />;
    case 'tag':
      return <Tag className={className} />;
    case 'truck':
      return <Truck className={className} />;
    case 'clock':
      return <Clock className={className} />;
    case 'file':
      return <FileText className={className} />;
    case 'layers':
      return <Layers className={className} />;
    case 'users':
      return <Users className={className} />;
    case 'shield':
      return <ShieldCheck className={className} />;
    case 'scale':
      return <Scale className={className} />;
    case 'rotate':
      return <RotateCcw className={className} />;
    case 'card':
      return <CreditCard className={className} />;
    case 'repeat':
      return <Repeat className={className} />;
  }
}

export interface BreakdownSegment {
  label: string;
  value: number;
  color: string;
}

export function StackedCostBar({
  segments,
  totalLabel,
  formatValue,
}: {
  segments: BreakdownSegment[];
  totalLabel: string;
  formatValue: (v: number) => string;
}) {
  const positive = segments.filter((s) => s.value > 0);
  const total = positive.reduce((sum, s) => sum + s.value, 0);

  if (total <= 0) {
    return (
      <div className="rounded-lg border border-dashed border-slate-300 dark:border-slate-700 p-4 text-center text-xs text-slate-500 dark:text-slate-400">
        Enter values above zero to display cost composition.
      </div>
    );
  }

  return (
    <div className="space-y-3">
      <div className="flex items-baseline justify-between text-xs text-slate-500 dark:text-slate-400">
        <span>{totalLabel}</span>
        <span className="font-mono font-medium text-slate-900 dark:text-slate-100 tabular-nums">{formatValue(total)}</span>
      </div>
      <div className="flex h-3.5 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800" role="img" aria-label="Cost breakdown bar chart">
        {positive.map((seg) => {
          const pct = (seg.value / total) * 100;
          return (
            <div
              key={seg.label}
              style={{ width: `${Math.max(pct, 1)}%`, backgroundColor: seg.color }}
              title={`${seg.label}: ${formatValue(seg.value)} (${pct.toFixed(1)}%)`}
              className="h-full transition-all duration-200 first:rounded-l-full last:rounded-r-full"
            />
          );
        })}
      </div>
      <div className="grid grid-cols-2 gap-x-4 gap-y-2 pt-1 sm:grid-cols-3">
        {positive.map((seg) => {
          const pct = (seg.value / total) * 100;
          return (
            <div key={seg.label} className="flex items-center gap-2 text-xs">
              <span className="h-2.5 w-2.5 shrink-0 rounded-sm" style={{ backgroundColor: seg.color }} aria-hidden="true" />
              <div className="min-w-0">
                <p className="truncate text-slate-600 dark:text-slate-400">{seg.label}</p>
                <p className="font-mono font-medium text-slate-900 dark:text-slate-100 tabular-nums">
                  {formatValue(seg.value)} <span className="text-slate-400 dark:text-slate-500">({pct.toFixed(0)}%)</span>
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export function ComparisonBars({
  items,
  formatValue,
}: {
  items: { label: string; value: number; note?: string; tone?: 'navy' | 'blue' | 'muted' | 'green' | 'amber' | 'red' }[];
  formatValue: (v: number) => string;
}) {
  const maxAbs = Math.max(...items.map((i) => Math.abs(i.value)), 1);
  const toneClass: Record<string, string> = {
    navy: 'bg-slate-900 dark:bg-slate-200',
    blue: 'bg-blue-600 dark:bg-blue-500',
    muted: 'bg-slate-400 dark:bg-slate-600',
    green: 'bg-emerald-600 dark:bg-emerald-500',
    amber: 'bg-amber-500 dark:bg-amber-400',
    red: 'bg-rose-600 dark:bg-rose-500',
  };

  return (
    <div className="space-y-3">
      {items.map((item) => {
        const widthPct = Math.min(100, (Math.abs(item.value) / maxAbs) * 100);
        return (
          <div key={item.label} className="space-y-1">
            <div className="flex items-baseline justify-between gap-2 text-xs">
              <span className="font-medium text-slate-700 dark:text-slate-300">
                {item.label}
                {item.note && <span className="ml-1.5 font-normal text-slate-500 dark:text-slate-400">· {item.note}</span>}
              </span>
              <span className="font-mono font-semibold text-slate-900 dark:text-slate-100 tabular-nums whitespace-nowrap">
                {formatValue(item.value)}
              </span>
            </div>
            <div className="h-2.5 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
              <div
                className={`h-full rounded-full transition-all duration-200 ${toneClass[item.tone || 'blue']}`}
                style={{ width: `${Math.max(widthPct, item.value === 0 ? 0 : 2)}%` }}
              />
            </div>
          </div>
        );
      })}
    </div>
  );
}
