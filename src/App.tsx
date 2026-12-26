import { useEffect } from 'react';
import { RouterProvider, Link, useRouter } from './lib/router';
import { AppPreferencesProvider } from './lib/theme-currency';
import { SiteLayout } from './components/Shell';
import { updatePageSeo } from './lib/seo';
import { getCalculatorById, getCategoryById } from './data/catalog';
import { GUIDES_BY_SLUG } from './data/guides';
import { HomePage } from './pages/HomePage';
import { ToolCategoryPage, ToolsDirectoryPage } from './pages/ToolsPages';
import { GuideDetailPage, GuidesIndexPage, TemplatesPage } from './pages/GuidesAndTemplatesPages';
import {
  AboutPage,
  ContactPage,
  DisclaimerPage,
  EditorialPolicyPage,
  HtmlSitemapPage,
  PrivacyPolicyPage,
  SourcesMethodologyPage,
  TermsPage,
} from './pages/TrustAndInfoPages';
import {
  BillableHourlyRateCalculator,
  MinimumServicePriceCalculator,
  TravelCostCalculator,
  TrueServiceCallCostCalculator,
} from './components/calculators/CoreCostCalculators';
import {
  JobQuoteBuilderCalculator,
  MaintenancePlanPricingCalculator,
  MultiVisitJobCostCalculator,
  TechnicianCapacityCalculator,
} from './components/calculators/QuoteAndProjectCalculators';
import {
  CallbackCostCalculator,
  EstimateVsActualCalculator,
  PaymentFeeCalculator,
  RepeatServicePricingCalculator,
} from './components/calculators/AnalysisAndRecurringCalculators';
import type { CalculatorCategoryId, RouteMeta } from './lib/types';

