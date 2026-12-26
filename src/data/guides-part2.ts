import type { GuideArticle } from '../lib/types';

export const GUIDES_PART_2: GuideArticle[] = [
  /* -------------------- CATEGORY 3: TRAVEL COSTS (5) -------------------- */
  {
    slug: 'calculating-vehicle-cost-per-mile',
    path: '/guides/calculating-vehicle-cost-per-mile/',
    title: 'How to Calculate Your Actual Vehicle Cost per Mile or Kilometre',
    category: 'travel-costs',
    summary: 'Combine fuel, maintenance, tyres, insurance, registration, and depreciation into one reliable fleet cost figure.',
    readMinutes: 6,
    lastReviewed: 'December 2026',
    author: 'WorkQuoteLab Editorial Team',
    reviewer: 'Regional Benchmark Review',
    featured: true,
    imageKey: 'fleet',
    keyTakeaways: [
      'Fuel is often less than half of a commercial van’s real cost per mile or kilometre.',
      'Heavy cargo racks, ladders, and urban stop-start driving raise operating costs above passenger-car averages.',
    ],
    sections: [
      {
        heading: 'Why fuel receipts hide the real bill',
        paragraphs: [
          'Looking only at fuel makes a 30-mile round trip look inexpensive—maybe $6 or £5 at the pump. In reality, tyres, brake pads, oil changes, commercial insurance, registration, finance interest, and depreciation steadily consume money every mile the van rolls.',
        ],
      },
      {
        heading: 'Computing a rolling 12-month rate',
        paragraphs: [
          'Add all vehicle expenses paid over the last 12 months plus estimated annual depreciation (purchase price minus expected resale value, divided by expected service years). Divide by total business miles or kilometres driven.',
        ],
      },
    ],
    workedExample: {
      title: 'Light Commercial Cargo Van (18,000 Miles / Year)',
      scenario: 'Fuel: $3,600 (18 mpg @ $3.60/gal). Insurance & reg: $2,700. Maintenance & tyres: $2,880. Annual depreciation: $4,320.',
      steps: [
        { label: 'Total annual operating cost', value: '$13,500' },
        { label: 'Fuel cost per mile', value: '$0.200/mi' },
        { label: 'Non-fuel ownership cost per mile', value: '$0.550/mi' },
        { label: 'All-in actual cost per mile', value: '$0.750/mi', note: '$0.466/km equivalent' },
      ],
      conclusion: 'And that figure still excludes driver wages for time spent behind the wheel.',
    },
    table: {
      caption: 'Vehicle Cost Conversion Helper',
      headers: ['Rate per Mile', 'Equivalent Rate per Kilometre'],
      rows: [
        ['$0.55 / mi', '$0.34 / km'],
        ['$0.76 / mi', '$0.47 / km'],
        ['$0.95 / mi', '$0.59 / km'],
        ['$1.20 / mi', '$0.75 / km'],
      ],
    },
    checklist: [
      'Record odometer readings at the start and end of every tax year.',
      'Separate personal commuting miles from deductible business service travel.',
      'Review fuel economy quarterly as equipment loads change.',
    ],
    relatedCalculators: ['travel-cost', 'true-service-call-cost'],
    sources: [
      { label: 'IRS Standard Mileage Rates (2026)', url: 'https://www.irs.gov/tax-professionals/standard-mileage-rates', note: 'US 2026 business benchmark ($0.725 Jan–Jun, $0.76 Jul–Dec).' },
      { label: 'ATO Cents per Kilometre Method', url: 'https://www.ato.gov.au/individuals-and-families/income-deductions-offsets-and-records/deductions-you-can-claim/cars-transport-and-travel/motor-vehicle-and-car-expenses/expenses-for-a-car-you-own-or-lease/cents-per-kilometre-method', note: 'Australian 2026–27 rate (A$0.91/km, 5,000 km cap).' },
    ],
  },
  {
    slug: 'official-mileage-rates-vs-actual-cost',
    path: '/guides/official-mileage-rates-vs-actual-cost/',
    title: 'IRS, HMRC, CRA & ATO 2026 Mileage Rates vs. Commercial Billing Costs',
    category: 'travel-costs',
    summary: 'Side-by-side reference of official 2026 government tax mileage benchmarks and why customer billing rates often differ.',
    readMinutes: 5,
    lastReviewed: 'December 2026',
    author: 'WorkQuoteLab Editorial Team',
    reviewer: 'Regional Benchmark Review',
    keyTakeaways: [
      'Official rates govern tax deductions and tax-free reimbursements, not customer quote caps.',
      'Each country updates rates on a different fiscal calendar—always confirm the effective date.',
    ],
    sections: [
      {
        heading: 'How to read government mileage benchmarks safely',
        paragraphs: [
          'Tax agencies publish standard mileage or per-kilometre rates to simplify recordkeeping for employee reimbursements and qualifying self-employed deductions. Those rates reflect average passenger vehicles or light vans—not specialized rigs towing trailers, heavy ladders, or refrigerated equipment.',
        ],
      },
    ],
    workedExample: {
      title: 'Quick Comparison on a 40-Mile / 64.37-km Round Trip',
      scenario: 'Illustrative statutory benchmark value only (excluding driver wages, parking, and tolls):',
      steps: [
        { label: 'USA (IRS Jul–Dec 2026: $0.76/mi)', value: '$30.40 USD' },
        { label: 'UK (HMRC 2026/27: £0.55/mi, first 10k)', value: '£22.00 GBP' },
        { label: 'Canada (CRA 2026 Prov: CA$0.73/km)', value: 'CA$46.99 CAD' },
        { label: 'Australia (ATO 2026–27: A$0.91/km)', value: 'A$58.58 AUD' },
      ],
      conclusion: 'Always verify tier caps (10,000 mi UK, 5,000 km CA/AU) and keep actual expense logs when operating commercial fleets.',
    },
    table: {
      caption: '2026 Official Government Mileage Rates (Checked December 2026)',
      headers: ['Jurisdiction', 'Official Rate', 'Threshold / Effective Period'],
      rows: [
        ['US (IRS)', '$0.725/mi (H1) · $0.76/mi (H2)', 'Jan 1–Jun 30 & Jul 1–Dec 31, 2026'],
        ['UK (HMRC)', '£0.55/mi · £0.25/mi after', '2026/27 (from 6 Apr 2026), 10,000 mi'],
        ['Canada (CRA)', 'CA$0.73/km · CA$0.67/km after', '2026 Provinces (+4¢ Territories), 5,000 km'],
        ['Australia (ATO)', 'A$0.91/km', '2026–27 FY, max 5,000 work-related km'],
      ],
    },
    checklist: [
      'Record trip date, origin, destination, distance, and business purpose.',
      'Check whether your jurisdiction caps flat-rate claims by vehicle or year.',
      'Keep toll and parking receipts separately.',
    ],
    relatedCalculators: ['travel-cost', 'multi-visit-job-cost'],
    sources: [
      { label: 'IRS Standard Mileage Rates', url: 'https://www.irs.gov/tax-professionals/standard-mileage-rates', note: 'Official US rate schedule.' },
      { label: 'GOV.UK HMRC Mileage Rules', url: 'https://www.gov.uk/expenses-and-benefits-business-travel-mileage/rules-for-tax', note: 'Official UK AMAP rules.' },
      { label: 'CRA Automobile Allowance Rates', url: 'https://www.canada.ca/en/revenue-agency/services/tax/businesses/topics/payroll/benefits-allowances/automobile/automobile-motor-vehicle-allowances/automobile-allowance-rates.html', note: 'Official Canadian rates.' },
      { label: 'ATO Cents per Kilometre', url: 'https://www.ato.gov.au/individuals-and-families/income-deductions-offsets-and-records/deductions-you-can-claim/cars-transport-and-travel/motor-vehicle-and-car-expenses/expenses-for-a-car-you-own-or-lease/cents-per-kilometre-method', note: 'Official Australian method.' },
    ],
  },
  {
    slug: 'charging-for-drive-time-and-parking',
    path: '/guides/charging-for-drive-time-and-parking/',
    title: 'Charging for Drive Time, Congestion, Parking, and Tolls Fairly',
    category: 'travel-costs',
    summary: 'Practical ways to recover urban parking fees, bridge tolls, and unpaid traffic delays without frustrating customers.',
    readMinutes: 4,
    lastReviewed: 'December 2026',
    author: 'WorkQuoteLab Editorial Team',
    reviewer: 'Regional Benchmark Review',
    keyTakeaways: [
      'Zone-based travel tiers are usually easier for customers to accept than surprise minute-by-minute traffic charges.',
      'Pass through verifiable city parking receipts and tolls transparently as stated in your quote.',
    ],
    sections: [
      {
        heading: 'Three ways to cover drive time',
        paragraphs: [
          'Service firms commonly use zone-based flat travel fees (Zone A within 15 mi/25 km, Zone B 15–30 mi), portal-to-portal hourly billing for commercial accounts, or mileage built into a minimum call-out charge.',
        ],
      },
    ],
    workedExample: {
      title: 'Urban City Center Visit Cost',
      scenario: '40 minutes each way at $40/hr loaded wage, $18 parking, $9 bridge toll, 20 mi @ $0.76.',
      steps: [
        { label: 'Driver time (1.33 hrs × $40)', value: '$53.33' },
        { label: 'Vehicle mileage (20 mi × $0.76)', value: '$15.20' },
        { label: 'Parking & toll pass-through', value: '$27.00' },
        { label: 'Total trip cost before profit', value: '$95.53' },
      ],
      conclusion: 'Treating downtown jobs identically to next-door suburban jobs erases nearly $100 per visit.',
    },
    table: {
      caption: 'Travel Pricing Options',
      headers: ['Method', 'Predictability', 'Best Fit'],
      rows: [
        ['Concentric Service Zones', 'High (fixed upfront)', 'Residential mobile trades'],
        ['Portal-to-Portal Labor', 'Variable with traffic', 'Commercial / rural contracts'],
        ['At-Cost Parking Receipts', 'Exact pass-through', 'Inner-city call-outs'],
      ],
    },
    checklist: [
      'Attach parking/toll receipts to invoices whenever billed as reimbursable extras.',
      'Publish clear zone radius boundaries on quote confirmations.',
    ],
    relatedCalculators: ['travel-cost', 'job-profitability'],
    sources: [
      { label: 'WorkQuoteLab Sources & Methodology', url: 'https://www.workquotelab.online/sources-methodology/', note: 'Travel formula definitions.' },
    ],
  },
  {
    slug: 'route-density-and-contract-margin',
    path: '/guides/route-density-and-contract-margin/',
    title: 'How Route Density Increases Recurring Service Margin',
    category: 'travel-costs',
    summary: 'See how clustering weekly and monthly clients into geographic days turns drive hours back into billable capacity.',
    readMinutes: 4,
    lastReviewed: 'December 2026',
    author: 'WorkQuoteLab Editorial Team',
    reviewer: 'Operations Review',
    keyTakeaways: [
      'Trimming 15 minutes of driving per stop across 6 stops adds 1.5 productive hours every day.',
      'Geographic route days improve both fuel efficiency and technician fatigue.',
    ],
    sections: [
      {
        heading: 'From scattered bookings to neighborhood days',
        paragraphs: [
          'Recurring services (lawn care, pool service, pest control, commercial cleaning) gain their biggest profit lift from geographic clustering—not price hikes alone. Assigning Monday to Northside and Tuesday to Westside slashes deadhead miles.',
        ],
      },
    ],
    workedExample: {
      title: 'Saving 15 Minutes Drive Time Across 6 Daily Stops',
      scenario: '6 stops/day × 5 days = 30 stops/wk. Saving 15 min per stop saves 7.5 hrs/wk.',
      steps: [
        { label: 'Drive time saved per week', value: '7.5 hrs' },
        { label: 'Extra service revenue capacity (@ $95/hr)', value: '$712.50/wk', note: '$35,625 over 50 weeks' },
      ],
      conclusion: 'Tight routing unlocks capacity equivalent to nearly one full extra technician day each week.',
    },
    table: {
      caption: 'Route Tightness Benchmarks',
      headers: ['Avg Drive Between Stops', 'Daily Drive (6 Stops)', 'Impact on Capacity'],
      rows: [
        ['10 min', '60 min', 'High efficiency'],
        ['25 min', '150 min', 'Moderate drag'],
        ['40 min', '240 min', 'Severe margin erosion'],
      ],
    },
    checklist: [
      'Offer new customers a specific neighborhood service day upfront.',
      'Review distant low-margin accounts at annual renewal time.',
    ],
    relatedCalculators: ['technician-capacity', 'repeat-service-pricing'],
    sources: [
      { label: 'US DOE Fleet Fuel Economy Tips', url: 'https://www.fueleconomy.gov/feg/driveHabits.jsp', note: 'Practical vehicle fuel efficiency guidance.' },
    ],
  },
  {
    slug: 'hidden-cost-of-extra-site-trips',
    path: '/guides/hidden-cost-of-extra-site-trips/',
    title: 'Preventing the Hidden Cost of Mid-Job Parts Runs',
    category: 'travel-costs',
    summary: 'Quantify what a 45-minute supply-house detour really costs in labor, vehicle wear, and delayed customer schedules.',
    readMinutes: 4,
    lastReviewed: 'December 2026',
    author: 'WorkQuoteLab Editorial Team',
    reviewer: 'Operations Review',
    keyTakeaways: [
      'Unplanned supply-house trips turn billable hours into unrecoverable overhead.',
      'Standardized van stock lists dramatically outperform emergency midday runs.',
    ],
    sections: [
      {
        heading: 'The real price of leaving a job site',
        paragraphs: [
          'A single missing fitting rarely feels expensive until you add 20 minutes driving to the wholesaler, 15 minutes at the counter, and 20 minutes driving back. On a two-person crew, that pauses 1.8 paid tech-hours.',
        ],
      },
    ],
    workedExample: {
      title: 'Cost of One 55-Minute Wholesaler Run (2-Tech Crew)',
      scenario: 'Loaded wage $44/hr × 2 techs, 14 miles @ $0.76.',
      steps: [
        { label: 'Paused crew labor (1.83 hrs × $44)', value: '$80.67' },
        { label: 'Vehicle mileage (14 mi × $0.76)', value: '$10.64' },
        { label: 'Direct cost of the parts run', value: '$91.31' },
      ],
      conclusion: 'Keeping $20 worth of spare fittings stocked inside the van pays for itself immediately.',
    },
    table: {
      caption: 'Van-Stock Controls',
      headers: ['Control', 'Frequency'],
      rows: [
        ['Top 25 fast-moving parts checklist', 'Every morning restock'],
        ['Pre-job photo review from customer', 'Before dispatching tech'],
        ['Weekly parts bin count', 'Friday afternoon'],
      ],
    },
    checklist: [
      'Ask customers for a quick equipment photo when booking unfamiliar jobs.',
      'Log every mid-job parts run for one week to identify stock gaps.',
    ],
    relatedCalculators: ['multi-visit-job-cost', 'callback-cost'],
    sources: [
      { label: 'WorkQuoteLab Job Costing Hub', url: 'https://www.workquotelab.online/tools/service-cost/', note: 'Tools to quantify extra visits.' },
    ],
  },

  /* ------------------ CATEGORY 4: QUOTES & ESTIMATES (5) ---------------- */
  {
    slug: 'writing-clear-service-quotes',
    path: '/guides/writing-clear-service-quotes/',
    title: 'How to Write Clear Service Quotes That Reduce Disputes',
    category: 'quotes-estimates',
    summary: 'Structure scope, line items, validity window, deposits, and payment terms so both sides share identical expectations.',
    readMinutes: 5,
    lastReviewed: 'December 2026',
    author: 'WorkQuoteLab Editorial Team',
    reviewer: 'Editorial Standards Review',
    keyTakeaways: [
      'Clear written quotes speed up customer approval and cut end-of-job payment disputes.',
      'Keep internal labor costs and margin calculations off customer-facing PDFs.',
    ],
    sections: [
      {
        heading: 'Essential elements on every customer-facing quote',
        paragraphs: [
          'A reliable service quote contains: unique quote number, issue date, expiry/validity period, business and customer contact details, itemized scope descriptions, subtotal before tax, applicable tax shown explicitly, deposit schedule, exclusions, and acceptance signature/approval note.',
        ],
      },
    ],
    workedExample: {
      title: 'Quote Line-Item Clarity Comparison',
      scenario: 'Replacing vague text with measurable deliverables:',
      steps: [
        { label: 'Vague line', value: '"Repair unit — $650"', note: 'Invites scope disagreement' },
        { label: 'Clear line', value: '"Remove faulty valve, install brass assembly, pressure-test 30 min — $650"', note: 'Measurable outcome' },
      ],
      conclusion: 'Specific descriptions eliminate confusion if additional faults are discovered during work.',
    },
    table: {
      caption: 'Quote Quality Checklist',
      headers: ['Element', 'Why It Matters'],
      rows: [
        ['Validity window (e.g. 14 days)', 'Protects against supplier price jumps'],
        ['Separate tax line', 'Avoids confusion over gross vs net pricing'],
        ['Deposit & balance terms', 'Improves cash flow on parts-heavy jobs'],
        ['Written exclusions', 'Defines what triggers a change order'],
      ],
    },
    checklist: [
      'Assign sequential reference numbers for every estimate sent.',
      'Confirm tax treatment matches your jurisdiction.',
      'Review exported PDF before emailing to ensure no internal costs appear.',
    ],
    relatedCalculators: ['job-profitability', 'minimum-service-price'],
    sources: [
      { label: 'GOV.UK Estimates & Quotes Guidance', url: 'https://www.gov.uk/invoicing-and-taking-payment-from-customers', note: 'Clear invoicing and quote practice.' },
    ],
  },
  {
    slug: 'handling-exclusions-and-assumptions',
    path: '/guides/handling-exclusions-and-assumptions/',
    title: 'Writing Scope Exclusions and Assumptions That Protect Both Parties',
    category: 'quotes-estimates',
    summary: 'Document concealed defects, permit boundaries, access conditions, and disposal rules before work begins.',
    readMinutes: 4,
    lastReviewed: 'December 2026',
    author: 'WorkQuoteLab Editorial Team',
    reviewer: 'Editorial Standards Review',
    keyTakeaways: [
      'Exclusions explain where the fixed quote ends—they are fair transparency, not fine-print traps.',
      'Keep exclusion language plain, direct, and specific to the job type.',
    ],
    sections: [
      {
        heading: 'Common areas requiring written assumptions',
        paragraphs: [
          'Always clarify site access (clear workspace, parking), concealed issues behind walls or underground, municipal permits/inspections, structural patching or painting after repairs, and working hours (weekday daytime vs. after-hours).',
        ],
      },
    ],
    workedExample: {
      title: 'Example Plain-English Exclusion Block',
      scenario: 'For an interior plumbing or electrical upgrade:',
      steps: [
        { label: 'Included', value: 'All listed fixtures, standard fittings, haul-away of old unit, site sweep.' },
        { label: 'Excluded', value: 'Drywall patching/painting, asbestos remediation, hidden code defects, city permit fees.' },
      ],
      conclusion: 'Plain exclusions make change-order conversations calm and objective.',
    },
    table: {
      caption: 'Four Core Assumption Categories',
      headers: ['Category', 'Example Assumption'],
      rows: [
        ['Access', 'Clear driveway and unobstructed work area upon arrival'],
        ['Hidden Conditions', 'Existing framing and wiring meet basic serviceable condition'],
        ['Hours', 'Work scheduled Monday–Friday during standard hours'],
        ['Permits', 'Permit fees billed at cost unless explicitly listed'],
      ],
    },
    checklist: [
      'Read exclusions aloud for larger jobs before signing.',
      'Pause work and document in writing if an excluded issue appears.',
    ],
    relatedCalculators: ['job-profitability', 'estimate-vs-actual'],
    sources: [
      { label: 'WorkQuoteLab Terms Guidance', url: 'https://www.workquotelab.online/disclaimer/', note: 'Consult local counsel for legally binding contract wording.' },
    ],
  },
  {
    slug: 'good-better-best-quoting',
    path: '/guides/good-better-best-quoting/',
    title: 'Using Optional Upgrades (Good / Better / Best) on Field Quotes',
    category: 'quotes-estimates',
    summary: 'Present clear repair, standard replacement, and extended protection options without high-pressure tactics.',
    readMinutes: 4,
    lastReviewed: 'December 2026',
    author: 'WorkQuoteLab Editorial Team',
    reviewer: 'Editorial Standards Review',
    keyTakeaways: [
      'Optional add-ons let customers choose longevity vs. upfront budget transparently.',
      'Every option must still clear your minimum profit margin floor.',
    ],
    sections: [
      {
        heading: 'Structuring genuine choices',
        paragraphs: [
          'Good solves the immediate problem safely. Better includes longer-life components or warranty upgrades. Best adds preventative care, monitoring sensors, or bundled annual maintenance. Never add filler items that lack practical benefit.',
        ],
      },
    ],
    workedExample: {
      title: 'Quote Builder Add-On Impact',
      scenario: 'Base install $980 (cost $660, 32.7% margin). Optional smart sensor add-on $210 (cost $92, 56.2% margin).',
      steps: [
        { label: 'Base quote only', value: '$980.00', note: 'Profit $320 (32.7%)' },
        { label: 'With selected add-on', value: '$1,190.00', note: 'Profit $438 (36.8%)' },
      ],
      conclusion: 'Because travel and dispatch are already paid for, honest add-ons improve customer value and job margin simultaneously.',
    },
    table: {
      caption: 'Three-Tier Quote Framework',
      headers: ['Option', 'Purpose', 'Customer Focus'],
      rows: [
        ['Base / Repair', 'Restores safe operation', 'Lowest upfront outlay'],
        ['Recommended Upgrade', 'Longer service life / efficiency', 'Best balance'],
        ['Add-On / Protection', 'Scheduled checks or monitoring', 'Lowest long-term surprise risk'],
      ],
    },
    checklist: [
      'Check that every optional item clearly states what is included and excluded.',
      'Never disguise mandatory safety steps as optional upgrades.',
    ],
    relatedCalculators: ['job-profitability', 'maintenance-plan-pricing'],
    sources: [
      { label: 'WorkQuoteLab Quote Builder', url: 'https://www.workquotelab.online/calculators/job-profitability/', note: 'Interactive optional-line quote tool.' },
    ],
  },
  {
    slug: 'stage-payments-for-longer-jobs',
    path: '/guides/stage-payments-for-longer-jobs/',
    title: 'Stage Payments and Deposits for Multi-Day Service Projects',
    category: 'quotes-estimates',
    summary: 'Align deposits with ordered materials and project milestones to avoid funding customer installations out of pocket.',
    readMinutes: 4,
    lastReviewed: 'December 2026',
    author: 'WorkQuoteLab Editorial Team',
    reviewer: 'Editorial Standards Review',
    keyTakeaways: [
      'Collect enough deposit to cover custom or non-returnable materials before ordering.',
      'Check local consumer protection caps on upfront deposits before drafting terms.',
    ],
    sections: [
      {
        heading: 'Matching cash inflow to cash outflow',
        paragraphs: [
          'Longer multi-visit jobs create cash crunches when businesses buy $4,000 in materials on Day 1 and wait 30 days after completion to get paid. Milestone schedules (for example: deposit on approval, progress draw on delivery/rough-in, balance at handover) keep working capital healthy.',
        ],
      },
    ],
    workedExample: {
      title: '3-Stage Payment Schedule on a $4,000 Project',
      scenario: 'Materials cost $1,400 due upfront to suppliers.',
      steps: [
        { label: 'Deposit on approval (35%)', value: '$1,400.00', note: 'Covers supplier material order' },
        { label: 'Mid-project milestone (40%)', value: '$1,600.00', note: 'Due after rough-in / delivery' },
        { label: 'Final handover balance (25%)', value: '$1,000.00', note: 'Due upon completion walkthrough' },
      ],
      conclusion: 'Always confirm statutory deposit caps in your state, province, or country.',
    },
    table: {
      caption: 'Common Milestone Structures',
      headers: ['Project Size', 'Typical Schedule', 'Key Trigger'],
      rows: [
        ['Small single-visit', '100% on completion', 'Job sign-off'],
        ['Medium parts-heavy', '30%–50% deposit / balance', 'Order parts & finish'],
        ['Multi-day install', '30% / 40% / 30%', 'Approval, rough-in, handover'],
      ],
    },
    checklist: [
      'Verify local legal deposit limits (some states/provinces restrict percentage caps).',
      'Tie each invoice strictly to an objective, verifiable milestone.',
    ],
    relatedCalculators: ['job-profitability', 'multi-visit-job-cost'],
    sources: [
      { label: 'ACCC Consumer Guarantees (AU)', url: 'https://www.accc.gov.au/consumers/buying-products-and-services', note: 'Fair contract and payment expectation principles.' },
    ],
  },
  {
    slug: 'tracking-scope-creep-in-field-service',
    path: '/guides/tracking-scope-creep-in-field-service/',
    title: 'Handling Change Orders and Scope Creep Without Friction',
    category: 'quotes-estimates',
    summary: 'A calm three-step workflow to price unexpected work mid-job and get written approval before adding hours or materials.',
    readMinutes: 4,
    lastReviewed: 'December 2026',
    author: 'WorkQuoteLab Editorial Team',
    reviewer: 'Editorial Standards Review',
    keyTakeaways: [
      'Pause and price out-of-scope requests immediately—never rely on memory at final invoicing.',
      'Simple text/email approval creates a clear audit trail for both sides.',
    ],
    sections: [
      {
        heading: 'The pause-price-confirm habit',
        paragraphs: [
          'When a homeowner says "while you are here, could you also swap this fitting?", unplanned work slips onto the clock silently. Train field staff to stop for two minutes, calculate extra time and parts, send a quick written change price, and wait for a yes.',
        ],
      },
    ],
    workedExample: {
      title: 'Annual Impact of Unbilled "Small Favors"',
      scenario: 'Just 3 unbilled 30-minute extras per week at $120/hr billing rate.',
      steps: [
        { label: 'Unbilled revenue per week', value: '$180.00' },
        { label: 'Over 50 working weeks', value: '$9,000.00/yr', note: 'Pure lost margin' },
      ],
      conclusion: 'Polite written change orders protect trust and preserve thousands each year.',
    },
    table: {
      caption: '3-Step Change Order Flow',
      headers: ['Step', 'Action'],
      rows: [
        ['1. Pause', 'Stop before starting unquoted extra work'],
        ['2. Price', 'State exact additional cost & schedule effect'],
        ['3. Confirm', 'Save written customer approval before proceeding'],
      ],
    },
    checklist: [
      'Include a short change-order note on every quote template.',
      'Log approved change orders separately from the base estimate for accurate post-job variance.',
    ],
    relatedCalculators: ['estimate-vs-actual', 'job-profitability'],
    sources: [
      { label: 'WorkQuoteLab Estimate vs Actual', url: 'https://www.workquotelab.online/calculators/estimate-vs-actual/', note: 'Measure post-job overrun variance.' },
    ],
  },
];
