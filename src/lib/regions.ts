import type { CurrencyCode, DistanceUnit, RegionInfo } from './types';

export const REGIONS: Record<CurrencyCode, RegionInfo> = {
  USD: {
    code: 'USD',
    country: 'United States',
    shortLabel: 'US (USD)',
    symbol: '$',
    locale: 'en-US',
    defaultDistanceUnit: 'mi',
    defaultTaxName: 'Sales tax',
    defaultTaxRate: 0,
    taxNote: 'Sales tax rates vary by state, county, and municipality. Enter your applicable local rate; leave at 0% for tax-exclusive pricing.',
    agencyName: 'IRS',
    mileageRateLabel: 'IRS 2026 Business Standard Mileage Rate',
    defaultMileageRate: 0.76,
    mileagePeriods: [
      { label: 'Jul 1 – Dec 31, 2026 (Business)', rate: 0.76, unit: 'mi' },
      { label: 'Jan 1 – Jun 30, 2026 (Business)', rate: 0.725, unit: 'mi' },
    ],
    effectiveDateLabel: '2026 tax year (mid-year update effective July 1, 2026)',
    lastChecked: 'December 2026',
    sourceTitle: 'IRS Standard Mileage Rates',
    sourceUrl: 'https://www.irs.gov/tax-professionals/standard-mileage-rates',
    limitations: 'IRS standard rates are tax-deduction benchmarks, not mandatory customer billing rates. Actual commercial van operating costs may be higher.',
  },
  GBP: {
    code: 'GBP',
    country: 'United Kingdom',
    shortLabel: 'UK (GBP)',
    symbol: '£',
    locale: 'en-GB',
    defaultDistanceUnit: 'mi',
    defaultTaxName: 'VAT',
    defaultTaxRate: 20,
    taxNote: 'Standard UK VAT is 20%. Confirm your VAT registration status and whether reduced or zero-rated supply rules apply before quoting.',
    agencyName: 'HMRC',
    mileageRateLabel: 'HMRC AMAP Rate (2026/27 Tax Year)',
    defaultMileageRate: 0.55,
    secondaryMileageRate: 0.25,
    mileageThreshold: 10000,
    mileagePeriods: [
      { label: '2026/27 first 10,000 miles (cars & vans)', rate: 0.55, unit: 'mi', tierNote: 'Effective 6 April 2026' },
      { label: '2026/27 over 10,000 miles (cars & vans)', rate: 0.25, unit: 'mi' },
      { label: 'Prior year 2025/26 first 10,000 miles', rate: 0.45, unit: 'mi' },
    ],
    effectiveDateLabel: '2026/27 UK tax year (effective April 6, 2026)',
    lastChecked: 'December 2026',
    sourceTitle: 'GOV.UK HMRC Business Travel & Mileage Rules',
    sourceUrl: 'https://www.gov.uk/expenses-and-benefits-business-travel-mileage/rules-for-tax',
    limitations: 'HMRC AMAP and simplified expenses apply to employee personal vehicles or unincorporated sole traders using flat rates. Limited companies and commercial fleets should track actual costs.',
  },
  CAD: {
    code: 'CAD',
    country: 'Canada',
    shortLabel: 'CA (CAD)',
    symbol: 'CA$',
    locale: 'en-CA',
    defaultDistanceUnit: 'km',
    defaultTaxName: 'GST/HST',
    defaultTaxRate: 5,
    taxNote: 'Federal GST is 5%. Provincial sales tax (PST/QST) or harmonized sales tax (HST) rates differ by province. Adjust to match your province.',
    agencyName: 'CRA',
    mileageRateLabel: 'CRA 2026 Automobile Allowance (Provinces)',
    defaultMileageRate: 0.73,
    secondaryMileageRate: 0.67,
    mileageThreshold: 5000,
    mileagePeriods: [
      { label: '2026 Provinces — first 5,000 km', rate: 0.73, unit: 'km' },
      { label: '2026 Provinces — after 5,000 km', rate: 0.67, unit: 'km' },
      { label: '2026 Territories — first 5,000 km', rate: 0.77, unit: 'km' },
      { label: '2026 Territories — after 5,000 km', rate: 0.71, unit: 'km' },
    ],
    effectiveDateLabel: '2026 calendar year',
    lastChecked: 'December 2026',
    sourceTitle: 'CRA Automobile Allowance Rates',
    sourceUrl:
      'https://www.canada.ca/en/revenue-agency/services/tax/businesses/topics/payroll/benefits-allowances/automobile/automobile-motor-vehicle-allowances/automobile-allowance-rates.html',
    limitations: 'CRA reasonable per-kilometre limits determine tax-exempt employee reimbursements and deductible limits. They do not dictate what you may charge clients for service travel.',
  },
  AUD: {
    code: 'AUD',
    country: 'Australia',
    shortLabel: 'AU (AUD)',
    symbol: 'A$',
    locale: 'en-AU',
    defaultDistanceUnit: 'km',
    defaultTaxName: 'GST',
    defaultTaxRate: 10,
    taxNote: 'Standard Australian GST is 10% for GST-registered businesses. Adjust to 0% if your business is not required to be registered for GST.',
    agencyName: 'ATO',
    mileageRateLabel: 'ATO Cents per Kilometre Rate (2026–27)',
    defaultMileageRate: 0.91,
    mileageThreshold: 5000,
    mileagePeriods: [
      { label: '2026–27 income year (max 5,000 km)', rate: 0.91, unit: 'km' },
      { label: '2025–26 income year (max 5,000 km)', rate: 0.88, unit: 'km' },
    ],
    effectiveDateLabel: '2026–27 Australian financial year (July 1, 2026 – June 30, 2027)',
    lastChecked: 'December 2026',
    sourceTitle: 'ATO Cents per Kilometre Method',
    sourceUrl:
      'https://www.ato.gov.au/individuals-and-families/income-deductions-offsets-and-records/deductions-you-can-claim/cars-transport-and-travel/motor-vehicle-and-car-expenses/expenses-for-a-car-you-own-or-lease/cents-per-kilometre-method',
    limitations: 'The ATO cents-per-kilometre deduction is capped at 5,000 work-related kilometres per car per year and covers fuel, insurance, servicing, and depreciation combined.',
  },
};