function resolveRouteMeta(pathname: string): RouteMeta {
  if (pathname === '/') {
    return {
      title: 'WorkQuoteLab – Service Business Costing & Pricing Tools',
      description: 'Know your costs and quote with confidence. Free job costing, pricing, travel, and profitability calculators, guides, and templates for service businesses.',
      canonicalPath: '/',
    };
  }
  if (pathname === '/tools/') {
    return {
      title: 'All 12 Service Business Calculators – WorkQuoteLab',
      description: 'Browse all 12 job costing, pricing, vehicle travel, quote building, capacity, and profitability calculators across USD, GBP, CAD, and AUD.',
      canonicalPath: '/tools/',
      breadcrumbs: [{ label: 'Home', path: '/' }, { label: 'Tools', path: '/tools/' }],
    };
  }
  if (pathname.startsWith('/tools/')) {
    const slug = pathname.replace('/tools/', '').replace(/\/$/, '') as CalculatorCategoryId;
    const cat = getCategoryById(slug);
    if (cat) {
      return {
        title: `${cat.title} Calculators – WorkQuoteLab`,
        description: cat.description,
        canonicalPath: cat.path,
        breadcrumbs: [{ label: 'Home', path: '/' }, { label: 'Tools', path: '/tools/' }, { label: cat.shortTitle, path: cat.path }],
      };
    }
  }
  if (pathname.startsWith('/calculators/')) {
    const slug = pathname.replace('/calculators/', '').replace(/\/$/, '');
    const calc = getCalculatorById(slug);
    if (calc) {
      const cat = getCategoryById(calc.category);
      return {
        title: `${calc.title} – WorkQuoteLab`,
        description: calc.summary,
        canonicalPath: calc.path,
        breadcrumbs: [
          { label: 'Home', path: '/' },
          { label: 'Tools', path: '/tools/' },
          ...(cat ? [{ label: cat.shortTitle, path: cat.path }] : []),
          { label: calc.shortTitle, path: calc.path },
        ],
      };
    }
  }
  if (pathname === '/guides/') {
    return {
      title: 'Service Business Pricing & Costing Guides – WorkQuoteLab',
      description: 'Explore 30 researched guides with worked examples, tables, checklists, and official references for mobile and field-service businesses.',
      canonicalPath: '/guides/',
      breadcrumbs: [{ label: 'Home', path: '/' }, { label: 'Guides', path: '/guides/' }],
    };
  }
  if (pathname.startsWith('/guides/')) {
    const slug = pathname.replace('/guides/', '').replace(/\/$/, '');
    const guide = GUIDES_BY_SLUG[slug];
    if (guide) {
      return {
        title: `${guide.title} – WorkQuoteLab`,
        description: guide.summary,
        canonicalPath: guide.path,
        breadcrumbs: [{ label: 'Home', path: '/' }, { label: 'Guides', path: '/guides/' }, { label: guide.title, path: guide.path }],
      };
    }
  }

  const staticMeta: Record<string, RouteMeta> = {
    '/templates/': {
      title: 'Free Service Business Templates (XLSX, CSV, PDF) – WorkQuoteLab',
      description: 'Download 8 free original quote, job costing, daily worksheet, vehicle tracker, checklist, and contract planning templates.',
      canonicalPath: '/templates/',
      breadcrumbs: [{ label: 'Home', path: '/' }, { label: 'Templates', path: '/templates/' }],
    },
    '/about/': {
      title: 'About WorkQuoteLab – Mission & Audience',
      description: 'Learn why WorkQuoteLab was built for English-speaking mobile and field-service businesses across the US, UK, Canada, and Australia.',
      canonicalPath: '/about/',
      breadcrumbs: [{ label: 'Home', path: '/' }, { label: 'About', path: '/about/' }],
    },
    '/contact/': {
      title: 'Contact WorkQuoteLab',
      description: 'Send calculator feedback, formula checks, or regional benchmark update notes to WorkQuoteLab.',
      canonicalPath: '/contact/',
      breadcrumbs: [{ label: 'Home', path: '/' }, { label: 'Contact', path: '/contact/' }],
    },
    '/editorial-policy/': {
      title: 'Editorial Policy – WorkQuoteLab',
      description: 'How WorkQuoteLab researches, verifies, reviews, and updates calculators, guides, and official benchmarks.',
      canonicalPath: '/editorial-policy/',
      breadcrumbs: [{ label: 'Home', path: '/' }, { label: 'Editorial Policy', path: '/editorial-policy/' }],
    },
    '/sources-methodology/': {
      title: 'Sources & Methodology – WorkQuoteLab',
      description: 'Official 2026 IRS, HMRC, CRA, and ATO mileage rate references, core formulas, assumptions, and limitations.',
      canonicalPath: '/sources-methodology/',
      breadcrumbs: [{ label: 'Home', path: '/' }, { label: 'Sources & Methodology', path: '/sources-methodology/' }],
    },
    '/privacy-policy/': {
      title: 'Privacy Policy – WorkQuoteLab',
      description: 'Accurate details on local-first browser processing, localStorage preferences, and downloads on WorkQuoteLab.',
      canonicalPath: '/privacy-policy/',
      breadcrumbs: [{ label: 'Home', path: '/' }, { label: 'Privacy Policy', path: '/privacy-policy/' }],
    },
    '/terms/': {
      title: 'Terms of Use – WorkQuoteLab',
      description: 'Terms and user responsibilities for WorkQuoteLab calculators, guides, and downloadable templates.',
      canonicalPath: '/terms/',
      breadcrumbs: [{ label: 'Home', path: '/' }, { label: 'Terms of Use', path: '/terms/' }],
    },
    '/disclaimer/': {
      title: 'Disclaimer – WorkQuoteLab',
      description: 'Educational disclaimer clarifying that WorkQuoteLab tools do not constitute tax, legal, or accounting advice.',
      canonicalPath: '/disclaimer/',
      breadcrumbs: [{ label: 'Home', path: '/' }, { label: 'Disclaimer', path: '/disclaimer/' }],
    },
    '/sitemap/': {
      title: 'HTML Sitemap – WorkQuoteLab',
      description: 'Browse every page, calculator category, interactive tool, and practical guide on WorkQuoteLab.',
      canonicalPath: '/sitemap/',
      breadcrumbs: [{ label: 'Home', path: '/' }, { label: 'Sitemap', path: '/sitemap/' }],
    },
  };

  return (
    staticMeta[pathname] || {
      title: 'Page Not Found – WorkQuoteLab',
      description: 'The requested page could not be found. Browse WorkQuoteLab calculators and guides.',
      canonicalPath: pathname,
      noIndex: true,
    }
  );
}

