import type { GuideArticle } from '../lib/types';

export const GUIDES_PART_1: GuideArticle[] = [
  /* -------------------- CATEGORY 1: JOB COSTING (5) -------------------- */
  {
    slug: 'true-cost-of-a-service-call',
    path: '/guides/true-cost-of-a-service-call/',
    title: 'How to Calculate the True Cost of a Service Call',
    category: 'job-costing',
    summary: 'Break down loaded labor, travel time, vehicle operating cost, parts, consumables, and overhead so every dispatch pays for itself.',
    readMinutes: 6,
    lastReviewed: 'December 2026',
    author: 'WorkQuoteLab Editorial Team',
    reviewer: 'Costing Methodology Review',
    featured: true,
    imageKey: 'costing',
    keyTakeaways: [
      'Hourly wage alone understates labor cost because payroll taxes, insurance, paid leave, and benefits add a real employer burden.',
      'Drive time and vehicle wear belong inside the service-call floor, not absorbed silently out of labor profit.',
      'Allocate fixed overhead across realistic billable hours rather than paid calendar hours.',
    ],
    sections: [
      {
        heading: 'Why service calls lose money even when crews stay busy',
        paragraphs: [
          'A service business can maintain a full schedule and still struggle with cash flow when quotes cover only on-site labor and invoiceable parts. Every mobile call consumes invisible costs before a wrench turns: dispatch scheduling, vehicle fuel and depreciation, parking, shop supplies, commercial insurance, and employer payroll obligations.',
          'Separating direct job cost from allocated overhead lets you see the true break-even floor of a call. Once you know that floor, profit margin becomes a deliberate choice instead of guesswork.',
        ],
      },
      {
        heading: 'Six cost buckets to include on every service call',
        paragraphs: [
          'Group each call into six clear categories: on-site loaded labor, travel-time loaded labor, vehicle operating cost plus tolls/parking, direct parts and consumables, specialty equipment wear, and business overhead. Using the same six buckets across quotes and post-job reviews makes variance immediately visible.',
        ],
      },
    ],
    workedExample: {
      title: 'Single-Technician 2-Hour Repair Call (USD Example)',
      scenario: 'One technician paid $34/hr base (24% burden) drives 24 miles round trip (0.75 hr) with $60 in parts/consumables, $18 tool wear, $8 parking, and $32/hr overhead.',
      steps: [
        { label: 'Loaded hourly wage', value: '$42.16/hr', note: '$34 × 1.24' },
        { label: 'On-site + travel labor (2.75 hrs)', value: '$115.94', note: '2.0h on-site + 0.75h drive' },
        { label: 'Vehicle + parking (24 mi @ $0.76)', value: '$26.24', note: '$18.24 mileage + $8 parking' },
        { label: 'Parts, consumables & equipment', value: '$78.00', note: '$60 materials + $18 equipment' },
        { label: 'Overhead allocation (2.75 hrs × $32)', value: '$88.00' },
        { label: 'Break-even call cost', value: '$308.18', note: 'At 25% net margin, quote $410.91 ex-tax' },
      ],
      conclusion: 'Charging $250 for this call would leave a $58.18 loss before tax—even though parts and direct wages appeared covered.',
    },
    table: {
      caption: 'Core Cost Buckets for Mobile Service Calls',
      headers: ['Cost Category', 'Common Examples', 'Where Businesses Underestimate'],
      rows: [
        ['Loaded Labor', 'Base wage, payroll tax, workers comp, leave', 'Forgetting employer burden & travel time'],
        ['Vehicle & Route', 'Fuel, tyres, depreciation, parking, tolls', 'Using fuel-only cost instead of full per-mile cost'],
        ['Materials', 'Parts, fasteners, sealants, rags, blades', 'Omitting small consumables from every job'],
        ['Equipment', 'Diagnostic meters, pumps, saws, calibration', 'Assuming tools last forever with zero replacement cost'],
        ['Overhead', 'Insurance, software, office, marketing, accounting', 'Dividing overhead by 2,080 hrs instead of billable hrs'],
      ],
    },
    checklist: [
      'Confirm employer payroll burden percentage with your accountant or payroll provider.',
      'Measure realistic round-trip distance and drive time for typical service zones.',
      'Add a fixed consumable line for adhesives, tape, fasteners, and protective gear.',
      'Verify overhead recovery against annual profit-and-loss statements.',
    ],
    relatedCalculators: ['true-service-call-cost', 'minimum-service-price'],
    sources: [
      { label: 'IRS Standard Mileage Rates (2026)', url: 'https://www.irs.gov/tax-professionals/standard-mileage-rates', note: 'Benchmark reference for US business mileage rate ($0.76/mi Jul–Dec 2026).' },
      { label: 'SBA Manage Your Finances', url: 'https://www.sba.gov/business-guide/manage-your-business/manage-your-finances', note: 'General small-business budgeting and cash-flow principles.' },
    ],
  },
  {
    slug: 'overhead-allocation-for-mobile-trades',
    path: '/guides/overhead-allocation-for-mobile-trades/',
    title: 'Overhead Allocation Methods for Mobile Trade Businesses',
    category: 'job-costing',
    summary: 'Turn annual fixed expenses—insurance, software, admin, yard rent, and advertising—into a practical hourly or per-job recovery rate.',
    readMinutes: 5,
    lastReviewed: 'December 2026',
    author: 'WorkQuoteLab Editorial Team',
    reviewer: 'Costing Methodology Review',
    keyTakeaways: [
      'Divide annual overhead by realistic billable hours, not scheduled payroll hours.',
      'Revisit your overhead rate every six months or whenever you add vehicles, staff, or software.',
    ],
    sections: [
      {
        heading: 'Hourly overhead recovery vs. percentage markup',
        paragraphs: [
          'Two simple methods dominate field service: hourly overhead recovery (fixed overhead ÷ billable hours) and revenue-percentage overhead (overhead ÷ total revenue). Hourly recovery works best when labor dominates a job, such as cleaning, inspections, and diagnostics. A percentage approach suits material-heavy installations where expensive equipment would distort pure labor hours.',
        ],
      },
      {
        heading: 'What belongs in overhead (and what stays direct)',
        paragraphs: [
          'Keep expenses that can be tied to a specific job—parts, permits, subcontracted crane lifts—as direct costs. Keep expenses that continue even when no job runs—general liability insurance, dispatch software, accounting fees, phone plans, advertising, and non-billable office wages—in overhead.',
        ],
      },
    ],
    workedExample: {
      title: 'Two-Van Team Hourly Overhead Rate (GBP Example)',
      scenario: 'A two-technician firm spends £48,000/yr in fixed overhead and achieves 1,250 billable hours per technician (2,500 combined billable hours).',
      steps: [
        { label: 'Annual fixed overhead', value: '£48,000' },
        { label: 'Combined billable hours', value: '2,500 hrs', note: '2 techs × 1,250 hrs' },
        { label: 'Overhead per billable hour', value: '£19.20/hr', note: '£48,000 ÷ 2,500' },
      ],
      conclusion: 'Every billable hour must recover £19.20 before wages, materials, or profit are counted.',
    },
    table: {
      caption: 'Common Overhead Line Items',
      headers: ['Category', 'Typical Items', 'Review Cadence'],
      rows: [
        ['Insurance & Compliance', 'Public liability, commercial auto, licensing', 'Annual renewal'],
        ['Software & Comms', 'Field service app, accounting, phone, web hosting', 'Semi-annual'],
        ['Admin & Support', 'Bookkeeping, legal, office/storage rent', 'Quarterly'],
        ['Customer Acquisition', 'Local listings, ads, uniforms, signage', 'Quarterly'],
      ],
    },
    checklist: [
      'Pull the last 12 months of non-job-specific expenses from your bank or accounting ledger.',
      'Exclude owner draw/wages from overhead if you already charge them under labor.',
      'Update quotes immediately after adding a lease, van payment, or admin hire.',
    ],
    relatedCalculators: ['billable-hourly-rate', 'true-service-call-cost'],
    sources: [
      { label: 'GOV.UK Business Finance & Support', url: 'https://www.gov.uk/business-finance-support', note: 'UK guidance on small business financial planning.' },
    ],
  },
  {
    slug: 'dispatch-fee-vs-hourly-rate',
    path: '/guides/dispatch-fee-vs-hourly-rate/',
    title: 'Dispatch Fee vs. Higher Hourly Rate: How to Recover Truck Rolls',
    category: 'job-costing',
    summary: 'Compare flat call-out fees, minimum charges, and blended hourly rates across short diagnostics and longer installations.',
    readMinutes: 5,
    lastReviewed: 'December 2026',
    author: 'WorkQuoteLab Editorial Team',
    reviewer: 'Costing Methodology Review',
    keyTakeaways: [
      'Short 30-minute repairs lose money under pure hourly billing without a minimum or dispatch fee.',
      'Clear upfront disclosure prevents customer pushback when invoices arrive.',
    ],
    sections: [
      {
        heading: 'Why short calls distort blended hourly rates',
        paragraphs: [
          'If your technician spends 40 minutes driving and 20 minutes fixing a thermostat, charging one standard hourly rate rarely recovers both the truck roll and your admin time. A separate dispatch/call-out fee ensures even a quick diagnosis contributes positively.',
        ],
      },
      {
        heading: 'Choosing the right structure for your market',
        paragraphs: [
          'Emergency trades (locksmiths, plumbers, HVAC) commonly pair a modest call-out fee with flat-rate repair pricing. Scheduled maintenance teams often build travel into a minimum one-hour or two-hour visit fee so quotes stay easy to explain over the phone.',
        ],
      },
    ],
    workedExample: {
      title: 'Comparing Short 0.5-Hour Repair Call Revenue',
      scenario: 'Cost to roll a van 30 min each way plus 30 min on-site work = $165 total cost.',
      steps: [
        { label: 'Pure hourly ($120/hr × 0.5 hr)', value: '$60.00', note: 'Loss of $105.00' },
        { label: 'Dispatch $95 + 1-hr min ($120)', value: '$215.00', note: 'Profit of $50.00 (23.3% margin)' },
      ],
      conclusion: 'A dispatch fee or minimum charge protects margin specifically on small jobs that consume high travel ratios.',
    },
    table: {
      caption: 'Call-Out Pricing Structures Compared',
      headers: ['Structure', 'Best For', 'Main Advantage', 'Watch Out For'],
      rows: [
        ['Dispatch Fee + Repair', 'Emergency / diagnostics', 'Covers arrival even if declined', 'Needs clear phone disclosure'],
        ['Minimum 1–2 Hour Fee', 'Handyman & light trades', 'Simple for customers to understand', 'Long-distance trips still need zones'],
        ['Blended Hourly Rate', 'Long 4–8 hr installs', 'Clean invoice presentation', 'Under-recovers quick 30-min calls'],
      ],
    },
    checklist: [
      'State any call-out or minimum charge in writing during booking confirmation.',
      'Clarify whether diagnostic fees are credited toward approved repairs.',
      'Add zone surcharges for outer-ring travel exceeding your core radius.',
    ],
    relatedCalculators: ['true-service-call-cost', 'travel-cost'],
    sources: [
      { label: 'FTC Pricing Guidance (US)', url: 'https://www.ftc.gov/business-guidance', note: 'Transparent pricing disclosure principles for consumer services.' },
    ],
  },
  {
    slug: 'quoting-multi-visit-projects',
    path: '/guides/quoting-multi-visit-projects/',
    title: 'How to Cost Multi-Visit Projects Without Losing Margin on Return Trips',
    category: 'job-costing',
    summary: 'Account for mobilization, teardown, waiting time, multiple vehicle trips, and commissioning visits inside one accurate project budget.',
    readMinutes: 5,
    lastReviewed: 'December 2026',
    author: 'WorkQuoteLab Editorial Team',
    reviewer: 'Costing Methodology Review',
    keyTakeaways: [
      'Splitting an 8-hour job across two separate days doubles mobilization and travel overhead.',
      'Always budget commissioning and client walkthrough time explicitly.',
    ],
    sections: [
      {
        heading: 'The hidden multiplier of split schedules',
        paragraphs: [
          'Estimators often add up total wrench hours without counting how many mornings a crew must load tools, drive through traffic, unload, clean up, and drive back. Three visits mean three times the setup and cleanup overhead of a single continuous day.',
        ],
      },
      {
        heading: 'Adding a parts-delay contingency trip',
        paragraphs: [
          'When working on older properties or custom fixtures, one backordered item can force an unscheduled return trip. Flagging realistic contingency hours during quoting protects margin without surprising customers.',
        ],
      },
    ],
    workedExample: {
      title: 'Cost Impact of One Unplanned Return Visit (CAD Example)',
      scenario: 'A 3-visit install originally quoted at CA$2,450 incurs one unplanned 1.5-hr trip (40 km round trip) for a missing bracket.',
      steps: [
        { label: 'Unplanned labor + overhead (1.5 hrs @ CA$80)', value: 'CA$120.00' },
        { label: 'Vehicle (40 km @ CA$0.73) + parking', value: 'CA$39.20' },
        { label: 'Total unplanned trip cost', value: 'CA$159.20', note: '6.5% pure margin lost' },
      ],
      conclusion: 'One extra errand cuts project net margin by 6.5 percentage points unless billed as a customer-requested delay.',
    },
    table: {
      caption: 'Single-Visit vs. Three-Visit Cost Drivers',
      headers: ['Cost Driver', 'Single Visit', 'Three Separate Visits'],
      rows: [
        ['Tool load & site cleanup', '1× per job', '3× per job'],
        ['Round-trip fuel & wear', '1× per job', '3× per job'],
        ['Parking & toll fees', '1× per job', '3× per job'],
        ['Customer coordination', '1 arrival window', '3 arrival windows'],
      ],
    },
    checklist: [
      'List every planned visit row-by-row with crew size and distance.',
      'Pre-stage parts in the warehouse before scheduling Day 1.',
      'Use deposit/milestone billing tied to major site phases.',
    ],
    relatedCalculators: ['multi-visit-job-cost', 'estimate-vs-actual'],
    sources: [
      { label: 'CRA Automobile Allowance Rates (2026)', url: 'https://www.canada.ca/en/revenue-agency/services/tax/businesses/topics/payroll/benefits-allowances/automobile/automobile-motor-vehicle-allowances/automobile-allowance-rates.html', note: 'Canadian per-km benchmark ($0.73/km first 5,000 km in 2026).' },
    ],
  },
  {
    slug: 'true-financial-impact-of-callbacks',
    path: '/guides/true-financial-impact-of-callbacks/',
    title: 'Calculating the True Financial Impact of Callbacks and Rework',
    category: 'job-costing',
    summary: 'Measure direct warranty cost plus how many profitable service calls are needed to recover a single unpaid return visit.',
    readMinutes: 5,
    lastReviewed: 'December 2026',
    author: 'WorkQuoteLab Editorial Team',
    reviewer: 'Costing Methodology Review',
    keyTakeaways: [
      'A callback costs double: the direct loss of the return trip plus the paid call your technician could not run.',
      'Tracking root causes separates defective parts from rushed checklists.',
    ],
    sections: [
      {
        heading: 'Why callbacks hurt margin harder than discounts',
        paragraphs: [
          'A customer discount trims revenue once. A callback hits twice: it consumes unbilled labor, fuel, overhead, and replacement parts while displacing a revenue-generating appointment during peak hours.',
        ],
      },
      {
        heading: 'Recording callbacks systematically',
        paragraphs: [
          'Log every return visit inside a dedicated callback sheet rather than blending it into general payroll. Categorize whether the root cause was workmanship, part defect, unclear scope, or customer misuse so training and vendor claims improve immediately.',
        ],
      },
    ],
    workedExample: {
      title: 'Jobs Needed to Offset One Callback (AUD Example)',
      scenario: 'Average normal job profit is A$185. A 2-hour warranty callback costs A$104 labor, A$56 overhead, A$28 travel, A$72 parts, and A$40 goodwill credit.',
      steps: [
        { label: 'Total direct callback cost', value: 'A$300.00' },
        { label: 'Normal profit per paid job', value: 'A$185.00' },
        { label: 'Paid jobs needed just to break even', value: '2 jobs', note: 'Ceiling(300 ÷ 185) = 2' },
      ],
      conclusion: 'Eliminating just two callbacks per month saves A$7,200 per year in direct costs alone.',
    },
    table: {
      caption: 'Common Callback Categories & Fixes',
      headers: ['Root Cause', 'Share Action', 'Preventative Step'],
      rows: [
        ['Rushed testing', 'Missed leak or setting', 'Mandatory signed completion checklist'],
        ['Part failure', 'Track vendor RMA', 'Document serial numbers & claim warranty credit'],
        ['Miscommunication', 'Client expected extra work', 'Clear written exclusions before starting'],
      ],
    },
    checklist: [
      'Assign a separate job code to unpaid warranty visits.',
      'Calculate direct rework dollars separately from customer refunds.',
      'Review recurring callback causes monthly with field staff.',
    ],
    relatedCalculators: ['callback-cost', 'maintenance-plan-pricing'],
    sources: [
      { label: 'ATO Record Keeping Guidance', url: 'https://www.ato.gov.au/businesses-and-organisations/preparing-lodging-and-paying/records-you-need-to-keep', note: 'Australian business expense and warranty documentation rules.' },
    ],
  },

  /* ------------------ CATEGORY 2: SERVICE PRICING (5) ------------------- */
  {
    slug: 'markup-vs-margin-service-businesses',
    path: '/guides/markup-vs-margin-service-businesses/',
    title: 'Markup vs. Gross Margin: The Formula Error That Drains Service Profit',
    category: 'service-pricing',
    summary: 'See the exact conversion table between markup and gross margin so you never accidentally quote a 25% margin when you aimed for 35%.',
    readMinutes: 5,
    lastReviewed: 'December 2026',
    author: 'WorkQuoteLab Editorial Team',
    reviewer: 'Pricing Formula Review',
    featured: true,
    imageKey: 'quoting',
    keyTakeaways: [
      'Markup adds a percentage to cost; margin measures profit as a percentage of selling price.',
      'A 50% markup equals a 33.3% gross margin—never 50% margin.',
    ],
    sections: [
      {
        heading: 'Two different denominators',
        paragraphs: [
          'Markup divides profit by cost. Gross margin divides profit by selling price. Because selling price is larger than cost (on any profitable job), gross margin is always a smaller percentage than markup for the exact same dollar profit.',
        ],
      },
      {
        heading: 'Fast mental checks before sending quotes',
        paragraphs: [
          'If your overhead requires a 35% gross margin and you simply multiply costs by 1.35, you only earn a 25.9% gross margin—leaving a 9.1-point hole across every job that year. Always divide by (1 − target margin) when setting price.',
        ],
      },
    ],
    workedExample: {
      title: 'Target 35% Gross Margin on a $400 Job Cost',
      scenario: 'Job cost (labor + travel + materials + overhead) = $400. Goal: 35% gross margin.',
      steps: [
        { label: 'Incorrect (35% markup: $400 × 1.35)', value: '$540.00', note: 'Actual margin is only 25.9%' },
        { label: 'Correct (35% margin: $400 ÷ 0.65)', value: '$615.38', note: 'Profit $215.38 = 35.0% margin' },
        { label: 'Revenue shortfall avoided', value: '$75.38', note: 'Per single job' },
      ],
      conclusion: 'Use markup-to-margin conversion consistently across both parts and labor.',
    },
    table: {
      caption: 'Quick Markup vs. Gross Margin Reference Table',
      headers: ['Markup on Cost', 'Price Multiplier', 'Resulting Gross Margin'],
      rows: [
        ['25%', '1.25×', '20.0%'],
        ['33.3%', '1.333×', '25.0%'],
        ['42.9%', '1.429×', '30.0%'],
        ['53.8%', '1.538×', '35.0%'],
        ['66.7%', '1.667×', '40.0%'],
        ['100%', '2.00×', '50.0%'],
      ],
    },
    checklist: [
      'Standardize whether your team speaks in margin or markup in internal meetings.',
      'Calculate margin on ex-tax selling prices so collected sales tax never inflates ratios.',
      'Test discount percentages against remaining gross margin before approving.',
    ],
    relatedCalculators: ['minimum-service-price', 'job-profitability'],
    sources: [
      { label: 'AccountingTools Margin vs Markup', url: 'https://www.accountingtools.com/articles/markup-vs-margin', note: 'Standard financial accounting definitions.' },
    ],
  },
  {
    slug: 'why-annual-salary-divided-by-2080-fails',
    path: '/guides/why-annual-salary-divided-by-2080-fails/',
    title: 'Why Dividing Target Salary by 2,080 Hours Underprices Service Work',
    category: 'service-pricing',
    summary: 'Account for vacation, public holidays, sick days, quoting, invoicing, and unbilled travel to calculate a realistic hourly billing rate.',
    readMinutes: 6,
    lastReviewed: 'December 2026',
    author: 'WorkQuoteLab Editorial Team',
    reviewer: 'Pricing Formula Review',
    keyTakeaways: [
      'A 40-hour workweek rarely produces 40 billable hours in mobile service.',
      'Removing leave and non-billable tasks frequently puts real annual billable hours between 1,100 and 1,450.',
    ],
    sections: [
      {
        heading: 'Calendar hours are not invoiceable hours',
        paragraphs: [
          'New operators commonly take their desired $78,000 income, divide by 2,080 (52 weeks × 40 hours), get $37.50/hr, and wonder why they barely break even. The denominator ignores three weeks of vacation, public holidays, sick days, estimates, parts runs, truck maintenance, and bookkeeping.',
        ],
      },
      {
        heading: 'Building from bottom-up capacity',
        paragraphs: [
          'Start with 52 weeks, subtract leave and holidays, subtract average weekly non-billable hours, and only then divide total loaded compensation plus annual overhead plus target profit.',
        ],
      },
    ],
    workedExample: {
      title: 'Solo Operator Real Billable Rate (USD Example)',
      scenario: 'Goal: $78,000 owner pay (22% taxes/benefits = $95,160), $38,000 overhead, 18% net profit margin, 3 wks vacation, 8 holidays, 4 sick days, 12 non-billable hrs/wk.',
      steps: [
        { label: 'Active weeks (52 − 3)', value: '49 wks' },
        { label: 'Available work hours minus leave', value: '1,864 hrs' },
        { label: 'Less non-billable (49 × 12 hrs)', value: '1,276 billable hrs', note: '68.5% utilization' },
        { label: 'Required annual revenue', value: '$162,390', note: '($95,160 + $38,000) ÷ 0.82' },
        { label: 'Required billable hourly rate', value: '$127.27/hr', note: 'Break-even: $104.36/hr' },
      ],
      conclusion: 'Dividing $133,160 by 2,080 hours would have yielded $64.02/hr—nearly half the required rate.',
    },
    table: {
      caption: 'Impact of Utilization on Required Rate ($150,000 Revenue Target)',
      headers: ['Utilization Rate', 'Billable Hours / Yr', 'Required Rate / Hr'],
      rows: [
        ['80% (high shop efficiency)', '1,500 hrs', '$100.00/hr'],
        ['68% (typical mobile solo)', '1,275 hrs', '$117.65/hr'],
        ['55% (heavy quoting/travel)', '1,030 hrs', '$145.63/hr'],
      ],
    },
    checklist: [
      'Track actual billable vs. non-billable hours for two representative weeks.',
      'Re-run the rate calculation annually before sending new rate cards.',
    ],
    relatedCalculators: ['billable-hourly-rate', 'technician-capacity'],
    sources: [
      { label: 'BLS Occupational Employment Statistics', url: 'https://www.bls.gov/oes/', note: 'General US wage context; operators should use their own payroll records.' },
    ],
  },
  {
    slug: 'setting-a-minimum-service-price',
    path: '/guides/setting-a-minimum-service-price/',
    title: 'Setting a Minimum Service Price Floor You Never Cross',
    category: 'service-pricing',
    summary: 'Establish an internal walk-away price floor for quotes so rush discounts or slow weeks do not create negative-margin jobs.',
    readMinutes: 4,
    lastReviewed: 'December 2026',
    author: 'WorkQuoteLab Editorial Team',
    reviewer: 'Pricing Formula Review',
    keyTakeaways: [
      'Your price floor covers direct job costs plus overhead—never skip overhead on repeat jobs.',
      'Empowering estimators with a pre-set floor speeds approvals and prevents margin drift.',
    ],
    sections: [
      {
        heading: 'Three distinct pricing tiers',
        paragraphs: [
          'Every service business benefits from defining three internal numbers: break-even floor (0% profit, covers full costs), target quote price (achieves desired gross margin), and premium/rush price (covers overtime, after-hours disruption, or expedited supply costs).',
        ],
      },
    ],
    workedExample: {
      title: 'Internal Floor vs Target Price',
      scenario: 'Job direct cost = $260, allocated overhead = $95.',
      steps: [
        { label: 'Walk-away floor (0% margin)', value: '$355.00' },
        { label: 'Minimum approval floor (15% margin)', value: '$417.65' },
        { label: 'Standard target price (30% margin)', value: '$507.14' },
      ],
      conclusion: 'Any quote accepted below $355 actively loses cash on every completed unit.',
    },
    table: {
      caption: 'Decision Tiers for Sales & Dispatch',
      headers: ['Tier', 'Margin Target', 'Approval Rule'],
      rows: [
        ['Target Price', '28%–35%+', 'Standard quote—no approval needed'],
        ['Acceptable Band', '18%–27%', 'Only for strategic repeat/off-peak slots'],
        ['Below Floor', 'Under 15%', 'Owner review required before sending'],
      ],
    },
    checklist: [
      'Write down the walk-away floor for your top 5 most common jobs.',
      'Never quote under cost solely to keep a crew moving during minor slowdowns.',
    ],
    relatedCalculators: ['minimum-service-price', 'true-service-call-cost'],
    sources: [
      { label: 'SBA Pricing Your Product or Service', url: 'https://www.sba.gov/business-guide/launch-your-business', note: 'Small business pricing fundamentals.' },
    ],
  },
  {
    slug: 'cost-of-discounting-quotes',
    path: '/guides/cost-of-discounting-quotes/',
    title: 'How Much Extra Volume Does a 10% Discount Actually Require?',
    category: 'service-pricing',
    summary: 'Understand why discounts hit net profit directly and calculate the extra jobs required just to stay even.',
    readMinutes: 4,
    lastReviewed: 'December 2026',
    author: 'WorkQuoteLab Editorial Team',
    reviewer: 'Pricing Formula Review',
    keyTakeaways: [
      'A 10% price cut reduces gross profit by 33% if your baseline margin was 30%.',
      'Trade discounts for scope reductions or off-peak scheduling instead of cutting price for free.',
    ],
    sections: [
      {
        heading: 'Why discounts come purely out of profit',
        paragraphs: [
          'Reducing your quote price by 10% does not lower wages, fuel, parts, or insurance by 10%. Every discounted dollar disappears directly from your bottom line.',
        ],
      },
    ],
    workedExample: {
      title: 'Volume Needed After a 10% Discount (30% Baseline Margin)',
      scenario: 'Original price $1,000, total cost $700, profit $300 (30% margin). Discount: 10% ($100).',
      steps: [
        { label: 'Discounted price', value: '$900.00' },
        { label: 'Remaining profit', value: '$200.00', note: 'Down 33.3% from $300' },
        { label: 'Extra volume to match $300 profit', value: '+50% more jobs', note: '300 ÷ 200 = 1.50×' },
      ],
      conclusion: 'You must complete 50% more jobs to earn the exact same total profit dollars.',
    },
    table: {
      caption: 'Extra Sales Volume Required to Offset Discounts (at 30% Margin)',
      headers: ['Price Discount', 'New Gross Margin', 'Extra Jobs Needed to Break Even'],
      rows: [
        ['5% off', '26.3%', '+20% more volume'],
        ['10% off', '22.2%', '+50% more volume'],
        ['15% off', '17.6%', '+100% (double) volume'],
      ],
    },
    checklist: [
      'Offer value swaps (extended scheduling window, smaller scope) instead of blanket discounts.',
      'Track discount dollars separately on monthly P&L reviews.',
    ],
    relatedCalculators: ['minimum-service-price', 'payment-fee'],
    sources: [
      { label: 'WorkQuoteLab Pricing Formulas', url: 'https://www.workquotelab.online/sources-methodology/', note: 'Exact break-even volume formula: Discount ÷ (Margin − Discount).' },
    ],
  },
  {
    slug: 'pricing-annual-maintenance-agreements',
    path: '/guides/pricing-annual-maintenance-agreements/',
    title: 'How to Price Annual Maintenance Agreements Profitably',
    category: 'service-pricing',
    summary: 'Balance visit frequency, consumable replacements, seasonal travel, and warranty callback reserves across annual and monthly plans.',
    readMinutes: 5,
    lastReviewed: 'December 2026',
    author: 'WorkQuoteLab Editorial Team',
    reviewer: 'Pricing Formula Review',
    keyTakeaways: [
      'Preventative contracts stabilize off-peak cash flow only when direct visit costs stay covered.',
      'Always add a callback reserve percentage if priority response visits are bundled into the agreement.',
    ],
    sections: [
      {
        heading: 'Scope clarity is the profitability anchor',
        paragraphs: [
          'Define exactly how many visits, filter/consumable swaps, and response hours are included per contract year. List major parts replacements and emergency after-hours work as excluded or discounted add-ons rather than unlimited promises.',
        ],
      },
    ],
    workedExample: {
      title: 'Semi-Annual HVAC Maintenance Plan (GBP Example)',
      scenario: '2 visits/yr × 1.5 hrs @ £54/hr loaded labor, £24 travel, £38 parts, £32 overhead, 8% expected callback rate @ £145.',
      steps: [
        { label: 'Annual direct + overhead cost', value: '£350.00' },
        { label: 'Annual callback reserve (2 × 8% × £145)', value: '£23.20' },
        { label: 'Total annual cost', value: '£373.20' },
        { label: 'Annual price @ 32% margin', value: '£548.82/yr', note: '£45.74/month equivalent' },
      ],
      conclusion: 'Selling the same plan at £299/yr would quietly lose £74 on every customer enrolled.',
    },
    table: {
      caption: 'Plan Terms That Protect Margins',
      headers: ['Clause', 'Recommended Standard'],
      rows: [
        ['Visit Frequency', 'Exact number of visits per 12-month term'],
        ['Consumables', 'Standard items listed; specialty items billed extra'],
        ['Early Cancellation', 'Clear pro-rata rule if visits already completed'],
        ['Annual Renewal', 'Notice period & index/cost review clause'],
      ],
    },
    checklist: [
      'Verify consumables cost with current supplier invoices, not last year’s prices.',
      'Align monthly billing dates with card/ACH processing fees.',
    ],
    relatedCalculators: ['maintenance-plan-pricing', 'repeat-service-pricing'],
    sources: [
      { label: 'GOV.UK Contract Basics', url: 'https://www.gov.uk/government/organisations/competition-and-markets-authority', note: 'General fair contract transparency principles.' },
    ],
  },
];
