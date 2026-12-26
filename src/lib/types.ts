export type CurrencyCode = 'USD' | 'GBP' | 'CAD' | 'AUD';

export type DistanceUnit = 'mi' | 'km';

export type CalculatorCategoryId =
  | 'service-cost'
  | 'pricing-profit'
  | 'travel-vehicle'
  | 'job-management'
  | 'quotes-invoices'
  | 'business-planning';

export type GuideCategoryId =
  | 'job-costing'
  | 'service-pricing'
  | 'travel-costs'
  | 'quotes-estimates'
  | 'profit-management'
  | 'business-operations';

export interface OfficialRatePeriod {
  label: string;
  rate: number;
  unit: DistanceUnit;
  tierNote?: string;
}

export interface RegionInfo {
  code: CurrencyCode;
  country: string;
  shortLabel: string;
  symbol: string;
  locale: string;
  defaultDistanceUnit: DistanceUnit;
  defaultTaxName: string;
  defaultTaxRate: number;
  taxNote: string;
  agencyName: string;
  mileageRateLabel: string;
  defaultMileageRate: number;
  secondaryMileageRate?: number;
  mileageThreshold?: number;
  mileagePeriods: OfficialRatePeriod[];
  effectiveDateLabel: string;
  lastChecked: string;
  sourceTitle: string;
  sourceUrl: string;
  limitations: string;
}

export interface CalculatorMeta {
  id: string;
  slug: string;
  path: string;
  title: string;
  shortTitle: string;
  category: CalculatorCategoryId;
  summary: string;
  audience: string;
  featured?: boolean;
  keywords: string[];
  relatedCalculators: string[];
  relatedGuides: string[];
  iconKey:
    | 'calculator'
    | 'tag'
    | 'truck'
    | 'clock'
    | 'file'
    | 'layers'
    | 'users'
    | 'shield'
    | 'scale'
    | 'rotate'
    | 'card'
    | 'repeat';
}

export interface ToolCategoryMeta {
  id: CalculatorCategoryId;
  slug: string;
  path: string;
  title: string;
  shortTitle: string;
  description: string;
  intro: string;
  bestFor: string;
}

export interface GuideCategoryMeta {
  id: GuideCategoryId;
  slug: string;
  title: string;
  description: string;
}

export interface GuideTable {
  caption: string;
  headers: string[];
  rows: string[][];
}

export interface GuideSource {
  label: string;
  url: string;
  note: string;
}

export interface GuideArticle {
  slug: string;
  path: string;
  title: string;
  category: GuideCategoryId;
  summary: string;
  readMinutes: number;
  lastReviewed: string;
  author: string;
  reviewer: string;
  featured?: boolean;
  imageKey?: 'costing' | 'fleet' | 'quoting';
  keyTakeaways: string[];
  sections: {
    heading: string;
    paragraphs: string[];
  }[];
  workedExample: {
    title: string;
    scenario: string;
    steps: { label: string; value: string; note?: string }[];
    conclusion: string;
  };
  table: GuideTable;
  checklist: string[];
  relatedCalculators: string[];
  sources: GuideSource[];
}

export interface TemplateItem {
  id: string;
  title: string;
  category: string;
  summary: string;
  bestFor: string;
  formats: ('XLSX' | 'CSV' | 'PDF')[];
  columns: string[];
  sampleRowCount: number;
  relatedCalculatorPath: string;
}

export interface BreadcrumbItem {
  label: string;
  path: string;
}

export interface RouteMeta {
  title: string;
  description: string;
  canonicalPath: string;
  breadcrumbs?: BreadcrumbItem[];
  noIndex?: boolean;
}

export interface PdfReportRow {
  label: string;
  value: string;
  note?: string;
}

export interface PdfReportSection {
  title: string;
  rows: PdfReportRow[];
}
