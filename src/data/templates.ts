import { downloadCsv, downloadPdfReport, downloadXlsx } from '../lib/export';
import type { CurrencyCode, TemplateItem } from '../lib/types';

export const TEMPLATES: TemplateItem[] = [
  {
    id: 'service-quote-workbook',
    title: 'Service Quote Workbook',
    category: 'Quotes & Proposals',
    summary: 'Structured customer quote workbook with separate internal cost sheet, optional upgrades, exclusions, and deposit schedule.',
    bestFor: 'Solo trades & estimators',
    formats: ['XLSX', 'CSV', 'PDF'],
    columns: ['Line Item', 'Type', 'Qty', 'Unit Price', 'Line Total', 'Internal Cost'],
    sampleRowCount: 5,
    relatedCalculatorPath: '/calculators/job-profitability/',
  },
  {
    id: 'job-costing-spreadsheet',
    title: 'Job Costing Spreadsheet',
    category: 'Job Costing',
    summary: 'Track estimated vs. actual labor, travel, materials, equipment, overhead, and final gross margin for every completed job.',
    bestFor: 'HVAC, plumbing, electrical & handyman',
    formats: ['XLSX', 'CSV', 'PDF'],
    columns: ['Job Ref', 'Service Type', 'Quoted', 'Labor', 'Travel', 'Materials', 'Overhead', 'Profit'],
    sampleRowCount: 4,
    relatedCalculatorPath: '/calculators/estimate-vs-actual/',
  },
  {
    id: 'technician-daily-worksheet',
    title: 'Technician Daily Worksheet',
    category: 'Operations',
    summary: 'Printable daily field log capturing arrival times, on-site hours, drive minutes, odometer start/end, parts used, and sign-off.',
    bestFor: 'Field crews & dispatch',
    formats: ['PDF', 'XLSX', 'CSV'],
    columns: ['Job Ref', 'Arrival', 'Departure', 'On-Site Hrs', 'Drive Min', 'Parts Used', 'First-Time Fix'],
    sampleRowCount: 4,
    relatedCalculatorPath: '/calculators/technician-capacity/',
  },
  {
    id: 'vehicle-expense-tracker',
    title: 'Vehicle Expense Tracker',
    category: 'Travel & Fleet',
    summary: 'Log business trips, odometer readings, fuel, servicing, tyres, parking, and tolls to measure true cost per mile or kilometre.',
    bestFor: 'Owner-operators & fleet managers',
    formats: ['XLSX', 'CSV', 'PDF'],
    columns: ['Date', 'Vehicle', 'Purpose', 'Start Odo', 'End Odo', 'Distance', 'Fuel/Expense', 'Tolls/Parking'],
    sampleRowCount: 4,
    relatedCalculatorPath: '/calculators/travel-cost/',
  },
  {
    id: 'job-completion-checklist',
    title: 'Job Completion Checklist',
    category: 'Quality Control',
    summary: 'Practical site handover checklist designed to reduce callbacks, document completion photos, and confirm scope sign-off.',
    bestFor: 'Installers & repair techs',
    formats: ['PDF', 'CSV', 'XLSX'],
    columns: ['Check Step', 'Category', 'Required', 'Status', 'Notes'],
    sampleRowCount: 8,
    relatedCalculatorPath: '/calculators/callback-cost/',
  },
  {
    id: 'monthly-profit-tracker',
    title: 'Monthly Profit Tracker',
    category: 'Profit Management',
    summary: 'Twelve-month summary tracking gross billed revenue, card fees, refunds, direct job costs, fixed overhead, and net profit.',
    bestFor: 'Small service business owners',
    formats: ['XLSX', 'CSV', 'PDF'],
    columns: ['Month', 'Gross Revenue', 'Card Fees', 'Direct Costs', 'Overhead', 'Callbacks', 'Net Profit'],
    sampleRowCount: 4,
    relatedCalculatorPath: '/calculators/payment-fee/',
  },
  {
    id: 'maintenance-contract-planner',
    title: 'Maintenance Contract Planner',
    category: 'Business Planning',
    summary: 'Plan annual service agreement renewals, scheduled visit months, consumables allowance, callback reserves, and target margin.',
    bestFor: 'Recurring service businesses',
    formats: ['XLSX', 'CSV', 'PDF'],
    columns: ['Account', 'Cadence', 'Visits/Yr', 'Cost/Visit', 'Callback Reserve', 'Annual Price', 'Renewal Month'],
    sampleRowCount: 4,
    relatedCalculatorPath: '/calculators/maintenance-plan-pricing/',
  },
  {
    id: 'callback-record-sheet',
    title: 'Callback Record Sheet',
    category: 'Quality Control',
    summary: 'Document warranty returns, root causes, unbilled labor hours, replacement parts, refunds, and corrective actions.',
    bestFor: 'Service leads & quality reviews',
    formats: ['XLSX', 'CSV', 'PDF'],
    columns: ['Original Job', 'Return Date', 'Root Cause', 'Return Hrs', 'Parts Cost', 'Refund', 'Corrective Action'],
    sampleRowCount: 3,
    relatedCalculatorPath: '/calculators/callback-cost/',
  },
];

