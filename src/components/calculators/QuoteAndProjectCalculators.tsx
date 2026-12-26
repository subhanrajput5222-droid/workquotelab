import { useEffect, useState } from 'react';
import { Plus, Trash2 } from 'lucide-react';
import { CalculatorFrame, MetricBox, NumberField } from '../CalculatorFrame';
import { ComparisonBars, StackedCostBar } from '../Charts';
import { getCalculatorById } from '../../data/catalog';
import { clampNonNegative, convertDistance, convertRatePerDistance, formatCurrency, formatPercent } from '../../lib/regions';
import { downloadCsv, downloadPdfReport, downloadXlsx } from '../../lib/export';
import { usePreferences } from '../../lib/theme-currency';
import type { DistanceUnit } from '../../lib/types';

/* -------------------------------------------------------------------------- */
/* 5. Interactive Job Quote Builder (/calculators/job-profitability/)         */
/* -------------------------------------------------------------------------- */
interface QuoteLineItem {
  id: string;
  description: string;
  qty: number;
  unitPrice: number;
  internalCost: number;
  optional: boolean;
  selected: boolean;
}

const DEFAULT_QUOTE_ITEMS: QuoteLineItem[] = [
  { id: 'q1', description: 'Diagnostic inspection & site preparation', qty: 1, unitPrice: 95, internalCost: 48, optional: false, selected: true },
  { id: 'q2', description: 'Primary replacement assembly & mounting', qty: 1, unitPrice: 460, internalCost: 235, optional: false, selected: true },
  { id: 'q3', description: 'On-site installation labor (hours)', qty: 3, unitPrice: 125, internalCost: 58, optional: false, selected: true },
  { id: 'q4', description: 'Optional: 12-month priority inspection add-on', qty: 1, unitPrice: 149, internalCost: 55, optional: true, selected: false },
];

