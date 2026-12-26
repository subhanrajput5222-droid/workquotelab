import { useEffect, useState } from 'react';
import { CalculatorFrame, MetricBox, NumberField } from '../CalculatorFrame';
import { ComparisonBars, StackedCostBar } from '../Charts';
import { getCalculatorById } from '../../data/catalog';
import {
  clampNonNegative,
  convertDistance,
  convertRatePerDistance,
  formatCurrency,
  formatPercent,
} from '../../lib/regions';
import { downloadCsv, downloadPdfReport, downloadXlsx } from '../../lib/export';
import { usePreferences } from '../../lib/theme-currency';
import type { DistanceUnit } from '../../lib/types';

/* -------------------------------------------------------------------------- */
/* 1. True Service Call Cost Calculator                                       */
/* -------------------------------------------------------------------------- */
export function TrueServiceCallCostCalculator() {
  const { currency, region } = usePreferences();
  const meta = getCalculatorById('true-service-call-cost')!;
  const [unit, setUnit] = useState<DistanceUnit>(region.defaultDistanceUnit);
  const [state, setState] = useState({
    technicians: 1,
    laborHours: 2.0,
    hourlyWage: 34,
    payrollBurdenPct: 24,
    travelHours: 0.75,
    roundTripDistance: 24,
    vehicleCostPerUnit: region.defaultMileageRate,
    parkingTolls: 8,
    materialsCost: 48,
    consumablesCost: 12,
    equipmentCost: 18,
    overheadRatePerHour: 32,
    targetMarginPct: 25,
    taxRatePct: region.defaultTaxRate,
  });

  useEffect(() => {
    setUnit(region.defaultDistanceUnit);
    setState((prev) => ({
      ...prev,
      vehicleCostPerUnit: region.defaultMileageRate,
      taxRatePct: region.defaultTaxRate,
    }));
  }, [region.defaultDistanceUnit, region.defaultMileageRate, region.defaultTaxRate]);

  const handleUnitToggle = (next: DistanceUnit) => {
    if (next === unit) return;
    setState((prev) => ({
      ...prev,
      roundTripDistance: Number(convertDistance(prev.roundTripDistance, unit, next).toFixed(1)),
      vehicleCostPerUnit: Number(convertRatePerDistance(prev.vehicleCostPerUnit, unit, next).toFixed(3)),
    }));
    setUnit(next);
  };

  const errors: string[] = [];
  if (state.technicians < 1) errors.push('Number of technicians must be at least 1.');
  if (state.targetMarginPct >= 95) errors.push('Target net margin must be below 95% to compute a valid selling price.');
  if (state.payrollBurdenPct < 0 || state.taxRatePct < 0) errors.push('Percentages cannot be negative.');

  const techCount = Math.max(1, clampNonNegative(state.technicians));
  const totalSiteHours = techCount * clampNonNegative(state.laborHours);
  const totalTravelHours = techCount * clampNonNegative(state.travelHours);
  const loadedWage = clampNonNegative(state.hourlyWage) * (1 + clampNonNegative(state.payrollBurdenPct) / 100);
  const onSiteLabor = totalSiteHours * loadedWage;
  const travelLabor = totalTravelHours * loadedWage;
  const vehicleCost = clampNonNegative(state.roundTripDistance) * clampNonNegative(state.vehicleCostPerUnit) + clampNonNegative(state.parkingTolls);
  const materialsTotal = clampNonNegative(state.materialsCost) + clampNonNegative(state.consumablesCost);
  const equipmentTotal = clampNonNegative(state.equipmentCost);
  const overheadTotal = (totalSiteHours + totalTravelHours) * clampNonNegative(state.overheadRatePerHour);

  const breakEvenTotal = onSiteLabor + travelLabor + vehicleCost + materialsTotal + equipmentTotal + overheadTotal;
  const marginDecimal = Math.min(0.94, Math.max(0, state.targetMarginPct / 100));
  const priceBeforeTax = marginDecimal < 1 ? breakEvenTotal / (1 - marginDecimal) : breakEvenTotal;
  const targetProfit = priceBeforeTax - breakEvenTotal;
  const taxAmount = priceBeforeTax * (clampNonNegative(state.taxRatePct) / 100);
  const finalInvoice = priceBeforeTax + taxAmount;
  const effectiveHourlyRevenue = totalSiteHours > 0 ? priceBeforeTax / totalSiteHours : 0;

  const fmt = (v: number) => formatCurrency(v, currency);

  const loadExample = () => {
    setState({
      technicians: 2,
      laborHours: 3.5,
      hourlyWage: 36,
      payrollBurdenPct: 26,
      travelHours: 1.0,
      roundTripDistance: unit === 'mi' ? 38 : 61,
      vehicleCostPerUnit: unit === 'mi' ? 0.92 : 0.57,
      parkingTolls: 15,
      materialsCost: 145,
      consumablesCost: 22,
      equipmentCost: 35,
      overheadRatePerHour: 34,
      targetMarginPct: 28,
      taxRatePct: region.defaultTaxRate,
    });
  };

  const reset = () => {
    setUnit(region.defaultDistanceUnit);
    setState({
      technicians: 1,
      laborHours: 2.0,
      hourlyWage: 34,
      payrollBurdenPct: 24,
      travelHours: 0.75,
      roundTripDistance: region.defaultDistanceUnit === 'mi' ? 24 : 39,
      vehicleCostPerUnit: region.defaultMileageRate,
      parkingTolls: 8,
      materialsCost: 48,
      consumablesCost: 12,
      equipmentCost: 18,
      overheadRatePerHour: 32,
      targetMarginPct: 25,
      taxRatePct: region.defaultTaxRate,
    });
  };

  const copySummary = () =>
    [
      `True Service Call Cost Summary (${currency})`,
      `Break-even total cost: ${fmt(breakEvenTotal)}`,
      `On-site labor (${totalSiteHours.toFixed(1)}h): ${fmt(onSiteLabor)}`,
      `Travel labor (${totalTravelHours.toFixed(1)}h): ${fmt(travelLabor)}`,
      `Vehicle & tolls (${state.roundTripDistance} ${unit}): ${fmt(vehicleCost)}`,
      `Materials & consumables: ${fmt(materialsTotal)}`,
      `Equipment & overhead: ${fmt(equipmentTotal + overheadTotal)}`,
      `Recommended price (before tax, ${state.targetMarginPct}% margin): ${fmt(priceBeforeTax)}`,
      `Target profit: ${fmt(targetProfit)}`,
      `Total with ${state.taxRatePct}% ${region.defaultTaxName}: ${fmt(finalInvoice)}`,
    ].join('\n');

  const handlePdf = () =>
    downloadPdfReport(
      'true-service-call-cost-report',
      'True Service Call Cost Report',
      `Currency: ${currency} · ${techCount} technician(s) · ${state.roundTripDistance} ${unit} round trip`,
      [
        {
          title: 'Cost Breakdown',
          rows: [
            { label: 'On-site loaded labor', value: fmt(onSiteLabor), note: `${totalSiteHours.toFixed(2)} tech-hrs × ${fmt(loadedWage)}/hr` },
            { label: 'Travel time loaded labor', value: fmt(travelLabor), note: `${totalTravelHours.toFixed(2)} tech-hrs × ${fmt(loadedWage)}/hr` },
            { label: 'Vehicle operating cost + parking/tolls', value: fmt(vehicleCost) },
            { label: 'Materials & consumables', value: fmt(materialsTotal) },
            { label: 'Equipment wear & allocation', value: fmt(equipmentTotal) },
            { label: 'Business overhead allocation', value: fmt(overheadTotal) },
            { label: 'Break-even job cost', value: fmt(breakEvenTotal) },
          ],
        },
        {
          title: 'Pricing Recommendation',
          rows: [
            { label: `Target profit (${state.targetMarginPct}% net margin)`, value: fmt(targetProfit) },
            { label: 'Recommended price before tax', value: fmt(priceBeforeTax) },
            { label: `${region.defaultTaxName} (${state.taxRatePct}%)`, value: fmt(taxAmount) },
            { label: 'Estimated customer total', value: fmt(finalInvoice) },
            { label: 'Revenue per on-site tech-hour', value: fmt(effectiveHourlyRevenue) },
          ],
        },
      ]
    );

  const handleCsv = () =>
    downloadCsv(
      'true-service-call-cost',
      ['Category', 'Amount', 'Currency', 'Note'],
      [
        ['On-site labor', onSiteLabor.toFixed(2), currency, `${totalSiteHours.toFixed(2)} tech-hrs`],
        ['Travel labor', travelLabor.toFixed(2), currency, `${totalTravelHours.toFixed(2)} tech-hrs`],
        ['Vehicle & tolls', vehicleCost.toFixed(2), currency, `${state.roundTripDistance} ${unit}`],
        ['Materials & consumables', materialsTotal.toFixed(2), currency, 'Direct parts'],
        ['Equipment allocation', equipmentTotal.toFixed(2), currency, 'Tools / specialty gear'],
        ['Overhead allocation', overheadTotal.toFixed(2), currency, 'Fixed business overhead'],
        ['Break-even total', breakEvenTotal.toFixed(2), currency, 'Zero-profit floor'],
        ['Target profit', targetProfit.toFixed(2), currency, `${state.targetMarginPct}% margin`],
        ['Price before tax', priceBeforeTax.toFixed(2), currency, 'Recommended quote'],
        ['Tax', taxAmount.toFixed(2), currency, `${state.taxRatePct}%`],
        ['Total with tax', finalInvoice.toFixed(2), currency, 'Customer invoice'],
      ]
    );

  return (
    <CalculatorFrame
      meta={meta}
      validationErrors={errors}
      onLoadExample={loadExample}
      onReset={reset}
      onCopySummary={copySummary}
      onDownloadPdf={handlePdf}
      onDownloadCsv={handleCsv}
      formulaItems={[
        { label: 'Loaded Hourly Wage', formula: 'Hourly Wage × (1 + Payroll Burden %)' },
        { label: 'Break-Even Service Cost', formula: 'On-Site Labor + Travel Labor + Vehicle & Tolls + Materials + Consumables + Equipment + Overhead' },
        { label: 'Price Before Tax (Margin-Based)', formula: 'Break-Even Cost ÷ (1 − Target Margin %)' },
      ]}
      assumptions={[
        'Overhead is allocated across all active labor hours (on-site plus travel) for every technician dispatched.',
        'Default vehicle rate starts with your region’s 2026 official mileage benchmark, which you should override if your van costs more.',
        'Payroll burden covers employer payroll taxes, workers’ compensation, paid leave, and benefits.',
      ]}
      inputs={
        <div className="space-y-5">
          <div className="flex items-center justify-between gap-2">
            <h2 className="text-base font-semibold text-slate-900 dark:text-white">Crew &amp; Labor</h2>
            <div className="inline-flex rounded-md border border-slate-200 dark:border-slate-700 p-0.5 text-xs">
              {(['mi', 'km'] as DistanceUnit[]).map((u) => (
                <button
                  key={u}
                  type="button"
                  onClick={() => handleUnitToggle(u)}
                  className={`rounded px-2.5 py-1 font-medium cursor-pointer ${unit === u ? 'bg-[#0f172a] dark:bg-blue-600 text-white' : 'text-slate-600 dark:text-slate-300'}`}
                >
                  {u === 'mi' ? 'Miles' : 'Kilometres'}
                </button>
              ))}
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <NumberField label="Technicians dispatched" value={state.technicians} min={1} step={1} onChange={(v) => setState({ ...state, technicians: v })} />
            <NumberField label="On-site hours (per tech)" value={state.laborHours} suffix="hrs" onChange={(v) => setState({ ...state, laborHours: v })} />
            <NumberField label="Base hourly wage" value={state.hourlyWage} prefix={region.symbol} onChange={(v) => setState({ ...state, hourlyWage: v })} />
            <NumberField label="Payroll burden" value={state.payrollBurdenPct} suffix="%" hint="Taxes, insurance, leave" onChange={(v) => setState({ ...state, payrollBurdenPct: v })} />
          </div>

          <div className="border-t border-slate-200 dark:border-slate-800 pt-4">
            <h2 className="text-base font-semibold text-slate-900 dark:text-white mb-4">Travel &amp; Vehicle</h2>
            <div className="grid gap-4 sm:grid-cols-2">
              <NumberField label="Round-trip travel hours (per tech)" value={state.travelHours} suffix="hrs" onChange={(v) => setState({ ...state, travelHours: v })} />
              <NumberField label={`Round-trip distance (${unit})`} value={state.roundTripDistance} suffix={unit} onChange={(v) => setState({ ...state, roundTripDistance: v })} />
              <NumberField label={`Vehicle cost per ${unit}`} value={state.vehicleCostPerUnit} prefix={region.symbol} hint={`${region.agencyName} benchmark: ${fmt(region.defaultMileageRate)}/${region.defaultDistanceUnit}`} onChange={(v) => setState({ ...state, vehicleCostPerUnit: v })} />
              <NumberField label="Parking & tolls" value={state.parkingTolls} prefix={region.symbol} onChange={(v) => setState({ ...state, parkingTolls: v })} />
            </div>
          </div>

          <div className="border-t border-slate-200 dark:border-slate-800 pt-4">
            <h2 className="text-base font-semibold text-slate-900 dark:text-white mb-4">Materials, Equipment &amp; Overhead</h2>
            <div className="grid gap-4 sm:grid-cols-2">
              <NumberField label="Direct materials / parts" value={state.materialsCost} prefix={region.symbol} onChange={(v) => setState({ ...state, materialsCost: v })} />
              <NumberField label="Consumables / shop supplies" value={state.consumablesCost} prefix={region.symbol} onChange={(v) => setState({ ...state, consumablesCost: v })} />
              <NumberField label="Equipment / tool wear" value={state.equipmentCost} prefix={region.symbol} onChange={(v) => setState({ ...state, equipmentCost: v })} />
              <NumberField label="Overhead per tech-hour" value={state.overheadRatePerHour} prefix={region.symbol} hint="Rent, software, admin, insurance" onChange={(v) => setState({ ...state, overheadRatePerHour: v })} />
            </div>
          </div>

          <div className="border-t border-slate-200 dark:border-slate-800 pt-4">
            <h2 className="text-base font-semibold text-slate-900 dark:text-white mb-4">Target Profit &amp; Tax</h2>
            <div className="grid gap-4 sm:grid-cols-2">
              <NumberField label="Target profit margin" value={state.targetMarginPct} suffix="%" max={94} onChange={(v) => setState({ ...state, targetMarginPct: v })} />
              <NumberField label={`${region.defaultTaxName} rate`} value={state.taxRatePct} suffix="%" onChange={(v) => setState({ ...state, taxRatePct: v })} />
            </div>
          </div>
        </div>
      }
      results={
        <div className="space-y-5">
          <div className="grid gap-3 sm:grid-cols-2">
            <MetricBox label="Break-even job cost" value={fmt(breakEvenTotal)} note="Minimum to cover all costs" />
            <MetricBox label="Recommended price (ex-tax)" value={fmt(priceBeforeTax)} note={`${state.targetMarginPct}% net margin target`} emphasize />
            <MetricBox label="Target profit on call" value={fmt(targetProfit)} note={`Effective ${fmt(effectiveHourlyRevenue)}/job-hr`} tone="positive" />
            <MetricBox label={`Total with ${state.taxRatePct}% tax`} value={fmt(finalInvoice)} note={`${fmt(taxAmount)} tax collected`} />
          </div>

          <StackedCostBar
            totalLabel="Total cost composition"
            formatValue={fmt}
            segments={[
              { label: 'On-site labor', value: onSiteLabor, color: '#0f172a' },
              { label: 'Travel labor', value: travelLabor, color: '#1d4ed8' },
              { label: 'Vehicle & tolls', value: vehicleCost, color: '#3b82f6' },
              { label: 'Materials', value: materialsTotal, color: '#64748b' },
              { label: 'Equipment', value: equipmentTotal, color: '#94a3b8' },
              { label: 'Overhead', value: overheadTotal, color: '#0284c7' },
            ]}
          />

          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-slate-200 dark:border-slate-800 text-left text-xs text-slate-500 dark:text-slate-400">
                  <th className="py-2 font-medium">Cost component</th>
                  <th className="py-2 text-right font-medium">Amount</th>
                  <th className="py-2 text-right font-medium">Share</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800/70">
                {[
                  ['Loaded on-site labor', onSiteLabor],
                  ['Loaded travel labor', travelLabor],
                  [`Vehicle (${state.roundTripDistance} ${unit}) & tolls`, vehicleCost],
                  ['Materials & consumables', materialsTotal],
                  ['Equipment allocation', equipmentTotal],
                  ['Business overhead', overheadTotal],
                ].map(([label, val]) => {
                  const num = val as number;
                  const share = breakEvenTotal > 0 ? (num / breakEvenTotal) * 100 : 0;
                  return (
                    <tr key={label as string}>
                      <td className="py-2 text-slate-700 dark:text-slate-300">{label}</td>
                      <td className="py-2 text-right font-mono tabular-nums text-slate-900 dark:text-slate-100">{fmt(num)}</td>
                      <td className="py-2 text-right font-mono tabular-nums text-slate-500 dark:text-slate-400">{formatPercent(share, 1)}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      }
    />
  );
}

/* -------------------------------------------------------------------------- */
/* 2. Minimum Service Price Calculator                                        */
/* -------------------------------------------------------------------------- */
export function MinimumServicePriceCalculator() {
  const { currency, region } = usePreferences();
  const meta = getCalculatorById('minimum-service-price')!;
  const [state, setState] = useState({
    directCost: 260,
    allocatedOverhead: 95,
    mode: 'margin' as 'margin' | 'markup',
    targetPct: 30,
    discountPct: 10,
    taxRatePct: region.defaultTaxRate,
  });

  useEffect(() => {
    setState((prev) => ({ ...prev, taxRatePct: region.defaultTaxRate }));
  }, [region.defaultTaxRate]);

  const errors: string[] = [];
  if (state.mode === 'margin' && state.targetPct >= 95) {
    errors.push('Gross margin must be less than 95%.');
  }
  if (state.discountPct >= 100) {
    errors.push('Discount percentage must be below 100%.');
  }

  const totalCost = clampNonNegative(state.directCost) + clampNonNegative(state.allocatedOverhead);
  const priceBeforeDiscount =
    state.mode === 'margin'
      ? totalCost / (1 - Math.min(0.94, Math.max(0, state.targetPct / 100)))
      : totalCost * (1 + clampNonNegative(state.targetPct) / 100);

  const profitBeforeDiscount = priceBeforeDiscount - totalCost;
  const equivalentMarginPct = priceBeforeDiscount > 0 ? (profitBeforeDiscount / priceBeforeDiscount) * 100 : 0;
  const equivalentMarkupPct = totalCost > 0 ? (profitBeforeDiscount / totalCost) * 100 : 0;

  const discountAmount = priceBeforeDiscount * (Math.min(99, clampNonNegative(state.discountPct)) / 100);
  const discountedPrice = priceBeforeDiscount - discountAmount;
  const profitAfterDiscount = discountedPrice - totalCost;
  const marginAfterDiscountPct = discountedPrice > 0 ? (profitAfterDiscount / discountedPrice) * 100 : 0;
  const taxAmount = discountedPrice * (clampNonNegative(state.taxRatePct) / 100);

  const comparisonMargins = [15, 20, 25, 30, 35, 40, 50];
  const fmt = (v: number) => formatCurrency(v, currency);

  const copySummary = () =>
    [
      `Minimum Service Price Summary (${currency})`,
      `Total job cost (floor): ${fmt(totalCost)}`,
      `Standard quote price (ex-tax): ${fmt(priceBeforeDiscount)}`,
      `Gross margin: ${formatPercent(equivalentMarginPct)} | Markup: ${formatPercent(equivalentMarkupPct)}`,
      `After ${state.discountPct}% discount: ${fmt(discountedPrice)}`,
      `Profit after discount: ${fmt(profitAfterDiscount)} (${formatPercent(marginAfterDiscountPct)} margin)`,
    ].join('\n');

  const handlePdf = () =>
    downloadPdfReport(
      'minimum-service-price-report',
      'Minimum Service Price Analysis',
      `Mode: ${state.mode === 'margin' ? 'Target Gross Margin' : 'Target Markup'} (${state.targetPct}%)`,
      [
        {
          title: 'Price Floor & Margin Summary',
          rows: [
            { label: 'Direct job cost', value: fmt(state.directCost) },
            { label: 'Allocated overhead', value: fmt(state.allocatedOverhead) },
            { label: 'Zero-profit price floor', value: fmt(totalCost) },
            { label: 'Target price before discount', value: fmt(priceBeforeDiscount) },
            { label: 'Gross margin / Markup equivalent', value: `${formatPercent(equivalentMarginPct)} / ${formatPercent(equivalentMarkupPct)}` },
            { label: `Price after ${state.discountPct}% discount`, value: fmt(discountedPrice) },
            { label: 'Net profit after discount', value: fmt(profitAfterDiscount) },
            { label: `Total with ${state.taxRatePct}% ${region.defaultTaxName}`, value: fmt(discountedPrice + taxAmount) },
          ],
        },
        {
          title: 'Target Margin Comparison',
          rows: comparisonMargins.map((m) => {
            const p = totalCost / (1 - m / 100);
            return {
              label: `${m}% gross margin`,
              value: fmt(p),
              note: `Requires ${((m / (100 - m)) * 100).toFixed(1)}% markup · Profit ${fmt(p - totalCost)}`,
            };
          }),
        },
      ]
    );

  return (
    <CalculatorFrame
      meta={meta}
      validationErrors={errors}
      onLoadExample={() => setState({ directCost: 410, allocatedOverhead: 140, mode: 'margin', targetPct: 35, discountPct: 12, taxRatePct: region.defaultTaxRate })}
      onReset={() => setState({ directCost: 260, allocatedOverhead: 95, mode: 'margin', targetPct: 30, discountPct: 10, taxRatePct: region.defaultTaxRate })}
      onCopySummary={copySummary}
      onDownloadPdf={handlePdf}
      onDownloadCsv={() =>
        downloadCsv(
          'margin-comparison-table',
          ['Target Margin %', 'Required Markup %', 'Price Ex-Tax', 'Profit'],
          comparisonMargins.map((m) => {
            const p = totalCost / (1 - m / 100);
            return [m, ((m / (100 - m)) * 100).toFixed(1), p.toFixed(2), (p - totalCost).toFixed(2)];
          })
        )
      }
      formulaItems={[
        { label: 'Margin-Based Price', formula: 'Total Cost ÷ (1 − Gross Margin %)' },
        { label: 'Markup-Based Price', formula: 'Total Cost × (1 + Markup %)' },
        { label: 'Markup to Margin Conversion', formula: 'Gross Margin = Markup ÷ (1 + Markup)' },
      ]}
      assumptions={[
        'Gross margin is measured against final selling price before sales tax, VAT, or GST.',
        'Discounts come straight out of profit—your cost to deliver the service does not drop.',
      ]}
      inputs={
        <div className="space-y-5">
          <div className="grid gap-4 sm:grid-cols-2">
            <NumberField label="Direct job cost" value={state.directCost} prefix={region.symbol} hint="Labor, travel, materials" onChange={(v) => setState({ ...state, directCost: v })} />
            <NumberField label="Allocated overhead" value={state.allocatedOverhead} prefix={region.symbol} hint="Fixed business share" onChange={(v) => setState({ ...state, allocatedOverhead: v })} />
          </div>

          <div>
            <span className="calc-label">Pricing method</span>
            <div className="inline-flex w-full rounded-lg border border-slate-200 dark:border-slate-700 p-1 bg-slate-50 dark:bg-slate-900">
              <button
                type="button"
                onClick={() => setState({ ...state, mode: 'margin' })}
                className={`flex-1 rounded-md py-2 text-xs font-medium cursor-pointer transition-colors ${state.mode === 'margin' ? 'bg-white dark:bg-slate-800 text-slate-900 dark:text-white shadow-sm' : 'text-slate-600 dark:text-slate-400'}`}
              >
                Target Gross Margin
              </button>
              <button
                type="button"
                onClick={() => setState({ ...state, mode: 'markup' })}
                className={`flex-1 rounded-md py-2 text-xs font-medium cursor-pointer transition-colors ${state.mode === 'markup' ? 'bg-white dark:bg-slate-800 text-slate-900 dark:text-white shadow-sm' : 'text-slate-600 dark:text-slate-400'}`}
              >
                Target Markup
              </button>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-3">
            <NumberField
              label={state.mode === 'margin' ? 'Target margin' : 'Target markup'}
              value={state.targetPct}
              suffix="%"
              max={state.mode === 'margin' ? 94 : 500}
              onChange={(v) => setState({ ...state, targetPct: v })}
            />
            <NumberField label="Test discount" value={state.discountPct} suffix="%" max={99} onChange={(v) => setState({ ...state, discountPct: v })} />
            <NumberField label={`${region.defaultTaxName} rate`} value={state.taxRatePct} suffix="%" onChange={(v) => setState({ ...state, taxRatePct: v })} />
          </div>
        </div>
      }
      results={
        <div className="space-y-5">
          <div className="grid gap-3 sm:grid-cols-2">
            <MetricBox label="Break-even price floor" value={fmt(totalCost)} note="Below this, you lose money" />
            <MetricBox label="Target quote price" value={fmt(priceBeforeDiscount)} note={`${formatPercent(equivalentMarginPct)} margin · ${formatPercent(equivalentMarkupPct)} markup`} emphasize />
            <MetricBox
              label={`After ${state.discountPct}% discount`}
              value={fmt(discountedPrice)}
              note={`Discount given: ${fmt(discountAmount)}`}
            />
            <MetricBox
              label="Profit after discount"
              value={fmt(profitAfterDiscount)}
              note={`Remaining margin: ${formatPercent(marginAfterDiscountPct)}`}
              tone={profitAfterDiscount < 0 ? 'negative' : marginAfterDiscountPct < 15 ? 'warning' : 'positive'}
            />
          </div>

          <ComparisonBars
            formatValue={fmt}
            items={[
              { label: 'Total cost floor', value: totalCost, tone: 'muted' },
              { label: 'Quote before discount', value: priceBeforeDiscount, tone: 'navy' },
              { label: `Quote after ${state.discountPct}% discount`, value: discountedPrice, tone: profitAfterDiscount < 0 ? 'red' : 'blue' },
              { label: 'Profit after discount', value: profitAfterDiscount, tone: profitAfterDiscount < 0 ? 'red' : 'green' },
            ]}
          />

          <div className="overflow-x-auto">
            <table className="w-full text-xs">
              <thead>
                <tr className="border-b border-slate-200 dark:border-slate-800 text-left text-slate-500 dark:text-slate-400">
                  <th className="py-2 font-medium">Gross Margin</th>
                  <th className="py-2 text-right font-medium">Markup Equiv.</th>
                  <th className="py-2 text-right font-medium">Price Ex-Tax</th>
                  <th className="py-2 text-right font-medium">Profit</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800/70">
                {comparisonMargins.map((m) => {
                  const p = totalCost / (1 - m / 100);
                  const mk = (m / (100 - m)) * 100;
                  return (
                    <tr key={m}>
                      <td className="py-2 font-medium text-slate-800 dark:text-slate-200 tabular-nums">{m}%</td>
                      <td className="py-2 text-right font-mono tabular-nums text-slate-500 dark:text-slate-400">{mk.toFixed(1)}%</td>
                      <td className="py-2 text-right font-mono tabular-nums text-slate-900 dark:text-slate-100">{fmt(p)}</td>
                      <td className="py-2 text-right font-mono tabular-nums text-emerald-700 dark:text-emerald-400">{fmt(p - totalCost)}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      }
    />
  );
}

/* -------------------------------------------------------------------------- */
/* 3. Business Travel Cost Calculator                                         */
/* -------------------------------------------------------------------------- */
export function TravelCostCalculator() {
  const { currency, region } = usePreferences();
  const meta = getCalculatorById('travel-cost')!;
  const [unit, setUnit] = useState<DistanceUnit>(region.defaultDistanceUnit);
  const [state, setState] = useState({
    oneWayDistance: unit === 'mi' ? 18 : 29,
    visits: 1,
    fuelPricePerUnitVol: unit === 'mi' ? 3.55 : 1.65,
    efficiency: unit === 'mi' ? 18 : 13.0, // mpg or L/100km
    depreciationPerDist: unit === 'mi' ? 0.24 : 0.15,
    maintenancePerDist: unit === 'mi' ? 0.16 : 0.1,
    parkingPerVisit: 6,
    tollsPerVisit: 4,
    travelMinutesEachWay: 25,
    driverHourlyCost: 38,
    useOfficialBenchmark: false,
  });

  useEffect(() => {
    setUnit((prevUnit) => {
      if (prevUnit === region.defaultDistanceUnit) return prevUnit;
      setState((prev) => ({
        ...prev,
        oneWayDistance: Number(convertDistance(prev.oneWayDistance, prevUnit, region.defaultDistanceUnit).toFixed(1)),
        depreciationPerDist: Number(convertRatePerDistance(prev.depreciationPerDist, prevUnit, region.defaultDistanceUnit).toFixed(3)),
        maintenancePerDist: Number(convertRatePerDistance(prev.maintenancePerDist, prevUnit, region.defaultDistanceUnit).toFixed(3)),
        efficiency: Number((235.215 / Math.max(prev.efficiency, 1)).toFixed(1)),
        fuelPricePerUnitVol: region.defaultDistanceUnit === 'km'
          ? Number((prev.fuelPricePerUnitVol / 3.785).toFixed(2))
          : Number((prev.fuelPricePerUnitVol * 3.785).toFixed(2)),
      }));
      return region.defaultDistanceUnit;
    });
  }, [region.defaultDistanceUnit]);

  const handleUnitToggle = (next: DistanceUnit) => {
    if (next === unit) return;
    setState((prev) => ({
      ...prev,
      oneWayDistance: Number(convertDistance(prev.oneWayDistance, unit, next).toFixed(1)),
      depreciationPerDist: Number(convertRatePerDistance(prev.depreciationPerDist, unit, next).toFixed(3)),
      maintenancePerDist: Number(convertRatePerDistance(prev.maintenancePerDist, unit, next).toFixed(3)),
      efficiency: Number((235.215 / Math.max(prev.efficiency, 1)).toFixed(1)),
      fuelPricePerUnitVol: next === 'km' ? Number((prev.fuelPricePerUnitVol / 3.785).toFixed(2)) : Number((prev.fuelPricePerUnitVol * 3.785).toFixed(2)),
    }));
    setUnit(next);
  };

  const errors: string[] = [];
  if (state.visits < 1) errors.push('Number of round-trip visits must be at least 1.');
  if (!state.useOfficialBenchmark && state.efficiency <= 0) {
    errors.push(unit === 'mi' ? 'Fuel economy (MPG) must be greater than 0.' : 'Fuel economy (L/100km) must be greater than 0.');
  }

  const visits = Math.max(1, Math.round(clampNonNegative(state.visits)));
  const totalDistance = clampNonNegative(state.oneWayDistance) * 2 * visits;
  const officialRateInUnit = convertRatePerDistance(region.defaultMileageRate, region.defaultDistanceUnit, unit);

  const fuelPerDist =
    unit === 'mi'
      ? clampNonNegative(state.fuelPricePerUnitVol) / Math.max(0.1, clampNonNegative(state.efficiency))
      : (clampNonNegative(state.efficiency) / 100) * clampNonNegative(state.fuelPricePerUnitVol);

  const customPerDist = fuelPerDist + clampNonNegative(state.depreciationPerDist) + clampNonNegative(state.maintenancePerDist);
  const fuelTotal = totalDistance * fuelPerDist;
  const depreciationTotal = totalDistance * clampNonNegative(state.depreciationPerDist);
  const maintenanceTotal = totalDistance * clampNonNegative(state.maintenancePerDist);
  const vehicleRunTotal = state.useOfficialBenchmark ? totalDistance * officialRateInUnit : fuelTotal + depreciationTotal + maintenanceTotal;
  const parkingTollsTotal = (clampNonNegative(state.parkingPerVisit) + clampNonNegative(state.tollsPerVisit)) * visits;
  const totalTravelHours = (clampNonNegative(state.travelMinutesEachWay) * 2 * visits) / 60;
  const driveTimeLabor = totalTravelHours * clampNonNegative(state.driverHourlyCost);
  const grandTotal = vehicleRunTotal + parkingTollsTotal + driveTimeLabor;
  const costPerVisit = grandTotal / visits;
  const allInPerDist = totalDistance > 0 ? grandTotal / totalDistance : 0;

  const fmt = (v: number) => formatCurrency(v, currency);

  return (
    <CalculatorFrame
      meta={meta}
      validationErrors={errors}
      onLoadExample={() =>
        setState({
          oneWayDistance: unit === 'mi' ? 28 : 45,
          visits: 4,
          fuelPricePerUnitVol: unit === 'mi' ? 3.8 : 1.78,
          efficiency: unit === 'mi' ? 16 : 14.5,
          depreciationPerDist: unit === 'mi' ? 0.28 : 0.17,
          maintenancePerDist: unit === 'mi' ? 0.18 : 0.11,
          parkingPerVisit: 12,
          tollsPerVisit: 6.5,
          travelMinutesEachWay: 35,
          driverHourlyCost: 42,
          useOfficialBenchmark: false,
        })
      }
      onReset={() =>
        setState({
          oneWayDistance: unit === 'mi' ? 18 : 29,
          visits: 1,
          fuelPricePerUnitVol: unit === 'mi' ? 3.55 : 1.65,
          efficiency: unit === 'mi' ? 18 : 13.0,
          depreciationPerDist: unit === 'mi' ? 0.24 : 0.15,
          maintenancePerDist: unit === 'mi' ? 0.16 : 0.1,
          parkingPerVisit: 6,
          tollsPerVisit: 4,
          travelMinutesEachWay: 25,
          driverHourlyCost: 38,
          useOfficialBenchmark: false,
        })
      }
      onCopySummary={() =>
        [
          `Business Travel Cost (${currency})`,
          `Total distance: ${totalDistance.toFixed(1)} ${unit} across ${visits} visit(s)`,
          `Vehicle operating cost: ${fmt(vehicleRunTotal)}`,
          `Parking & tolls: ${fmt(parkingTollsTotal)}`,
          `Drive-time labor (${totalTravelHours.toFixed(2)} hrs): ${fmt(driveTimeLabor)}`,
          `Total travel cost: ${fmt(grandTotal)} (${fmt(costPerVisit)}/visit)`,
        ].join('\n')
      }
      onDownloadPdf={() =>
        downloadPdfReport(
          'business-travel-cost-report',
          'Business Travel Cost Report',
          `${visits} round trip(s) · ${totalDistance.toFixed(1)} ${unit} total distance (${currency})`,
          [
            {
              title: 'Travel Expense Breakdown',
              rows: [
                {
                  label: state.useOfficialBenchmark ? `${region.agencyName} benchmark vehicle cost` : 'Custom fuel + wear + depreciation',
                  value: fmt(vehicleRunTotal),
                  note: state.useOfficialBenchmark
                    ? `${totalDistance.toFixed(1)} ${unit} × ${fmt(officialRateInUnit)}/${unit}`
                    : `Fuel ${fmt(fuelTotal)} · Depreciation ${fmt(depreciationTotal)} · Maintenance ${fmt(maintenanceTotal)}`,
                },
                { label: 'Parking & tolls', value: fmt(parkingTollsTotal) },
                { label: 'Driver time labor cost', value: fmt(driveTimeLabor), note: `${totalTravelHours.toFixed(2)} hrs × ${fmt(state.driverHourlyCost)}/hr` },
                { label: 'Total travel cost', value: fmt(grandTotal) },
                { label: 'Average cost per visit', value: fmt(costPerVisit) },
                { label: `All-in cost per ${unit}`, value: fmt(allInPerDist) },
              ],
            },
          ]
        )
      }
      onDownloadCsv={() =>
        downloadCsv(
          'business-travel-cost',
          ['Category', 'Amount', 'Currency'],
          [
            ['Vehicle running cost', vehicleRunTotal.toFixed(2), currency],
            ['Parking & tolls', parkingTollsTotal.toFixed(2), currency],
            ['Drive-time labor', driveTimeLabor.toFixed(2), currency],
            ['Total travel cost', grandTotal.toFixed(2), currency],
            ['Cost per visit', costPerVisit.toFixed(2), currency],
          ]
        )
      }
      formulaItems={[
        { label: 'Fuel Cost per Mile (US/UK)', formula: 'Fuel Price per Gallon ÷ MPG' },
        { label: 'Fuel Cost per km (Metric)', formula: '(L/100km ÷ 100) × Fuel Price per Litre' },
        { label: 'Total Travel Cost', formula: 'Vehicle Cost + Parking & Tolls + (Total Drive Hours × Loaded Driver Rate)' },
      ]}
      assumptions={[
        `Official ${region.agencyName} benchmark (${fmt(region.defaultMileageRate)}/${region.defaultDistanceUnit}, ${region.effectiveDateLabel}) is shown strictly for comparison and tax reference.`,
        'Round-trip distance multiplies one-way distance by 2 for each scheduled visit.',
        'L/100km to MPG conversion uses 235.215 ÷ value (US gallons). Verify UK imperial gallon differences if comparing UK pump figures.',
      ]}
      inputs={
        <div className="space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-base font-semibold text-slate-900 dark:text-white">Route &amp; Visits</h2>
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
            <NumberField label={`One-way distance (${unit})`} value={state.oneWayDistance} suffix={unit} onChange={(v) => setState({ ...state, oneWayDistance: v })} />
            <NumberField label="Number of round-trip visits" value={state.visits} min={1} step={1} onChange={(v) => setState({ ...state, visits: v })} />
            <NumberField label="Drive time each way" value={state.travelMinutesEachWay} suffix="min" onChange={(v) => setState({ ...state, travelMinutesEachWay: v })} />
            <NumberField label="Loaded driver hourly cost" value={state.driverHourlyCost} prefix={region.symbol} onChange={(v) => setState({ ...state, driverHourlyCost: v })} />
          </div>

          <div className="border-t border-slate-200 dark:border-slate-800 pt-4 space-y-4">
            <label className="flex items-start gap-2.5 text-sm text-slate-700 dark:text-slate-300 cursor-pointer">
              <input
                type="checkbox"
                checked={state.useOfficialBenchmark}
                onChange={(e) => setState({ ...state, useOfficialBenchmark: e.target.checked })}
                className="mt-1 h-4 w-4 rounded border-slate-300"
              />
              <span>
                Use <strong>{region.mileageRateLabel}</strong> ({fmt(officialRateInUnit)}/{unit}) instead of itemized vehicle costs
              </span>
            </label>

            {!state.useOfficialBenchmark && (
              <div className="grid gap-4 sm:grid-cols-2">
                <NumberField
                  label={unit === 'mi' ? 'Fuel price per gallon' : 'Fuel price per litre'}
                  value={state.fuelPricePerUnitVol}
                  prefix={region.symbol}
                  onChange={(v) => setState({ ...state, fuelPricePerUnitVol: v })}
                />
                <NumberField
                  label={unit === 'mi' ? 'Fuel economy (MPG)' : 'Fuel economy (L/100km)'}
                  value={state.efficiency}
                  suffix={unit === 'mi' ? 'mpg' : 'L/100'}
                  onChange={(v) => setState({ ...state, efficiency: v })}
                />
                <NumberField label={`Depreciation per ${unit}`} value={state.depreciationPerDist} prefix={region.symbol} onChange={(v) => setState({ ...state, depreciationPerDist: v })} />
                <NumberField label={`Maintenance/tyres per ${unit}`} value={state.maintenancePerDist} prefix={region.symbol} onChange={(v) => setState({ ...state, maintenancePerDist: v })} />
              </div>
            )}

            <div className="grid gap-4 sm:grid-cols-2">
              <NumberField label="Parking per visit" value={state.parkingPerVisit} prefix={region.symbol} onChange={(v) => setState({ ...state, parkingPerVisit: v })} />
              <NumberField label="Tolls per visit" value={state.tollsPerVisit} prefix={region.symbol} onChange={(v) => setState({ ...state, tollsPerVisit: v })} />
            </div>
          </div>
        </div>
      }
      results={
        <div className="space-y-5">
          <div className="grid gap-3 sm:grid-cols-2">
            <MetricBox label="Total travel cost" value={fmt(grandTotal)} note={`${totalDistance.toFixed(1)} ${unit} · ${totalTravelHours.toFixed(1)} drive hrs`} emphasize />
            <MetricBox label="Cost per visit" value={fmt(costPerVisit)} note={`All-in ${fmt(allInPerDist)}/${unit}`} />
            <MetricBox label="Vehicle running cost" value={fmt(vehicleRunTotal)} note={`${fmt(state.useOfficialBenchmark ? officialRateInUnit : customPerDist)}/${unit}`} />
            <MetricBox label="Drive-time labor" value={fmt(driveTimeLabor)} note={`Plus ${fmt(parkingTollsTotal)} parking & tolls`} />
          </div>

          <StackedCostBar
            totalLabel="Travel cost breakdown"
            formatValue={fmt}
            segments={
              state.useOfficialBenchmark
                ? [
                    { label: `${region.agencyName} mileage`, value: vehicleRunTotal, color: '#1d4ed8' },
                    { label: 'Parking & tolls', value: parkingTollsTotal, color: '#64748b' },
                    { label: 'Drive-time labor', value: driveTimeLabor, color: '#0f172a' },
                  ]
                : [
                    { label: 'Fuel', value: fuelTotal, color: '#2563eb' },
                    { label: 'Depreciation', value: depreciationTotal, color: '#64748b' },
                    { label: 'Maintenance', value: maintenanceTotal, color: '#94a3b8' },
                    { label: 'Parking & tolls', value: parkingTollsTotal, color: '#0284c7' },
                    { label: 'Drive-time labor', value: driveTimeLabor, color: '#0f172a' },
                  ]
            }
          />

          <div className="rounded-lg border border-slate-200 dark:border-slate-800 p-3.5 text-xs text-slate-600 dark:text-slate-400">
            <p className="font-semibold text-slate-800 dark:text-slate-200 mb-1">Official {region.agencyName} comparison</p>
            <p>
              Official rate alone for {totalDistance.toFixed(1)} {unit}:{' '}
              <span className="font-mono font-semibold text-slate-900 dark:text-slate-100">{fmt(totalDistance * officialRateInUnit)}</span>{' '}
              vs. your itemized vehicle cost of{' '}
              <span className="font-mono font-semibold text-slate-900 dark:text-slate-100">{fmt(totalDistance * customPerDist)}</span>{' '}
              (before parking, tolls, or paid drive time).
            </p>
          </div>
        </div>
      }
    />
  );
}

/* -------------------------------------------------------------------------- */
/* 4. Real Billable Hourly Rate Calculator                                    */
/* -------------------------------------------------------------------------- */
export function BillableHourlyRateCalculator() {
  const { currency, region } = usePreferences();
  const meta = getCalculatorById('billable-hourly-rate')!;
  const [state, setState] = useState({
    targetAnnualPay: 78000,
    payrollTaxBenefitsPct: 22,
    annualOverhead: 38000,
    targetNetProfitPct: 18,
    weeksPerYear: 52,
    vacationWeeks: 3,
    publicHolidayDays: 8,
    sickDays: 4,
    workDaysPerWeek: 5,
    hoursPerDay: 8,
    nonBillableHoursPerWeek: 12,
  });

  const errors: string[] = [];
  if (state.targetNetProfitPct >= 90) errors.push('Target net profit margin must be below 90%.');
  const activeWeeks = Math.max(1, clampNonNegative(state.weeksPerYear) - clampNonNegative(state.vacationWeeks));
  const holidayHours = (clampNonNegative(state.publicHolidayDays) + clampNonNegative(state.sickDays)) * clampNonNegative(state.hoursPerDay);
  const availableWorkHours = Math.max(0, activeWeeks * clampNonNegative(state.workDaysPerWeek) * clampNonNegative(state.hoursPerDay) - holidayHours);
  const nonBillableTotal = activeWeeks * clampNonNegative(state.nonBillableHoursPerWeek);
  const rawBillableHours = availableWorkHours - nonBillableTotal;
  if (rawBillableHours <= 0) {
    errors.push('Non-billable and leave hours exceed available work hours; reduce non-billable time or leave to calculate a valid rate.');
  }
  const billableHours = Math.max(1, rawBillableHours);
  const utilizationPct = availableWorkHours > 0 ? Math.max(0, (rawBillableHours / availableWorkHours) * 100) : 0;

  const loadedCompensation = clampNonNegative(state.targetAnnualPay) * (1 + clampNonNegative(state.payrollTaxBenefitsPct) / 100);
  const totalAnnualCost = loadedCompensation + clampNonNegative(state.annualOverhead);
  const requiredRevenue = totalAnnualCost / (1 - Math.min(0.89, Math.max(0, state.targetNetProfitPct / 100)));
  const annualProfit = requiredRevenue - totalAnnualCost;
  const breakEvenHourly = totalAnnualCost / billableHours;
  const requiredHourly = requiredRevenue / billableHours;
  const naiveRate = totalAnnualCost / Math.max(1, state.weeksPerYear * state.workDaysPerWeek * state.hoursPerDay);

  const fmt = (v: number) => formatCurrency(v, currency);

  return (
    <CalculatorFrame
      meta={meta}
      validationErrors={errors}
      onLoadExample={() =>
        setState({
          targetAnnualPay: 92000,
          payrollTaxBenefitsPct: 24,
          annualOverhead: 48000,
          targetNetProfitPct: 20,
          weeksPerYear: 52,
          vacationWeeks: 4,
          publicHolidayDays: 9,
          sickDays: 5,
          workDaysPerWeek: 5,
          hoursPerDay: 8,
          nonBillableHoursPerWeek: 14,
        })
      }
      onReset={() =>
        setState({
          targetAnnualPay: 78000,
          payrollTaxBenefitsPct: 22,
          annualOverhead: 38000,
          targetNetProfitPct: 18,
          weeksPerYear: 52,
          vacationWeeks: 3,
          publicHolidayDays: 8,
          sickDays: 4,
          workDaysPerWeek: 5,
          hoursPerDay: 8,
          nonBillableHoursPerWeek: 12,
        })
      }
      onCopySummary={() =>
        [
          `Billable Hourly Rate Plan (${currency})`,
          `Available work hours: ${availableWorkHours.toFixed(0)} hrs/yr`,
          `Billable hours: ${billableHours.toFixed(0)} hrs/yr (${utilizationPct.toFixed(1)}% utilization)`,
          `Total annual cost: ${fmt(totalAnnualCost)}`,
          `Required annual revenue: ${fmt(requiredRevenue)}`,
          `Break-even hourly rate: ${fmt(breakEvenHourly)}/hr`,
          `Required billable rate: ${fmt(requiredHourly)}/hr`,
        ].join('\n')
      }
      onDownloadPdf={() =>
        downloadPdfReport(
          'billable-hourly-rate-plan',
          'Real Billable Hourly Rate Plan',
          `Annual hours & utilization analysis (${currency})`,
          [
            {
              title: 'Annual Hours Capacity',
              rows: [
                { label: 'Active working weeks', value: `${activeWeeks.toFixed(1)} wks` },
                { label: 'Available work hours', value: `${availableWorkHours.toFixed(0)} hrs` },
                { label: 'Non-billable hours (quotes, admin, drive)', value: `${nonBillableTotal.toFixed(0)} hrs` },
                { label: 'Realistic billable hours', value: `${billableHours.toFixed(0)} hrs` },
                { label: 'Effective utilization rate', value: formatPercent(utilizationPct) },
              ],
            },
            {
              title: 'Annual Revenue & Rate Targets',
              rows: [
                { label: 'Loaded annual compensation', value: fmt(loadedCompensation) },
                { label: 'Annual business overhead', value: fmt(state.annualOverhead) },
                { label: 'Total annual cost base', value: fmt(totalAnnualCost) },
                { label: `Target annual profit (${state.targetNetProfitPct}%)`, value: fmt(annualProfit) },
                { label: 'Required annual revenue', value: fmt(requiredRevenue) },
                { label: 'Break-even billable rate', value: `${fmt(breakEvenHourly)}/hr` },
                { label: 'Required billable rate', value: `${fmt(requiredHourly)}/hr` },
              ],
            },
          ]
        )
      }
      onDownloadXlsx={() =>
        downloadXlsx('billable-hourly-rate-worksheet', [
          {
            name: 'Hourly Rate Model',
            headers: ['Metric', 'Value', 'Unit'],
            rows: [
              ['Target annual pay', state.targetAnnualPay, currency],
              ['Payroll tax & benefits %', state.payrollTaxBenefitsPct, '%'],
              ['Loaded compensation', Number(loadedCompensation.toFixed(2)), currency],
              ['Annual overhead', state.annualOverhead, currency],
              ['Available work hours', Number(availableWorkHours.toFixed(0)), 'hrs/yr'],
              ['Billable hours', Number(billableHours.toFixed(0)), 'hrs/yr'],
              ['Utilization rate', Number(utilizationPct.toFixed(1)), '%'],
              ['Break-even rate', Number(breakEvenHourly.toFixed(2)), `${currency}/hr`],
              ['Required billable rate', Number(requiredHourly.toFixed(2)), `${currency}/hr`],
              ['Required annual revenue', Number(requiredRevenue.toFixed(2)), currency],
            ],
          },
        ])
      }
      formulaItems={[
        { label: 'Realistic Billable Hours', formula: '(Active Weeks × Weekly Hours) − Holiday/Sick Hours − Annual Non-Billable Hours' },
        { label: 'Utilization Rate', formula: 'Billable Hours ÷ Available Work Hours' },
        { label: 'Required Billable Rate', formula: '[Total Annual Cost ÷ (1 − Target Profit Margin %)] ÷ Billable Hours' },
      ]}
      assumptions={[
        'Non-billable hours include quoting, invoicing, travel not billed separately, restocking, callbacks, and marketing.',
        'Many solo mobile trade operators achieve 55%–70% billable utilization; dividing pay by 2,080 hours significantly underprices work.',
      ]}
      inputs={
        <div className="space-y-5">
          <div className="grid gap-4 sm:grid-cols-2">
            <NumberField label="Target annual pay / owner draw" value={state.targetAnnualPay} prefix={region.symbol} onChange={(v) => setState({ ...state, targetAnnualPay: v })} />
            <NumberField label="Payroll taxes & benefits" value={state.payrollTaxBenefitsPct} suffix="%" onChange={(v) => setState({ ...state, payrollTaxBenefitsPct: v })} />
            <NumberField label="Annual business overhead" value={state.annualOverhead} prefix={region.symbol} hint="Van, insurance, software, tools, rent" onChange={(v) => setState({ ...state, annualOverhead: v })} />
            <NumberField label="Target net profit margin" value={state.targetNetProfitPct} suffix="%" max={89} onChange={(v) => setState({ ...state, targetNetProfitPct: v })} />
          </div>

          <div className="border-t border-slate-200 dark:border-slate-800 pt-4">
            <h2 className="text-base font-semibold text-slate-900 dark:text-white mb-4">Working Calendar &amp; Non-Billable Time</h2>
            <div className="grid gap-4 sm:grid-cols-2">
              <NumberField label="Vacation weeks per year" value={state.vacationWeeks} suffix="wks" onChange={(v) => setState({ ...state, vacationWeeks: v })} />
              <NumberField label="Public holidays per year" value={state.publicHolidayDays} suffix="days" onChange={(v) => setState({ ...state, publicHolidayDays: v })} />
              <NumberField label="Sick / training days" value={state.sickDays} suffix="days" onChange={(v) => setState({ ...state, sickDays: v })} />
              <NumberField label="Working days per week" value={state.workDaysPerWeek} suffix="days" onChange={(v) => setState({ ...state, workDaysPerWeek: v })} />
              <NumberField label="Hours per working day" value={state.hoursPerDay} suffix="hrs" onChange={(v) => setState({ ...state, hoursPerDay: v })} />
              <NumberField label="Non-billable hours per week" value={state.nonBillableHoursPerWeek} suffix="hrs" hint="Admin, quoting, unbilled drive" onChange={(v) => setState({ ...state, nonBillableHoursPerWeek: v })} />
            </div>
          </div>
        </div>
      }
      results={
        <div className="space-y-5">
          <div className="grid gap-3 sm:grid-cols-2">
            <MetricBox label="Required billable rate" value={`${fmt(requiredHourly)}/hr`} note={`Includes ${state.targetNetProfitPct}% profit margin`} emphasize />
            <MetricBox label="Break-even hourly rate" value={`${fmt(breakEvenHourly)}/hr`} note="Zero-profit survival rate" />
            <MetricBox label="Realistic billable hours" value={`${billableHours.toFixed(0)} hrs/yr`} note={`${formatPercent(utilizationPct)} of ${availableWorkHours.toFixed(0)} hrs`} />
            <MetricBox label="Required annual revenue" value={fmt(requiredRevenue)} note={`Profit: ${fmt(annualProfit)}/yr`} tone="positive" />
          </div>

          <ComparisonBars
            formatValue={(v) => `${fmt(v)}/hr`}
            items={[
              { label: 'Naive 2,080-hr cost rate', value: naiveRate, note: 'Ignores leave & non-billable time', tone: 'muted' },
              { label: 'True break-even rate', value: breakEvenHourly, tone: 'navy' },
              { label: 'Required profitable rate', value: requiredHourly, tone: 'blue' },
            ]}
          />

          <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
            Gap warning: Pricing using a naive full-year denominator would underprice every billed hour by{' '}
            <strong className="font-mono text-slate-900 dark:text-white">{fmt(Math.max(0, requiredHourly - naiveRate))}/hr</strong>.
          </p>
        </div>
      }
    />
  );
}
