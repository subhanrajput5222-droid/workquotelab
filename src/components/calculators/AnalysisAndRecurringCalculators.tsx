import { useState } from 'react';
import { CalculatorFrame, MetricBox, NumberField } from '../CalculatorFrame';
import { ComparisonBars, StackedCostBar } from '../Charts';
import { getCalculatorById } from '../../data/catalog';
import { clampNonNegative, formatCurrency, formatPercent } from '../../lib/regions';
import { downloadCsv, downloadPdfReport, downloadXlsx } from '../../lib/export';
import { usePreferences } from '../../lib/theme-currency';

/* -------------------------------------------------------------------------- */
/* 9. Estimate vs Actual Job Analyzer                                         */
/* -------------------------------------------------------------------------- */
export function EstimateVsActualCalculator() {
  const { currency, region } = usePreferences();
  const meta = getCalculatorById('estimate-vs-actual')!;
  const [quotedRevenue, setQuotedRevenue] = useState(1450);
  const [rows, setRows] = useState([
    { category: 'Labor', planned: 420, actual: 545 },
    { category: 'Travel & vehicle', planned: 65, actual: 112 },
    { category: 'Materials & parts', planned: 360, actual: 398 },
    { category: 'Equipment / rentals', planned: 50, actual: 50 },
    { category: 'Overhead allocation', planned: 145, actual: 185 },
  ]);

  const plannedTotal = rows.reduce((s, r) => s + clampNonNegative(r.planned), 0);
  const actualTotal = rows.reduce((s, r) => s + clampNonNegative(r.actual), 0);
  const costVariance = actualTotal - plannedTotal;
  const plannedProfit = clampNonNegative(quotedRevenue) - plannedTotal;
  const actualProfit = clampNonNegative(quotedRevenue) - actualTotal;
  const plannedMargin = quotedRevenue > 0 ? (plannedProfit / quotedRevenue) * 100 : 0;
  const actualMargin = quotedRevenue > 0 ? (actualProfit / quotedRevenue) * 100 : 0;
  const lostMarginPts = actualMargin - plannedMargin;
  const fmt = (v: number) => formatCurrency(v, currency);

  const updateRow = (idx: number, field: 'planned' | 'actual', val: number) => {
    setRows((prev) => prev.map((r, i) => (i === idx ? { ...r, [field]: val } : r)));
  };

  return (
    <CalculatorFrame
      meta={meta}
      onLoadExample={() => {
        setQuotedRevenue(2200);
        setRows([
          { category: 'Labor', planned: 620, actual: 810 },
          { category: 'Travel & vehicle', planned: 90, actual: 155 },
          { category: 'Materials & parts', planned: 590, actual: 645 },
          { category: 'Equipment / rentals', planned: 85, actual: 120 },
          { category: 'Overhead allocation', planned: 205, actual: 265 },
        ]);
      }}
      onReset={() => {
        setQuotedRevenue(1450);
        setRows([
          { category: 'Labor', planned: 420, actual: 545 },
          { category: 'Travel & vehicle', planned: 65, actual: 112 },
          { category: 'Materials & parts', planned: 360, actual: 398 },
          { category: 'Equipment / rentals', planned: 50, actual: 50 },
          { category: 'Overhead allocation', planned: 145, actual: 185 },
        ]);
      }}
      onCopySummary={() =>
        [
          `Estimate vs Actual Analysis (${currency})`,
          `Quoted revenue: ${fmt(quotedRevenue)}`,
          `Planned cost: ${fmt(plannedTotal)} | Actual cost: ${fmt(actualTotal)} (Variance: ${fmt(costVariance)})`,
          `Planned profit: ${fmt(plannedProfit)} (${formatPercent(plannedMargin)})`,
          `Actual profit: ${fmt(actualProfit)} (${formatPercent(actualMargin)})`,
          `Margin shift: ${lostMarginPts >= 0 ? '+' : ''}${lostMarginPts.toFixed(1)} pts`,
        ].join('\n')
      }
      onDownloadCsv={() =>
        downloadCsv(
          'estimate-vs-actual-variance',
          ['Category', 'Planned', 'Actual', 'Variance ($)', 'Variance %'],
          rows.map((r) => {
            const diff = r.actual - r.planned;
            const pct = r.planned > 0 ? (diff / r.planned) * 100 : 0;
            return [r.category, r.planned.toFixed(2), r.actual.toFixed(2), diff.toFixed(2), pct.toFixed(1)];
          })
        )
      }
      onDownloadXlsx={() =>
        downloadXlsx('estimate-vs-actual-report', [
          {
            name: 'Variance Report',
            headers: ['Category', 'Planned', 'Actual', 'Variance', 'Status'],
            rows: [
              ...rows.map((r) => {
                const diff = r.actual - r.planned;
                return [r.category, r.planned, r.actual, diff, diff > 0 ? 'Over budget' : diff < 0 ? 'Under budget' : 'On target'];
              }),
              ['Total Cost', plannedTotal, actualTotal, costVariance, costVariance > 0 ? 'Over budget' : 'Under/On budget'],
              ['Profit', plannedProfit, actualProfit, actualProfit - plannedProfit, actualProfit >= plannedProfit ? 'Protected' : 'Eroded'],
            ],
          },
        ])
      }
      onDownloadPdf={() =>
        downloadPdfReport(
          'estimate-vs-actual-report',
          'Estimate vs Actual Job Variance Report',
          `Revenue: ${fmt(quotedRevenue)} · Currency: ${currency}`,
          [
            {
              title: 'Summary',
              rows: [
                { label: 'Quoted job revenue (ex-tax)', value: fmt(quotedRevenue) },
                { label: 'Planned total cost', value: fmt(plannedTotal) },
                { label: 'Actual total cost', value: fmt(actualTotal) },
                { label: 'Total cost variance', value: `${costVariance >= 0 ? '+' : ''}${fmt(costVariance)}` },
                { label: 'Planned profit / margin', value: `${fmt(plannedProfit)} (${formatPercent(plannedMargin)})` },
                { label: 'Actual profit / margin', value: `${fmt(actualProfit)} (${formatPercent(actualMargin)})` },
              ],
            },
            {
              title: 'Category Variance',
              rows: rows.map((r) => {
                const diff = r.actual - r.planned;
                return {
                  label: r.category,
                  value: `${diff >= 0 ? '+' : ''}${fmt(diff)}`,
                  note: `Planned ${fmt(r.planned)} vs Actual ${fmt(r.actual)}`,
                };
              }),
            },
          ]
        )
      }
      formulaItems={[
        { label: 'Category Variance', formula: 'Actual Expense − Planned Expense (positive = overrun)' },
        { label: 'Margin Erosion (pts)', formula: 'Actual Gross Margin % − Planned Gross Margin %' },
      ]}
      assumptions={[
        'Assumes quoted revenue stayed fixed (no approved change orders billed to recover extra cost).',
        'Review jobs with overruns above 10% before repeating the same quote template.',
      ]}
      inputs={
        <div className="space-y-5">
          <NumberField label="Quoted job revenue (ex-tax)" value={quotedRevenue} prefix={region.symbol} onChange={setQuotedRevenue} />
          <div className="border-t border-slate-200 dark:border-slate-800 pt-4 space-y-3">
            <div className="grid grid-cols-12 gap-2 text-xs font-medium text-slate-500">
              <span className="col-span-5">Expense category</span>
              <span className="col-span-3">Planned ({region.symbol})</span>
              <span className="col-span-4">Actual ({region.symbol})</span>
            </div>
            {rows.map((r, idx) => (
              <div key={r.category} className="grid grid-cols-12 gap-2 items-center">
                <span className="col-span-5 text-sm text-slate-700 dark:text-slate-300">{r.category}</span>
                <input
                  type="number"
                  min={0}
                  step="any"
                  value={r.planned}
                  onChange={(e) => updateRow(idx, 'planned', parseFloat(e.target.value) || 0)}
                  className="col-span-3 calc-input py-1.5 text-xs font-mono"
                  aria-label={`Planned ${r.category}`}
                />
                <input
                  type="number"
                  min={0}
                  step="any"
                  value={r.actual}
                  onChange={(e) => updateRow(idx, 'actual', parseFloat(e.target.value) || 0)}
                  className="col-span-4 calc-input py-1.5 text-xs font-mono"
                  aria-label={`Actual ${r.category}`}
                />
              </div>
            ))}
          </div>
        </div>
      }
      results={
        <div className="space-y-5">
          <div className="grid gap-3 sm:grid-cols-2">
            <MetricBox
              label="Total cost variance"
              value={`${costVariance >= 0 ? '+' : ''}${fmt(costVariance)}`}
              note={costVariance > 0 ? 'Over original budget' : 'At or under budget'}
              tone={costVariance > 0 ? 'negative' : 'positive'}
            />
            <MetricBox
              label="Actual gross profit"
              value={fmt(actualProfit)}
              note={`Planned: ${fmt(plannedProfit)}`}
              emphasize
              tone={actualProfit < 0 ? 'negative' : actualProfit < plannedProfit ? 'warning' : 'positive'}
            />
            <MetricBox label="Planned vs actual margin" value={`${formatPercent(plannedMargin)} → ${formatPercent(actualMargin)}`} note={`${lostMarginPts >= 0 ? '+' : ''}${lostMarginPts.toFixed(1)} margin pts`} />
            <MetricBox label="Actual cost total" value={fmt(actualTotal)} note={`Planned: ${fmt(plannedTotal)}`} />
          </div>

          <ComparisonBars
            formatValue={fmt}
            items={rows.map((r) => {
              const diff = r.actual - r.planned;
              return {
                label: r.category,
                value: diff,
                note: diff > 0 ? 'overrun' : diff < 0 ? 'saved' : 'on target',
                tone: diff > 0 ? 'red' : diff < 0 ? 'green' : 'muted',
              };
            })}
          />
        </div>
      }
    />
  );
}