export function JobQuoteBuilderCalculator() {
  const { currency, region } = usePreferences();
  const meta = getCalculatorById('job-profitability')!;
  const [businessName, setBusinessName] = useState('Northside Field Services');
  const [customerName, setCustomerName] = useState('Alex Morgan');
  const [quoteNumber, setQuoteNumber] = useState('WQL-2026-104');
  const [validDays, setValidDays] = useState(14);
  const [taxRatePct, setTaxRatePct] = useState(region.defaultTaxRate);
  const [depositPct, setDepositPct] = useState(25);
  const [travelInternalCost, setTravelInternalCost] = useState(32);
  const [overheadInternalCost, setOverheadInternalCost] = useState(65);
  const [exclusions, setExclusions] = useState(
    'Excludes concealed structural repairs, out-of-scope electrical upgrades, municipal permits, and after-hours emergency access fees.'
  );
  const [terms, setTerms] = useState(
    '25% deposit upon approval. Remaining balance due upon completion. Quote remains valid for 14 days from issue date.'
  );
  const [items, setItems] = useState<QuoteLineItem[]>(DEFAULT_QUOTE_ITEMS);

  useEffect(() => {
    setTaxRatePct(region.defaultTaxRate);
  }, [region.defaultTaxRate]);

  const errors: string[] = [];
  if (validDays < 1) errors.push('Quote validity must be at least 1 day.');
  if (depositPct > 100 || depositPct < 0) errors.push('Deposit percentage must be between 0% and 100%.');
  if (items.some((i) => i.qty < 0 || i.unitPrice < 0 || i.internalCost < 0)) {
    errors.push('Line item quantities, prices, and internal costs cannot be negative.');
  }

  const activeItems = items.filter((i) => !i.optional || i.selected);
  const subtotal = activeItems.reduce((s, i) => s + clampNonNegative(i.qty) * clampNonNegative(i.unitPrice), 0);
  const taxAmount = subtotal * (clampNonNegative(taxRatePct) / 100);
  const customerTotal = subtotal + taxAmount;
  const depositAmount = customerTotal * (Math.min(100, clampNonNegative(depositPct)) / 100);

  const itemsInternalCost = activeItems.reduce((s, i) => s + clampNonNegative(i.qty) * clampNonNegative(i.internalCost), 0);
  const totalInternalCost = itemsInternalCost + clampNonNegative(travelInternalCost) + clampNonNegative(overheadInternalCost);
  const estimatedGrossProfit = subtotal - totalInternalCost;
  const estimatedMarginPct = subtotal > 0 ? (estimatedGrossProfit / subtotal) * 100 : 0;

  const fmt = (v: number) => formatCurrency(v, currency);

  const updateItem = (id: string, patch: Partial<QuoteLineItem>) => {
    setItems((prev) => prev.map((it) => (it.id === id ? { ...it, ...patch } : it)));
  };

  const addItem = (optional: boolean) => {
    setItems((prev) => [
      ...prev,
      {
        id: `q-${Date.now()}`,
        description: optional ? 'Optional upgrade item' : 'Additional service line',
        qty: 1,
        unitPrice: 120,
        internalCost: 55,
        optional,
        selected: !optional,
      },
    ]);
  };

  const removeItem = (id: string) => setItems((prev) => prev.filter((it) => it.id !== id));

  const handleCustomerPdf = () => {
    downloadPdfReport(
      `quote-${quoteNumber}`,
      `Service Quote: ${quoteNumber}`,
      `Prepared by ${businessName} for ${customerName} · Valid for ${validDays} days · Currency: ${currency}`,
      [
        {
          title: 'Included Line Items',
          rows: activeItems.map((it) => ({
            label: `${it.description} (${it.qty} × ${fmt(it.unitPrice)})`,
            value: fmt(it.qty * it.unitPrice),
            note: it.optional ? 'Optional add-on selected' : undefined,
          })),
        },
        {
          title: 'Quote Totals',
          rows: [
            { label: 'Subtotal (before tax)', value: fmt(subtotal) },
            { label: `${region.defaultTaxName} (${taxRatePct}%)`, value: fmt(taxAmount) },
            { label: 'Total Quote Amount', value: fmt(customerTotal) },
            { label: `Deposit due on acceptance (${depositPct}%)`, value: fmt(depositAmount) },
            { label: 'Balance due on completion', value: fmt(customerTotal - depositAmount) },
          ],
        },
        {
          title: 'Exclusions & Terms',
          rows: [
            { label: 'Exclusions', value: '', note: exclusions },
            { label: 'Payment Terms', value: '', note: terms },
          ],
        },
      ],
      `${businessName} · Estimate valid for ${validDays} days. Internal costs are intentionally excluded from this customer copy.`
    );
  };

  return (
    <CalculatorFrame
      meta={meta}
      validationErrors={errors}
      onLoadExample={() => {
        setBusinessName('Harbour View HVAC & Plumbing');
        setCustomerName('Jordan Taylor');
        setQuoteNumber('HV-2026-218');
        setValidDays(21);
        setDepositPct(30);
        setItems([
          { id: 'e1', description: 'System shutoff, drain & disposal', qty: 1, unitPrice: 165, internalCost: 72, optional: false, selected: true },
          { id: 'e2', description: 'Commercial-grade valve kit & fittings', qty: 1, unitPrice: 540, internalCost: 295, optional: false, selected: true },
          { id: 'e3', description: 'Certified technician install & testing (hrs)', qty: 4, unitPrice: 135, internalCost: 62, optional: false, selected: true },
          { id: 'e4', description: 'Optional: Smart leak monitor sensor', qty: 1, unitPrice: 210, internalCost: 92, optional: true, selected: true },
        ]);
        setTravelInternalCost(48);
        setOverheadInternalCost(90);
      }}
      onReset={() => {
        setBusinessName('Northside Field Services');
        setCustomerName('Alex Morgan');
        setQuoteNumber('WQL-2026-104');
        setValidDays(14);
        setDepositPct(25);
        setExclusions('Excludes concealed structural repairs, out-of-scope electrical upgrades, municipal permits, and after-hours emergency access fees.');
        setTerms('25% deposit upon approval. Remaining balance due upon completion. Quote remains valid for 14 days from issue date.');
        setItems(DEFAULT_QUOTE_ITEMS);
        setTravelInternalCost(32);
        setOverheadInternalCost(65);
        setTaxRatePct(region.defaultTaxRate);
      }}
      onCopySummary={() =>
        [
          `Quote ${quoteNumber} — ${customerName} (${currency})`,
          ...activeItems.map((i) => `- ${i.description}: ${i.qty} × ${fmt(i.unitPrice)} = ${fmt(i.qty * i.unitPrice)}`),
          `Subtotal: ${fmt(subtotal)}`,
          `Tax (${taxRatePct}%): ${fmt(taxAmount)}`,
          `Customer Total: ${fmt(customerTotal)}`,
          `[Internal] Estimated Cost: ${fmt(totalInternalCost)} | Profit: ${fmt(estimatedGrossProfit)} (${formatPercent(estimatedMarginPct)})`,
        ].join('\n')
      }
      onDownloadPdf={handleCustomerPdf}
      onDownloadCsv={() =>
        downloadCsv(
          `quote-${quoteNumber}-internal`,
          ['Description', 'Type', 'Selected', 'Qty', 'Unit Price', 'Line Total', 'Internal Unit Cost', 'Internal Total'],
          items.map((i) => [
            i.description,
            i.optional ? 'Optional' : 'Required',
            !i.optional || i.selected ? 'Yes' : 'No',
            i.qty,
            i.unitPrice.toFixed(2),
            (i.qty * i.unitPrice).toFixed(2),
            i.internalCost.toFixed(2),
            (i.qty * i.internalCost).toFixed(2),
          ])
        )
      }
      onDownloadXlsx={() =>
        downloadXlsx(`quote-${quoteNumber}`, [
          {
            name: 'Customer Quote',
            headers: ['Item', 'Qty', 'Unit Price', 'Line Total'],
            rows: [
              ...activeItems.map((i) => [i.description, i.qty, i.unitPrice, i.qty * i.unitPrice]),
              ['Subtotal', '', '', subtotal],
              [`${region.defaultTaxName} (${taxRatePct}%)`, '', '', taxAmount],
              ['Total', '', '', customerTotal],
            ],
          },
          {
            name: 'Internal Margin Check',
            headers: ['Metric', 'Amount'],
            rows: [
              ['Subtotal ex-tax', subtotal],
              ['Line item internal cost', itemsInternalCost],
              ['Travel internal cost', travelInternalCost],
              ['Overhead allocation', overheadInternalCost],
              ['Total internal cost', totalInternalCost],
              ['Estimated gross profit', estimatedGrossProfit],
              ['Estimated margin %', Number(estimatedMarginPct.toFixed(1))],
            ],
          },
        ])
      }
      formulaItems={[
        { label: 'Customer Quote Total', formula: 'Sum of Selected Line Items × (1 + Tax Rate %)' },
        { label: 'Internal Job Profit', formula: 'Subtotal (ex-tax) − (Line Internal Costs + Travel Cost + Overhead)' },
        { label: 'Gross Margin %', formula: '(Internal Job Profit ÷ Subtotal ex-tax) × 100' },
      ]}
      assumptions={[
        'The PDF download exports a clean customer-facing quote and hides your internal unit costs and profit margin.',
        'CSV and XLSX downloads include internal costing columns for your back-office records.',
        'Always verify local quote validity, deposit laws, and consumer cooling-off rules before sending binding agreements.',
      ]}
      inputs={
        <div className="space-y-5">
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="calc-label" htmlFor="qb-biz">Your business name</label>
              <input id="qb-biz" value={businessName} onChange={(e) => setBusinessName(e.target.value)} className="calc-input" />
            </div>
            <div>
              <label className="calc-label" htmlFor="qb-cust">Customer name</label>
              <input id="qb-cust" value={customerName} onChange={(e) => setCustomerName(e.target.value)} className="calc-input" />
            </div>
            <div>
              <label className="calc-label" htmlFor="qb-num">Quote reference</label>
              <input id="qb-num" value={quoteNumber} onChange={(e) => setQuoteNumber(e.target.value)} className="calc-input font-mono" />
            </div>
            <NumberField label="Valid for (days)" value={validDays} min={1} step={1} onChange={setValidDays} />
          </div>

          <div className="border-t border-slate-200 dark:border-slate-800 pt-4 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-base font-semibold text-slate-900 dark:text-white">Quote Line Items</h2>
              <div className="flex gap-2">
                <button type="button" onClick={() => addItem(false)} className="btn-secondary text-xs py-1.5 px-2.5">
                  <Plus className="h-3.5 w-3.5" /> Line
                </button>
                <button type="button" onClick={() => addItem(true)} className="btn-secondary text-xs py-1.5 px-2.5">
                  <Plus className="h-3.5 w-3.5" /> Optional
                </button>
              </div>
            </div>

            <div className="space-y-3">
              {items.map((item) => (
                <div key={item.id} className="rounded-lg border border-slate-200 dark:border-slate-800 p-3 space-y-2.5 bg-slate-50/50 dark:bg-slate-900/40">
                  <div className="flex items-center gap-2">
                    {item.optional && (
                      <input
                        type="checkbox"
                        checked={item.selected}
                        onChange={(e) => updateItem(item.id, { selected: e.target.checked })}
                        aria-label={`Include optional item ${item.description}`}
                        className="h-4 w-4 rounded border-slate-300"
                      />
                    )}
                    <input
                      type="text"
                      value={item.description}
                      onChange={(e) => updateItem(item.id, { description: e.target.value })}
                      className="calc-input py-1.5 text-xs flex-1"
                      aria-label="Line item description"
                    />
                    <button
                      type="button"
                      onClick={() => removeItem(item.id)}
                      aria-label={`Remove ${item.description}`}
                      className="p-1.5 text-slate-400 hover:text-rose-600 cursor-pointer"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                  <div className="grid grid-cols-3 gap-2">
                    <div>
                      <label className="text-[11px] text-slate-500">Qty</label>
                      <input
                        type="number"
                        min={0}
                        step="any"
                        value={item.qty}
                        onChange={(e) => updateItem(item.id, { qty: parseFloat(e.target.value) || 0 })}
                        className="calc-input py-1 text-xs font-mono"
                      />
                    </div>
                    <div>
                      <label className="text-[11px] text-slate-500">Price ({region.symbol})</label>
                      <input
                        type="number"
                        min={0}
                        step="any"
                        value={item.unitPrice}
                        onChange={(e) => updateItem(item.id, { unitPrice: parseFloat(e.target.value) || 0 })}
                        className="calc-input py-1 text-xs font-mono"
                      />
                    </div>
                    <div>
                      <label className="text-[11px] text-slate-500">Private Cost ({region.symbol})</label>
                      <input
                        type="number"
                        min={0}
                        step="any"
                        value={item.internalCost}
                        onChange={(e) => updateItem(item.id, { internalCost: parseFloat(e.target.value) || 0 })}
                        className="calc-input py-1 text-xs font-mono"
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="border-t border-slate-200 dark:border-slate-800 pt-4 grid gap-4 sm:grid-cols-2">
            <NumberField label="Private travel cost" value={travelInternalCost} prefix={region.symbol} onChange={setTravelInternalCost} />
            <NumberField label="Private overhead share" value={overheadInternalCost} prefix={region.symbol} onChange={setOverheadInternalCost} />
            <NumberField label={`${region.defaultTaxName} rate`} value={taxRatePct} suffix="%" onChange={setTaxRatePct} />
            <NumberField label="Deposit required" value={depositPct} suffix="%" max={100} onChange={setDepositPct} />
          </div>

          <div className="space-y-3 border-t border-slate-200 dark:border-slate-800 pt-4">
            <div>
              <label className="calc-label" htmlFor="qb-exc">Scope exclusions</label>
              <textarea id="qb-exc" rows={2} value={exclusions} onChange={(e) => setExclusions(e.target.value)} className="calc-input text-xs" />
            </div>
            <div>
              <label className="calc-label" htmlFor="qb-terms">Payment terms</label>
              <textarea id="qb-terms" rows={2} value={terms} onChange={(e) => setTerms(e.target.value)} className="calc-input text-xs" />
            </div>
          </div>
        </div>
      }
      results={
        <div className="space-y-5">
          <div className="grid gap-3 sm:grid-cols-2">
            <MetricBox label="Customer total (inc. tax)" value={fmt(customerTotal)} note={`Deposit due: ${fmt(depositAmount)}`} emphasize />
            <MetricBox label="Subtotal (ex-tax)" value={fmt(subtotal)} note={`${region.defaultTaxName}: ${fmt(taxAmount)}`} />
            <MetricBox label="Private total cost" value={fmt(totalInternalCost)} note="Hidden on customer PDF" />
            <MetricBox
              label="Estimated gross profit"
              value={fmt(estimatedGrossProfit)}
              note={`${formatPercent(estimatedMarginPct)} gross margin`}
              tone={estimatedMarginPct < 15 ? 'warning' : estimatedGrossProfit < 0 ? 'negative' : 'positive'}
            />
          </div>

          <div className="border-t border-slate-200 dark:border-slate-800 pt-4">
            <h3 className="text-sm font-semibold text-slate-900 dark:text-white mb-2">Customer Preview</h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mb-3">
              {businessName} → {customerName} · Ref {quoteNumber} · Valid {validDays} days
            </p>
            <div className="overflow-x-auto">
              <table className="w-full text-xs">
                <thead>
                  <tr className="border-b border-slate-200 dark:border-slate-800 text-left text-slate-500">
                    <th className="py-1.5 font-medium">Description</th>
                    <th className="py-1.5 text-right font-medium">Qty</th>
                    <th className="py-1.5 text-right font-medium">Amount</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800/70">
                  {activeItems.map((it) => (
                    <tr key={it.id}>
                      <td className="py-1.5 text-slate-700 dark:text-slate-300">{it.description}</td>
                      <td className="py-1.5 text-right font-mono tabular-nums">{it.qty}</td>
                      <td className="py-1.5 text-right font-mono tabular-nums font-medium">{fmt(it.qty * it.unitPrice)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-3 text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
              <strong>Exclusions:</strong> {exclusions}
            </p>
          </div>
        </div>
      }
    />
  );
}

/* -------------------------------------------------------------------------- */
/* 6. Multi-Visit Job Cost Calculator                                         */
/* -------------------------------------------------------------------------- */
interface JobVisit {
  id: string;
  label: string;
  techs: number;
  hoursPerTech: number;
  distance: number;
  materials: number;
  tollsParking: number;
}

export function MultiVisitJobCostCalculator() {
  const { currency, region } = usePreferences();
  const meta = getCalculatorById('multi-visit-job-cost')!;
  const [unit, setUnit] = useState<DistanceUnit>(region.defaultDistanceUnit);
  const [quotedPrice, setQuotedPrice] = useState(2450);
  const [loadedHourlyRate, setLoadedHourlyRate] = useState(52);
  const [overheadPerHour, setOverheadPerHour] = useState(28);
  const [vehicleRate, setVehicleRate] = useState(region.defaultMileageRate);
  const [visits, setVisits] = useState<JobVisit[]>([
    { id: 'v1', label: 'Visit 1: Site survey & prep', techs: 1, hoursPerTech: 2.0, distance: 26, materials: 120, tollsParking: 8 },
    { id: 'v2', label: 'Visit 2: Rough-in / main install', techs: 2, hoursPerTech: 5.0, distance: 32, materials: 690, tollsParking: 14 },
    { id: 'v3', label: 'Visit 3: Commissioning & handover', techs: 1, hoursPerTech: 2.5, distance: 26, materials: 45, tollsParking: 8 },
  ]);

  useEffect(() => {
    setUnit((prevUnit) => {
      if (prevUnit !== region.defaultDistanceUnit) {
        setVisits((prev) =>
          prev.map((v) => ({
            ...v,
            distance: Number(convertDistance(v.distance, prevUnit, region.defaultDistanceUnit).toFixed(1)),
          }))
        );
      }
      return region.defaultDistanceUnit;
    });
    setVehicleRate(region.defaultMileageRate);
  }, [region.defaultDistanceUnit, region.defaultMileageRate]);

  const handleUnitToggle = (next: DistanceUnit) => {
    if (next === unit) return;
    setVehicleRate((prev) => Number(convertRatePerDistance(prev, unit, next).toFixed(3)));
    setVisits((prev) =>
      prev.map((v) => ({
        ...v,
        distance: Number(convertDistance(v.distance, unit, next).toFixed(1)),
      }))
    );
    setUnit(next);
  };

  const totals = visits.reduce(
    (acc, v) => {
      const laborHours = clampNonNegative(v.techs) * clampNonNegative(v.hoursPerTech);
      const labor = laborHours * clampNonNegative(loadedHourlyRate);
      const overhead = laborHours * clampNonNegative(overheadPerHour);
      const travel = clampNonNegative(v.distance) * clampNonNegative(vehicleRate) + clampNonNegative(v.tollsParking);
      const materials = clampNonNegative(v.materials);
      return {
        hours: acc.hours + laborHours,
        distance: acc.distance + clampNonNegative(v.distance),
        labor: acc.labor + labor,
        overhead: acc.overhead + overhead,
        travel: acc.travel + travel,
        materials: acc.materials + materials,
      };
    },
    { hours: 0, distance: 0, labor: 0, overhead: 0, travel: 0, materials: 0 }
  );

  const totalCost = totals.labor + totals.overhead + totals.travel + totals.materials;
  const projectProfit = clampNonNegative(quotedPrice) - totalCost;
  const marginPct = quotedPrice > 0 ? (projectProfit / quotedPrice) * 100 : 0;
  const fmt = (v: number) => formatCurrency(v, currency);

  const updateVisit = (id: string, patch: Partial<JobVisit>) =>
    setVisits((prev) => prev.map((v) => (v.id === id ? { ...v, ...patch } : v)));

  return (
    <CalculatorFrame
      meta={meta}
      onLoadExample={() => {
        setQuotedPrice(4200);
        setVisits([
          { id: 'mv1', label: 'Day 1: Delivery & teardown', techs: 2, hoursPerTech: 4, distance: 40, materials: 210, tollsParking: 18 },
          { id: 'mv2', label: 'Day 2: Primary assembly', techs: 2, hoursPerTech: 6.5, distance: 40, materials: 1180, tollsParking: 18 },
          { id: 'mv3', label: 'Day 3: Testing & client sign-off', techs: 1, hoursPerTech: 3, distance: 40, materials: 95, tollsParking: 12 },
          { id: 'mv4', label: 'Extra trip: Missing trim part', techs: 1, hoursPerTech: 1.5, distance: 40, materials: 60, tollsParking: 10 },
        ]);
      }}
      onReset={() => {
        setQuotedPrice(2450);
        setVisits([
          { id: 'v1', label: 'Visit 1: Site survey & prep', techs: 1, hoursPerTech: 2.0, distance: 26, materials: 120, tollsParking: 8 },
          { id: 'v2', label: 'Visit 2: Rough-in / main install', techs: 2, hoursPerTech: 5.0, distance: 32, materials: 690, tollsParking: 14 },
          { id: 'v3', label: 'Visit 3: Commissioning & handover', techs: 1, hoursPerTech: 2.5, distance: 26, materials: 45, tollsParking: 8 },
        ]);
      }}
      onCopySummary={() =>
        `Multi-Visit Project Summary (${currency}): ${visits.length} visits, ${totals.hours.toFixed(1)} tech-hrs, ${totals.distance.toFixed(0)} ${unit}. Total Cost: ${fmt(totalCost)} | Quote: ${fmt(quotedPrice)} | Profit: ${fmt(projectProfit)} (${formatPercent(marginPct)})`
      }
      onDownloadCsv={() =>
        downloadCsv(
          'multi-visit-job-cost',
          ['Visit', 'Techs', 'Hrs/Tech', `Distance (${unit})`, 'Materials', 'Parking/Tolls'],
          visits.map((v) => [v.label, v.techs, v.hoursPerTech, v.distance, v.materials, v.tollsParking])
        )
      }
      onDownloadPdf={() =>
        downloadPdfReport(
          'multi-visit-job-cost-report',
          'Multi-Visit Job Cost Report',
          `${visits.length} visits · ${totals.hours.toFixed(1)} total tech-hours · ${totals.distance.toFixed(1)} ${unit}`,
          [
            {
              title: 'Project Totals',
              rows: [
                { label: 'Quoted project price (ex-tax)', value: fmt(quotedPrice) },
                { label: 'Loaded labor cost', value: fmt(totals.labor) },
                { label: 'Overhead allocation', value: fmt(totals.overhead) },
                { label: 'Vehicle, parking & tolls', value: fmt(totals.travel) },
                { label: 'Materials across all visits', value: fmt(totals.materials) },
                { label: 'Total project cost', value: fmt(totalCost) },
                { label: 'Net project profit', value: `${fmt(projectProfit)} (${formatPercent(marginPct)})` },
              ],
            },
          ]
        )
      }
      formulaItems={[
        { label: 'Per-Visit Cost', formula: '(Techs × Hours × [Wage + Overhead]) + (Distance × Vehicle Rate + Tolls) + Materials' },
        { label: 'Project Profit Margin', formula: '(Quoted Price − Total Multi-Visit Cost) ÷ Quoted Price' },
      ]}
      assumptions={[
        'Each row represents one round-trip site visit with its own crew count, hours, distance, and materials.',
        'Adding an extra unbilled trip multiplies both travel and overhead exposure on the overall project.',
      ]}
      inputs={
        <div className="space-y-5">
          <div className="flex items-center justify-between gap-2">
            <h2 className="text-base font-semibold text-slate-900 dark:text-white">Project Rates</h2>
            <div className="inline-flex rounded-md border border-slate-200 dark:border-slate-700 p-0.5 text-xs">
              {(['mi', 'km'] as DistanceUnit[]).map((u) => (
                <button
                  key={u}
                  type="button"
                  onClick={() => handleUnitToggle(u)}
                  className={`rounded px-2.5 py-1 font-medium cursor-pointer ${unit === u ? 'bg-[#0f172a] dark:bg-blue-600 text-white' : 'text-slate-600 dark:text-slate-300'}`}
                >
                  {u === 'mi' ? 'Miles' : 'km'}
                </button>
              ))}
            </div>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <NumberField label="Quoted project price (ex-tax)" value={quotedPrice} prefix={region.symbol} onChange={setQuotedPrice} />
            <NumberField label="Loaded labor cost / hr" value={loadedHourlyRate} prefix={region.symbol} onChange={setLoadedHourlyRate} />
            <NumberField label="Overhead per tech-hr" value={overheadPerHour} prefix={region.symbol} onChange={setOverheadPerHour} />
            <NumberField label={`Vehicle cost per ${unit}`} value={vehicleRate} prefix={region.symbol} onChange={setVehicleRate} />
          </div>

          <div className="border-t border-slate-200 dark:border-slate-800 pt-4 space-y-3">
            <div className="flex items-center justify-between">
              <h2 className="text-base font-semibold text-slate-900 dark:text-white">Scheduled Visits ({visits.length})</h2>
              <button
                type="button"
                onClick={() =>
                  setVisits((prev) => [
                    ...prev,
                    { id: `v-${Date.now()}`, label: `Visit ${prev.length + 1}`, techs: 1, hoursPerTech: 2, distance: 24, materials: 50, tollsParking: 0 },
                  ])
                }
                className="btn-secondary text-xs py-1.5 px-2.5"
              >
                <Plus className="h-3.5 w-3.5" /> Add Visit
              </button>
            </div>
            {visits.map((v) => (
              <div key={v.id} className="rounded-lg border border-slate-200 dark:border-slate-800 p-3 space-y-2.5 bg-slate-50/50 dark:bg-slate-900/40">
                <div className="flex items-center gap-2">
                  <input value={v.label} onChange={(e) => updateVisit(v.id, { label: e.target.value })} className="calc-input py-1.5 text-xs flex-1" />
                  {visits.length > 1 && (
                    <button type="button" onClick={() => setVisits((prev) => prev.filter((item) => item.id !== v.id))} className="p-1.5 text-slate-400 hover:text-rose-600 cursor-pointer" aria-label={`Remove ${v.label}`}>
                      <Trash2 className="h-4 w-4" />
                    </button>
                  )}
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
                  <div>
                    <label className="text-[11px] text-slate-500">Techs</label>
                    <input type="number" min={1} value={v.techs} onChange={(e) => updateVisit(v.id, { techs: parseFloat(e.target.value) || 0 })} className="calc-input py-1 text-xs font-mono" />
                  </div>
                  <div>
                    <label className="text-[11px] text-slate-500">Hrs/tech</label>
                    <input type="number" min={0} step="any" value={v.hoursPerTech} onChange={(e) => updateVisit(v.id, { hoursPerTech: parseFloat(e.target.value) || 0 })} className="calc-input py-1 text-xs font-mono" />
                  </div>
                  <div>
                    <label className="text-[11px] text-slate-500">Dist ({unit})</label>
                    <input type="number" min={0} step="any" value={v.distance} onChange={(e) => updateVisit(v.id, { distance: parseFloat(e.target.value) || 0 })} className="calc-input py-1 text-xs font-mono" />
                  </div>
                  <div>
                    <label className="text-[11px] text-slate-500">Parts ({region.symbol})</label>
                    <input type="number" min={0} step="any" value={v.materials} onChange={(e) => updateVisit(v.id, { materials: parseFloat(e.target.value) || 0 })} className="calc-input py-1 text-xs font-mono" />
                  </div>
                  <div>
                    <label className="text-[11px] text-slate-500">Tolls ({region.symbol})</label>
                    <input type="number" min={0} step="any" value={v.tollsParking} onChange={(e) => updateVisit(v.id, { tollsParking: parseFloat(e.target.value) || 0 })} className="calc-input py-1 text-xs font-mono" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      }
      results={
        <div className="space-y-5">
          <div className="grid gap-3 sm:grid-cols-2">
            <MetricBox label="Total project cost" value={fmt(totalCost)} note={`${totals.hours.toFixed(1)} tech-hrs · ${totals.distance.toFixed(0)} ${unit}`} />
            <MetricBox label="Net project profit" value={fmt(projectProfit)} note={`${formatPercent(marginPct)} gross margin`} emphasize tone={projectProfit < 0 ? 'negative' : marginPct < 15 ? 'warning' : 'positive'} />
            <MetricBox label="Average cost per visit" value={fmt(totalCost / visits.length)} note={`Across ${visits.length} visits`} />
            <MetricBox label="Total travel share" value={fmt(totals.travel)} note={`${totalCost > 0 ? ((totals.travel / totalCost) * 100).toFixed(1) : '0.0'}% of total cost`} />
          </div>

          <StackedCostBar
            totalLabel="Multi-visit cost composition"
            formatValue={fmt}
            segments={[
              { label: 'Labor', value: totals.labor, color: '#0f172a' },
              { label: 'Materials', value: totals.materials, color: '#64748b' },
              { label: 'Overhead', value: totals.overhead, color: '#0284c7' },
              { label: 'Travel & tolls', value: totals.travel, color: '#2563eb' },
            ]}
          />
        </div>
      }
    />
  );
}

/* -------------------------------------------------------------------------- */
/* 7. Technician Capacity & Utilization Planner                               */
/* -------------------------------------------------------------------------- */
export function TechnicianCapacityCalculator() {
  const { currency, region } = usePreferences();
  const meta = getCalculatorById('technician-capacity')!;
  const [state, setState] = useState({
    technicians: 3,
    shiftHoursPerDay: 8,
    workingDaysPerWeek: 5,
    adminMinutesPerDay: 45,
    avgServiceHours: 1.75,
    avgTravelMinutesPerJob: 28,
    bookedJobsPerWeek: 42,
    avgRevenuePerJob: 340,
  });

  const errors: string[] = [];
  if (state.technicians < 1) errors.push('Active technicians must be at least 1.');
  if (state.adminMinutesPerDay >= state.shiftHoursPerDay * 60) {
    errors.push('Daily admin/restock minutes must be less than the daily shift length.');
  }
  if (state.avgServiceHours <= 0) errors.push('Average on-site job length must be greater than 0 hours.');

  const techs = Math.max(1, clampNonNegative(state.technicians));
  const netFieldHoursPerDay = Math.max(0, clampNonNegative(state.shiftHoursPerDay) - clampNonNegative(state.adminMinutesPerDay) / 60);
  const weeklyFieldHours = techs * netFieldHoursPerDay * clampNonNegative(state.workingDaysPerWeek);
  const totalTimePerJobHours = Math.max(0.1, clampNonNegative(state.avgServiceHours) + clampNonNegative(state.avgTravelMinutesPerJob) / 60);
  const maxJobsPerWeek = Math.floor(weeklyFieldHours / totalTimePerJobHours);
  const bookedHours = clampNonNegative(state.bookedJobsPerWeek) * totalTimePerJobHours;
  const bookedServiceHours = clampNonNegative(state.bookedJobsPerWeek) * clampNonNegative(state.avgServiceHours);
  const bookedTravelHours = clampNonNegative(state.bookedJobsPerWeek) * (clampNonNegative(state.avgTravelMinutesPerJob) / 60);
  const utilizationPct = weeklyFieldHours > 0 ? (bookedHours / weeklyFieldHours) * 100 : 0;
  const billableUtilizationPct = weeklyFieldHours > 0 ? (bookedServiceHours / weeklyFieldHours) * 100 : 0;
  const remainingJobs = maxJobsPerWeek - clampNonNegative(state.bookedJobsPerWeek);
  const weeklyRevenueBooked = clampNonNegative(state.bookedJobsPerWeek) * clampNonNegative(state.avgRevenuePerJob);
  const weeklyRevenuePotential = maxJobsPerWeek * clampNonNegative(state.avgRevenuePerJob);
  const fmt = (v: number) => formatCurrency(v, currency);

  return (
    <CalculatorFrame
      meta={meta}
      validationErrors={errors}
      onLoadExample={() =>
        setState({
          technicians: 5,
          shiftHoursPerDay: 8.5,
          workingDaysPerWeek: 5,
          adminMinutesPerDay: 40,
          avgServiceHours: 1.5,
          avgTravelMinutesPerJob: 25,
          bookedJobsPerWeek: 92,
          avgRevenuePerJob: 395,
        })
      }
      onReset={() =>
        setState({
          technicians: 3,
          shiftHoursPerDay: 8,
          workingDaysPerWeek: 5,
          adminMinutesPerDay: 45,
          avgServiceHours: 1.75,
          avgTravelMinutesPerJob: 28,
          bookedJobsPerWeek: 42,
          avgRevenuePerJob: 340,
        })
      }
      onCopySummary={() =>
        `Team Capacity (${techs} techs): ${maxJobsPerWeek} max jobs/wk | ${state.bookedJobsPerWeek} booked (${formatPercent(utilizationPct)} total utilization, ${formatPercent(billableUtilizationPct)} on-site billable). Revenue booked: ${fmt(weeklyRevenueBooked)}/wk.`
      }
      onDownloadCsv={() =>
        downloadCsv(
          'technician-capacity-plan',
          ['Metric', 'Value'],
          [
            ['Technicians', techs],
            ['Weekly net field hours', weeklyFieldHours.toFixed(1)],
            ['Max jobs per week', maxJobsPerWeek],
            ['Booked jobs per week', state.bookedJobsPerWeek],
            ['Total utilization %', utilizationPct.toFixed(1)],
            ['On-site billable utilization %', billableUtilizationPct.toFixed(1)],
            ['Weekly revenue booked', weeklyRevenueBooked.toFixed(2)],
            ['Weekly revenue potential', weeklyRevenuePotential.toFixed(2)],
          ]
        )
      }
      formulaItems={[
        { label: 'Total Time per Job', formula: 'Avg Service Duration + (Avg Drive Minutes ÷ 60)' },
        { label: 'Weekly Max Capacity', formula: 'Floor[(Techs × Net Field Hrs/Day × Days) ÷ Total Time per Job]' },
        { label: 'Schedule Utilization', formula: 'Booked Field Hours ÷ Available Net Field Hours' },
      ]}
      assumptions={[
        'Assumes all technicians share identical shift lengths and average job durations.',
        'Keep 10%–15% buffer open for traffic delays, overruns, or urgent priority calls.',
      ]}
      inputs={
        <div className="grid gap-4 sm:grid-cols-2">
          <NumberField label="Active technicians" value={state.technicians} min={1} step={1} onChange={(v) => setState({ ...state, technicians: v })} />
          <NumberField label="Shift length per day" value={state.shiftHoursPerDay} suffix="hrs" onChange={(v) => setState({ ...state, shiftHoursPerDay: v })} />
          <NumberField label="Working days per week" value={state.workingDaysPerWeek} suffix="days" onChange={(v) => setState({ ...state, workingDaysPerWeek: v })} />
          <NumberField label="Daily admin / restock" value={state.adminMinutesPerDay} suffix="min" onChange={(v) => setState({ ...state, adminMinutesPerDay: v })} />
          <NumberField label="Avg on-site job length" value={state.avgServiceHours} suffix="hrs" onChange={(v) => setState({ ...state, avgServiceHours: v })} />
          <NumberField label="Avg drive time per job" value={state.avgTravelMinutesPerJob} suffix="min" onChange={(v) => setState({ ...state, avgTravelMinutesPerJob: v })} />
          <NumberField label="Booked jobs per week" value={state.bookedJobsPerWeek} step={1} onChange={(v) => setState({ ...state, bookedJobsPerWeek: v })} />
          <NumberField label="Avg revenue per job" value={state.avgRevenuePerJob} prefix={region.symbol} onChange={(v) => setState({ ...state, avgRevenuePerJob: v })} />
        </div>
      }
      results={
        <div className="space-y-5">
          <div className="grid gap-3 sm:grid-cols-2">
            <MetricBox label="Weekly job capacity" value={`${maxJobsPerWeek} jobs/wk`} note={`${(maxJobsPerWeek / techs).toFixed(1)} jobs per tech`} emphasize />
            <MetricBox
              label="Total schedule utilization"
              value={formatPercent(utilizationPct)}
              note={remainingJobs >= 0 ? `${remainingJobs} open slot(s) left` : `${Math.abs(remainingJobs)} job(s) overbooked`}
              tone={utilizationPct > 95 ? 'negative' : utilizationPct > 85 ? 'warning' : 'positive'}
            />
            <MetricBox label="On-site billable share" value={formatPercent(billableUtilizationPct)} note={`${bookedServiceHours.toFixed(1)}h service · ${bookedTravelHours.toFixed(1)}h travel`} />
            <MetricBox label="Weekly booked revenue" value={fmt(weeklyRevenueBooked)} note={`Max potential: ${fmt(weeklyRevenuePotential)}`} />
          </div>

          <ComparisonBars
            formatValue={(v) => `${v.toFixed(1)} hrs`}
            items={[
              { label: 'Available net field hours', value: weeklyFieldHours, tone: 'muted' },
              { label: 'Booked service hours', value: bookedServiceHours, tone: 'blue' },
              { label: 'Booked travel hours', value: bookedTravelHours, tone: 'navy' },
              { label: 'Open / buffer hours', value: Math.max(0, weeklyFieldHours - bookedHours), tone: 'green' },
            ]}
          />
        </div>
      }
    />
  );
}

/* -------------------------------------------------------------------------- */
/* 8. Maintenance Plan Pricing Calculator                                     */
/* -------------------------------------------------------------------------- */
export function MaintenancePlanPricingCalculator() {
  const { currency, region } = usePreferences();
  const meta = getCalculatorById('maintenance-plan-pricing')!;
  const [state, setState] = useState({
    visitsPerYear: 2,
    contractYears: 1,
    hoursPerVisit: 1.5,
    loadedLaborPerHr: 54,
    travelPerVisit: 24,
    consumablesPerVisit: 38,
    overheadPerVisit: 32,
    expectedCallbackRatePct: 8,
    avgCallbackCost: 145,
    targetMarginPct: 32,
  });

  const errors: string[] = [];
  if (state.visitsPerYear < 1) errors.push('Scheduled visits per year must be at least 1.');
  if (state.contractYears < 1) errors.push('Contract term must be at least 1 year.');
  if (state.targetMarginPct >= 90) errors.push('Target gross margin must be below 90%.');

  const visitsTotal = clampNonNegative(state.visitsPerYear) * Math.max(1, clampNonNegative(state.contractYears));
  const annualVisits = clampNonNegative(state.visitsPerYear);
  const annualLabor = annualVisits * clampNonNegative(state.hoursPerVisit) * clampNonNegative(state.loadedLaborPerHr);
  const annualTravel = annualVisits * clampNonNegative(state.travelPerVisit);
  const annualParts = annualVisits * clampNonNegative(state.consumablesPerVisit);
  const annualOverhead = annualVisits * clampNonNegative(state.overheadPerVisit);
  const annualCallbackReserve = annualVisits * (clampNonNegative(state.expectedCallbackRatePct) / 100) * clampNonNegative(state.avgCallbackCost);
  const annualCost = annualLabor + annualTravel + annualParts + annualOverhead + annualCallbackReserve;
  const annualPrice = annualCost / (1 - Math.min(0.89, Math.max(0, state.targetMarginPct / 100)));
  const monthlyPrice = annualPrice / 12;
  const annualProfit = annualPrice - annualCost;
  const contractPrice = annualPrice * Math.max(1, clampNonNegative(state.contractYears));
  const fmt = (v: number) => formatCurrency(v, currency);

  return (
    <CalculatorFrame
      meta={meta}
      validationErrors={errors}
      onLoadExample={() =>
        setState({
          visitsPerYear: 4,
          contractYears: 2,
          hoursPerVisit: 1.25,
          loadedLaborPerHr: 58,
          travelPerVisit: 28,
          consumablesPerVisit: 45,
          overheadPerVisit: 35,
          expectedCallbackRatePct: 10,
          avgCallbackCost: 160,
          targetMarginPct: 35,
        })
      }
      onReset={() =>
        setState({
          visitsPerYear: 2,
          contractYears: 1,
          hoursPerVisit: 1.5,
          loadedLaborPerHr: 54,
          travelPerVisit: 24,
          consumablesPerVisit: 38,
          overheadPerVisit: 32,
          expectedCallbackRatePct: 8,
          avgCallbackCost: 145,
          targetMarginPct: 32,
        })
      }
      onCopySummary={() =>
        `Maintenance Plan Pricing (${currency}): ${annualVisits} visits/yr | Annual Cost: ${fmt(annualCost)} | Recommended Annual Price: ${fmt(annualPrice)} (${fmt(monthlyPrice)}/mo) | Profit: ${fmt(annualProfit)}/yr.`
      }
      onDownloadPdf={() =>
        downloadPdfReport(
          'maintenance-plan-pricing',
          'Maintenance Plan Pricing Sheet',
          `${annualVisits} scheduled visits/year · ${state.contractYears}-year term (${currency})`,
          [
            {
              title: 'Annual Cost Reserve',
              rows: [
                { label: 'Scheduled labor', value: fmt(annualLabor) },
                { label: 'Travel expenses', value: fmt(annualTravel) },
                { label: 'Filters / consumables / parts', value: fmt(annualParts) },
                { label: 'Overhead share', value: fmt(annualOverhead) },
                { label: 'Expected callback reserve', value: fmt(annualCallbackReserve) },
                { label: 'Annual break-even cost', value: fmt(annualCost) },
              ],
            },
            {
              title: 'Recommended Pricing',
              rows: [
                { label: 'Annual price (ex-tax)', value: fmt(annualPrice) },
                { label: 'Monthly equivalent', value: fmt(monthlyPrice) },
                { label: `Total ${state.contractYears}-year contract (${visitsTotal} visits)`, value: fmt(contractPrice) },
                { label: 'Expected annual profit', value: fmt(annualProfit) },
              ],
            },
          ]
        )
      }
      formulaItems={[
        { label: 'Callback Reserve', formula: 'Annual Visits × Expected Callback % × Avg Callback Cost' },
        { label: 'Annual Plan Price', formula: 'Total Annual Cost ÷ (1 − Target Margin %)' },
      ]}
      assumptions={[
        'Assumes price excludes major corrective repairs outside routine preventative scope.',
        'Include expected callback reserve so warranty return trips do not wipe out contract margin.',
      ]}
      inputs={
        <div className="grid gap-4 sm:grid-cols-2">
          <NumberField label="Scheduled visits per year" value={state.visitsPerYear} min={1} step={1} onChange={(v) => setState({ ...state, visitsPerYear: v })} />
          <NumberField label="Contract term (years)" value={state.contractYears} min={1} step={1} onChange={(v) => setState({ ...state, contractYears: v })} />
          <NumberField label="Hours per visit" value={state.hoursPerVisit} suffix="hrs" onChange={(v) => setState({ ...state, hoursPerVisit: v })} />
          <NumberField label="Loaded labor rate / hr" value={state.loadedLaborPerHr} prefix={region.symbol} onChange={(v) => setState({ ...state, loadedLaborPerHr: v })} />
          <NumberField label="Travel cost per visit" value={state.travelPerVisit} prefix={region.symbol} onChange={(v) => setState({ ...state, travelPerVisit: v })} />
          <NumberField label="Consumables / parts per visit" value={state.consumablesPerVisit} prefix={region.symbol} onChange={(v) => setState({ ...state, consumablesPerVisit: v })} />
          <NumberField label="Overhead per visit" value={state.overheadPerVisit} prefix={region.symbol} onChange={(v) => setState({ ...state, overheadPerVisit: v })} />
          <NumberField label="Expected callback rate" value={state.expectedCallbackRatePct} suffix="%" onChange={(v) => setState({ ...state, expectedCallbackRatePct: v })} />
          <NumberField label="Avg cost per callback" value={state.avgCallbackCost} prefix={region.symbol} onChange={(v) => setState({ ...state, avgCallbackCost: v })} />
          <NumberField label="Target gross margin" value={state.targetMarginPct} suffix="%" max={90} onChange={(v) => setState({ ...state, targetMarginPct: v })} />
        </div>
      }
      results={
        <div className="space-y-5">
          <div className="grid gap-3 sm:grid-cols-2">
            <MetricBox label="Recommended annual price" value={fmt(annualPrice)} note={`${fmt(monthlyPrice)}/month equivalent`} emphasize />
            <MetricBox label="Annual break-even cost" value={fmt(annualCost)} note={`Includes ${fmt(annualCallbackReserve)} callback reserve`} />
            <MetricBox label="Expected annual profit" value={fmt(annualProfit)} note={`${state.targetMarginPct}% target margin`} tone="positive" />
            <MetricBox label={`Total ${state.contractYears}-year value`} value={fmt(contractPrice)} note={`${visitsTotal} total scheduled visits`} />
          </div>

          <StackedCostBar
            totalLabel="Annual plan cost breakdown"
            formatValue={fmt}
            segments={[
              { label: 'Labor', value: annualLabor, color: '#0f172a' },
              { label: 'Parts/consumables', value: annualParts, color: '#64748b' },
              { label: 'Travel', value: annualTravel, color: '#2563eb' },
              { label: 'Overhead', value: annualOverhead, color: '#0284c7' },
              { label: 'Callback reserve', value: annualCallbackReserve, color: '#d97706' },
            ]}
          />
        </div>
      }
    />
  );
}