export const CURRENCY_LIST: CurrencyCode[] = ['USD', 'GBP', 'CAD', 'AUD'];

export const MI_TO_KM = 1.609344;
export const KM_TO_MI = 1 / MI_TO_KM;

export function convertDistance(value: number, from: DistanceUnit, to: DistanceUnit): number {
  if (!Number.isFinite(value)) return 0;
  if (from === to) return value;
  return from === 'mi' ? value * MI_TO_KM : value * KM_TO_MI;
}

export function convertRatePerDistance(rate: number, from: DistanceUnit, to: DistanceUnit): number {
  if (!Number.isFinite(rate)) return 0;
  if (from === to) return rate;
  // $/mi -> $/km divides by 1.609344; $/km -> $/mi multiplies by 1.609344
  return from === 'mi' ? rate / MI_TO_KM : rate * MI_TO_KM;
}

export function formatCurrency(amount: number, currency: CurrencyCode, decimals = 2): string {
  const safe = Number.isFinite(amount) ? amount : 0;
  const info = REGIONS[currency];
  try {
    return new Intl.NumberFormat(info.locale, {
      style: 'currency',
      currency,
      minimumFractionDigits: decimals,
      maximumFractionDigits: decimals,
    }).format(safe);
  } catch {
    return `${info.symbol}${safe.toFixed(decimals)}`;
  }
}

export function formatPercent(value: number, decimals = 1): string {
  const safe = Number.isFinite(value) ? value : 0;
  return `${safe.toFixed(decimals)}%`;
}

export function formatNumber(value: number, decimals = 2): string {
  const safe = Number.isFinite(value) ? value : 0;
  return safe.toLocaleString('en-US', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });
}

export function safeNum(value: number, fallback = 0): number {
  return Number.isFinite(value) ? value : fallback;
}

export function clampNonNegative(value: number): number {
  if (!Number.isFinite(value) || value < 0) return 0;
  return value;
}