/* -------------------------------------------------------------------------- */
/* 10. Callback & Rework Cost Calculator                                      */
/* -------------------------------------------------------------------------- */
export function CallbackCostCalculator() {
  const { currency, region } = usePreferences();
  const meta = getCalculatorById('callback-cost')!;
  const [state, setState] = useState({
    callbacksPerMonth: 3,
    returnHoursPerCallback: 2.0,
    loadedLaborRate: 52,
    travelPerCallback: 28,
    replacementParts: 72,
    overheadPerHour: 28,
    refundOrDiscount: 40,
    originalJobProfit: 185,
  });

  const count = clampNonNegative(state.callbacksPerMonth);
  const labor = clampNonNegative(state.returnHoursPerCallback) * clampNonNegative(state.loadedLaborRate);
  const overhead = clampNonNegative(state.returnHoursPerCallback) * clampNonNegative(state.overheadPerHour);
  const perCallbackDirect = labor + overhead + clampNonNegative(state.travelPerCallback) + clampNonNegative(state.replacementParts) + clampNonNegative(state.refundOrDiscount);
  const monthlyLoss = perCallbackDirect * count;
  const annualLoss = monthlyLoss * 12;
  const jobsNeededToRecover = state.originalJobProfit > 0 ? Math.ceil(perCallbackDirect / state.originalJobProfit) : 0;
  const fmt = (v: number) => formatCurrency(v, currency);

  return (
    <CalculatorFrame
      meta={meta}
      onLoadExample={() =>
        setState({
          callbacksPerMonth: 5,
          returnHoursPerCallback: 2.5,
          loadedLaborRate: 56,
          travelPerCallback: 36,
          replacementParts: 95,
          overheadPerHour: 32,
          refundOrDiscount: 75,
          originalJobProfit: 220,
        })
      }
      onReset={() =>
        setState({
          callbacksPerMonth: 3,
          returnHoursPerCallback: 2.0,
          loadedLaborRate: 52,
          travelPerCallback: 28,
          replacementParts: 72,
          overheadPerHour: 28,
          refundOrDiscount: 40,
          originalJobProfit: 185,
        })
      }
      onCopySummary={() =>
        `Callback & Rework Impact (${currency}): ${fmt(perCallbackDirect)} per return visit | ${fmt(monthlyLoss)}/mo | ${fmt(annualLoss)}/yr. Requires ~${jobsNeededToRecover} profitable job(s) to recover one callback.`
      }
      onDownloadPdf={() =>
        downloadPdfReport(
          'callback-rework-cost',
          'Callback & Rework Cost Analysis',
          `${count} callback(s) per month (${currency})`,
          [
            {
              title: 'Per-Callback Cost Breakdown',
              rows: [
                { label: 'Unbilled return labor', value: fmt(labor) },
                { label: 'Overhead consumed', value: fmt(overhead) },
                { label: 'Travel & vehicle expense', value: fmt(state.travelPerCallback) },
                { label: 'Replacement parts & consumables', value: fmt(state.replacementParts) },
                { label: 'Customer refund / goodwill discount', value: fmt(state.refundOrDiscount) },
                { label: 'Direct cost per callback', value: fmt(perCallbackDirect) },
              ],
            },
            {
              title: 'Cumulative Impact',
              rows: [
                { label: 'Monthly callback loss', value: fmt(monthlyLoss) },
                { label: 'Annualized callback loss', value: fmt(annualLoss) },
                { label: 'Profitable jobs needed to offset 1 callback', value: `${jobsNeededToRecover} jobs` },
              ],
            },
          ]
        )
      }
      formulaItems={[
        { label: 'Cost per Callback', formula: 'Return Labor + Overhead + Travel + Parts + Refund/Discount' },
        { label: 'Recovery Jobs Needed', formula: 'Ceiling(Cost per Callback ÷ Avg Profit per Normal Job)' },
      ]}
      assumptions={[
        'Measures direct out-of-pocket rework cost and refunds; excludes lost revenue if the crew could have run another paid call instead.',
      ]}
      inputs={
        <div className="grid gap-4 sm:grid-cols-2">
          <NumberField label="Callbacks per month" value={state.callbacksPerMonth} step={1} onChange={(v) => setState({ ...state, callbacksPerMonth: v })} />
          <NumberField label="Return hours per callback" value={state.returnHoursPerCallback} suffix="hrs" onChange={(v) => setState({ ...state, returnHoursPerCallback: v })} />
          <NumberField label="Loaded hourly labor cost" value={state.loadedLaborRate} prefix={region.symbol} onChange={(v) => setState({ ...state, loadedLaborRate: v })} />
          <NumberField label="Overhead per hour" value={state.overheadPerHour} prefix={region.symbol} onChange={(v) => setState({ ...state, overheadPerHour: v })} />
          <NumberField label="Return travel cost" value={state.travelPerCallback} prefix={region.symbol} onChange={(v) => setState({ ...state, travelPerCallback: v })} />
          <NumberField label="Replacement parts" value={state.replacementParts} prefix={region.symbol} onChange={(v) => setState({ ...state, replacementParts: v })} />
          <NumberField label="Refund / goodwill discount" value={state.refundOrDiscount} prefix={region.symbol} onChange={(v) => setState({ ...state, refundOrDiscount: v })} />
          <NumberField label="Avg profit on a normal job" value={state.originalJobProfit} prefix={region.symbol} onChange={(v) => setState({ ...state, originalJobProfit: v })} />
        </div>
      }
      results={
        <div className="space-y-5">
          <div className="grid gap-3 sm:grid-cols-2">
            <MetricBox label="Direct cost per callback" value={fmt(perCallbackDirect)} note="Lost before opportunity cost" emphasize tone="negative" />
            <MetricBox label="Annualized callback loss" value={fmt(annualLoss)} note={`${fmt(monthlyLoss)}/month`} tone="warning" />
            <MetricBox label="Jobs needed to recover 1" value={`${jobsNeededToRecover} job(s)`} note={`At ${fmt(state.originalJobProfit)} profit each`} />
            <MetricBox label="Annual hours consumed" value={`${(count * state.returnHoursPerCallback * 12).toFixed(0)} hrs/yr`} note="Non-revenue field time" />
          </div>

          <StackedCostBar
            totalLabel="Single callback cost composition"
            formatValue={fmt}
            segments={[
              { label: 'Labor', value: labor, color: '#0f172a' },
              { label: 'Parts', value: state.replacementParts, color: '#64748b' },
              { label: 'Overhead', value: overhead, color: '#0284c7' },
              { label: 'Travel', value: state.travelPerCallback, color: '#2563eb' },
              { label: 'Refunds', value: state.refundOrDiscount, color: '#dc2626' },
            ]}
          />
        </div>
      }
    />
  );
}