function RouteView() {
  const { pathname } = useRouter();

  useEffect(() => {
    updatePageSeo(resolveRouteMeta(pathname));
  }, [pathname]);

  switch (pathname) {
    case '/':
      return <HomePage />;
    case '/tools/':
      return <ToolsDirectoryPage />;
    case '/tools/service-cost/':
      return <ToolCategoryPage categoryId="service-cost" />;
    case '/tools/pricing-profit/':
      return <ToolCategoryPage categoryId="pricing-profit" />;
    case '/tools/travel-vehicle/':
      return <ToolCategoryPage categoryId="travel-vehicle" />;
    case '/tools/job-management/':
      return <ToolCategoryPage categoryId="job-management" />;
    case '/tools/quotes-invoices/':
      return <ToolCategoryPage categoryId="quotes-invoices" />;
    case '/tools/business-planning/':
      return <ToolCategoryPage categoryId="business-planning" />;
    case '/calculators/true-service-call-cost/':
      return <TrueServiceCallCostCalculator />;
    case '/calculators/minimum-service-price/':
      return <MinimumServicePriceCalculator />;
    case '/calculators/travel-cost/':
      return <TravelCostCalculator />;
    case '/calculators/billable-hourly-rate/':
      return <BillableHourlyRateCalculator />;
    case '/calculators/job-profitability/':
      return <JobQuoteBuilderCalculator />;
    case '/calculators/multi-visit-job-cost/':
      return <MultiVisitJobCostCalculator />;
    case '/calculators/technician-capacity/':
      return <TechnicianCapacityCalculator />;
    case '/calculators/maintenance-plan-pricing/':
      return <MaintenancePlanPricingCalculator />;
    case '/calculators/estimate-vs-actual/':
      return <EstimateVsActualCalculator />;
    case '/calculators/callback-cost/':
      return <CallbackCostCalculator />;
    case '/calculators/payment-fee/':
      return <PaymentFeeCalculator />;
    case '/calculators/repeat-service-pricing/':
      return <RepeatServicePricingCalculator />;
    case '/guides/':
      return <GuidesIndexPage />;
    case '/templates/':
      return <TemplatesPage />;
    case '/about/':
      return <AboutPage />;
    case '/contact/':
      return <ContactPage />;
    case '/editorial-policy/':
      return <EditorialPolicyPage />;
    case '/sources-methodology/':
      return <SourcesMethodologyPage />;
    case '/privacy-policy/':
      return <PrivacyPolicyPage />;
    case '/terms/':
      return <TermsPage />;
    case '/disclaimer/':
      return <DisclaimerPage />;
    case '/sitemap/':
      return <HtmlSitemapPage />;
  }

  if (pathname.startsWith('/guides/')) {
    const slug = pathname.replace('/guides/', '').replace(/\/$/, '');
    const guide = GUIDES_BY_SLUG[slug];
    if (guide) {
      return <GuideDetailPage guide={guide} />;
    }
  }

  return (
    <div className="mx-auto max-w-[700px] px-4 py-20 text-center space-y-4">
      <h1 className="text-3xl font-bold text-slate-900 dark:text-white">Page not found</h1>
      <p className="text-sm text-slate-600 dark:text-slate-400">
        We couldn’t find <span className="font-mono">{pathname}</span>. Try browsing all 12 calculators or returning to the homepage.
      </p>
      <div className="flex items-center justify-center gap-3 pt-2">
        <Link to="/" className="btn-primary">Return Home</Link>
        <Link to="/tools/" className="btn-secondary">Browse All Tools</Link>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <AppPreferencesProvider>
      <RouterProvider>
        <SiteLayout>
          <RouteView />
        </SiteLayout>
      </RouterProvider>
    </AppPreferencesProvider>
  );
}
