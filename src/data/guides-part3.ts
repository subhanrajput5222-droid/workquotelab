import type { GuideArticle } from '../lib/types';

export const GUIDES_PART_3: GuideArticle[] = [
  /* ----------------- CATEGORY 5: PROFIT MANAGEMENT (5) ------------------ */
  {
    slug: 'post-job-cost-review-workflow',
    path: '/guides/post-job-cost-review-workflow/',
    title: 'A 15-Minute Post-Job Cost Review Workflow',
    category: 'profit-management',
    summary: 'Compare estimated vs. actual labor, travel, and materials after completed work to catch recurring leaks early.',
    readMinutes: 5,
    lastReviewed: 'December 2026',
    author: 'WorkQuoteLab Editorial Team',
    reviewer: 'Profitability Review',
    keyTakeaways: [
      'Compare variance by category rather than staring only at the final bank balance.',
      'Flag any job that lands more than 5 margin points below plan.',
    ],
    sections: [
      {
        heading: 'Closing the feedback loop',
        paragraphs: [
          'Without post-job costing, businesses keep reusing flawed quote templates for months. Spending 15 minutes each Friday reviewing three to five finished jobs reveals exactly which estimates run tight.',
        ],
      },
    ],
    workedExample: {
      title: 'Estimate vs. Actual Check on a $1,450 Repair',
      scenario: 'Planned cost $1,040 (28.3% margin). Actual cost $1,290.',
      steps: [
        { label: 'Labor variance ($545 − $420)', value: '+$125.00', note: 'Underestimated access time' },
        { label: 'Travel variance ($112 − $65)', value: '+$47.00', note: 'Second trip required' },
        { label: 'Materials variance ($398 − $360)', value: '+$38.00' },
        { label: 'Overhead variance ($185 − $145)', value: '+$40.00' },
        { label: 'Actual profit & margin', value: '$160.00 (11.0%)', note: 'Down 17.3 margin pts' },
      ],
      conclusion: 'Finding the labor and extra-trip variance immediately improves the next similar quote.',
    },
    table: {
      caption: 'Variance Thresholds for Action',
      headers: ['Variance vs Plan', 'Status', 'Next Step'],
      rows: [
        ['Within ±3 pts', 'Healthy', 'Keep template as-is'],
        ['4–8 pts below', 'Watch', 'Check hours, parts & trip count'],
        ['Over 8 pts below', 'Fix immediately', 'Update labor/material baseline before re-quoting'],
      ],
    },
    checklist: [
      'Record actual crew clock-in/out times including drive time.',
      'Code receipts directly to the job number.',
      'Save exported CSV variance logs for quarterly review.',
    ],
    relatedCalculators: ['estimate-vs-actual', 'callback-cost'],
    sources: [
      { label: 'SBA Track Your Finances', url: 'https://www.sba.gov/business-guide/manage-your-business/manage-your-finances', note: 'Regular variance tracking improves cash stability.' },
    ],
  },
  {
    slug: 'fixing-chronic-underquoting',
    path: '/guides/fixing-chronic-underquoting/',
    title: 'Diagnosing and Fixing Chronic Underquoting Across Your Trade',
    category: 'profit-management',
    summary: 'Spot the five structural habits that make busy service teams earn thin net margins year after year.',
    readMinutes: 5,
    lastReviewed: 'December 2026',
    author: 'WorkQuoteLab Editorial Team',
    reviewer: 'Profitability Review',
    keyTakeaways: [
      'Most underquoting stems from outdated labor assumptions, forgotten drive time, or markup/margin confusion.',
      'Fix templates systematically—do not wait for a single dramatic price hike.',
    ],
    sections: [
      {
        heading: 'Five silent causes of chronic underquoting',
        paragraphs: [
          '1) Reusing competitor rates without verifying your own overhead. 2) Forgetting payroll burden and leave. 3) Ignoring card fees and refunds. 4) Absorbing small consumables and disposal fees. 5) Skipping post-job variance reviews.',
        ],
      },
    ],
    workedExample: {
      title: 'Compounding Effect of Three Small Omissions',
      scenario: 'On a $1,000 service quote:',
      steps: [
        { label: 'Unbilled 30-min travel labor', value: '-$30.00' },
        { label: 'Forgotten consumables & van wear', value: '-$28.00' },
        { label: 'Unaccounted 2.9% + $0.30 card fee', value: '-$29.30' },
        { label: 'Combined hidden profit leak', value: '-$87.30', note: '8.7% net margin erased' },
      ],
      conclusion: 'Tightening those three inputs restores nearly $9,000 per 100 completed jobs.',
    },
    table: {
      caption: 'Quick Audit Questions',
      headers: ['Symptom', 'Likely Root Cause'],
      rows: [
        ['High win rate (over 80%)', 'Prices likely too low for market value'],
        ['Busy all week, empty account', 'Hourly rate or overhead recovery too low'],
        ['Parts bills exceed estimates', 'Supplier prices updated less often than quotes'],
      ],
    },
    checklist: [
      'Recalculate your top 3 job types using current supplier invoices.',
      'Review win rate alongside net profit margin—never chase 100% close rate.',
    ],
    relatedCalculators: ['billable-hourly-rate', 'minimum-service-price'],
    sources: [
      { label: 'WorkQuoteLab Methodology', url: 'https://www.workquotelab.online/sources-methodology/', note: 'Core costing equations.' },
    ],
  },
  {
    slug: 'accounting-for-card-processing-fees',
    path: '/guides/accounting-for-card-processing-fees/',
    title: 'Accounting for Card Processing Fees, Refunds, and Gross-Up Math',
    category: 'profit-management',
    summary: 'Measure the exact annual cost of percentage + fixed merchant fees and verify local rules before passing fees on.',
    readMinutes: 5,
    lastReviewed: 'December 2026',
    author: 'WorkQuoteLab Editorial Team',
    reviewer: 'Profitability Review',
    keyTakeaways: [
      'Do not simply multiply an invoice by 1.029 to offset a 2.9% fee—use the gross-up formula.',
      'Many processors retain the original fee even if you later refund the customer.',
    ],
    sections: [
      {
        heading: 'The correct gross-up formula',
        paragraphs: [
          'If you want to keep $650.00 net after a 2.9% + $0.30 processing fee, multiplying $650 × 1.029 yields $668.85—after the processor takes 2.9% + $0.30 ($19.70), you only receive $649.15. The exact formula divides by (1 − feeRate): ($650 + $0.30) ÷ 0.971 = $669.72.',
        ],
      },
      {
        heading: 'Check surcharge regulations first',
        paragraphs: [
          'Card surcharging rules vary strictly by US state, UK/EU consumer law, Canadian province, and Australian ACCC guidelines. Often the safest universal practice is building expected processing overhead directly into your standard prices.',
        ],
      },
    ],
    workedExample: {
      title: 'Annual Fee Drag on 45 Monthly Card Payments',
      scenario: '45 invoices/mo × $650 average = $351,000/yr at 2.9% + $0.30/tx.',
      steps: [
        { label: 'Annual card processing fees', value: '$10,341.00', note: '$19.15 per invoice' },
        { label: '1.5% refund allowance', value: '$5,265.00' },
        { label: 'Net revenue after fees & refunds', value: '$335,394.00', note: 'Plus any chargeback fees' },
      ],
      conclusion: 'Tracking merchant fees explicitly prevents a 3% silent drag across annual net profit.',
    },
    table: {
      caption: 'Exact Gross-Up Multipliers (Before Fixed Fee)',
      headers: ['Percentage Fee', 'Incorrect Naive Add', 'Exact Divisor (1 − Fee)'],
      rows: [
        ['1.5%', '× 1.015', '÷ 0.985'],
        ['2.9%', '× 1.029', '÷ 0.971'],
        ['3.5%', '× 1.035', '÷ 0.965'],
      ],
    },
    checklist: [
      'Compare ACH/bank-transfer options for high-value multi-day installs.',
      'Confirm local surcharging laws before adding card-fee line items.',
    ],
    relatedCalculators: ['payment-fee', 'minimum-service-price'],
    sources: [
      { label: 'ACCC Card Surcharges Guidance (AU)', url: 'https://www.accc.gov.au/consumers/pricing/card-surcharges', note: 'Australian rules limiting surcharges to cost of acceptance.' },
    ],
  },
  {
    slug: 'handling-deposits-and-chargebacks',
    path: '/guides/handling-deposits-and-chargebacks/',
    title: 'Preventing Invoice Disputes and Payment Chargebacks',
    category: 'profit-management',
    summary: 'Simple documentation habits—signed scopes, completion photos, and clear descriptors—that protect cash flow.',
    readMinutes: 4,
    lastReviewed: 'December 2026',
    author: 'WorkQuoteLab Editorial Team',
    reviewer: 'Profitability Review',
    keyTakeaways: [
      'Every chargeback costs the disputed amount plus a non-refundable dispute fee and admin time.',
      'Consistent billing descriptors prevent unintentional "unrecognized charge" disputes.',
    ],
    sections: [
      {
        heading: 'Documentation that resolves disputes cleanly',
        paragraphs: [
          'Keep four artifacts tied to every job reference: written quote approval, before/after work photos, customer completion confirmation, and itemized invoice matching the bank statement descriptor.',
        ],
      },
    ],
    workedExample: {
      title: 'Cost of One Lost $650 Chargeback',
      scenario: 'Job profit was $180; processor dispute fee is $15.',
      steps: [
        { label: 'Reversed invoice revenue', value: '$650.00' },
        { label: 'Non-refundable dispute fee', value: '$15.00' },
        { label: 'Direct cash hit', value: '$665.00', note: 'Takes ~4 normal jobs to recover' },
      ],
      conclusion: 'Two minutes of job-end documentation protects hard-earned margin.',
    },
    table: {
      caption: 'Chargeback Prevention Records',
      headers: ['Artifact', 'When Captured'],
      rows: [
        ['Written quote approval', 'Before scheduling'],
        ['Before/after photos', 'On site during visit'],
        ['Signed completion note', 'At handover'],
        ['Clear receipt descriptor', 'Matches trading name on van/quote'],
      ],
    },
    checklist: [
      'Ensure your card processor statement descriptor displays your recognizable trading name.',
      'Respond promptly to billing questions before customers escalate to their bank.',
    ],
    relatedCalculators: ['payment-fee', 'job-profitability'],
    sources: [
      { label: 'GOV.UK Invoicing Standards', url: 'https://www.gov.uk/invoicing-and-taking-payment-from-customers', note: 'Clear payment records and customer communication.' },
    ],
  },
  {
    slug: 'cash-flow-and-invoice-terms',
    path: '/guides/cash-flow-and-invoice-terms/',
    title: 'Managing Cash Flow and Invoice Payment Terms for Service Teams',
    category: 'profit-management',
    summary: 'Shorten days-sales-outstanding (DSO) with clear payment deadlines, on-site checkout, and polite automated reminders.',
    readMinutes: 4,
    lastReviewed: 'December 2026',
    author: 'WorkQuoteLab Editorial Team',
    reviewer: 'Profitability Review',
    keyTakeaways: [
      'Profitable jobs can still stall growth if customers wait 45–60 days to settle invoices.',
      'Residential calls should generally collect at completion; commercial accounts need written net terms.',
    ],
    sections: [
      {
        heading: 'Closing the gap between work done and cash received',
        paragraphs: [
          'The longer an invoice sits unpaid, the harder it becomes to collect and the more cash you must reserve for payroll and supplier bills. Issuing invoices the same day work finishes dramatically reduces average payment delays.',
        ],
      },
    ],
    workedExample: {
      title: 'Speeding Payment From Net 30 to Same-Day',
      scenario: 'Business generating $25,000/month in billed invoices:',
      steps: [
        { label: 'Average receivable balance @ 30 days', value: '$25,000' },
        { label: 'Average receivable balance @ 5 days', value: '$4,167' },
        { label: 'Working capital freed up', value: '$20,833', note: 'Without borrowing' },
      ],
      conclusion: 'Faster invoicing strengthens liquidity immediately with zero extra sales.',
    },
    table: {
      caption: 'Invoice Cadence by Customer Type',
      headers: ['Customer Type', 'Typical Term'],
      rows: [
        ['Residential repair', 'Due upon completion'],
        ['Larger residential install', 'Deposit + balance at handover'],
        ['Commercial contract', 'Net 15 or Net 30 written agreement'],
      ],
    },
    checklist: [
      'Send invoices before leaving the job or by end of day.',
      'Accept at least two convenient payment methods.',
      'Schedule a polite reminder 3 days before and 3 days after due date.',
    ],
    relatedCalculators: ['payment-fee', 'repeat-service-pricing'],
    sources: [
      { label: 'SBA Cash Flow Guide', url: 'https://www.sba.gov/business-guide/manage-your-business/manage-your-finances', note: 'Practical small-business cash-flow guidance.' },
    ],
  },

  /* ---------------- CATEGORY 6: BUSINESS OPERATIONS (5) ----------------- */
  {
    slug: 'measuring-billable-utilization-rate',
    path: '/guides/measuring-billable-utilization-rate/',
    title: 'Measuring Technician Utilization Without Burning Out Your Team',
    category: 'business-operations',
    summary: 'Distinguish total scheduled utilization from on-site billable utilization and leave healthy buffer time for real-world delays.',
    readMinutes: 5,
    lastReviewed: 'December 2026',
    author: 'WorkQuoteLab Editorial Team',
    reviewer: 'Operations Review',
    keyTakeaways: [
      '100% schedule utilization breaks down quickly when traffic or one repair runs 20 minutes long.',
      'Aim to preserve 10%–15% buffer time inside daily dispatch blocks.',
    ],
    sections: [
      {
        heading: 'Two metrics to track together',
        paragraphs: [
          'Total schedule utilization measures booked field hours (on-site service + drive time) divided by available net shift hours. On-site billable utilization measures only productive client-site work divided by available shift hours. Watching both shows whether low revenue comes from empty slots or excessive driving.',
        ],
      },
    ],
    workedExample: {
      title: '3-Technician Team Weekly Capacity',
      scenario: '3 techs × 7.25 net field hrs/day × 5 days = 108.75 net field hrs. Avg job: 1.75h site + 0.47h drive (2.22h total). 42 jobs booked.',
      steps: [
        { label: 'Max weekly job capacity', value: '49 jobs', note: 'Floor(108.75 ÷ 2.22)' },
        { label: 'Total booked hours (42 × 2.22)', value: '93.1 hrs', note: '85.6% total utilization' },
        { label: 'On-site billable hours (42 × 1.75)', value: '73.5 hrs', note: '67.6% billable utilization' },
      ],
      conclusion: '85.6% schedule utilization leaves 15.6 hours of team buffer across the week for overruns and urgent requests.',
    },
    table: {
      caption: 'Schedule Utilization Ranges',
      headers: ['Utilization', 'Operational Signal'],
      rows: [
        ['Under 65%', 'Excess open capacity—focus on bookings & route fill'],
        ['75%–88%', 'Balanced target with delay buffer'],
        ['Over 95%', 'High late-arrival, overtime, and burnout risk'],
      ],
    },
    checklist: [
      'Subtract morning load-out, safety checks, and admin time before computing net field hours.',
      'Review drive-time share separately from on-site share every week.',
    ],
    relatedCalculators: ['technician-capacity', 'billable-hourly-rate'],
    sources: [
      { label: 'WorkQuoteLab Capacity Planner', url: 'https://www.workquotelab.online/calculators/technician-capacity/', note: 'Interactive team schedule calculator.' },
    ],
  },
  {
    slug: 'scheduling-buffers-and-drive-time',
    path: '/guides/scheduling-buffers-and-drive-time/',
    title: 'Building Realistic Scheduling Buffers and Arrival Windows',
    category: 'business-operations',
    summary: 'Stop cascading afternoon delays by pairing realistic job durations with honest arrival windows.',
    readMinutes: 4,
    lastReviewed: 'December 2026',
    author: 'WorkQuoteLab Editorial Team',
    reviewer: 'Operations Review',
    keyTakeaways: [
      'One 25-minute overrun in the morning can push every remaining stop late without built-in buffers.',
      'Arrival windows (e.g. 9:00–11:00) protect customer trust when traffic fluctuates.',
    ],
    sections: [
      {
        heading: 'Using historical medians instead of best-case times',
        paragraphs: [
          'If a repair normally takes 90 minutes but finishes in 60 minutes once on an easy site, dispatchers often schedule 60-minute slots. Schedule around realistic typical durations plus drive time—including parking search.',
        ],
      },
    ],
    workedExample: {
      title: 'Impact of Tight vs. Buffered Morning Slots',
      scenario: 'Three 90-minute jobs across town with 30-min drives.',
      steps: [
        { label: 'Best-case back-to-back day', value: '6.0 hrs', note: 'Zero room for delays' },
        { label: 'With 15-min buffer per stop', value: '6.75 hrs', note: 'Absorbs traffic & customer questions' },
      ],
      conclusion: 'A small planned buffer prevents late-day cancellations and overtime pay.',
    },
    table: {
      caption: 'Recommended Buffer Adjustments',
      headers: ['Route Condition', 'Suggested Buffer'],
      rows: [
        ['Suburban repeat visits', '10 min per stop'],
        ['New customer diagnostics', '15–20 min per stop'],
        ['Dense downtown parking', '20–30 min per stop'],
      ],
    },
    checklist: [
      'Send automatic courtesy text/call when running more than 15 minutes late.',
      'Keep first morning stop close to base or technician home.',
    ],
    relatedCalculators: ['technician-capacity', 'travel-cost'],
    sources: [
      { label: 'WorkQuoteLab Templates', url: 'https://www.workquotelab.online/templates/', note: 'Includes Technician Daily Worksheet.' },
    ],
  },
  {
    slug: 'when-to-hire-another-technician',
    path: '/guides/when-to-hire-another-technician/',
    title: 'When Does Utilization Justify Hiring Another Technician?',
    category: 'business-operations',
    summary: 'Check sustained demand, average gross profit per van, and fixed step-costs before adding a vehicle and payroll.',
    readMinutes: 5,
    lastReviewed: 'December 2026',
    author: 'WorkQuoteLab Editorial Team',
    reviewer: 'Operations Review',
    keyTakeaways: [
      'Hiring adds step-fixed costs immediately: van lease, tools, insurance, software, and training ramp.',
      'Look for 6–8 consecutive weeks of sustained 85%+ utilization before committing.',
    ],
    sections: [
      {
        heading: 'Avoiding the premature expansion trap',
        paragraphs: [
          'Adding a technician during one unusually busy peak month creates heavy fixed expenses when seasonal demand cools. Confirm recurring demand, cash reserves covering at least 3 months of new loaded payroll, and lead volume capable of filling at least 60% of the new schedule within 90 days.',
        ],
      },
    ],
    workedExample: {
      title: 'Break-Even Revenue Needed for a New Service Van',
      scenario: 'Loaded tech wage $72,000/yr + van/insurance/tools/fuel $26,000/yr = $98,000 incremental annual cost.',
      steps: [
        { label: 'Break-even revenue (ex-materials)', value: '$98,000/yr', note: '~$8,167/mo' },
        { label: 'At 25% net target margin', value: '$130,667/yr', note: '~$10,889/mo incremental' },
      ],
      conclusion: 'Before hiring, confirm your pipeline consistently turns away or delays at least this much work.',
    },
    table: {
      caption: 'Pre-Hire Readiness Signals',
      headers: ['Signal', 'Ready', 'Wait'],
      rows: [
        ['Schedule utilization', '85%+ for 6–8 weeks', 'Spiky / 1–2 busy weeks'],
        ['Cash buffer', '3+ months new payroll', 'Relies on Day-1 cash'],
        ['Pricing health', 'Hitting target margin', 'Still underquoting work'],
      ],
    },
    checklist: [
      'Fix pricing and route density before adding headcount.',
      'Map out your first 30 days of training and ride-along hours.',
    ],
    relatedCalculators: ['technician-capacity', 'billable-hourly-rate'],
    sources: [
      { label: 'SBA Hire and Manage Employees', url: 'https://www.sba.gov/business-guide/manage-your-business/hire-manage-employees', note: 'Employer hiring cost and onboarding basics.' },
    ],
  },
  {
    slug: 'tracking-first-time-fix-rate',
    path: '/guides/tracking-first-time-fix-rate/',
    title: 'Tracking First-Time Fix Rate to Cut Unpaid Return Trips',
    category: 'business-operations',
    summary: 'Use one straightforward operational metric—jobs completed cleanly on the first visit—to improve customer satisfaction and margin.',
    readMinutes: 4,
    lastReviewed: 'December 2026',
    author: 'WorkQuoteLab Editorial Team',
    reviewer: 'Operations Review',
    keyTakeaways: [
      'First-Time Fix Rate = Jobs completed on Visit 1 without return ÷ Total repair jobs.',
      'Every point gained cuts unbilled driving, scheduling friction, and callback costs.',
    ],
    sections: [
      {
        heading: 'How to measure without heavy software',
        paragraphs: [
          'Simply mark every finished job Yes or No for "Completed on first visit with zero callback within 30 days." Track the ratio monthly by trade category to pinpoint missing van parts or incomplete triage questions.',
        ],
      },
    ],
    workedExample: {
      title: 'Monthly First-Time Fix Snapshot',
      scenario: '80 total service jobs completed; 12 required a return visit (8 parts, 4 rework).',
      steps: [
        { label: 'Jobs fixed on first visit', value: '68 of 80' },
        { label: 'First-Time Fix Rate', value: '85.0%' },
        { label: 'Return trips saved if improved to 92.5%', value: '6 fewer trips/mo', note: '72 fewer trips/yr' },
      ],
      conclusion: 'Improving triage questions and van stock directly adds profitable capacity.',
    },
    table: {
      caption: 'Common Levers to Lift First-Time Fix Rate',
      headers: ['Lever', 'Practical Step'],
      rows: [
        ['Pre-visit triage', 'Collect model number & photo during booking'],
        ['Van inventory', 'Restock top 25 wear parts daily'],
        ['Completion check', 'Use written checklist before departing'],
      ],
    },
    checklist: [
      'Distinguish intentional multi-visit projects from unplanned return trips.',
      'Celebrate technicians who improve completion quality, not only raw speed.',
    ],
    relatedCalculators: ['callback-cost', 'multi-visit-job-cost'],
    sources: [
      { label: 'WorkQuoteLab Callback Calculator', url: 'https://www.workquotelab.online/calculators/callback-cost/', note: 'Price the cost of missed first-time fixes.' },
    ],
  },
  {
    slug: 'planning-annual-renewal-price-increases',
    path: '/guides/planning-annual-renewal-price-increases/',
    title: 'Planning Annual Renewal Price Adjustments for Recurring Clients',
    category: 'business-operations',
    summary: 'Model how modest annual price increases compare against expected cost inflation and realistic account retention.',
    readMinutes: 5,
    lastReviewed: 'December 2026',
    author: 'WorkQuoteLab Editorial Team',
    reviewer: 'Operations Review',
    keyTakeaways: [
      'Keeping recurring prices frozen during 4%–5% annual cost inflation quietly erodes contract profit every year.',
      'Early, plain-language written notice preserves far more renewals than abrupt changes.',
    ],
    sections: [
      {
        heading: 'Running retention sensitivity before announcing changes',
        paragraphs: [
          'Owners often fear losing clients when adjusting rates, so they hold pricing flat for three or four years until a painful jump is forced. Modeling 85%–95% retention alongside a steady annual adjustment lets you make calm, data-backed decisions.',
        ],
      },
    ],
    workedExample: {
      title: '24 Monthly Accounts Renewal Scenario',
      scenario: 'Current price $129/visit, cost $68/visit. Next year: +6% price ($136.74), +4% cost inflation ($70.72), 92% retention (22.1 accounts).',
      steps: [
        { label: 'Current annual profit (24 accts)', value: '$17,568', note: '47.3% margin' },
        { label: 'Renewal profit (22.1 accts)', value: '$17,493', note: '48.3% margin + 23 open slots' },
        { label: 'If retention holds at 96% (23.0 accts)', value: '$18,253', note: '+$685 profit & fewer trips' },
      ],
      conclusion: 'Higher margin per route slot also frees capacity to replace churned low-margin accounts.',
    },
    table: {
      caption: 'Renewal Communication Best Practices',
      headers: ['Step', 'Timing'],
      rows: [
        ['Review actual cost per visit', '60 days before renewal'],
        ['Send clear written notice', '30–45 days before renewal'],
        ['Offer locked multi-year option (if margin-safe)', 'At renewal quote'],
      ],
    },
    checklist: [
      'Review fuel, insurance, payroll, and consumable increases before locking next year’s rates.',
      'Adjust underperforming outlier accounts first.',
    ],
    relatedCalculators: ['repeat-service-pricing', 'maintenance-plan-pricing'],
    sources: [
      { label: 'WorkQuoteLab Repeat Service Planner', url: 'https://www.workquotelab.online/calculators/repeat-service-pricing/', note: 'Interactive renewal & retention model.' },
    ],
  },
];