/* -------------------------------------------------------------------------- */
/* 11. Payment Fee & Net Revenue Calculator                                   */
/* -------------------------------------------------------------------------- */
export function PaymentFeeCalculator() {
  const { currency, region } = usePreferences();
  const meta = getCalculatorById('payment-fee')!;
  const [state, setState] = useState({
    invoiceAmount: 650,
    percentFee: 2.9,
    fixedFee: 0.3,
    refundRatePct: 1.5,
    chargebackCountPerYear: 1,
    chargebackFee: 15,
    monthlyTransactions: 45,
  });

  const errors: string[] = [];
  if (state.percentFee >= 50) errors.push('Percentage processing fee must be below 50%.');

  const gross = clampNonNegative(state.invoiceAmount);
  const feeRate = Math.min(0.49, clampNonNegative(state.percentFee) / 100);
  const fixed = clampNonNegative(state.fixedFee);
  const processingFee = gross * feeRate + fixed;
  const netAfterProcessing = gross - processingFee;
  const effectiveFeePct = gross > 0 ? (processingFee / gross) * 100 : 0;

  // Gross-up formula to keep exact `gross` net after fees
  const grossUpInvoice = (gross + fixed) / (1 - feeRate);
  const grossUpFee = grossUpInvoice - gross;

  const annualTx = clampNonNegative(state.monthlyTransactions) * 12;
  const annualGrossVolume = annualTx * gross;
  const annualProcessingFees = annualTx * processingFee;
  const annualRefundAllowance = annualGrossVolume * (clampNonNegative(state.refundRatePct) / 100);
  const annualChargebackFees = clampNonNegative(state.chargebackCountPerYear) * clampNonNegative(state.chargebackFee);
  const annualNetRevenue = annualGrossVolume - annualProcessingFees - annualRefundAllowance - annualChargebackFees;
  const fmt = (v: number) => formatCurrency(v, currency);

  return (
    <CalculatorFrame
      meta={meta}
      validationErrors={errors}
      onLoadExample={() =>
        setState({
          invoiceAmount: 1200,
          percentFee: 3.1,
          fixedFee: 0.35,
          refundRatePct: 2.0,
          chargebackCountPerYear: 3,
          chargebackFee: 20,
          monthlyTransactions: 60,
        })
      }
      onReset={() =>
        setState({
          invoiceAmount: 650,
          percentFee: 2.9,
          fixedFee: 0.3,
          refundRatePct: 1.5,
          chargebackCountPerYear: 1,
          chargebackFee: 15,
          monthlyTransactions: 45,
        })
      }
      onCopySummary={() =>
        [
          `Payment Fee Analysis (${currency})`,
          `Invoice amount: ${fmt(gross)} | Processing fee: ${fmt(processingFee)} (${formatPercent(effectiveFeePct, 2)})`,
          `Net received: ${fmt(netAfterProcessing)}`,
          `Gross-up invoice to net ${fmt(gross)}: ${fmt(grossUpInvoice)} (+${fmt(grossUpFee)})`,
          `Annual net revenue (${annualTx} tx): ${fmt(annualNetRevenue)}`,
        ].join('\n')
      }
      onDownloadCsv={() =>
        downloadCsv(
          'payment-fee-analysis',
          ['Metric', 'Value', 'Currency'],
          [
            ['Invoice amount', gross.toFixed(2), currency],
            ['Processing fee per invoice', processingFee.toFixed(2), currency],
            ['Net received per invoice', netAfterProcessing.toFixed(2), currency],
            ['Gross-up amount to net target', grossUpInvoice.toFixed(2), currency],
            ['Annual gross volume', annualGrossVolume.toFixed(2), currency],
            ['Annual processing fees', annualProcessingFees.toFixed(2), currency],
            ['Annual refund allowance', annualRefundAllowance.toFixed(2), currency],
            ['Annual chargeback fees', annualChargebackFees.toFixed(2), currency],
            ['Annual net revenue', annualNetRevenue.toFixed(2), currency],
          ]
        )
      }
      formulaItems={[
        { label: 'Processing Fee', formula: '(Invoice × Fee %) + Fixed Fee' },
        { label: 'Gross-Up Invoice Amount', formula: '(Target Net + Fixed Fee) ÷ (1 − Fee %)' },
      ]}
      assumptions={[
        'Many payment processors do not return original processing fees when you issue a refund.',
        'Check local laws and card-network rules before adding surcharges to customer invoices (restricted in several jurisdictions).',
      ]}
      inputs={
        <div className="grid gap-4 sm:grid-cols-2">
          <NumberField label="Invoice amount" value={state.invoiceAmount} prefix={region.symbol} onChange={(v) => setState({ ...state, invoiceAmount: v })} />
          <NumberField label="Percentage fee" value={state.percentFee} suffix="%" max={49} onChange={(v) => setState({ ...state, percentFee: v })} />
          <NumberField label="Fixed fee per transaction" value={state.fixedFee} prefix={region.symbol} onChange={(v) => setState({ ...state, fixedFee: v })} />
          <NumberField label="Monthly transactions" value={state.monthlyTransactions} step={1} onChange={(v) => setState({ ...state, monthlyTransactions: v })} />
          <NumberField label="Expected refund rate" value={state.refundRatePct} suffix="%" onChange={(v) => setState({ ...state, refundRatePct: v })} />
          <NumberField label="Chargebacks per year" value={state.chargebackCountPerYear} step={1} onChange={(v) => setState({ ...state, chargebackCountPerYear: v })} />
          <NumberField label="Fee per chargeback" value={state.chargebackFee} prefix={region.symbol} onChange={(v) => setState({ ...state, chargebackFee: v })} />
        </div>
      }
      results={
        <div className="space-y-5">
          <div className="grid gap-3 sm:grid-cols-2">
            <MetricBox label="Net received per invoice" value={fmt(netAfterProcessing)} note={`Fee: ${fmt(processingFee)} (${formatPercent(effectiveFeePct, 2)})`} emphasize />
            <MetricBox label={`Gross-up to keep ${fmt(gross)}`} value={fmt(grossUpInvoice)} note={`Adds ${fmt(grossUpFee)} before processing`} />
            <MetricBox label="Annual fee + dispute drag" value={fmt(annualProcessingFees + annualChargebackFees)} note={`${fmt(annualProcessingFees)} fees · ${fmt(annualChargebackFees)} disputes`} tone="warning" />
            <MetricBox label="Annual net revenue" value={fmt(annualNetRevenue)} note={`After ${fmt(annualRefundAllowance)} refunds`} tone="positive" />
          </div>

          <ComparisonBars
            formatValue={fmt}
            items={[
              { label: 'Annual gross billed', value: annualGrossVolume, tone: 'navy' },
              { label: 'Processing fees', value: annualProcessingFees, tone: 'amber' },
              { label: 'Refund allowance', value: annualRefundAllowance, tone: 'red' },
              { label: 'Annual net kept', value: annualNetRevenue, tone: 'green' },
            ]}
          />
        </div>
      }
    />
  );
}