function getTemplateRows(id: string, currency: CurrencyCode): { headers: string[]; rows: (string | number)[][] } {
  switch (id) {
    case 'service-quote-workbook':
      return {
        headers: ['Line Item', 'Type', 'Qty', `Unit Price (${currency})`, `Line Total (${currency})`, `Private Cost (${currency})`],
        rows: [
          ['Diagnostic & site prep', 'Required', 1, 95, 95, 48],
          ['Replacement assembly & fittings', 'Required', 1, 460, 460, 235],
          ['Installation labor (hours)', 'Required', 3, 125, 375, 174],
          ['Optional: 12-month priority inspection', 'Optional', 1, 149, 149, 55],
          ['Travel / dispatch zone fee', 'Required', 1, 65, 65, 32],
        ],
      };
    case 'job-costing-spreadsheet':
      return {
        headers: ['Job Ref', 'Service Type', `Quoted (${currency})`, `Labor (${currency})`, `Travel (${currency})`, `Materials (${currency})`, `Overhead (${currency})`, `Profit (${currency})`],
        rows: [
          ['JOB-101', 'Standard repair call', 440, 118, 28, 65, 88, 141],
          ['JOB-102', 'Valve replacement', 980, 240, 36, 290, 120, 294],
          ['JOB-103', 'Multi-visit install', 2450, 740, 112, 855, 295, 448],
          ['JOB-104', 'Diagnostic visit', 195, 58, 24, 10, 44, 59],
        ],
      };
    case 'technician-daily-worksheet':
      return {
        headers: ['Job Ref', 'Arrival', 'Departure', 'On-Site Hrs', 'Drive Min', 'Parts Used', 'First-Time Fix'],
        rows: [
          ['JOB-201', '08:30', '10:00', 1.5, 22, 'Standard seal kit', 'Yes'],
          ['JOB-202', '10:35', '12:15', 1.67, 25, 'Relay switch', 'Yes'],
          ['JOB-203', '13:15', '14:45', 1.5, 30, 'Ordered bracket', 'No - follow up'],
          ['JOB-204', '15:10', '16:30', 1.33, 20, 'Consumables only', 'Yes'],
        ],
      };
    case 'vehicle-expense-tracker':
      return {
        headers: ['Date', 'Vehicle', 'Purpose', 'Start Odo', 'End Odo', 'Distance', `Fuel/Service (${currency})`, `Tolls/Parking (${currency})`],
        rows: [
          ['2026-12-02', 'Van 01', 'Customer callout — North Zone', 42110, 42142, 32, 0, 8],
          ['2026-12-03', 'Van 01', 'Fuel fill-up', 42142, 42142, 0, 78.5, 0],
          ['2026-12-05', 'Van 01', 'Commercial service visit', 42142, 42198, 56, 0, 14],
          ['2026-12-10', 'Van 01', 'Scheduled oil & filter service', 42310, 42310, 0, 165, 0],
        ],
      };
    case 'job-completion-checklist':
      return {
        headers: ['Step', 'Category', 'Required', 'Completed (Y/N)', 'Notes'],
        rows: [
          ['Confirm work matches written quote scope', 'Scope', 'Yes', '', ''],
          ['Log approved change orders before billing', 'Billing', 'Yes', '', ''],
          ['Run full operational / pressure / safety test', 'Quality', 'Yes', '', ''],
          ['Take clear before and after site photos', 'Records', 'Yes', '', ''],
          ['Remove packaging, debris, and spare offcuts', 'Handover', 'Yes', '', ''],
          ['Record serial numbers / warranty details', 'Warranty', 'If applicable', '', ''],
          ['Walk customer through completed work', 'Handover', 'Yes', '', ''],
          ['Confirm payment method / handover sign-off', 'Billing', 'Yes', '', ''],
        ],
      };
    case 'monthly-profit-tracker':
      return {
        headers: ['Month', `Gross Revenue (${currency})`, `Card Fees (${currency})`, `Direct Costs (${currency})`, `Overhead (${currency})`, `Callbacks (${currency})`, `Net Profit (${currency})`],
        rows: [
          ['Month 1', 18400, 540, 8950, 3400, 280, 5230],
          ['Month 2', 19850, 585, 9620, 3400, 0, 6245],
          ['Month 3', 17200, 505, 8450, 3400, 310, 4535],
          ['Month 4', 21400, 630, 10200, 3550, 190, 6830],
        ],
      };
    case 'maintenance-contract-planner':
      return {
        headers: ['Account', 'Cadence', 'Visits/Yr', `Cost/Visit (${currency})`, `Callback Reserve (${currency})`, `Annual Price (${currency})`, 'Renewal Month'],
        rows: [
          ['Oakridge Office', 'Quarterly', 4, 142, 48, 920, 'March'],
          ['Maple St Clinic', 'Semi-Annual', 2, 165, 25, 545, 'June'],
          ['Harbour Retail', 'Monthly', 12, 85, 70, 1650, 'October'],
          ['Pinehurst Homes', 'Annual', 1, 175, 18, 285, 'January'],
        ],
      };
    case 'callback-record-sheet':
    default:
      return {
        headers: ['Original Job', 'Return Date', 'Root Cause', 'Return Hrs', `Parts (${currency})`, `Refund (${currency})`, 'Corrective Action'],
        rows: [
          ['JOB-088', '2026-12-04', 'Loose fitting', 1.5, 12, 0, 'Add torque check to checklist'],
          ['JOB-094', '2026-12-09', 'Defective valve', 2.0, 68, 0, 'File vendor warranty claim'],
          ['JOB-097', '2026-12-14', 'Unclear scope', 1.0, 0, 45, 'Clarify exclusions on quote'],
        ],
      };
  }
}