/* -------------------------------------------------------------------------- */
/* 12. Repeat Service Pricing & Renewal Planner                               */
/* -------------------------------------------------------------------------- */
type Cadence = 'weekly' | 'biweekly' | 'monthly' | 'quarterly' | 'annual';
const CADENCE_VISITS: Record<Cadence, number> = {
  weekly: 52,
  biweekly: 26,
  monthly: 12,
  quarterly: 4,
  annual: 1,
};

export function RepeatServicePricingCalculator() {
  const { currency, region } = usePreferences();
  const meta = getCalculatorById('repeat-service-pricing')!;
  const [cadence, setCadence] = useState<Cadence>('monthly');
  const [state, setState] = useState({
    activeAccounts: 24,
    costPerVisit: 68,
    pricePerVisit: 129,
    renewalIncreasePct: 6,
    retentionRatePct: 88,
    costInflationPct: 4,
  });

  const visitsPerYear = CADENCE_VISITS[cadence];
  const accounts = Math.max(1, clampNonNegative(state.activeAccounts));
  const currentAnnualRevenue = accounts * visitsPerYear * clampNonNegative(state.pricePerVisit);
  const currentAnnualCost = accounts * visitsPerYear * clampNonNegative(state.costPerVisit);
  const currentAnnualProfit = currentAnnualRevenue - currentAnnualCost;
  const currentMargin = currentAnnualRevenue > 0 ? (currentAnnualProfit / currentAnnualRevenue) * 100 : 0;
  const mrr = currentAnnualRevenue / 12;

  // Next year renewal scenario
  const retainedAccounts = accounts * (Math.min(100, clampNonNegative(state.retentionRatePct)) / 100);
  const nextPrice = clampNonNegative(state.pricePerVisit) * (1 + state.renewalIncreasePct / 100);
  const nextCost = clampNonNegative(state.costPerVisit) * (1 + state.costInflationPct / 100);
  const nextAnnualRevenue = retainedAccounts * visitsPerYear * nextPrice;
  const nextAnnualCost = retainedAccounts * visitsPerYear * nextCost;
  const nextAnnualProfit = nextAnnualRevenue - nextAnnualCost;
  const nextMargin = nextAnnualRevenue > 0 ? (nextAnnualProfit / nextAnnualRevenue) * 100 : 0;

  const errors: string[] = [];
  if (state.activeAccounts < 1) errors.push('Active recurring accounts must be at least 1.');
  if (state.retentionRatePct < 0 || state.retentionRatePct > 100) {
    errors.push('Expected retention rate must be between 0% and 100%.');
  }

  const fmt = (v: number) => formatCurrency(v, currency);

  return (
    <CalculatorFrame
      meta={meta}
      validationErrors={errors}
      onLoadExample={() => {
        setCadence('biweekly');
        setState({
          activeAccounts: 35,
          costPerVisit: 82,
          pricePerVisit: 155,
          renewalIncreasePct: 7,
          retentionRatePct: 90,
          costInflationPct: 4.5,
        });
      }}
      onReset={() => {
        setCadence('monthly');
        setState({
          activeAccounts: 24,
          costPerVisit: 68,
          pricePerVisit: 129,
          renewalIncreasePct: 6,
          retentionRatePct: 88,
          costInflationPct: 4,
        });
      }}
      onCopySummary={() =>
        `Repeat Service Plan (${cadence}, ${currency}): ${accounts} accounts | Current MRR: ${fmt(mrr)} | Year 1 Profit: ${fmt(currentAnnualProfit)} (${formatPercent(currentMargin)}) | Renewal Profit (${state.renewalIncreasePct}% increase, ${state.retentionRatePct}% retention): ${fmt(nextAnnualProfit)} (${formatPercent(nextMargin)}).`
      }
      onDownloadXlsx={() =>
        downloadXlsx('repeat-service-renewal-plan', [
          {
            name: 'Renewal Scenarios',
            headers: ['Scenario', 'Accounts', 'Visits/Yr/Acct', 'Price/Visit', 'Cost/Visit', 'Annual Revenue', 'Annual Profit', 'Margin %'],
            rows: [
              ['Current Year', accounts, visitsPerYear, state.pricePerVisit, state.costPerVisit, Number(currentAnnualRevenue.toFixed(2)), Number(currentAnnualProfit.toFixed(2)), Number(currentMargin.toFixed(1))],
              ['Renewal Year', Number(retainedAccounts.toFixed(1)), visitsPerYear, Number(nextPrice.toFixed(2)), Number(nextCost.toFixed(2)), Number(nextAnnualRevenue.toFixed(2)), Number(nextAnnualProfit.toFixed(2)), Number(nextMargin.toFixed(1))],
            ],
          },
        ])
      }
      formulaItems={[
        { label: 'Annual Recurring Revenue', formula: 'Active Accounts × Visits per Year × Price per Visit' },
        { label: 'Monthly Recurring Revenue (MRR)', formula: 'Annual Recurring Revenue ÷ 12' },
        { label: 'Renewal Year Profit', formula: '(Accounts × Retention %) × Visits × (New Price − Inflated Cost)' },
      ]}
      assumptions={[
        'Cadence visit counts: Weekly 52, Biweekly 26, Monthly 12, Quarterly 4, Annual 1.',
        'Does not assume replacement sales for churned accounts—shows true renewal cohort economics.',
      ]}
      inputs={
        <div className="space-y-5">
          <div>
            <span className="calc-label">Service cadence</span>
            <div className="grid grid-cols-3 sm:grid-cols-5 gap-1.5 rounded-lg border border-slate-200 dark:border-slate-700 p-1 bg-slate-50 dark:bg-slate-900">
              {(['weekly', 'biweekly', 'monthly', 'quarterly', 'annual'] as Cadence[]).map((c) => (
                <button
                  key={c}
                  type="button"
                  onClick={() => setCadence(c)}
                  className={`rounded-md py-1.5 text-xs font-medium capitalize cursor-pointer ${cadence === c ? 'bg-white dark:bg-slate-800 text-slate-900 dark:text-white shadow-sm' : 'text-slate-600 dark:text-slate-400'}`}
                >
                  {c}
                </button>
              ))}
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <NumberField label="Active recurring accounts" value={state.activeAccounts} min={1} step={1} onChange={(v) => setState({ ...state, activeAccounts: v })} />
            <NumberField label="Price per visit (ex-tax)" value={state.pricePerVisit} prefix={region.symbol} onChange={(v) => setState({ ...state, pricePerVisit: v })} />
            <NumberField label="Total cost per visit" value={state.costPerVisit} prefix={region.symbol} onChange={(v) => setState({ ...state, costPerVisit: v })} />
            <NumberField label="Renewal price increase" value={state.renewalIncreasePct} suffix="%" onChange={(v) => setState({ ...state, renewalIncreasePct: v })} />
            <NumberField label="Expected retention rate" value={state.retentionRatePct} suffix="%" max={100} onChange={(v) => setState({ ...state, retentionRatePct: v })} />
            <NumberField label="Annual cost inflation" value={state.costInflationPct} suffix="%" onChange={(v) => setState({ ...state, costInflationPct: v })} />
          </div>
        </div>
      }
      results={
        <div className="space-y-5">
          <div className="grid gap-3 sm:grid-cols-2">
            <MetricBox label="Current MRR" value={fmt(mrr)} note={`${fmt(currentAnnualRevenue)}/yr across ${accounts} accts`} emphasize />
            <MetricBox label="Current annual profit" value={fmt(currentAnnualProfit)} note={`${formatPercent(currentMargin)} margin`} tone="positive" />
            <MetricBox label="Renewal revenue (next yr)" value={fmt(nextAnnualRevenue)} note={`${retainedAccounts.toFixed(1)} retained at ${fmt(nextPrice)}/visit`} />
            <MetricBox
              label="Renewal annual profit"
              value={fmt(nextAnnualProfit)}
              note={`${formatPercent(nextMargin)} margin (${nextAnnualProfit >= currentAnnualProfit ? '+' : ''}${fmt(nextAnnualProfit - currentAnnualProfit)})`}
              tone={nextAnnualProfit >= currentAnnualProfit ? 'positive' : 'warning'}
            />
          </div>

          <ComparisonBars
            formatValue={fmt}
            items={[
              { label: 'Current annual revenue', value: currentAnnualRevenue, tone: 'navy' },
              { label: 'Renewal annual revenue', value: nextAnnualRevenue, tone: 'blue' },
              { label: 'Current annual profit', value: currentAnnualProfit, tone: 'muted' },
              { label: 'Renewal annual profit', value: nextAnnualProfit, tone: nextAnnualProfit >= currentAnnualProfit ? 'green' : 'amber' },
            ]}
          />
        </div>
      }
    />
  );
}