export function triggerTemplateDownload(template: TemplateItem, format: 'XLSX' | 'CSV' | 'PDF', currency: CurrencyCode): void {
  const { headers, rows } = getTemplateRows(template.id, currency);
  const filename = `workquotelab-${template.id}-${currency.toLowerCase()}`;

  if (format === 'CSV') {
    downloadCsv(filename, headers, rows);
    return;
  }

  if (format === 'XLSX') {
    downloadXlsx(filename, [
      {
        name: template.title.slice(0, 28),
        headers,
        rows,
      },
      {
        name: 'Instructions',
        headers: ['Field', 'Details'],
        rows: [
          ['Template', template.title],
          ['Currency', currency],
          ['Source', 'WorkQuoteLab (https://www.workquotelab.online/templates/)'],
          ['Note', 'Sample placeholder rows are included to illustrate layout. Replace with your own actual business figures.'],
          ['Disclaimer', 'Educational business planning template only. Not tax, accounting, or legal advice.'],
        ],
      },
    ]);
    return;
  }

  downloadPdfReport(
    filename,
    template.title,
    `${template.category} · Currency: ${currency} · ${template.bestFor}`,
    [
      {
        title: 'Template Structure & Sample Entries',
        rows: rows.map((row) => ({
          label: String(row[0]),
          value: String(row[row.length - 1] ?? ''),
          note: headers
            .slice(1, -1)
            .map((h, i) => `${h}: ${row[i + 1]}`)
            .join(' · '),
        })),
      },
    ],
    'Editable spreadsheet versions (.XLSX and .CSV) are also available at workquotelab.online/templates/. Educational planning resource only.'
  );
}
