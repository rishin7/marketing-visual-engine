import type { TermRecord } from '../../types';

/**
 * All 87 original terms from marketing_visual_engine.html, mapped onto the 6
 * performance-marketing tracks with editorial precision, qualified benchmarks,
 * typed causal ripples, and verified CHECK_FNS math examples.
 */
export const CORE_TERMS: TermRecord[] = [
  // =========================================================================
  // TRACK 1: Paid Ads & Auction (25 terms)
  // =========================================================================
  {
    id: 'cpm',
    term: 'CPM (Cost Per Mille)',
    originalTermName: 'CPM (Cost Per Mille)',
    acronym: 'CPM',
    trackId: 'paid-ads',
    difficulty: 'foundation',
    dir: 'lower',
    origin: 'core-engine',
    expId: 'cpm',
    simLever: 'cpm',
    calcId: 'cpm',
    formula: '(Spend ÷ Impressions) × 1,000',
    formulaVars: [
      { symbol: 'Spend', meaning: 'Total paid media budget spent in the period' },
      { symbol: 'Impressions', meaning: 'Total ad displays served (including repeats)', termId: 'impressions' },
    ],
    plainSummary: 'What you pay in the ad auction to show your ad 1,000 times.',
    explanation:
      'CPM (mille is Latin for thousand) prices attention before anyone clicks or buys. It fluctuates with auction competition, seasonality, audience breadth, placement supply, and how well users engage with your ad.',
    whyItMatters:
      'Because CPM is the entry cost of media, holding CTR and CVR constant means a spike in CPM increases CPC and CPA proportionally.',
    example: {
      scenario: 'A campaign spends ₹500 to deliver 2,000 impressions.',
      calculation: '(500 ÷ 2,000) × 1,000 = 250',
      result: '₹250 CPM',
      check: { fn: 'cpm', inputs: { spend: 500, impressions: 2000 }, expected: 250 },
    },
    commonMistake:
      'Chasing the lowest CPM alone. Broad low-intent placements often have cheap CPMs yet convert poorly, leaving CPA worse than a pricier, higher-intent auction.',
    ripples: [
      {
        statement: 'CPM ↑ → CPC ↑ and CPA ↑ (holding CTR & CVR constant)',
        explanation: 'Because CPC = CPM ÷ (1,000 × CTR), higher media prices pass straight through to click and acquisition costs.',
        type: 'math',
      },
      {
        statement: 'CPM ↓ → Impressions ↑ and Reach ↑ for the same budget',
        explanation: 'With fixed spend, cheaper inventory buys proportionally more ad impressions.',
        type: 'math',
      },
      {
        statement: 'Higher engagement often eases CPM over time',
        explanation: 'Ad auctions favor relevant ads that keep users on platform, though seasonal bidding spikes can override creative gains.',
        type: 'directional',
      },
    ],
    whenUp: 'Check seasonality (Q4/festivals), widen narrow audiences, consolidate overlapping ad sets, or refresh fatigued creatives.',
    whenDown: 'Confirm traffic quality via LPV Rate and CVR; if conversion efficiency holds, you can cautiously test more spend.',
    relatedIds: ['cpc', 'ctr', 'impressions', 'reach', 'frequency', 'broad-targeting', 'auction-overlap'],
    tags: ['auction', 'cost', 'impressions', 'paid-social', 'programmatic'],
  },
  {
    id: 'cpc',
    term: 'CPC (Cost Per Click)',
    originalTermName: 'CPC (Cost Per Click)',
    acronym: 'CPC',
    trackId: 'paid-ads',
    difficulty: 'foundation',
    dir: 'lower',
    origin: 'core-engine',
    expId: 'cpc',
    calcId: 'cpc',
    formula: 'Spend ÷ Clicks',
    formulaVars: [
      { symbol: 'Spend', meaning: 'Total ad spend for the campaign or ad set' },
      { symbol: 'Clicks', meaning: 'Clicks on the ad (prefer link clicks over all clicks)' },
    ],
    plainSummary: 'The average price you pay each time someone clicks your ad.',
    explanation:
      'CPC bridges media buying and traffic generation. Algebraically, it also equals CPM ÷ (1,000 × CTR), meaning CPC moves whenever either auction cost (CPM) or ad appeal (CTR) shifts.',
    whyItMatters:
      'Lower CPCs send more visitors into your funnel per unit of spend—provided those clicks reflect genuine buyer intent rather than curiosity or accidental taps.',
    example: {
      scenario: 'You spend ₹1,000 and receive 100 link clicks.',
      calculation: '1,000 ÷ 100 = 10',
      result: '₹10 CPC',
      check: { fn: 'cpc', inputs: { spend: 1000, clicks: 100 }, expected: 10 },
    },
    commonMistake:
      'Mixing "All Clicks" (likes, expands, profile taps) with "Link Clicks" when diagnosing site traffic—only outbound link clicks feed your landing page.',
    ripples: [
      {
        statement: 'CTR ↑ → CPC ↓ (holding CPM constant)',
        explanation: 'Since CPC = CPM ÷ (1,000 × CTR), doubling CTR cuts CPC exactly in half.',
        type: 'math',
      },
      {
        statement: 'CPM ↑ → CPC ↑ (holding CTR constant)',
        explanation: 'Paying more for every 1,000 impressions raises cost per click by the same percentage.',
        type: 'math',
      },
      {
        statement: 'Lower CPC tends to reduce CPA if intent holds',
        explanation: 'When click quality stays stable, cheaper clicks produce cheaper conversions downstream.',
        type: 'directional',
      },
    ],
    whenUp: 'Separate the cause first: if CPM rose, fix auction/targeting; if CTR dropped, refresh the creative hook or message.',
    whenDown: 'Audit LPV Rate and CVR right away to ensure cheap clicks are not coming from clickbait or accidental placements.',
    relatedIds: ['cpm', 'ctr', 'cpa', 'quality-score', 'landing-page-view-rate-lpv-rate'],
    tags: ['auction', 'cost', 'traffic', 'clicks'],
  },
  {
    id: 'ctr',
    term: 'CTR (Click-Through Rate)',
    originalTermName: 'CTR (Click-Through Rate)',
    acronym: 'CTR',
    trackId: 'paid-ads',
    difficulty: 'foundation',
    dir: 'higher',
    origin: 'core-engine',
    expId: 'ctr',
    simLever: 'ctr',
    calcId: 'ctr',
    formula: '(Clicks ÷ Impressions) × 100',
    formulaVars: [
      { symbol: 'Clicks', meaning: 'Number of link clicks generated', termId: 'cpc' },
      { symbol: 'Impressions', meaning: 'Total times the ad was served', termId: 'impressions' },
    ],
    plainSummary: 'The percentage of ad impressions that earn a click.',
    explanation:
      'CTR measures how effectively your creative, headline, and offer turn passive impressions into active visits. Typical CTR ranges vary sharply by channel—high-intent search ads generally see higher CTRs than cold social feeds.',
    whyItMatters:
      'A stronger CTR directly compresses CPC for the same CPM and sends a positive relevance signal to ad auctions.',
    example: {
      scenario: 'An ad generates 200 clicks from 10,000 impressions.',
      calculation: '(200 ÷ 10,000) × 100 = 2.0%',
      result: '2.0% CTR',
      check: { fn: 'ctr', inputs: { clicks: 200, impressions: 10000 }, expected: 2 },
    },
    commonMistake:
      'Inflating CTR with vague curiosity hooks ("You won\'t believe this!") that spike clicks but crush CVR on the landing page.',
    ripples: [
      {
        statement: 'CTR ↑ → CPC ↓ (holding CPM constant)',
        explanation: 'More clicks per 1,000 impressions spread the same CPM over a larger denominator.',
        type: 'math',
      },
      {
        statement: 'CTR ↑ tends to improve Quality Score / relevance',
        explanation: 'On search and social auctions, higher expected CTR generally supports better ad rank and delivery efficiency.',
        type: 'directional',
      },
      {
        statement: 'CTR ↑ alone does not guarantee higher ROAS',
        explanation: 'If the extra clicks come from low-intent users, CVR can fall enough to offset the cheaper CPC.',
        type: 'context',
      },
    ],
    whenUp: 'Verify downstream CVR; if purchase quality holds, iterate new hook and format variations around the winning angle.',
    whenDown: 'Check frequency for ad fatigue, then test sharper opening hooks, clearer audience callouts, and stronger offers.',
    relatedIds: ['cpm', 'cpc', 'hook-rate', 'hold-rate', 'ad-fatigue', 'quality-score'],
    tags: ['creative', 'relevance', 'clicks', 'paid-social', 'search'],
  },
  {
    id: 'cpa',
    term: 'CPA (Cost Per Acquisition)',
    originalTermName: 'CPA (Cost Per Acquisition)',
    acronym: 'CPA',
    trackId: 'paid-ads',
    difficulty: 'foundation',
    dir: 'lower',
    origin: 'core-engine',
    expId: 'cpa',
    calcId: 'cpa',
    formula: 'Spend ÷ Conversions',
    formulaVars: [
      { symbol: 'Spend', meaning: 'Ad spend attributed to the campaign' },
      { symbol: 'Conversions', meaning: 'Completed purchases or target conversion actions' },
    ],
    plainSummary: 'The ad cost required to win one completed conversion or order.',
    explanation:
      'CPA sums up the entire acquisition chain: algebraically, CPA = CPC ÷ (LPV Rate × CVR). Note that in paid ads dashboards, CPA tracks media spend per action, whereas business-level CAC also includes creative, tools, and sales costs.',
    whyItMatters:
      'Comparing CPA against gross profit per order (AOV × Gross Margin) immediately tells you whether customer acquisition makes money on the first transaction.',
    example: {
      scenario: 'A campaign spends ₹10,000 and produces 20 completed sales.',
      calculation: '10,000 ÷ 20 = 500',
      result: '₹500 CPA',
      check: { fn: 'cpa', inputs: { spend: 10000, conversions: 20 }, expected: 500 },
    },
    commonMistake:
      'Targeting a generic "low CPA" without checking AOV or margin—a ₹1,000 CPA can be great on a ₹5,000 high-margin bundle and fatal on a ₹900 item.',
    ripples: [
      {
        statement: 'CVR ↑ → CPA ↓ (holding CPC & LPV Rate constant)',
        explanation: 'Converting a larger share of visitors divides the same media spend across more orders.',
        type: 'math',
      },
      {
        statement: 'CPC ↑ → CPA ↑ (holding LPV Rate & CVR constant)',
        explanation: 'More expensive clicks flow directly into a higher cost per order.',
        type: 'math',
      },
      {
        statement: 'CPA ↓ → ROAS ↑ (holding AOV constant)',
        explanation: 'Because ROAS = AOV ÷ CPA, lower acquisition cost raises top-line return on spend.',
        type: 'math',
      },
    ],
    whenUp: 'Trace backwards through CPC, LPV Rate, and CVR to find which link inflated cost per order before cutting budget blindly.',
    whenDown: 'Check whether volume and conversion quality are stable; if CPA stays safely below gross profit per order, scale gradually.',
    relatedIds: ['cpc', 'cvr-conversion-rate', 'landing-page-view-rate-lpv-rate', 'roas', 'cac', 'cpl'],
    tags: ['cost', 'acquisition', 'conversion', 'efficiency'],
  },
  {
    id: 'cpl',
    term: 'CPL (Cost Per Lead)',
    originalTermName: 'CPL (Cost Per Lead)',
    acronym: 'CPL',
    trackId: 'paid-ads',
    difficulty: 'foundation',
    dir: 'lower',
    origin: 'core-engine',
    formula: 'Spend ÷ Leads',
    formulaVars: [
      { symbol: 'Spend', meaning: 'Total paid media spend on the lead-gen campaign' },
      { symbol: 'Leads', meaning: 'Captured inquiries (form fills, bookings, email opt-ins)' },
    ],
    plainSummary: 'What you pay in ad spend to capture one lead.',
    explanation:
      'CPL is the core efficiency metric for lead-generation businesses (B2B, services, high-ticket education, real estate). It counts raw lead volume without measuring whether those leads qualify or close.',
    whyItMatters:
      'Optimizing purely for lower CPL can starve sales teams with junk inquiries, so CPL should always be paired with lead-to-qualified-lead rate and Cost Per Acquisition.',
    example: {
      scenario: 'You spend ₹5,000 on lead ads and collect 50 form submissions.',
      calculation: '5,000 ÷ 50 = 100',
      result: '₹100 CPL',
      check: { fn: 'cpl', inputs: { spend: 5000, leads: 50 }, expected: 100 },
    },
    commonMistake:
      'Celebrating a sharp CPL drop from 1-click autofill forms without tracking whether close rate collapsed downstream.',
    ripples: [
      {
        statement: 'Lead CVR ↑ → CPL ↓ (holding CPC constant)',
        explanation: 'A higher form-completion rate yields more leads from the same traffic spend.',
        type: 'math',
      },
      {
        statement: 'Adding qualifying form fields often raises CPL while improving close rate',
        explanation: 'Intentional friction filters out unqualified prospects—higher CPL can still produce a lower cost per sale.',
        type: 'context',
      },
    ],
    whenUp: 'Audit ad relevance, landing page clarity, and form length; verify whether lead quality rose enough to justify the higher CPL.',
    whenDown: 'Check CRM qualification and contact rates immediately to make sure you did not merely attract cheaper, unclosable leads.',
    relatedIds: ['cpa', 'cvr-conversion-rate', 'friction', 'lead-magnet', 'capi'],
    tags: ['cost', 'lead-gen', 'b2b', 'acquisition'],
  },
  {
    id: 'cpi',
    term: 'CPI (Cost Per Install)',
    originalTermName: 'CPI (Cost Per Install)',
    acronym: 'CPI',
    trackId: 'paid-ads',
    difficulty: 'core',
    dir: 'lower',
    origin: 'core-engine',
    formula: 'Spend ÷ App Installs',
    formulaVars: [
      { symbol: 'Spend', meaning: 'Total spend on app-install campaigns' },
      { symbol: 'App Installs', meaning: 'Attributed mobile app installs (typically via MMP)' },
    ],
    plainSummary: 'The ad spend required to generate one mobile app installation.',
    explanation:
      'CPI is the primary top-of-funnel metric for mobile app marketing. Install volume depends on ad click appeal, app store listing conversion rate, and accurate attribution via a Mobile Measurement Partner (MMP) or SKAdNetwork.',
    whyItMatters:
      'An install creates zero revenue on its own unless users activate, retain, or purchase; comparing CPI to post-install revenue keeps growth sustainable.',
    example: {
      scenario: 'An app campaign spends $1,000 and drives 500 attributed installs.',
      calculation: '1,000 ÷ 500 = 2.00',
      result: '$2.00 CPI',
      check: { fn: 'cpi', inputs: { spend: 1000, installs: 500 }, expected: 2 },
    },
    commonMistake:
      'Stopping measurement at install. Incentivized or low-intent networks often look cheap on CPI while delivering near-zero Day-7 retention.',
    ripples: [
      {
        statement: 'App store conversion rate ↑ → CPI ↓ (holding CPC constant)',
        explanation: 'More clicks turning into installs lowers cost per install directly.',
        type: 'math',
      },
      {
        statement: 'Lower CPI can mask weak post-install monetization',
        explanation: 'Cost per payer or Day-30 ROAS depends heavily on onboarding activation and audience intent.',
        type: 'context',
      },
    ],
    whenUp: 'Test app store screenshots, preview videos, and ad creatives; verify tracking postbacks and audience saturation.',
    whenDown: 'Check Day-1 and Day-7 retention plus cost per activated user before shifting budget toward the cheaper source.',
    relatedIds: ['cpa', 'cpc', 'cvr-conversion-rate', 'retention-rate', 'ltv-clv'],
    tags: ['cost', 'mobile', 'app-marketing', 'acquisition'],
  },
  {
    id: 'cpv',
    term: 'CPV (Cost Per View)',
    originalTermName: 'CPV (Cost Per View)',
    acronym: 'CPV',
    trackId: 'paid-ads',
    difficulty: 'core',
    dir: 'lower',
    origin: 'core-engine',
    formula: 'Spend ÷ Video Views',
    formulaVars: [
      { symbol: 'Spend', meaning: 'Total video ad spend' },
      { symbol: 'Video Views', meaning: 'Billable views per platform definition (differs by platform)' },
    ],
    plainSummary: 'The average price paid for one qualified video view.',
    explanation:
      'CPV is widely used on YouTube, TikTok, and Meta video-view campaigns. Be careful comparing CPV across platforms because what counts as a "view" varies (for example, 2s/3s vs 30s or completed view).',
    whyItMatters:
      'It measures how cost-effectively upper-funnel video builds attention and warm retargeting pools—though views alone do not guarantee site traffic or sales.',
    example: {
      scenario: 'A video campaign spends $100 and generates 5,000 billable views.',
      calculation: '100 ÷ 5,000 = 0.02',
      result: '$0.02 CPV',
      check: { fn: 'cpv', inputs: { spend: 100, views: 5000 }, expected: 0.02 },
    },
    commonMistake:
      'Comparing CPV from a 3-second social view directly against a 30-second YouTube view as if both bought equal attention.',
    ripples: [
      {
        statement: 'View rate ↑ → CPV ↓ (holding CPM constant)',
        explanation: 'When a higher share of impressions becomes a counted view, cost per view falls proportionally.',
        type: 'math',
      },
      {
        statement: 'Stronger Hook Rate tends to lower CPV',
        explanation: 'Pattern-interrupt openings stop scrolling earlier, increasing qualifying view completions.',
        type: 'directional',
      },
    ],
    whenUp: 'Improve the opening 3 seconds, check audience mismatch, or test skippable vs in-feed formats.',
    whenDown: 'Pair CPV with Hold Rate and downstream conversions to confirm viewers remember the brand and act.',
    relatedIds: ['hook-rate', 'hold-rate', 'thruplay', 'cpm', 'tofu-mofu-bofu'],
    tags: ['cost', 'video', 'youtube', 'awareness'],
  },
  {
    id: 'roas',
    term: 'ROAS (Return on Ad Spend)',
    originalTermName: 'ROAS (Return on Ad Spend)',
    acronym: 'ROAS',
    trackId: 'paid-ads',
    difficulty: 'foundation',
    dir: 'higher',
    origin: 'core-engine',
    expId: 'roas',
    simLever: 'spend',
    calcId: 'roas',
    formula: 'Revenue ÷ Ad Spend',
    formulaVars: [
      { symbol: 'Revenue', meaning: 'Attributed gross revenue from ads (before COGS & fees)' },
      { symbol: 'Ad Spend', meaning: 'Paid media budget spent in the same window' },
    ],
    plainSummary: 'Gross revenue generated for every ₹1 or $1 spent on ads.',
    explanation:
      'ROAS is the headline efficiency ratio inside ad platforms. It ignores product costs, shipping, discounts, and attribution overlap—so a high ROAS can still lose money on thin margins or over-credit warm repeat buyers.',
    whyItMatters:
      'Used alongside Break-Even ROAS, POAS, and MER, ROAS gives a fast operational read on whether campaigns generate enough top-line revenue relative to spend.',
    example: {
      scenario: '₹50,000 in ad spend produces ₹1,50,000 in attributed gross revenue.',
      calculation: '150,000 ÷ 50,000 = 3.0',
      result: '3.0x ROAS',
      check: { fn: 'roas', inputs: { revenue: 150000, spend: 50000 }, expected: 3 },
    },
    commonMistake:
      'Treating a fixed number like "3x ROAS" as universally good. At 25% gross margin, break-even ROAS is 4.0x—so 3.0x loses cash on every order.',
    ripples: [
      {
        statement: 'AOV ↑ → ROAS ↑ (holding CPA constant)',
        explanation: 'Because ROAS = AOV ÷ CPA, lifting basket value raises return on ad spend directly.',
        type: 'math',
      },
      {
        statement: 'CPA ↑ → ROAS ↓ (holding AOV constant)',
        explanation: 'Paying more per order shrinks revenue returned per unit of ad spend.',
        type: 'math',
      },
      {
        statement: 'High platform ROAS does not guarantee business profitability',
        explanation: 'Low gross margins, heavy discounting, or view-through over-attribution can mask negative profit.',
        type: 'context',
      },
    ],
    whenUp: 'Verify against Break-Even ROAS, POAS, and blended MER. If incremental profit holds, consider scaling carefully.',
    whenDown: 'Diagnose across the chain (CPM → CTR → LPV Rate → CVR → AOV) rather than pausing everything immediately.',
    relatedIds: ['break-even-roas', 'poas', 'mer', 'aov-average-order-value', 'cpa', 'attribution-window'],
    tags: ['revenue', 'efficiency', 'north-star', 'ecommerce'],
  },
  {
    id: 'poas',
    term: 'POAS (Profit on Ad Spend)',
    originalTermName: 'POAS (Profit on Ad Spend)',
    acronym: 'POAS',
    trackId: 'paid-ads',
    difficulty: 'core',
    dir: 'higher',
    origin: 'core-engine',
    calcId: 'poas',
    formula: 'Gross Profit ÷ Ad Spend',
    formulaVars: [
      { symbol: 'Gross Profit', meaning: 'Revenue minus direct product and fulfillment costs (COGS)', termId: 'gross-margin' },
      { symbol: 'Ad Spend', meaning: 'Paid media budget spent to generate those orders' },
    ],
    plainSummary: 'Gross profit earned for every ₹1 or $1 invested in ad spend.',
    explanation:
      'POAS adjusts ROAS by multiplying attributed revenue by gross margin (or using order-level gross profit). A POAS of 1.0x is exact gross-profit break-even; above 1.0x leaves contribution dollars to cover fixed overhead and profit.',
    whyItMatters:
      'Stores selling mixed-margin SKUs can mislead ad algorithms when optimizing for revenue alone—POAS steers budgets toward genuinely profitable orders.',
    example: {
      scenario: '₹2,00,000 revenue at 20% gross margin yields ₹40,000 gross profit on ₹50,000 ad spend (4.0x ROAS).',
      calculation: '40,000 ÷ 50,000 = 0.8',
      result: '0.8x POAS (unprofitable despite 4.0x ROAS)',
      check: { fn: 'poas', inputs: { grossProfit: 40000, spend: 50000 }, expected: 0.8 },
    },
    commonMistake:
      'Ignoring variable shipping, payment gateway fees, and expected returns when estimating order-level gross profit—which overstates true POAS.',
    ripples: [
      {
        statement: 'POAS = ROAS × Gross Margin',
        explanation: 'Every drop in gross margin (from COGS increases or discounts) reduces POAS proportionally.',
        type: 'math',
      },
      {
        statement: 'POAS > 1.0x means positive gross contribution after ads',
        explanation: 'Above 1.0x, ad-driven orders contribute cash beyond variable costs and ad spend (fixed overhead still applies).',
        type: 'math',
      },
    ],
    whenUp: 'Stronger variable profit headroom allows higher allowable bids or cautious expansion into colder audiences.',
    whenDown: 'Check whether discounting, shipping costs, or low-margin SKU mix eroded profit even if headline ROAS stayed flat.',
    relatedIds: ['roas', 'break-even-roas', 'gross-margin', 'contribution-margin', 'mer'],
    tags: ['profit', 'margin', 'efficiency', 'bidding'],
  },
  {
    id: 'mer',
    term: 'MER (Marketing Efficiency Ratio)',
    originalTermName: 'MER (Marketing Efficiency Ratio)',
    acronym: 'MER',
    trackId: 'paid-ads',
    difficulty: 'core',
    dir: 'higher',
    origin: 'core-engine',
    expId: 'mer',
    calcId: 'mer',
    formula: 'Total Revenue ÷ Total Ad Spend',
    formulaVars: [
      { symbol: 'Total Revenue', meaning: 'All business revenue across paid, organic, direct, and repeat orders' },
      { symbol: 'Total Ad Spend', meaning: 'Combined paid media spend across all ad channels' },
    ],
    plainSummary: 'Blended revenue divided by total ad spend across the entire business.',
    explanation:
      'Often called Blended ROAS, MER strips out platform self-attribution bias by looking strictly at bankable store revenue versus total media spend. It captures halo effects on branded search and organic demand alongside repeat customer revenue.',
    whyItMatters:
      'When cookie restrictions, view-through overlap, or retargeting inflate channel dashboards, MER acts as a reality check on overall marketing efficiency.',
    example: {
      scenario: 'Total company revenue is ₹5,00,000 while combined ad spend across Meta and Google is ₹1,00,000.',
      calculation: '500,000 ÷ 100,000 = 5.0',
      result: '5.0x MER',
      check: { fn: 'mer', inputs: { totalRevenue: 500000, totalSpend: 100000 }, expected: 5 },
    },
    commonMistake:
      'Treating high MER as proof that paid prospecting is working when repeat-customer email sales are doing most of the heavy lifting—pair MER with new-customer MER (nMER).',
    ripples: [
      {
        statement: 'Ad spend share of revenue = 1 ÷ MER',
        explanation: 'A 5.0x MER means total ad spend equals 20% of top-line revenue.',
        type: 'math',
      },
      {
        statement: 'Stronger organic/retention revenue lifts MER',
        explanation: 'Returning buyers and direct brand demand grow the numerator without proportional extra ad spend.',
        type: 'directional',
      },
      {
        statement: 'Platform ROAS up + MER down warns of attribution overlap',
        explanation: 'Often happens when budgets shift heavily into retargeting or branded search claiming existing demand.',
        type: 'context',
      },
    ],
    whenUp: 'Verify whether new-customer revenue also grew (not just repeat orders) before expanding paid budgets.',
    whenDown: 'Check marginal return on incremental spend—audit new-customer CAC, upper-funnel waste, and retention share.',
    relatedIds: ['roas', 'poas', 'incrementality', 'brand-equity', 'retention-rate'],
    tags: ['blended', 'attribution', 'executive', 'scaling'],
  },
  {
    id: 'impressions',
    term: 'Impressions',
    originalTermName: 'Impressions',
    trackId: 'paid-ads',
    difficulty: 'foundation',
    dir: 'context',
    origin: 'core-engine',
    formula: 'Reach × Frequency',
    formulaVars: [
      { symbol: 'Reach', meaning: 'Unique individuals who saw the ad at least once', termId: 'reach' },
      { symbol: 'Frequency', meaning: 'Average times each unique person saw the ad', termId: 'frequency' },
    ],
    plainSummary: 'Total number of times an ad is displayed on a screen, including repeats.',
    explanation:
      'Impressions measure raw delivery volume, not unique people or attentive views. If one user scrolls past your ad three times, platforms record three impressions and one reach.',
    whyItMatters:
      'Impressions form the denominator of CPM, CTR, and Hook Rate, making them essential for diagnosing delivery scale and statistical sample size.',
    example: {
      scenario: '5,000 unique users each see your ad an average of 2.0 times.',
      calculation: '5,000 × 2.0 = 10,000',
      result: '10,000 impressions',
      check: { fn: 'impressions', inputs: { reach: 5000, frequency: 2 }, expected: 10000 },
    },
    commonMistake:
      'Reporting raw impressions as "people reached" or assuming every impression was actually noticed and read.',
    ripples: [
      {
        statement: 'Impressions = (Spend ÷ CPM) × 1,000',
        explanation: 'Raising budget or lowering CPM buys more impressions proportionally.',
        type: 'math',
      },
      {
        statement: 'More impressions without new reach raises frequency',
        explanation: 'If the audience pool is capped, extra delivery simply repeats ads to existing users.',
        type: 'math',
      },
    ],
    whenUp: 'Check Reach and Frequency alongside impressions to distinguish fresh discovery from heavy repetition.',
    whenDown: 'Inspect budget pacing, bid caps, narrow targeting limits, or auction CPM spikes.',
    relatedIds: ['reach', 'frequency', 'cpm', 'ctr', 'search-impression-share'],
    tags: ['delivery', 'volume', 'foundation'],
  },
  {
    id: 'reach',
    term: 'Reach',
    originalTermName: 'Reach',
    trackId: 'paid-ads',
    difficulty: 'foundation',
    dir: 'higher',
    origin: 'core-engine',
    formula: 'Impressions ÷ Frequency',
    formulaVars: [
      { symbol: 'Impressions', meaning: 'Total ad displays served', termId: 'impressions' },
      { symbol: 'Frequency', meaning: 'Average exposures per unique person', termId: 'frequency' },
    ],
    plainSummary: 'The number of unique individuals who saw your ad at least once.',
    explanation:
      'Reach deduplicates repeat impressions inside a reporting window (cross-device deduplication is platform-estimated, not exact). It measures how broadly your message penetrates the target category.',
    whyItMatters:
      'Growing brands need to continuously reach new category buyers rather than exhausting the same small pool of warm users.',
    example: {
      scenario: 'A campaign delivers 10,000 impressions at an average frequency of 2.0x.',
      calculation: '10,000 ÷ 2.0 = 5,000',
      result: '5,000 unique users reached',
      check: { fn: 'reach', inputs: { impressions: 10000, frequency: 2 }, expected: 5000 },
    },
    commonMistake:
      'Summing daily Reach figures across 7 days to estimate weekly Reach—the same people appear on multiple days, inflating the total.',
    ripples: [
      {
        statement: 'Frequency ↑ → Reach ↓ (holding impressions constant)',
        explanation: 'More repeats per person leave fewer unique users exposed within the same impression budget.',
        type: 'math',
      },
      {
        statement: 'Broader reach expands potential net-new demand',
        explanation: 'Reaching fresh category buyers generally supports future growth, assuming message relevance holds.',
        type: 'directional',
      },
    ],
    whenUp: 'Verify CPM and CVR so broader reach translates into qualified prospects rather than irrelevant regions.',
    whenDown: 'Expand audience definitions, exclude recent converters, or lower spend inside tiny retargeting pools.',
    relatedIds: ['impressions', 'frequency', 'broad-targeting', 'cpm', 'ad-fatigue'],
    tags: ['delivery', 'audience', 'awareness'],
  },
  {
    id: 'frequency',
    term: 'Frequency',
    originalTermName: 'Frequency',
    trackId: 'paid-ads',
    difficulty: 'foundation',
    dir: 'context',
    origin: 'core-engine',
    expId: 'freq',
    simLever: 'freq',
    formula: 'Impressions ÷ Reach',
    formulaVars: [
      { symbol: 'Impressions', meaning: 'Total ad displays served', termId: 'impressions' },
      { symbol: 'Reach', meaning: 'Unique individuals exposed at least once', termId: 'reach' },
    ],
    plainSummary: 'Average number of times each unique person saw your ad in a period.',
    explanation:
      'Frequency is a double-edged lever: low frequency prevents recall on complex offers, while excessive repetition fatigues audiences. The simulator uses ~3.5x on cold audiences as an illustrative fatigue threshold, though real decay varies widely by format, audience size, and campaign objective.',
    whyItMatters:
      'Monitoring frequency trends alongside CTR and CPA helps catch creative saturation before costs spiral.',
    example: {
      scenario: '200,000 impressions are served to 100,000 unique people in 14 days.',
      calculation: '200,000 ÷ 100,000 = 2.0',
      result: '2.0x frequency',
      check: { fn: 'frequency', inputs: { impressions: 200000, reach: 100000 }, expected: 2 },
    },
    commonMistake:
      'Applying one rigid frequency cap across cold prospecting and short-window retargeting—warm buyers or product launches often tolerate higher repetition profitably.',
    ripples: [
      {
        statement: 'Frequency ↑ → Reach ↓ (for a fixed number of impressions)',
        explanation: 'Every extra impression per person reduces unique coverage.',
        type: 'math',
      },
      {
        statement: 'Very high frequency tends to trigger ad fatigue',
        explanation: 'Repeated exposures without creative variety commonly depress CTR and lift CPM and CPA.',
        type: 'directional',
      },
      {
        statement: 'Optimal frequency depends on funnel stage and buying cycle',
        explanation: 'Low frequency maximizes discovery, while considered purchases often benefit from multiple touches.',
        type: 'context',
      },
    ],
    whenUp: 'Compare against 7-day CTR and CPA trends. If efficiency drops, rotate fresh hooks or broaden the audience.',
    whenDown: 'Ideal for cold prospecting, though high-consideration offers may benefit from layered retargeting for repeat exposure.',
    relatedIds: ['impressions', 'reach', 'ad-fatigue', 'cpm', 'ctr', 'retargeting-remarketing'],
    tags: ['delivery', 'fatigue', 'saturation'],
  },
  {
    id: 'ad-rank',
    term: 'Ad Rank',
    originalTermName: 'Ad Rank',
    trackId: 'paid-ads',
    difficulty: 'core',
    dir: 'higher',
    origin: 'core-engine',
    formula: 'Bid × Quality (simplified)',
    formulaVars: [
      { symbol: 'Bid', meaning: 'Maximum bid you are willing to pay per click' },
      { symbol: 'Quality Score', meaning: 'Proxy for expected CTR, relevance, and landing page UX', termId: 'quality-score' },
    ],
    plainSummary: 'Google Ads auction score deciding whether your ad shows and in what position.',
    explanation:
      'In real Google Ads auctions, Ad Rank blends bid, ad and landing page quality, Ad Rank thresholds, auction context, search intent, and expected impact of ad assets. "Max Bid × Quality Score" is a helpful classroom simplification showing why higher relevance beats raw bidding.',
    whyItMatters:
      'Improving relevance can win higher positions while actually paying a lower CPC than less-relevant competitors bidding more.',
    example: {
      scenario: 'Simplified illustration: Bidder A bids ₹40 with QS 9/10; Bidder B bids ₹50 with QS 6/10.',
      calculation: 'A: 40 × 9 = 360 vs B: 50 × 6 = 300',
      result: 'Bidder A wins rank 360 vs 300 despite lower bid',
      check: { fn: 'adRank', inputs: { bid: 40, qualityScore: 9 }, expected: 360 },
    },
    commonMistake:
      'Raising bids reflexively to fix low positions instead of tightening keyword-to-ad-to-landing-page alignment.',
    ripples: [
      {
        statement: 'Simplified Ad Rank = Bid × Quality Score',
        explanation: 'In the simplified model, improving either factor lifts score linearly.',
        type: 'math',
      },
      {
        statement: 'Higher Ad Rank tends to lift Search Impression Share',
        explanation: 'Stronger auction scores qualify for more impressions and higher placements when budget permits.',
        type: 'directional',
      },
      {
        statement: 'Real Google auctions include context and asset impact',
        explanation: 'Device, location, query wording, and extensions shift actual Ad Rank beyond the static Quality Score column.',
        type: 'context',
      },
    ],
    whenUp: 'Monitor incremental CPA and impression share—winning top spot helps only if conversions stay profitable.',
    whenDown: 'Audit Lost IS (Rank), tighten ad-group relevance, add extensions, and test faster landing pages before raising bids.',
    relatedIds: ['quality-score', 'search-impression-share', 'cpc', 'match-types-google-ads'],
    tags: ['google-ads', 'search', 'auction'],
  },
  {
    id: 'quality-score',
    term: 'Quality Score',
    originalTermName: 'Quality Score',
    acronym: 'QS',
    trackId: 'paid-ads',
    difficulty: 'core',
    dir: 'higher',
    origin: 'core-engine',
    expId: 'qs',
    formula: '1–10 Diagnostic Rating',
    formulaVars: [
      { symbol: 'Expected CTR', meaning: 'Predicted likelihood the ad gets clicked for the query' },
      { symbol: 'Ad Relevance', meaning: 'How closely the ad text matches keyword intent' },
      { symbol: 'LP Experience', meaning: 'Relevance, speed, transparency, and ease of navigation on the page' },
    ],
    plainSummary: 'Google Ads 1–10 diagnostic rating of keyword, ad, and landing page fit.',
    explanation:
      'Quality Score is a reporting diagnostic aggregated from historical impressions—Google does not feed the literal 1–10 number into live auctions, but its underlying components (expected CTR, ad relevance, landing page experience) directly drive real-time Ad Rank.',
    whyItMatters:
      'Low component ratings point straight to wasted spend: mismatched ads or sluggish landing pages force you to bid higher to maintain visibility.',
    example: {
      scenario: 'A search keyword scores 9/10 with "Above average" across all three components.',
      result: 'Strong alignment signals lower effective CPC relative to weaker competitors',
    },
    commonMistake:
      'Obsessing over raising Quality Score on tiny-volume brand terms instead of fixing high-spend non-brand keywords marked "Below average."',
    ripples: [
      {
        statement: 'Stronger QS components tend to lower CPC',
        explanation: 'More relevant ads need lower bids to clear the next competitor\'s Ad Rank threshold.',
        type: 'directional',
      },
      {
        statement: 'Quality Score is diagnostic, not a live auction input',
        explanation: 'Actual auction decisions use real-time query context rather than the static 1–10 column alone.',
        type: 'context',
      },
    ],
    whenUp: 'Use high-scoring keyword groups as templates for expanding adjacent high-intent search themes.',
    whenDown: 'Check which of the 3 sub-ratings dropped: rewrite headlines for Ad Relevance/CTR, or improve page speed and message match for LP Experience.',
    relatedIds: ['ad-rank', 'cpc', 'ctr', 'search-impression-share', 'negative-keywords'],
    tags: ['google-ads', 'search', 'relevance', 'auction'],
  },
  {
    id: 'search-impression-share',
    term: 'Search Impression Share',
    originalTermName: 'Search Impression Share',
    acronym: 'IS',
    trackId: 'paid-ads',
    difficulty: 'advanced',
    dir: 'higher',
    origin: 'core-engine',
    formula: '(Impressions Won ÷ Eligible Impressions) × 100',
    formulaVars: [
      { symbol: 'Impressions Won', meaning: 'Search impressions your ads actually received', termId: 'impressions' },
      { symbol: 'Eligible Impressions', meaning: 'Estimated auctions your targeting and bids qualified for' },
    ],
    plainSummary: 'Percentage of eligible Google Search auctions where your ad appeared.',
    explanation:
      'Google splits missed impressions into two causes: Lost IS (Budget) when daily caps run out early, and Lost IS (Rank) when your bid or quality loses the auction. High-intent exact keywords benefit most from monitoring IS.',
    whyItMatters:
      'IS reveals whether growth requires more budget, better ad rank, or expanding to new keywords—preventing you from scaling already-saturated terms.',
    example: {
      scenario: 'Your ads appear in 450 out of 1,000 eligible searches.',
      calculation: '(450 ÷ 1,000) × 100 = 45%',
      result: '45% Search Impression Share (55% missed)',
      check: { fn: 'ratioPct', inputs: { part: 450, whole: 1000 }, expected: 45 },
    },
    commonMistake:
      'Chasing 95%+ Impression Share on broad keywords—pushing for the final 10%–20% of auctions often spikes marginal CPCs sharply.',
    ripples: [
      {
        statement: 'Ad Rank ↑ or budget cap ↑ → Impression Share ↑',
        explanation: 'Winning more auctions or staying live longer raises share of eligible impressions.',
        type: 'directional',
      },
      {
        statement: 'Ideal Impression Share depends on keyword intent and margin',
        explanation: 'Brand and high-converting exact terms justify higher share than broad discovery terms.',
        type: 'context',
      },
    ],
    whenUp: 'Watch marginal CPA; if efficiency drops sharply near 80%+ IS, expand into fresh keywords instead of forcing higher share.',
    whenDown: 'Check Lost IS (Budget) vs Lost IS (Rank) to decide between reallocating budget or improving Ad Rank/QS.',
    relatedIds: ['ad-rank', 'quality-score', 'impressions', 'match-types-google-ads'],
    tags: ['google-ads', 'search', 'share', 'scaling'],
  },
  {
    id: 'match-types-google-ads',
    term: 'Match Types (Google Ads)',
    originalTermName: 'Match Types (Google Ads)',
    trackId: 'paid-ads',
    difficulty: 'core',
    dir: 'context',
    origin: 'core-engine',
    formula: 'Exact [kw] · Phrase "kw" · Broad kw',
    plainSummary: 'Rules controlling how closely a search query must match your keyword.',
    explanation:
      'Exact match captures queries with the same meaning or intent; Phrase match captures searches containing your keyword\'s meaning; Broad match casts a wide net using user signals, landing page content, and Smart Bidding. Modern match types rely on semantic meaning rather than strict literal spelling.',
    whyItMatters:
      'Match types control the trade-off between query precision (conversion rate) and search volume (scale).',
    example: {
      scenario: 'Bidding on [running shoes], "running shoes", or broad running shoes.',
      result: 'Exact favors tight purchase intent; Broad expands reach but relies on strong conversion signals and negative keywords',
    },
    commonMistake:
      'Turning on Broad match with low conversion volume and no negative keywords, causing budgets to spill into irrelevant informational queries.',
    ripples: [
      {
        statement: 'Tighter match types generally trade volume for tighter intent',
        explanation: 'Exact match usually has higher CVR and lower waste, while Broad match unlocks higher query reach.',
        type: 'context',
      },
      {
        statement: 'Broad match paired with Smart Bidding needs clean conversion data',
        explanation: 'Automated bidding needs accurate purchase/qualified-lead signals to filter irrelevant queries.',
        type: 'directional',
      },
    ],
    relatedIds: ['negative-keywords', 'search-intent', 'quality-score', 'search-impression-share'],
    tags: ['google-ads', 'search', 'keywords', 'targeting'],
  },
  {
    id: 'negative-keywords',
    term: 'Negative Keywords',
    originalTermName: 'Negative Keywords',
    trackId: 'paid-ads',
    difficulty: 'core',
    dir: 'higher',
    origin: 'core-engine',
    formula: 'Excluded Search Queries',
    plainSummary: 'Terms you block so your search ads do not trigger on irrelevant queries.',
    explanation:
      'Negative keywords prevent ads from appearing for searches containing excluded intent—such as "free", "jobs", "login", or "PDF" on a paid product campaign. Note that unlike positive keywords, negative match types do not automatically match close variants or misspellings.',
    whyItMatters:
      'Reviewing the Search Terms Report and pruning wasteful queries recovers budget for profitable, high-intent searches.',
    example: {
      scenario: 'Adding "-free", "-jobs", and "-pdf" to a paid SaaS campaign.',
      result: 'Eliminates clicks from students, job seekers, and non-buyers immediately',
    },
    commonMistake:
      'Adding overly broad negative terms (like a core category noun) that accidentally block your highest-converting queries.',
    ripples: [
      {
        statement: 'Removing irrelevant queries tends to lift CTR and lower CPA',
        explanation: 'Fewer wasted impressions and zero-intent clicks concentrate spend on actual buyers.',
        type: 'directional',
      },
      {
        statement: 'Over-blocking shrinks eligible impressions',
        explanation: 'Aggressive account-level negative lists can starve campaigns of volume if not audited carefully.',
        type: 'context',
      },
    ],
    whenUp: 'Audit search terms regularly—focus on recurring spend-heavy non-converting patterns rather than blocking single clicks.',
    whenDown: 'Inspect the Search Terms Report for rising irrelevant queries, especially when testing Phrase or Broad match.',
    relatedIds: ['match-types-google-ads', 'search-intent', 'ctr', 'cpa'],
    tags: ['google-ads', 'search', 'keywords', 'efficiency'],
  },
  {
    id: 'bid-cap',
    term: 'Bid Cap',
    originalTermName: 'Bid Cap',
    trackId: 'paid-ads',
    difficulty: 'advanced',
    dir: 'context',
    origin: 'core-engine',
    formula: 'Hard Max Auction Bid',
    plainSummary: 'A manual ceiling limiting how much an ad platform may bid in any single auction.',
    explanation:
      'Bid Cap puts strict control on auction bidding by capping the per-auction bid (distinct from average CPA outcome). Because it limits competitiveness in high-value auctions, platforms may drastically underspend if the cap sits below clearing prices.',
    whyItMatters:
      'Advertisers with strict unit-economics ceilings or volatile auctions use Bid Caps to prevent runaway costs during competitive spikes.',
    example: {
      scenario: 'Setting a ₹300 Bid Cap when competing auctions routinely clear at ₹450.',
      result: 'Protects against overpaying, but daily delivery may stall far below budget',
    },
    commonMistake:
      'Setting a Bid Cap equal to target CPA during a cold test—without historical conversion data, the platform may barely serve impressions.',
    ripples: [
      {
        statement: 'Bid Cap set too low → delivery and impressions stall',
        explanation: 'The platform loses too many auctions and leaves budget unspent.',
        type: 'directional',
      },
      {
        statement: 'Effective Bid Cap sits near clearing value, not wishful targets',
        explanation: 'Caps work best when calibrated to proven expected conversion value and realistic auction prices.',
        type: 'context',
      },
    ],
    relatedIds: ['cost-cap', 'cpa', 'cpm', 'learning-phase'],
    tags: ['bidding', 'meta-ads', 'cost-control'],
  },
  {
    id: 'cost-cap',
    term: 'Cost Cap',
    originalTermName: 'Cost Cap',
    trackId: 'paid-ads',
    difficulty: 'advanced',
    dir: 'context',
    origin: 'core-engine',
    formula: 'Target Average CPA',
    plainSummary: 'Automated bidding goal aiming to keep average CPA at or below a set target.',
    explanation:
      'Unlike Bid Cap (which caps every single auction bid), Cost Cap (called Cost Per Result Goal on Meta) lets the algorithm bid higher for high-probability buyers and lower for riskier ones so average CPA stays near your cap over time.',
    whyItMatters:
      'Helps protect gross margins when scaling budgets across volatile days or seasonal peaks.',
    example: {
      scenario: 'Setting a ₹500 Cost Cap on a purchase campaign.',
      result: 'Individual orders may cost ₹350 or ₹650 while the algorithm tries to average ≤ ₹500',
    },
    commonMistake:
      'Treating a Cost Cap as a hard guarantee—low-volume ad sets can still exceed the cap before pacing tightens or simply stop spending.',
    ripples: [
      {
        statement: 'Tighter Cost Cap tends to trade volume for efficiency',
        explanation: 'Restricting average acquisition cost limits spend when profitable conversions are scarce.',
        type: 'directional',
      },
      {
        statement: 'Creative quality still dictates scale under Cost Cap',
        explanation: 'Even with a cap set, weak creatives cannot win enough profitable auctions to spend the full budget.',
        type: 'context',
      },
    ],
    relatedIds: ['bid-cap', 'cpa', 'break-even-roas', 'poas', 'learning-phase'],
    tags: ['bidding', 'meta-ads', 'cost-control', 'scaling'],
  },
  {
    id: 'learning-phase',
    term: 'Learning Phase',
    originalTermName: 'Learning Phase',
    trackId: 'paid-ads',
    difficulty: 'core',
    dir: 'context',
    origin: 'core-engine',
    formula: 'Platform Guidance (~50 events / 7 days on Meta)',
    plainSummary: 'The exploration period when an ad algorithm gathers data to stabilize delivery.',
    explanation:
      'During the learning phase, ad platforms test placements, demographics, and auction bids to predict who converts—so CPA fluctuates more widely. Meta\'s published guidance commonly references roughly 50 optimization events per ad set per week to exit learning, and practitioners often keep routine budget adjustments modest (~15%–20%) to avoid resets, though thresholds vary by platform and campaign type.',
    whyItMatters:
      'Constant edits and fragmented ad sets starve campaigns of conversion density and prolong erratic performance.',
    example: {
      scenario: 'Splitting 60 weekly purchases across 6 ad sets (10 each) vs 1 consolidated ad set.',
      result: '1 consolidated ad set gathers denser signal faster instead of keeping all 6 in "Learning Limited"',
    },
    commonMistake:
      'Panic-editing budgets or creatives every 24 hours before enough conversions accumulate for reliable statistical signal.',
    ripples: [
      {
        statement: 'Exiting learning tends to stabilize CPA variance',
        explanation: 'More optimization events help delivery models predict buyer probability more consistently.',
        type: 'directional',
      },
      {
        statement: 'Not every "Learning Limited" warning means poor profit',
        explanation: 'Low-volume high-ticket offers can still be highly profitable without hitting 50 weekly purchases—consider optimizing one step up-funnel only when needed.',
        type: 'context',
      },
    ],
    relatedIds: ['auction-overlap', 'cpa', 'broad-targeting', 'bid-cap', 'cost-cap'],
    tags: ['algorithm', 'meta-ads', 'optimization', 'structure'],
  },
  {
    id: 'auction-overlap',
    term: 'Auction Overlap',
    originalTermName: 'Auction Overlap',
    trackId: 'paid-ads',
    difficulty: 'advanced',
    dir: 'lower',
    origin: 'core-engine',
    formula: 'Shared Eligible Audience %',
    plainSummary: 'When multiple ad sets from your own account target the same users in the same auctions.',
    explanation:
      'On modern platforms like Meta, internal ad sets typically do not literally bid up your own clearing price in a direct bidding war; instead, the platform picks the highest-total-value ad set and suppresses the other. The real damage is fragmented conversion data, erratic pacing, and prolonged learning phases.',
    whyItMatters:
      'Consolidating overlapping ad sets speeds up learning and gives algorithms cleaner testing comparisons.',
    example: {
      scenario: 'Running 5 separate interest ad sets that heavily overlap with Broad targeting.',
      result: 'Some ad sets under-deliver while conversion signal splits five ways',
    },
    commonMistake:
      'Assuming you must split every interest into its own ad set to "cover all bases," which fragments budgets and increases Learning Limited warnings.',
    ripples: [
      {
        statement: 'High overlap fragments delivery and slows learning exits',
        explanation: 'Splitting identical audiences splits conversion history across competing ad sets.',
        type: 'directional',
      },
      {
        statement: 'Consolidation removes overlap while keeping creative variety',
        explanation: 'Multiple distinct ads inside fewer broad ad sets reduce structural conflict.',
        type: 'context',
      },
    ],
    whenUp: 'Merge redundant ad sets targeting similar pools, or apply clear exclusions where true separation is needed.',
    whenDown: 'Cleaner structure gives each active campaign steadier pacing and easier Winner vs Loser reads.',
    relatedIds: ['learning-phase', 'broad-targeting', 'cpm', 'creative-testing'],
    tags: ['structure', 'meta-ads', 'delivery', 'optimization'],
  },
  {
    id: 'retargeting-remarketing',
    term: 'Retargeting (Remarketing)',
    originalTermName: 'Retargeting (Remarketing)',
    trackId: 'paid-ads',
    difficulty: 'foundation',
    dir: 'context',
    origin: 'core-engine',
    formula: 'BOFU Warm Audience Pool',
    plainSummary: 'Showing ads to people who already visited your site, engaged, or added to cart.',
    explanation:
      'Retargeting focuses on warm prospects who already know your brand but have not yet converted. Because the pool is small and intent is already warm, reported ROAS looks impressive—yet retargeting captures existing demand rather than creating net-new customers.',
    whyItMatters:
      'Balanced accounts use retargeting to answer objections and recover drop-offs without starving cold prospecting or over-paying for organic repeat buyers.',
    example: {
      scenario: 'Serving a FAQ or customer-review ad to 7-day cart abandoners.',
      result: 'Helps nudge undecided shoppers across checkout—watch Frequency to avoid annoying them',
    },
    commonMistake:
      'Allocating too much budget to retargeting, driving Frequency very high and paying to claim credit for customers who were already returning organically.',
    ripples: [
      {
        statement: 'Retargeting usually shows higher platform ROAS than cold ads',
        explanation: 'Warm audiences convert at higher rates—but platform credit can overlap with organic or email conversions.',
        type: 'context',
      },
      {
        statement: 'Excessive retargeting spend quickly spikes Frequency',
        explanation: 'Small audience pools saturate fast, driving ad fatigue and diminishing incremental lift.',
        type: 'directional',
      },
    ],
    relatedIds: ['frequency', 'tofu-mofu-bofu', 'incrementality', 'view-through-conversion', 'tracking-pixel'],
    tags: ['audience', 'bofu', 'attribution', 'meta-ads'],
  },
  {
    id: 'lookalike-audience-lal',
    term: 'Lookalike Audience (LAL)',
    originalTermName: 'Lookalike Audience (LAL)',
    acronym: 'LAL',
    trackId: 'paid-ads',
    difficulty: 'core',
    dir: 'context',
    origin: 'core-engine',
    formula: '1%–10% Seed Similarity',
    plainSummary: 'Platform-modeled audience of users resembling your existing seed list.',
    explanation:
      'You supply a seed audience (for example, high-LTV buyers or CRM customers) and the platform models the closest 1%–10% of users in a country. As ad algorithms have improved at finding buyers automatically from creative signals, LALs now compete directly against Broad targeting.',
    whyItMatters:
      'Seed quality matters more than seed size—modeling off repeat, full-price buyers guides algorithms toward better prospects than discount hunters.',
    example: {
      scenario: 'Building a 1% Lookalike in India from your top 20% highest-LTV customers.',
      result: 'Concentrates initial prospecting on profiles similar to your best buyers',
    },
    commonMistake:
      'Using all website visitors or giveaway entrants as a seed list—teaching the algorithm to find browsers rather than paying customers.',
    ripples: [
      {
        statement: 'Higher-quality seed lists tend to improve LAL conversion quality',
        explanation: 'Feeding profitable buyer lists avoids biasing delivery toward low-intent clickers.',
        type: 'directional',
      },
      {
        statement: 'LAL performance varies against Broad targeting',
        explanation: 'Always test LALs head-to-head against open targeting since modern algorithms sometimes outperform narrower modeled segments at lower CPM.',
        type: 'context',
      },
    ],
    relatedIds: ['broad-targeting', 'icp', 'tracking-pixel', 'capi', 'ltv-clv'],
    tags: ['audience', 'prospecting', 'meta-ads'],
  },
  {
    id: 'broad-targeting',
    term: 'Broad Targeting',
    originalTermName: 'Broad Targeting',
    trackId: 'paid-ads',
    difficulty: 'core',
    dir: 'context',
    origin: 'core-engine',
    formula: 'Age + Gender + Geo Only',
    plainSummary: 'Leaving interest filters open so ad AI and creative signals find buyers.',
    explanation:
      'With Broad targeting, you restrict only core constraints (location, language, eligible age/gender) and let conversion data plus creative hooks self-select the right viewers. Because the auction pool is huge, platforms often find cheaper inventory and scale further without rapid fatigue.',
    whyItMatters:
      'Shifts the primary growth lever from micro-targeting tricks to creative diversity and clean conversion feedback.',
    example: {
      scenario: 'Targeting ages 22–45 nationwide with zero interest stacking, while the ad headline calls out runners with knee pain.',
      result: 'The creative message itself filters intent while keeping the auction pool wide',
    },
    commonMistake:
      'Launching Broad targeting with generic brand-free creatives or weak Pixel/CAPI tracking—giving the algorithm no buyer signal to latch onto.',
    ripples: [
      {
        statement: 'Broader pools tend to reduce auction saturation and CPM pressure',
        explanation: 'Large eligible audiences give delivery algorithms more affordable impressions at scale.',
        type: 'directional',
      },
      {
        statement: 'Broad works best when paired with conversion-event data and clear hooks',
        explanation: 'Very niche B2B offers or tiny budgets may still benefit from sharper qualification signals or search intent.',
        type: 'context',
      },
    ],
    relatedIds: ['cpm', 'frequency', 'auction-overlap', 'learning-phase', 'lookalike-audience-lal', 'capi'],
    tags: ['audience', 'prospecting', 'meta-ads', 'scaling'],
  },

  // =========================================================================
  // TRACK 2: Creative & Video (9 terms)
  // =========================================================================
  {
    id: 'hook-rate',
    term: 'Hook Rate (Thumbstop)',
    originalTermName: 'Hook Rate (Thumbstop)',
    trackId: 'creative-video',
    difficulty: 'foundation',
    dir: 'higher',
    origin: 'core-engine',
    expId: 'hook',
    formula: '(3-Sec Video Views ÷ Impressions) × 100',
    formulaVars: [
      { symbol: '3-Sec Video Views', meaning: 'Plays lasting at least 3 seconds' },
      { symbol: 'Impressions', meaning: 'Total times the video ad appeared', termId: 'impressions' },
    ],
    plainSummary: 'Percentage of viewers who stop scrolling to watch at least 3 seconds.',
    explanation:
      'Hook Rate isolates the opening visual, caption, audio cue, and headline before viewers ever hear the full pitch. Practitioners often treat roughly 25%–35%+ as an illustrative rule of thumb on social feeds, though norms differ widely across placements, industries, and static-vs-video styles.',
    whyItMatters:
      'If almost nobody stops in seconds 0–3, rewriting the rest of the script or tweaking the landing page will barely move results.',
    example: {
      scenario: 'A Reels video logs 3,000 three-second plays from 10,000 impressions.',
      calculation: '(3,000 ÷ 10,000) × 100 = 30%',
      result: '30% Hook Rate',
      check: { fn: 'ratioPct', inputs: { part: 3000, whole: 10000 }, expected: 30 },
    },
    commonMistake:
      'Using shock/gimmick hooks unrelated to the product—which inflate Hook Rate while tanking Hold Rate and CVR.',
    ripples: [
      {
        statement: 'Hook Rate ↑ tends to expand qualified viewing volume and CTR',
        explanation: 'More viewers staying past second 3 give your core pitch and CTA a chance to work.',
        type: 'directional',
      },
      {
        statement: 'High Hook Rate + weak Hold Rate isolates a body-pacing issue',
        explanation: 'The opening worked, so fix seconds 4–15 rather than throwing out the hook.',
        type: 'context',
      },
    ],
    whenUp: 'Keep the winning opening visual/line and test multiple body angles and CTAs behind it.',
    whenDown: 'Test 3–5 new opening 3-second variations: movement, bold captions, problem callouts, or unexpected demonstrations.',
    relatedIds: ['hold-rate', 'scroll-stopper', 'thruplay', 'ctr', 'cpv'],
    tags: ['video', 'creative', 'attention', 'meta-ads'],
  },
  {
    id: 'hold-rate',
    term: 'Hold Rate',
    originalTermName: 'Hold Rate',
    trackId: 'creative-video',
    difficulty: 'core',
    dir: 'higher',
    origin: 'core-engine',
    expId: 'hold',
    formula: '(15-Sec Views ÷ 3-Sec Views) × 100',
    formulaVars: [
      { symbol: '15-Sec Views', meaning: 'ThruPlays or 15-second views (check platform metric definition)', termId: 'thruplay' },
      { symbol: '3-Sec Views', meaning: 'Viewers who stopped past the opening hook', termId: 'hook-rate' },
    ],
    plainSummary: 'Share of hooked viewers who keep watching through the core pitch.',
    explanation:
      'Hold Rate measures storytelling, pacing, proof, and relevance after the initial stop. One common Meta definition divides ThruPlays (15s+ or full view) by 3-second plays; other teams divide by impressions, so always confirm the denominator before comparing benchmarks (e.g., ~15%+ vs 3s views is an illustrative guide, not a fixed rule).',
    whyItMatters:
      'Holding attention educates prospects, handles objections, and qualifies buyers before they ever click your landing page.',
    example: {
      scenario: 'Out of 3,000 three-second viewers, 600 continue watching to 15 seconds.',
      calculation: '(600 ÷ 3,000) × 100 = 20%',
      result: '20% Hold Rate',
      check: { fn: 'ratioPct', inputs: { part: 600, whole: 3000 }, expected: 20 },
    },
    commonMistake:
      'Comparing Hold Rates across videos of completely different lengths without realizing ThruPlay counts full completions for sub-15-second ads.',
    ripples: [
      {
        statement: 'Stronger Hold Rate tends to support higher CVR from clicks',
        explanation: 'Viewers who watch the demo and proof arrive on the landing page better informed and higher intent.',
        type: 'directional',
      },
      {
        statement: 'Short (<15s) videos mechanically inflate ThruPlay-based Hold Rate',
        explanation: 'Always normalize for video duration when comparing a 10-second cut against a 45-second story.',
        type: 'context',
      },
    ],
    whenUp: 'Make sure the CTA clearly tells engaged viewers what happens next after clicking.',
    whenDown: 'Cut slow intros, tighten scene changes, show product demos faster, and weave social proof into seconds 4–12.',
    relatedIds: ['hook-rate', 'thruplay', 'ctr', 'cvr-conversion-rate', 'vsl'],
    tags: ['video', 'creative', 'retention', 'storytelling'],
  },
  {
    id: 'thruplay',
    term: 'ThruPlay',
    originalTermName: 'ThruPlay',
    trackId: 'creative-video',
    difficulty: 'core',
    dir: 'higher',
    origin: 'core-engine',
    formula: '15s+ View or Completed View (<15s)',
    plainSummary: 'Meta metric counting views lasting at least 15 seconds, or to completion if shorter.',
    explanation:
      'ThruPlay is both a reporting metric and an optimization event on Meta Ads. For a 60-second ad, watching 15 seconds triggers a ThruPlay; for a 10-second ad, watching the full 10 seconds triggers one.',
    whyItMatters:
      'Provides a cleaner signal of genuine video consumption than 2-second or 3-second accidental pauses, and feeds engaged-viewer retargeting pools.',
    example: {
      scenario: 'A 30-second demo gets 1,200 ThruPlays across 10,000 impressions.',
      calculation: '(1,200 ÷ 10,000) × 100 = 12%',
      result: '12% ThruPlay rate (building a warm 1,200-person viewer pool)',
      check: { fn: 'ratioPct', inputs: { part: 1200, whole: 10000 }, expected: 12 },
    },
    commonMistake:
      'Optimizing a direct-response ecommerce campaign for ThruPlay instead of Purchases—the algorithm will find people who love watching videos but rarely buy.',
    ripples: [
      {
        statement: 'ThruPlays ↑ → warm video-viewer retargeting pool ↑',
        explanation: 'Engaged viewers can be sequenced into follow-up proof or offer ads.',
        type: 'directional',
      },
      {
        statement: 'ThruPlay counts differ by video length',
        explanation: '100% completion on a 6-second bumper counts identically to 15 seconds watched on a 90-second video.',
        type: 'context',
      },
    ],
    whenUp: 'Pair ThruPlay growth with link CTR and conversions to ensure entertainment serves commercial intent.',
    whenDown: 'Inspect the video retention curve to pinpoint the exact second viewers drop away.',
    relatedIds: ['hook-rate', 'hold-rate', 'cpv', 'retargeting-remarketing'],
    tags: ['video', 'meta-ads', 'metric'],
  },
  {
    id: 'ad-fatigue',
    term: 'Ad Fatigue',
    originalTermName: 'Ad Fatigue',
    trackId: 'creative-video',
    difficulty: 'foundation',
    dir: 'lower',
    origin: 'core-engine',
    formula: 'Rising Frequency + Falling CTR / Rising CPA',
    plainSummary: 'Performance decay when the same audience sees the same creative too often.',
    explanation:
      'As familiar ads blend into the feed, viewers stop engaging, CTR drops, negative feedback rises, and ad auctions gradually charge higher CPMs to keep delivering. Smaller audiences hit fatigue faster than broad pools.',
    whyItMatters:
      'Most "my winning ad suddenly died" episodes are creative fatigue rather than a broken product or platform bug.',
    example: {
      scenario: 'After 3 weeks in a small audience, Frequency hits 5.0x while CTR slides from 2.2% to 0.9%.',
      result: 'CPC more than doubles and CPA breaks target—creative refresh required',
    },
    commonMistake:
      'Making tiny edits inside the fatigued ad set (like tweaking age limits) instead of introducing genuinely fresh hooks, angles, or formats.',
    ripples: [
      {
        statement: 'Ad fatigue tends to push CTR ↓, CPM ↑, and CPA ↑',
        explanation: 'Lower engagement weakens auction competitiveness while repeated exposure burns through responsive buyers first.',
        type: 'directional',
      },
      {
        statement: 'High frequency does not always mean fatigue',
        explanation: 'Evergreen brand campaigns with diverse formats or short promos can stay profitable if CTR and CPA hold steady.',
        type: 'context',
      },
    ],
    whenUp: 'Swap the opening 3-second hook, test a new creative format (static vs UGC), or broaden targeting to reach fresh users.',
    whenDown: 'Keep a steady creative testing cadence so replacement winners are ready before current stars fade.',
    relatedIds: ['frequency', 'ctr', 'cpm', 'creative-testing', 'scroll-stopper'],
    tags: ['creative', 'decay', 'paid-social'],
  },
  {
    id: 'ugc',
    term: 'UGC (User-Generated Content)',
    originalTermName: 'UGC (User-Generated Content)',
    acronym: 'UGC',
    trackId: 'creative-video',
    difficulty: 'foundation',
    dir: 'context',
    origin: 'core-engine',
    formula: 'Native Creator / Customer Creative',
    plainSummary: 'Authentic, smartphone-shot content by customers or creators that feels native to social feeds.',
    explanation:
      'In performance marketing, "UGC" covers both unpaid customer reviews and commissioned creator videos shot in an informal, native style. Blending into Reels, TikTok, or Shorts often delays ad-blindness compared to glossy studio spots.',
    whyItMatters:
      'Strong UGC combines peer-style social proof with clear problem-solution demonstration, making it a staple creative format for D2C and consumer apps.',
    example: {
      scenario: 'A 30-second creator unboxing + before/after demo shot on a phone.',
      result: 'Often drives higher thumbstop trust than a polished studio logo montage',
    },
    commonMistake:
      'Scripting creators word-for-word in corporate jargon—destroying the natural authenticity that makes native content work.',
    ripples: [
      {
        statement: 'Authentic demonstration tends to lift trust, CTR, and CVR',
        explanation: 'Showing real people solving relatable problems builds credibility quickly.',
        type: 'directional',
      },
      {
        statement: 'Native UGC is not universally superior to polished ads',
        explanation: 'Luxury, design-led, or technical products sometimes perform better with crisp studio visuals or clean static comparisons.',
        type: 'context',
      },
    ],
    relatedIds: ['social-proof', 'hook-rate', 'creative-testing', 'messaging-angle'],
    tags: ['creative', 'format', 'social-proof', 'paid-social'],
  },
  {
    id: 'vsl',
    term: 'VSL (Video Sales Letter)',
    originalTermName: 'VSL (Video Sales Letter)',
    acronym: 'VSL',
    trackId: 'creative-video',
    difficulty: 'core',
    dir: 'context',
    origin: 'core-engine',
    formula: 'Structured Long-Form Persuasion Video',
    plainSummary: 'A structured sales video that educates, handles objections, and presents an offer.',
    explanation:
      'Common for high-ticket B2B, coaching, SaaS demos, and complex health/supplement funnels, a VSL mirrors a long-form sales letter in video form: hook, problem agitation, mechanism, proof, offer stack, and call to action.',
    whyItMatters:
      'Complex or expensive offers rarely convert off a 3-line ad alone—a strong VSL pre-sells prospects before they book a call or hit checkout.',
    example: {
      scenario: 'A 10-minute founder VSL embedded above the call-booking form for a B2B service.',
      result: 'Fewer unqualified bookings and higher sales-call close rate',
    },
    commonMistake:
      'Burying the core premise under 4 minutes of founder biography—most viewers drop off before hearing the problem and solution.',
    ripples: [
      {
        statement: 'Better viewer education tends to raise high-ticket CVR and lead quality',
        explanation: 'Prospects who complete the pitch already understand pricing expectations and differentiation.',
        type: 'directional',
      },
      {
        statement: 'Length should match offer complexity',
        explanation: 'Impulse low-ticket products usually perform better with tight 15–45s demos than a 15-minute VSL.',
        type: 'context',
      },
    ],
    relatedIds: ['hold-rate', 'value-proposition', 'awareness-stages', 'cvr-conversion-rate'],
    tags: ['video', 'copywriting', 'high-ticket', 'funnel'],
  },
  {
    id: 'creative-testing',
    term: 'Creative Testing',
    originalTermName: 'Creative Testing',
    trackId: 'creative-video',
    difficulty: 'core',
    dir: 'higher',
    origin: 'core-engine',
    formula: 'Structured Concept & Iteration Sprints',
    plainSummary: 'A repeatable process for launching, measuring, and iterating ad concepts, hooks, and formats.',
    explanation:
      'Rather than making random ads once a quarter, creative testing separates big "concept" bets (new angle/format) from quick "iteration" bets (swapping the first 3 seconds, headline, or CTA on a proven body).',
    whyItMatters:
      'When targeting is increasingly automated, creative quality and testing cadence become primary drivers of reach, efficiency, and scaling headroom.',
    example: {
      scenario: 'Weekly sprint testing 3 distinct messaging angles × 2 hook openings, promoting clear winners into scaling campaigns.',
      result: 'Builds a reliable pipeline of fresh winners before older ads fatigue',
    },
    commonMistake:
      'Testing micro-tweaks (like button color or font shade) while never testing fundamentally different customer angles or formats.',
    ripples: [
      {
        statement: 'Consistent concept testing tends to raise scaling ceiling and offset fatigue',
        explanation: 'Each winning angle opens up a slightly different slice of the addressable market.',
        type: 'directional',
      },
      {
        statement: 'Testing volume must match budget size',
        explanation: 'Launching 30 ads on a tiny daily budget spreads impressions too thin to draw reliable conclusions.',
        type: 'context',
      },
    ],
    whenUp: 'Document winning angles in a creative matrix (persona × pain × format) so hits become repeatable.',
    whenDown: 'Check spend-per-test and refresh cadence; prioritize genuinely distinct concepts over minor re-cuts.',
    relatedIds: ['ad-fatigue', 'messaging-angle', 'hook-rate', 'hold-rate', 'ab-testing'],
    tags: ['creative', 'experimentation', 'paid-social', 'process'],
  },
  {
    id: 'messaging-angle',
    term: 'Angle (Messaging Angle)',
    originalTermName: 'Angle (Messaging Angle)',
    trackId: 'creative-video',
    difficulty: 'core',
    dir: 'context',
    origin: 'core-engine',
    formula: 'Core Desire / Pain / Objection Frame',
    plainSummary: 'The specific emotional or logical reason your ad gives someone to care and buy.',
    explanation:
      'One product can be sold through multiple distinct angles—such as saving time, relieving pain, status, gifting, cost savings, or skepticism reversal. Distinct angles unlock different buyer segments inside the same broad audience.',
    whyItMatters:
      'Often a flat campaign does not need a lower bid or prettier edit—it needs a different angle that hits an urgent desire.',
    example: {
      scenario: 'Positioning a mattress with a "Back Pain Relief" angle versus a "Cooler Sleep for Hot Nights" angle.',
      result: 'Each angle attracts a distinct buyer cluster with its own hook and proof',
    },
    commonMistake:
      'Listing product specs and ingredients without translating them into the human problem or outcome the customer actually buys.',
    ripples: [
      {
        statement: 'Matching angle to buyer motivation tends to lift CTR and CVR',
        explanation: 'Resonant framing makes the ad feel written specifically for the viewer\'s situation.',
        type: 'directional',
      },
      {
        statement: 'Different awareness stages require different angles',
        explanation: 'Problem-aware cold audiences respond to pain/story angles, while product-aware shoppers respond to comparison or offer angles.',
        type: 'context',
      },
    ],
    relatedIds: ['buyer-persona', 'awareness-stages', 'creative-testing', 'value-proposition', 'usp'],
    tags: ['creative', 'copywriting', 'positioning', 'messaging'],
  },
  {
    id: 'scroll-stopper',
    term: 'Scroll-Stopper',
    originalTermName: 'Scroll-Stopper',
    trackId: 'creative-video',
    difficulty: 'foundation',
    dir: 'higher',
    origin: 'core-engine',
    formula: 'First 1–3 Second Pattern Interrupt',
    plainSummary: 'A visual, audio, or headline pattern-interrupt that breaks autopilot scrolling.',
    explanation:
      'Feeds train users to flick past familiar ad layouts in under a second. A scroll-stopper uses motion, visual contrast, relatable frustration, surprising proof, or an explicit audience callout right away—while staying honest to the product story.',
    whyItMatters:
      'Winning attention in the opening moment is the prerequisite for every downstream impression, click, and purchase metric.',
    example: {
      scenario: 'Opening a shoe ad by pouring hot coffee directly onto a white waterproof sneaker.',
      result: 'Instantly demonstrates the core claim visually before a single word is read',
    },
    commonMistake:
      'Confusing weird or unrelated shock footage with an effective scroll-stopper—attention without relevance wastes clicks.',
    ripples: [
      {
        statement: 'Strong scroll-stoppers tend to raise Hook Rate and reduce CPC',
        explanation: 'Stopping more relevant viewers early increases view depth and downstream click volume.',
        type: 'directional',
      },
    ],
    whenUp: 'Check Hold Rate and CTR to ensure the opening attracts actual buyers rather than passive entertainment seekers.',
    whenDown: 'Test unexpected product-in-action visuals, bold callout text overlays, and faster frame-one movement.',
    relatedIds: ['hook-rate', 'hold-rate', 'ctr', 'ad-fatigue'],
    tags: ['creative', 'video', 'attention', 'hooks'],
  },

  // =========================================================================
  // TRACK 3: Funnel & CRO (12 terms)
  // =========================================================================
  {
    id: 'cvr-conversion-rate',
    term: 'CVR (Conversion Rate)',
    originalTermName: 'CVR (Conversion Rate)',
    acronym: 'CVR',
    trackId: 'funnel-cro',
    difficulty: 'foundation',
    dir: 'higher',
    origin: 'core-engine',
    expId: 'cvr',
    simLever: 'cvr',
    formula: '(Conversions ÷ Sessions) × 100',
    formulaVars: [
      { symbol: 'Conversions', meaning: 'Completed purchases, signups, or target actions' },
      { symbol: 'Sessions', meaning: 'Unique visits or landing page views entering the funnel' },
    ],
    plainSummary: 'Percentage of website visitors who complete the desired conversion action.',
    explanation:
      'CVR captures how well your landing page, offer, pricing, trust signals, and checkout convert arriving traffic. Healthy CVR varies enormously across industries, price points, devices, and traffic warmth (branded search converts far higher than cold social).',
    whyItMatters:
      'Because CVR multiplies directly against paid clicks, lifting CVR lowers CPA and boosts ROAS without spending an extra rupee on media.',
    example: {
      scenario: '1,000 landing page sessions produce 30 completed purchases.',
      calculation: '(30 ÷ 1,000) × 100 = 3.0%',
      result: '3.0% CVR',
      check: { fn: 'ratioPct', inputs: { part: 30, whole: 1000 }, expected: 3 },
    },
    commonMistake:
      'Chasing higher sitewide CVR with steep discounting or tiny low-AOV items while ignoring gross profit and revenue per session.',
    ripples: [
      {
        statement: 'CVR ↑ → CPA ↓ (holding CPC & LPV Rate constant)',
        explanation: 'Since CPA = CPC ÷ (LPV Rate × CVR), doubling CVR cuts CPA exactly in half.',
        type: 'math',
      },
      {
        statement: 'CVR ↑ → ROAS ↑ (holding CPC, LPV Rate & AOV constant)',
        explanation: 'More orders from the same spend expand gross revenue returned per ad rupee.',
        type: 'math',
      },
      {
        statement: 'Traffic mix shifts can move CVR without changing the page',
        explanation: 'Scaling colder prospecting or mobile traffic often lowers blended CVR even when the website itself improved.',
        type: 'context',
      },
    ],
    whenUp: 'Confirm AOV and margin held steady; if unit economics improved, you can bid more competitively for volume.',
    whenDown: 'Segment by device, traffic source, and funnel step (PDP → ATC → Checkout → Purchase) to pinpoint where drop-off widened.',
    relatedIds: ['cpa', 'roas', 'landing-page-view-rate-lpv-rate', 'bounce-rate', 'atc-rate', 'checkout-abandonment', 'ab-testing'],
    tags: ['conversion', 'funnel', 'cro', 'ecommerce'],
  },
  {
    id: 'bounce-rate',
    term: 'Bounce Rate',
    originalTermName: 'Bounce Rate',
    trackId: 'funnel-cro',
    difficulty: 'foundation',
    dir: 'lower',
    origin: 'core-engine',
    expId: 'bounce',
    formula: 'UA: (Single-Page ÷ Sessions) × 100 · GA4: 1 − Engaged Session Rate',
    formulaVars: [
      { symbol: 'Single-Page (UA)', meaning: 'Legacy Universal Analytics visits with no second hit or pageview' },
      { symbol: 'Engaged Session (GA4)', meaning: 'Session lasting >10s, triggering a key event, or viewing ≥2 pages/screens' },
    ],
    plainSummary: 'Share of sessions where visitors leave without taking a meaningful action.',
    explanation:
      'Definitions changed between analytics generations. Legacy Universal Analytics defined Bounce Rate as (Single-Page Sessions ÷ Total Sessions) × 100—penalizing fast readers on single-page landing pages. GA4 defines Bounce Rate as 1 − Engaged Session Rate (where an engaged session lasts longer than 10 seconds, triggers a conversion/key event, or has 2+ page/screen views).',
    whyItMatters:
      'Elevated bounce rates on paid landing pages frequently flag slow mobile load, weak above-the-fold clarity, or ad-to-page message mismatch.',
    example: {
      scenario: 'Legacy single-page illustration: 450 out of 1,000 sessions exit after viewing only one page with no second interaction.',
      calculation: '(450 ÷ 1,000) × 100 = 45%',
      result: '45% Bounce Rate (UA formula; in GA4, compare against Engaged Session Rate)',
      check: { fn: 'bouncePct', inputs: { singlePage: 450, totalSessions: 1000 }, expected: 45 },
    },
    commonMistake:
      'Comparing a GA4 Bounce Rate directly against old Universal Analytics reports—or assuming every high bounce rate on a quick-answer blog post is a failure.',
    ripples: [
      {
        statement: 'GA4 Bounce Rate + Engaged Session Rate = 100%',
        explanation: 'In GA4, the two metrics are exact mathematical complements.',
        type: 'math',
      },
      {
        statement: 'Rising paid-landing-page Bounce Rate tends to depress CVR',
        explanation: 'Visitors leaving before engaging cannot reach Add-to-Cart or checkout.',
        type: 'directional',
      },
      {
        statement: 'Content intent alters what "good" looks like',
        explanation: 'A single-page support doc or direct-call mobile page can succeed even with many single-page exits.',
        type: 'context',
      },
    ],
    whenUp: 'Audit mobile load speed, ad-to-headline message match, and above-the-fold visual clarity first.',
    whenDown: 'Check whether deeper engagement translates into ATC Rate and completed purchases—not just extra scrolling.',
    relatedIds: ['exit-rate', 'cvr-conversion-rate', 'landing-page-view-rate-lpv-rate', 'above-the-fold', 'heatmap'],
    tags: ['analytics', 'ga4', 'cro', 'landing-page'],
  },
  {
    id: 'exit-rate',
    term: 'Exit Rate',
    originalTermName: 'Exit Rate',
    trackId: 'funnel-cro',
    difficulty: 'core',
    dir: 'lower',
    origin: 'core-engine',
    formula: '(Exits from Page ÷ Total Pageviews) × 100',
    formulaVars: [
      { symbol: 'Exits from Page', meaning: 'Sessions where this specific page was the final screen viewed' },
      { symbol: 'Total Pageviews', meaning: 'All views of that specific page across all sessions' },
    ],
    plainSummary: 'Percentage of views of a specific page that were the last page of the session.',
    explanation:
      'Unlike Bounce Rate (which looks only at entry sessions without engagement), Exit Rate measures how often any page—including step 3 of checkout or a pricing page—ends a visit, regardless of how many pages preceded it.',
    whyItMatters:
      'Mapping Exit Rate across sequential funnel steps pinpoints exact leak pages (such as a shipping step or payment page) rather than blaming the ad landing page.',
    example: {
      scenario: 'A shipping-details page receives 400 views and 160 sessions end right there.',
      calculation: '(160 ÷ 400) × 100 = 40%',
      result: '40% Exit Rate on the shipping page',
      check: { fn: 'ratioPct', inputs: { part: 160, whole: 400 }, expected: 40 },
    },
    commonMistake:
      'Treating high Exit Rate on an order-confirmation ("Thank You") page as a problem—that is exactly where shoppers are supposed to finish.',
    ripples: [
      {
        statement: 'Lowering Exit Rate on checkout/pricing pages tends to lift CVR',
        explanation: 'Retaining visitors across final decision steps lets more sessions convert.',
        type: 'directional',
      },
      {
        statement: 'Expected Exit Rate depends on page role',
        explanation: 'Thank-you pages, contact info pages, and external redirect pages naturally have high exits.',
        type: 'context',
      },
    ],
    whenUp: 'Watch session recordings on that exact page for surprise fees, broken validation, missing payment methods, or dead links.',
    whenDown: 'Confirm visitors are advancing forward into conversion steps rather than looping backwards in confusion.',
    relatedIds: ['bounce-rate', 'checkout-abandonment', 'friction', 'heatmap', 'cvr-conversion-rate'],
    tags: ['analytics', 'funnel', 'cro'],
  },
  {
    id: 'landing-page-view-rate-lpv-rate',
    term: 'LPV Rate',
    originalTermName: 'LPV Rate',
    acronym: 'LPV Rate',
    trackId: 'funnel-cro',
    difficulty: 'foundation',
    dir: 'higher',
    origin: 'core-engine',
    expId: 'lpv',
    simLever: 'lpv',
    formula: '(Landing Page Views ÷ Link Clicks) × 100',
    formulaVars: [
      { symbol: 'Landing Page Views', meaning: 'Sessions where the page loaded enough for the tracking pixel to fire' },
      { symbol: 'Link Clicks', meaning: 'Outbound clicks leaving the ad platform toward your URL' },
    ],
    plainSummary: 'Percentage of ad link clicks that finish loading your landing page.',
    explanation:
      'Paid social users tap links inside in-app browsers on mobile networks. Every visitor who quits before the page renders and the pixel fires represents a lost click you already paid for. Practitioners often look for ~75%–85%+ as an illustrative rule of thumb, though results depend on mobile network speed, consent banners, and placement mix.',
    whyItMatters:
      'If 30%–40% of paid clicks vanish before seeing your headline, improving ad copy or checkout UX cannot recover that wasted spend.',
    example: {
      scenario: '1,000 link clicks result in 850 recorded Landing Page Views.',
      calculation: '(850 ÷ 1,000) × 100 = 85%',
      result: '85% LPV Rate',
      check: { fn: 'ratioPct', inputs: { part: 850, whole: 1000 }, expected: 85 },
    },
    commonMistake:
      'Blaming ad creative or CVR when the real bottleneck is bloated mobile hero images, slow third-party scripts, or a pixel blocked/delayed by consent banners.',
    ripples: [
      {
        statement: 'LPV Rate ↑ → Cost per LPV ↓ and CPA ↓ (holding CPC & CVR constant)',
        explanation: 'More paid clicks become real sessions, dividing spend across more potential buyers.',
        type: 'math',
      },
      {
        statement: 'Faster mobile load speed tends to raise LPV Rate',
        explanation: 'Trimming heavy scripts and uncompressed images prevents early back-button drops.',
        type: 'directional',
      },
      {
        statement: 'Cookie consent banners can artificially lower pixel-based LPV counts',
        explanation: 'If users land cleanly but reject tracking, browser LPVs appear lower than actual server visits.',
        type: 'context',
      },
    ],
    whenUp: 'Maintain lean mobile performance and shift optimization focus to on-page CVR and AOV.',
    whenDown: 'Run mobile PageSpeed checks, compress hero assets, audit redirects/broken URLs, check tracking script timing, and review accidental-click placements.',
    relatedIds: ['cpc', 'cvr-conversion-rate', 'bounce-rate', 'tracking-pixel', 'cpa'],
    tags: ['speed', 'mobile', 'cro', 'paid-social'],
  },
  {
    id: 'atc-rate',
    term: 'ATC Rate (Add to Cart)',
    originalTermName: 'ATC Rate (Add to Cart)',
    acronym: 'ATC Rate',
    trackId: 'funnel-cro',
    difficulty: 'foundation',
    dir: 'higher',
    origin: 'core-engine',
    formula: '(Add-to-Cart Sessions ÷ Total Sessions) × 100',
    formulaVars: [
      { symbol: 'Add-to-Cart Sessions', meaning: 'Sessions where at least one item was added to cart' },
      { symbol: 'Total Sessions', meaning: 'Website or product-page sessions in the same period' },
    ],
    plainSummary: 'Percentage of visitors who show buying intent by adding a product to their cart.',
    explanation:
      'ATC Rate isolates pre-cart persuasion—product photos, pricing, value framing, sizing clarity, and social proof—separately from checkout friction. An illustrative ecommerce rule of thumb often cited is ~7%–12%, though real benchmarks vary widely across price point, category, repeat vs cold traffic, and whether you divide by all site sessions or PDP sessions.',
    whyItMatters:
      'Separating ATC Rate from Checkout Abandonment tells you immediately whether visitors dislike the offer itself or stall during shipping and payment.',
    example: {
      scenario: 'Out of 1,000 sessions, 90 visitors add a product to cart.',
      calculation: '(90 ÷ 1,000) × 100 = 9.0%',
      result: '9.0% ATC Rate',
      check: { fn: 'ratioPct', inputs: { part: 90, whole: 1000 }, expected: 9 },
    },
    commonMistake:
      'Mixing event-level Add-to-Cart counts (one shopper adding 4 items = 4 events) with session-level counts when calculating the rate.',
    ripples: [
      {
        statement: 'CVR = ATC Rate × Cart-to-Purchase Rate (session basis)',
        explanation: 'Lifting either pre-cart desire or cart completion raises overall conversion rate proportionally.',
        type: 'math',
      },
      {
        statement: 'Clearer PDPs and social proof tend to lift ATC Rate',
        explanation: 'Resolving sizing, benefit, and trust doubts moves browsers into active shoppers.',
        type: 'directional',
      },
    ],
    whenUp: 'Audit cart-to-checkout and checkout-to-purchase completion to capture the extra intent you created.',
    whenDown: 'Check price competitiveness, hero imagery, variant availability, mobile ATC button visibility, and ad-to-PDP message match.',
    relatedIds: ['cvr-conversion-rate', 'checkout-abandonment', 'social-proof', 'above-the-fold', 'aov-average-order-value'],
    tags: ['ecommerce', 'funnel', 'cro'],
  },
  {
    id: 'checkout-abandonment',
    term: 'Checkout Abandonment',
    originalTermName: 'Checkout Abandonment',
    trackId: 'funnel-cro',
    difficulty: 'foundation',
    dir: 'lower',
    origin: 'core-engine',
    expId: 'cart',
    formula: '(1 − Completed Orders ÷ Checkouts Started) × 100',
    formulaVars: [
      { symbol: 'Completed Orders', meaning: 'Paid transactions finished successfully' },
      { symbol: 'Checkouts Started', meaning: 'Sessions that entered the checkout flow' },
    ],
    plainSummary: 'Share of shoppers who begin checkout but leave before completing payment.',
    explanation:
      'Checkout Abandonment isolates final-step friction—distinct from broader Cart Abandonment (which measures carts created before checkout even starts). Common causes include surprise shipping fees, forced account creation, missing payment options (UPI, Apple Pay, COD), promo-code hunting, or payment errors.',
    whyItMatters:
      'These visitors already decided to buy, making checkout fixes among the highest-leverage CRO wins available.',
    example: {
      scenario: '100 shoppers start checkout and 35 complete payment (65 abandon).',
      calculation: '(1 − 35 ÷ 100) × 100 = 65%',
      result: '65% Checkout Abandonment',
      check: { fn: 'abandonmentRate', inputs: { completed: 35, started: 100 }, expected: 65 },
    },
    commonMistake:
      'Hiding delivery fees until the final step or making buyers register a password before paying—each extra surprise drives exits.',
    ripples: [
      {
        statement: 'Abandonment ↓ → CVR ↑ (holding checkouts started constant)',
        explanation: 'Every drop in abandonment converts directly into additional completed orders.',
        type: 'math',
      },
      {
        statement: 'Upfront shipping and express pay tend to cut abandonment',
        explanation: 'Guest checkout, transparent fees, and trusted local payment methods reduce last-second hesitation.',
        type: 'directional',
      },
    ],
    whenUp: 'Test your own checkout end-to-end on mobile for gateway errors, coupon bugs, shipping shocks, and missing payment rails.',
    whenDown: 'Once checkout is smooth, test subtle order bumps or free-shipping thresholds to expand AOV without re-introducing friction.',
    relatedIds: ['atc-rate', 'cvr-conversion-rate', 'exit-rate', 'friction', 'aov-average-order-value'],
    tags: ['checkout', 'ecommerce', 'cro', 'friction'],
  },
  {
    id: 'above-the-fold',
    term: 'Above the Fold',
    originalTermName: 'Above the Fold',
    trackId: 'funnel-cro',
    difficulty: 'foundation',
    dir: 'context',
    origin: 'core-engine',
    formula: 'Initial Visible Viewport (Pre-Scroll)',
    plainSummary: 'Everything visible on a visitor\'s screen immediately on load, before scrolling.',
    explanation:
      'Borrowed from folded newspapers, above the fold defines a page\'s first impression across desktop and much tighter mobile viewports. Effective landing pages place the core value proposition, clear product visual, lightweight trust cue, and primary CTA inside this initial viewport.',
    whyItMatters:
      'Visitors decide within seconds whether a page matches the ad they clicked—if clarity sits below the fold, many leave before scrolling.',
    example: {
      scenario: 'Placing a crisp headline, benefit subline, hero product photo, star rating, and "Shop Now" button inside a 390×844 mobile viewport.',
      result: 'Immediate comprehension without requiring a scroll gesture first',
    },
    commonMistake:
      'Designing exclusively on a 1440px desktop screen and leaving mobile visitors staring at an oversized banner or announcement bar stack.',
    ripples: [
      {
        statement: 'Stronger above-the-fold clarity tends to reduce Bounce Rate',
        explanation: 'Instant message match reassures visitors they arrived at the right place.',
        type: 'directional',
      },
      {
        statement: 'Viewport height varies widely by device and in-app browser',
        explanation: 'In-app browsers add top/bottom bars, shrinking visible space even further than standard Safari or Chrome.',
        type: 'context',
      },
    ],
    relatedIds: ['bounce-rate', 'heatmap', 'value-proposition', 'social-proof', 'friction'],
    tags: ['ux', 'landing-page', 'cro', 'mobile'],
  },
  {
    id: 'friction',
    term: 'Friction',
    originalTermName: 'Friction',
    trackId: 'funnel-cro',
    difficulty: 'foundation',
    dir: 'lower',
    origin: 'core-engine',
    formula: 'UX + Cognitive + Technical Obstacles',
    plainSummary: 'Any obstacle, confusion, delay, or extra effort slowing a visitor from converting.',
    explanation:
      'Friction can be physical (slow load, 12-field forms, tiny tap targets), cognitive (jargon, unclear pricing, too many choices), or emotional (privacy fears, missing return policies). Note that intentional "good friction" is occasionally useful in lead-gen to filter out low-intent prospects.',
    whyItMatters:
      'Every unnecessary step leaks a slice of buyers—removing friction yields gains across every traffic channel simultaneously.',
    example: {
      scenario: 'Cutting a demo-request form from 11 fields down to 4 essential fields.',
      result: 'Usually improves completion rate—verify downstream lead qualification too',
    },
    commonMistake:
      'Removing all friction on B2B lead forms and flooding sales reps with spam or unqualified inquiries.',
    ripples: [
      {
        statement: 'Removing accidental UX friction tends to lift CVR and lower CPA',
        explanation: 'Smoother paths preserve buyer momentum through checkout and signup.',
        type: 'directional',
      },
      {
        statement: 'Intentional qualifying friction trades lead volume for quality',
        explanation: 'Adding budget or timeline questions raises CPL while helping close rates for high-ticket sales.',
        type: 'context',
      },
    ],
    whenUp: 'Use session replays, form analytics, and mobile QA walks to identify hesitation, rage-clicks, and error states.',
    whenDown: 'Confirm completion gains represent genuine buyers (watch return rates and qualified-lead rates).',
    relatedIds: ['checkout-abandonment', 'cvr-conversion-rate', 'cpl', 'heatmap', 'landing-page-view-rate-lpv-rate'],
    tags: ['ux', 'cro', 'conversion', 'checkout'],
  },
  {
    id: 'ab-testing',
    term: 'A/B Testing (Split Test)',
    originalTermName: 'A/B Testing (Split Test)',
    trackId: 'funnel-cro',
    secondaryTrackIds: ['analytics-pr'],
    difficulty: 'core',
    dir: 'context',
    origin: 'core-engine',
    formula: 'Randomized Control (A) vs Variant (B)',
    plainSummary: 'A controlled experiment splitting live traffic randomly between two versions to compare performance.',
    explanation:
      'Visitors are randomly assigned to Control (A) or Variant (B) during the exact same timeframe so seasonality, ad changes, and day-of-week effects affect both groups equally. Pre-define your primary metric, minimum sample size, and run duration before launching.',
    whyItMatters:
      'Replaces opinion-driven redesigns with causal evidence showing which changes genuinely lift conversion rate or revenue per visitor.',
    example: {
      scenario: 'Splitting mobile product-page traffic 50/50 between the current layout (A) and a sticky bottom Add-to-Cart bar (B) for two full business cycles.',
      result: 'Measures true lift in Revenue Per Session without time-period bias',
    },
    commonMistake:
      'Peeking daily and stopping a test the moment Variant B hits 95% confidence—which dramatically inflates false positives.',
    ripples: [
      {
        statement: 'Valid split tests isolate causal lift better than before-vs-after comparisons',
        explanation: 'Concurrent randomization removes external seasonality and traffic-mix drift.',
        type: 'context',
      },
      {
        statement: 'Low-traffic sites need larger changes to detect real winners',
        explanation: 'Microscopic copy tweaks take months to reach power; test bold hypotheses first.',
        type: 'directional',
      },
    ],
    relatedIds: ['statistical-significance', 'cvr-conversion-rate', 'creative-testing', 'incrementality'],
    tags: ['experimentation', 'cro', 'statistics', 'analytics'],
  },
  {
    id: 'statistical-significance',
    term: 'Statistical Significance',
    originalTermName: 'Statistical Significance',
    trackId: 'funnel-cro',
    secondaryTrackIds: ['analytics-pr'],
    difficulty: 'advanced',
    dir: 'higher',
    origin: 'core-engine',
    formula: 'p-value < α (commonly α = 0.05)',
    formulaVars: [
      { symbol: 'p-value', meaning: 'Probability of seeing data at least as extreme IF there were truly no difference' },
      { symbol: 'α', meaning: 'Chosen false-positive threshold (commonly 0.05, or 5%)' },
    ],
    plainSummary: 'Check indicating an observed test difference is unlikely to be pure random noise under a no-effect assumption.',
    explanation:
      'A p-value below 0.05 does NOT mean "there is a 95% chance Variant B is better." It means that if A and B were actually identical, you would see a gap this extreme (or larger) less than 5% of the time by chance alone. Statistical significance also requires adequate sample size and fixed stopping rules—otherwise it is easy to ship false winners.',
    whyItMatters:
      'Prevents teams from rolling out costly site or ad changes driven purely by small-sample luck.',
    example: {
      scenario: 'An A/B test reaches its pre-planned sample size of 12,000 sessions per arm with p = 0.02 (at α = 0.05).',
      result: 'Statistically significant difference—still inspect practical effect size (confidence interval) before shipping',
    },
    commonMistake:
      'Confusing statistical significance with business importance: a tiny +0.02% lift can be "statistically significant" on huge traffic yet worthless to implement.',
    ripples: [
      {
        statement: 'Larger sample size increases statistical power to detect real lifts',
        explanation: 'More observations shrink random sampling noise around conversion rate estimates.',
        type: 'math',
      },
      {
        statement: 'Repeated peeking inflates false-positive rates well above 5%',
        explanation: 'Pre-calculate duration or use sequential testing methods before checking winners early.',
        type: 'context',
      },
    ],
    whenUp: 'Lower p-values signal stronger evidence against the null hypothesis—still verify revenue impact and sample-ratio mismatch (SRM).',
    whenDown: 'Low significance means data is inconclusive (not proof that A and B are equal). Check power or test a bolder change.',
    relatedIds: ['ab-testing', 'incrementality', 'cvr-conversion-rate', 'creative-testing'],
    tags: ['statistics', 'experimentation', 'cro', 'analytics'],
  },
  {
    id: 'heatmap',
    term: 'Heatmap',
    originalTermName: 'Heatmap',
    trackId: 'funnel-cro',
    difficulty: 'core',
    dir: 'context',
    origin: 'core-engine',
    formula: 'Aggregated Click · Scroll · Attention Overlay',
    plainSummary: 'Visual color overlay showing where visitors click, tap, and stop scrolling on a page.',
    explanation:
      'Tools like Microsoft Clarity or Hotjar aggregate mouse moves, mobile taps, dead-clicks (clicking non-clickable elements), rage-clicks, and scroll depth. Heatmaps generate qualitative hypotheses rather than proving causality on their own.',
    whyItMatters:
      'Shows whether crucial elements—like reviews, comparison charts, or pricing—are actually being seen and clicked on mobile.',
    example: {
      scenario: 'Scroll map shows a large share of mobile visitors stopping before reaching a reviews section placed near the bottom of the page (an illustrative finding).',
      result: 'Generates a clear A/B test hypothesis: lift key proof higher on the page',
    },
    commonMistake:
      'Treating a heatmap as final proof of what to change—always validate big layout hypotheses with an A/B test or conversion metrics.',
    ripples: [
      {
        statement: 'Heatmaps surface friction and blind spots for CRO testing',
        explanation: 'Rage-clicks and dead-clicks point directly to broken UX expectations.',
        type: 'directional',
      },
      {
        statement: 'Separate mobile and desktop maps before drawing conclusions',
        explanation: 'Blending both viewports hides mobile-specific scroll cutoffs and thumb-reach issues.',
        type: 'context',
      },
    ],
    relatedIds: ['above-the-fold', 'friction', 'exit-rate', 'ab-testing', 'bounce-rate'],
    tags: ['ux', 'cro', 'diagnostics', 'analytics'],
  },
  {
    id: 'social-proof',
    term: 'Social Proof',
    originalTermName: 'Social Proof',
    trackId: 'funnel-cro',
    difficulty: 'foundation',
    dir: 'higher',
    origin: 'core-engine',
    formula: 'Reviews · Ratings · UGC · Logos · Case Studies',
    plainSummary: 'Visible evidence that real people or peers already trust and use your product.',
    explanation:
      'Social proof reduces perceived buyer risk by drawing on verified reviews, customer photos/UGC, recognizable client logos, media mentions, certifications, and outcome case studies. Specific, believable proof (with occasional 4-star nuance) converts better than vague hype.',
    whyItMatters:
      'First-time buyers arriving from cold ads do not know your brand yet—credible peer validation bridges the trust gap quickly.',
    example: {
      scenario: 'Displaying verified star ratings, customer count, and photo reviews directly below the product title and Add-to-Cart button.',
      result: 'Answers authenticity doubts right at the decision point',
    },
    commonMistake:
      'Using obviously fabricated testimonials or only 5.0-star generic praise—which modern shoppers often recognize and distrust.',
    ripples: [
      {
        statement: 'Credible, relevant proof tends to lift ATC Rate and CVR',
        explanation: 'Buyers feel safer committing when peers with similar problems report positive outcomes.',
        type: 'directional',
      },
      {
        statement: 'Proof must match the audience segment',
        explanation: 'Enterprise CTOs care about security certifications and named case studies, while D2C shoppers care about unboxing photos and fit reviews.',
        type: 'context',
      },
    ],
    whenUp: 'Refresh UGC testimonials and vertical case studies regularly so proof stays current and specific.',
    whenDown: 'Build automated post-purchase review requests and spotlight verified customer results above the fold.',
    relatedIds: ['ugc', 'atc-rate', 'cvr-conversion-rate', 'above-the-fold', 'brand-equity'],
    tags: ['psychology', 'cro', 'trust', 'messaging'],
  },

  // =========================================================================
  // TRACK 4: Unit Economics & Growth (14 terms)
  // =========================================================================
  {
    id: 'cac',
    term: 'CAC (Customer Acquisition Cost)',
    originalTermName: 'CAC (Customer Acquisition Cost)',
    acronym: 'CAC',
    trackId: 'unit-economics',
    difficulty: 'foundation',
    dir: 'lower',
    origin: 'core-engine',
    expId: 'cpa',
    formula: 'Total Sales & Marketing Cost ÷ New Customers Acquired',
    formulaVars: [
      { symbol: 'Total Sales & Marketing Cost', meaning: 'Ad spend plus agency fees, creative, tools, and sales payroll/commissions' },
      { symbol: 'New Customers Acquired', meaning: 'Net-new paying customers only (excluding repeat orders)' },
    ],
    plainSummary: 'The fully loaded cost to acquire one brand-new paying customer.',
    explanation:
      'Paid-ads CPA measures only ad spend per conversion (including returning customers if unsegmented). True business CAC is broader: it divides total acquisition expenses—media, creative production, agency retainers, commissions, discounts—strictly by net-new paying customers.',
    whyItMatters:
      'Understating CAC by omitting salaries, fees, or creative costs makes unprofitable channels look healthy on spreadsheets.',
    example: {
      scenario: '₹80,000 ad spend + ₹20,000 creative/agency fees acquire 100 new customers.',
      calculation: '(80,000 + 20,000) ÷ 100 = 1,000',
      result: '₹1,000 fully loaded CAC (vs ₹800 paid-media CPA)',
      check: { fn: 'cpa', inputs: { spend: 100000, conversions: 100 }, expected: 1000 },
    },
    commonMistake:
      'Using blended orders (new + repeat) in the denominator—mixing returning buyers makes acquiring new customers look artificially cheap.',
    ripples: [
      {
        statement: 'CAC ↓ → LTV:CAC ↑ and Payback Period ↓ (holding LTV & profit constant)',
        explanation: 'Lower acquisition cost improves both lifetime capital efficiency and speed of cash recovery.',
        type: 'math',
      },
      {
        statement: 'Separating Paid CAC vs Blended CAC prevents false confidence',
        explanation: 'Organic/referral buyers lower Blended CAC while masking rising costs on paid prospecting.',
        type: 'context',
      },
    ],
    whenUp: 'Audit marginal CPA on cold prospecting, overhead bloat, discount depth, and conversion leaks.',
    whenDown: 'Check whether volume scaled alongside efficiency and confirm net-new customer quality (cohort retention).',
    relatedIds: ['cpa', 'ltv-clv', 'ltv-cac-ratio', 'payback-period', 'mer'],
    tags: ['unit-economics', 'acquisition', 'finance', 'saas', 'ecommerce'],
  },
  {
    id: 'ltv-clv',
    term: 'LTV / CLV (Lifetime Value)',
    originalTermName: 'LTV / CLV (Lifetime Value)',
    acronym: 'LTV / CLV',
    trackId: 'unit-economics',
    difficulty: 'foundation',
    dir: 'higher',
    origin: 'core-engine',
    expId: 'ltv',
    calcId: 'ltv',
    formula: 'Repeat-Order: AOV × Avg Orders × Gross Margin · Subscription: (ARPU × Gross Margin) ÷ Monthly Churn',
    formulaVars: [
      { symbol: 'AOV', meaning: 'Average revenue per order (repeat-order model)', termId: 'aov-average-order-value' },
      { symbol: 'Avg Orders', meaning: 'Total average orders per customer over the lifetime window' },
      { symbol: 'ARPU', meaning: 'Average recurring revenue per active user/month (subscription model)', termId: 'arpu' },
      { symbol: 'Gross Margin', meaning: 'Share of revenue kept after direct COGS & fulfillment', termId: 'gross-margin' },
      { symbol: 'Monthly Churn', meaning: 'Fraction of customers cancelling each month', termId: 'churn-rate' },
    ],
    plainSummary: 'Total gross profit a single customer generates over their relationship with your business.',
    explanation:
      'Use the formula that matches your business model. For repeat-purchase ecommerce (and the Live Simulator), gross-margin LTV = AOV × Avg Orders × Gross Margin. For recurring subscriptions (under a constant-churn assumption), LTV = (ARPU × Gross Margin) ÷ Monthly Churn Rate. Always measure LTV on gross profit, never raw top-line revenue.',
    whyItMatters:
      'LTV sets the structural ceiling on what you can afford to spend on CAC—especially when repeat orders or renewals generate most of your profit.',
    example: {
      scenario: 'Repeat-order example (Simulator model): ₹2,500 AOV × 2.0 avg orders × 60% gross margin.',
      calculation: '2,500 × 2.0 × 0.60 = 3,000',
      result: '₹3,000 gross-margin LTV (on ₹5,000 lifetime revenue)',
      check: { fn: 'ltvEcommerce', inputs: { aov: 2500, repeatOrders: 2, marginPct: 60 }, expected: 3000 },
    },
    commonMistake:
      'Using revenue-based LTV instead of gross-profit LTV—overstating allowable CAC by ignoring COGS and fulfillment costs.',
    ripples: [
      {
        statement: 'AOV ↑, Repeat Orders ↑, or Gross Margin ↑ → LTV ↑',
        explanation: 'Each variable multiplies directly inside the repeat-order LTV equation.',
        type: 'math',
      },
      {
        statement: 'Halving constant monthly Churn doubles subscription LTV',
        explanation: 'Since expected lifespan ≈ 1 ÷ Churn, cutting churn from 10% to 5% doubles lifespan from 10 to 20 months.',
        type: 'math',
      },
      {
        statement: 'Always time-box LTV when comparing acquisition payback',
        explanation: 'A 12-month or 24-month LTV protects cash flow far better than theoretical "infinite lifetime" projections.',
        type: 'context',
      },
    ],
    whenUp: 'Stronger lifetime profit allows competitive bidding—still track Payback Period so cash does not run dry waiting for future orders.',
    whenDown: 'Inspect cohort retention, post-purchase repeat rate, discounting erosion, and SKU margin mix.',
    relatedIds: ['ltv-cac-ratio', 'cac', 'aov-average-order-value', 'arpu', 'churn-rate', 'retention-rate', 'cohort-analysis'],
    tags: ['unit-economics', 'retention', 'finance', 'north-star'],
  },
  {
    id: 'ltv-cac-ratio',
    term: 'LTV:CAC Ratio',
    originalTermName: 'LTV:CAC Ratio',
    trackId: 'unit-economics',
    difficulty: 'core',
    dir: 'higher',
    origin: 'core-engine',
    calcId: 'ltvCac',
    formula: 'Gross-Margin LTV ÷ Fully Loaded CAC',
    formulaVars: [
      { symbol: 'Gross-Margin LTV', meaning: 'Lifetime gross profit per customer', termId: 'ltv-clv' },
      { symbol: 'CAC', meaning: 'Fully loaded cost to acquire one new customer', termId: 'cac' },
    ],
    plainSummary: 'How many rupees/dollars of lifetime gross profit you earn per rupee/dollar spent acquiring a customer.',
    explanation:
      'LTV:CAC compares long-term unit value against acquisition cost. A 3:1 ratio is a widely cited rule of thumb (heuristic) popularized in SaaS—NOT a universal law. High-margin software, thin-margin retail, cash-strapped startups, and venture-backed companies require very different ratios depending on Payback Period and fixed overhead.',
    whyItMatters:
      'Quickly reveals whether scaling acquisition builds compounding profit or merely grows losses faster.',
    example: {
      scenario: '₹3,000 gross-margin LTV paired with ₹800 fully loaded CAC.',
      calculation: '3,000 ÷ 800 = 3.75',
      result: '3.75 : 1 LTV:CAC',
      check: { fn: 'ltvCac', inputs: { ltv: 3000, cac: 800 }, expected: 3.75 },
    },
    commonMistake:
      'Celebrating a 10:1 LTV:CAC while growing slowly—an ultra-high ratio can mean you are under-investing in acquisition and leaving market share to competitors.',
    ripples: [
      {
        statement: 'LTV ↑ or CAC ↓ → LTV:CAC Ratio ↑',
        explanation: 'Driven directly by customer gross profit divided by acquisition cost.',
        type: 'math',
      },
      {
        statement: 'LTV:CAC ignores cash timing on its own',
        explanation: 'A 4:1 ratio with a 36-month payback can bankrupt a bootstrapped brand faster than a 2.5:1 ratio paying back on order one.',
        type: 'context',
      },
    ],
    whenUp: 'Cross-check Payback Period and marginal CAC; if cash recovery is fast, you may have room to spend more aggressively.',
    whenDown: 'Prioritize retention/upsells (LTV) or creative/funnel fixes (CAC) before increasing acquisition budgets.',
    relatedIds: ['ltv-clv', 'cac', 'payback-period', 'gross-margin', 'retention-rate'],
    tags: ['unit-economics', 'ratio', 'scaling', 'finance'],
  },
  {
    id: 'aov-average-order-value',
    term: 'AOV (Average Order Value)',
    originalTermName: 'AOV (Average Order Value)',
    acronym: 'AOV',
    trackId: 'unit-economics',
    difficulty: 'foundation',
    dir: 'higher',
    origin: 'core-engine',
    expId: 'aov',
    simLever: 'aov',
    formula: 'Total Revenue ÷ Total Orders',
    formulaVars: [
      { symbol: 'Total Revenue', meaning: 'Net order revenue (clarify whether shipping/tax/discounts are included)' },
      { symbol: 'Total Orders', meaning: 'Number of completed orders in the period' },
    ],
    plainSummary: 'The average revenue generated per completed order.',
    explanation:
      'AOV tracks basket size. You can lift AOV via multi-pack bundles, free-shipping thresholds positioned slightly above current median order value, cart cross-sells, tiered pricing, or 1-click post-purchase upsells—all without paying to acquire an extra customer.',
    whyItMatters:
      'Higher AOV expands gross profit dollars per buyer, absorbing rising CPMs and unlocking higher ROAS without touching ad creatives.',
    example: {
      scenario: '100 orders generate ₹2,50,000 in total revenue.',
      calculation: '250,000 ÷ 100 = 2,500',
      result: '₹2,500 AOV',
      check: { fn: 'aov', inputs: { revenue: 250000, orders: 100 }, expected: 2500 },
    },
    commonMistake:
      'Checking mean AOV alone when a handful of huge wholesale orders skew it—inspect Median Order Value and check if bundles cut CVR or gross margin.',
    ripples: [
      {
        statement: 'AOV ↑ → ROAS ↑ (holding CPA constant)',
        explanation: 'Because ROAS = AOV ÷ CPA, every extra rupee of basket size scales return on ad spend directly.',
        type: 'math',
      },
      {
        statement: 'AOV ↑ → LTV ↑ (holding repeat orders & margin constant)',
        explanation: 'Larger baskets lift lifetime profit per customer proportionally.',
        type: 'math',
      },
      {
        statement: 'Aggressive bundle pricing can lower gross margin % or CVR',
        explanation: 'Always check total gross profit per session, not AOV in isolation.',
        type: 'context',
      },
    ],
    whenUp: 'Verify Gross Margin % and CVR held steady; if gross profit per session rose, reinvest headroom into acquisition.',
    whenDown: 'Check whether heavy couponing, entry-level SKUs, or missing upsells dragged basket size lower.',
    relatedIds: ['roas', 'ltv-clv', 'gross-margin', 'checkout-abandonment', 'cvr-conversion-rate'],
    tags: ['unit-economics', 'ecommerce', 'revenue', 'pricing'],
  },
  {
    id: 'arpu',
    term: 'ARPU (Avg Revenue Per User)',
    originalTermName: 'ARPU (Avg Revenue Per User)',
    acronym: 'ARPU',
    trackId: 'unit-economics',
    difficulty: 'core',
    dir: 'higher',
    origin: 'core-engine',
    formula: 'Total Period Revenue ÷ Active Users',
    formulaVars: [
      { symbol: 'Total Period Revenue', meaning: 'Monthly (or annual) recurring/total revenue (e.g., MRR)', termId: 'mrr-arr' },
      { symbol: 'Active Users', meaning: 'Active users or paying accounts (clarify active vs paying — ARPPU)' },
    ],
    plainSummary: 'Average revenue earned per active user or account in a given period.',
    explanation:
      'Common in SaaS, telecom, and consumer subscription apps, ARPU tracks monetization power. In freemium products, distinguish ARPU (divides by all active users including free tier) from ARPPU (divides strictly by paying users).',
    whyItMatters:
      'ARPU combines pricing power, plan mix, and expansion revenue—driving both subscription LTV and allowable acquisition spend.',
    example: {
      scenario: 'A SaaS product earns $50,000 in monthly recurring revenue from 1,000 active paying users.',
      calculation: '50,000 ÷ 1,000 = 50',
      result: '$50 monthly ARPU',
      check: { fn: 'arpu', inputs: { mrr: 50000, customers: 1000 }, expected: 50 },
    },
    commonMistake:
      'Mixing enterprise seats and tiny self-serve plans into a single blended ARPU—hiding divergent churn and payback economics.',
    ripples: [
      {
        statement: 'ARPU ↑ → LTV ↑ (holding margin & churn constant)',
        explanation: 'Higher revenue per active account increases lifetime gross profit proportionally.',
        type: 'math',
      },
      {
        statement: 'Price hikes can lift ARPU while nudging churn up',
        explanation: 'Monitor retention across cohorts after pricing changes to verify net LTV expanded.',
        type: 'context',
      },
    ],
    whenUp: 'Identify which expansion drivers (seat growth, usage tiers, add-ons) fueled the lift so sales and product can repeat them.',
    whenDown: 'Check discounting, shift toward lower-priced tiers, or growing share of unpaid/free-tier users in the denominator.',
    relatedIds: ['mrr-arr', 'ltv-clv', 'aov-average-order-value', 'churn-rate', 'payback-period'],
    tags: ['saas', 'unit-economics', 'monetization', 'revenue'],
  },
  {
    id: 'payback-period',
    term: 'Payback Period',
    originalTermName: 'Payback Period',
    trackId: 'unit-economics',
    difficulty: 'core',
    dir: 'lower',
    origin: 'core-engine',
    formula: 'CAC ÷ Monthly Gross Profit per Customer',
    formulaVars: [
      { symbol: 'CAC', meaning: 'Fully loaded acquisition cost per new customer', termId: 'cac' },
      { symbol: 'Monthly Gross Profit', meaning: 'ARPU × Gross Margin (or avg monthly gross profit contribution)', termId: 'gross-margin' },
    ],
    plainSummary: 'How many months it takes for a customer\'s gross profit to repay their acquisition cost.',
    explanation:
      'Payback Period measures cash efficiency rather than theoretical lifetime multiples. Dividing CAC by monthly gross profit (NOT revenue!) tells you when cash invested in acquiring a customer comes back to fund the next customer.',
    whyItMatters:
      'Even a strong 4:1 LTV:CAC business can run out of cash if Payback stretches past what working capital can finance.',
    example: {
      scenario: 'Acquiring a SaaS customer costs $300 CAC, and monthly gross profit per customer is $100.',
      calculation: '300 ÷ 100 = 3',
      result: '3-month CAC Payback Period',
      check: { fn: 'paybackMonths', inputs: { cac: 300, monthlyGrossProfit: 100 }, expected: 3 },
    },
    commonMistake:
      'Calculating Payback on top-line revenue instead of gross profit—understating the true cash recovery period.',
    ripples: [
      {
        statement: 'CAC ↓ or Monthly Gross Profit ↑ → Payback Period ↓',
        explanation: 'Lower upfront cost or stronger monthly margin returns invested cash faster.',
        type: 'math',
      },
      {
        statement: 'Shorter Payback accelerates capital compounding',
        explanation: 'Re-investing recovered ad dollars within weeks or months lets growth self-finance without heavy external funding.',
        type: 'directional',
      },
    ],
    whenUp: 'Look to annual prepay incentives, onboarding upsells, lower discounting, or tighter acquisition costs.',
    whenDown: 'Faster cash recovery enables safer expansion into longer-horizon channels like brand or SEO.',
    relatedIds: ['cac', 'ltv-cac-ratio', 'gross-margin', 'arpu', 'contribution-margin'],
    tags: ['unit-economics', 'cash-flow', 'saas', 'finance'],
  },
  {
    id: 'gross-margin',
    term: 'Gross Margin',
    originalTermName: 'Gross Margin',
    trackId: 'unit-economics',
    difficulty: 'foundation',
    dir: 'higher',
    origin: 'core-engine',
    simLever: 'margin',
    formula: '((Revenue − COGS) ÷ Revenue) × 100',
    formulaVars: [
      { symbol: 'Revenue', meaning: 'Net sales revenue (after discounts and refunds)' },
      { symbol: 'COGS', meaning: 'Cost of Goods Sold — direct product, manufacturing, and direct fulfillment cost' },
    ],
    plainSummary: 'Percentage of revenue left after direct product and fulfillment costs.',
    explanation:
      'Gross Margin defines the structural profit engine before marketing and fixed overhead (salaries, rent, software). Digital products and SaaS often enjoy high gross margins, while physical retail and dropshipping face much thinner ceilings.',
    whyItMatters:
      'Directly sets your Break-Even ROAS (1 ÷ Gross Margin) and determines how aggressively you can outbid competitors in ad auctions.',
    example: {
      scenario: 'A product sells for ₹1,000 net revenue and costs ₹400 in direct COGS/fulfillment.',
      calculation: '((1,000 − 400) ÷ 1,000) × 100 = 60%',
      result: '60% Gross Margin',
      check: { fn: 'netMarginPct', inputs: { revenue: 1000, variableCosts: 400 }, expected: 60 },
    },
    commonMistake:
      'Using pre-discount MRP instead of actual net revenue, or forgetting landed freight/duties and packaging inside COGS.',
    ripples: [
      {
        statement: 'Gross Margin ↑ → Break-Even ROAS ↓',
        explanation: 'Since Break-Even ROAS = 1 ÷ Gross Margin, higher margin requires far less revenue per ad rupee to break even.',
        type: 'math',
      },
      {
        statement: 'Gross Margin ↑ → POAS ↑ and LTV ↑ (holding other variables constant)',
        explanation: 'Every extra percentage point of margin keeps more profit per sale and across repeat orders.',
        type: 'math',
      },
    ],
    whenUp: 'Stronger unit margin expands allowable CAC and gives room to scale paid acquisition sustainably.',
    whenDown: 'Audit supplier pricing, promo code leakage, SKU mix shifts, returns, and fulfillment cost inflation.',
    relatedIds: ['break-even-roas', 'poas', 'contribution-margin', 'ltv-clv', 'aov-average-order-value'],
    tags: ['unit-economics', 'finance', 'margin', 'pricing'],
  },
  {
    id: 'contribution-margin',
    term: 'Contribution Margin',
    originalTermName: 'Contribution Margin',
    trackId: 'unit-economics',
    difficulty: 'core',
    dir: 'higher',
    origin: 'core-engine',
    formula: 'CM1 = Rev − COGS · CM2 = CM1 − Var. Selling Costs · CM3 = CM2 − Ad Spend',
    formulaVars: [
      { symbol: 'CM1 (Gross Profit)', meaning: 'Net revenue minus direct product COGS & fulfillment' },
      { symbol: 'CM2', meaning: 'CM1 minus variable shipping, packaging, payment fees & expected returns' },
      { symbol: 'CM3', meaning: 'CM2 minus marketing/ad spend (note: Simulator labels Gross Profit − Ad Spend as "Net Profit")' },
    ],
    plainSummary: 'Variable profit dollars left after deducting direct costs—tracked across CM1, CM2, and CM3 layers.',
    explanation:
      'Different finance teams mean different layers when they say "Contribution Margin," so always name the layer. CM1 equals Gross Profit (revenue minus COGS/fulfillment). CM2 subtracts remaining variable order costs such as shipping, payment gateway fees, packaging, and return allowances. CM3 subtracts variable marketing/ad spend—showing cash left to pay fixed overhead (rent, payroll, SaaS) and net operating profit. In this app\'s simplified Live Simulator, Gross Profit − Ad Spend is labeled "Net Profit."',
    whyItMatters:
      'Separating CM1/CM2/CM3 stops teams from scaling ads that look great on ROAS while losing real cash on shipping, COD returns, and gateway fees.',
    example: {
      scenario: '₹2,00,000 net revenue, ₹80,000 COGS (CM1 = ₹1,20,000), ₹20,000 shipping/fees (CM2 = ₹1,00,000), and ₹50,000 ad spend.',
      calculation: '100,000 − 50,000 = 50,000',
      result: '₹50,000 CM3 (25% CM3 margin before fixed overhead)',
      check: { fn: 'diff', inputs: { a: 100000, b: 50000 }, expected: 50000 },
    },
    commonMistake:
      'Calling CM3 "Net Profit" in board reporting without subtracting fixed operating expenses (team salaries, rent, software, taxes).',
    ripples: [
      {
        statement: 'CM3 = Revenue − COGS − Variable Selling Costs − Ad Spend',
        explanation: 'Every discount, shipping subsidy, or return fee lowers CM3 rupee for rupee.',
        type: 'math',
      },
      {
        statement: 'Maximizing total CM3 dollars beats chasing maximum ROAS %',
        explanation: 'A 2.2x ROAS at massive scale can generate more CM3 dollars than a 4.0x ROAS on tiny spend.',
        type: 'context',
      },
    ],
    whenUp: 'Higher CM3 dollars directly expand funds available to cover fixed overhead, inventory, and retained earnings.',
    whenDown: 'Inspect the exact bridge layer (CM1 COGS, CM2 shipping/returns, or CM3 ad efficiency) to find the margin leak.',
    relatedIds: ['gross-margin', 'poas', 'break-even-roas', 'roas', 'payback-period'],
    tags: ['unit-economics', 'profit', 'finance', 'ecommerce'],
  },
  {
    id: 'break-even-roas',
    term: 'Break-Even ROAS',
    originalTermName: 'Break-Even ROAS',
    trackId: 'unit-economics',
    difficulty: 'foundation',
    dir: 'lower',
    origin: 'core-engine',
    expId: 'beroas',
    calcId: 'breakEvenRoas',
    formula: '1 ÷ (Gross Margin % ÷ 100)',
    formulaVars: [
      { symbol: 'Gross Margin %', meaning: 'Variable margin before ad spend (ideally CM2 % for strict realism)', termId: 'gross-margin' },
    ],
    plainSummary: 'The exact ROAS required so gross profit equals ad spend (zero profit, zero loss on variable costs).',
    explanation:
      'Break-Even ROAS converts your margin into an immediate ad-account guardrail. If you keep 50% of revenue after COGS, you need ₹2 of revenue to generate ₹1 of gross profit—so 2.0x ROAS breaks even on variable product margin (before fixed overhead). Use CM2 margin rather than CM1 if shipping/returns are material.',
    whyItMatters:
      'Ends guessing about whether "2.5x ROAS is good"—profitability depends entirely on your margin floor.',
    example: {
      scenario: 'A store operates at 50% Gross Margin.',
      calculation: '1 ÷ (50 ÷ 100) = 2.0',
      result: '2.0x Break-Even ROAS',
      check: { fn: 'breakEvenRoas', inputs: { marginPct: 50 }, expected: 2 },
    },
    commonMistake:
      'Forgetting to recalculate Break-Even ROAS during a 20% sitewide sale—discounts slash Gross Margin and push the break-even hurdle way higher.',
    ripples: [
      {
        statement: 'Gross Margin ↓ → Break-Even ROAS ↑ sharply',
        explanation: 'Because it is an inverse ratio (1 ÷ Margin), falling from 40% to 20% margin doubles Break-Even ROAS from 2.5x to 5.0x.',
        type: 'math',
      },
      {
        statement: 'Actual ROAS > Break-Even ROAS ⇔ POAS > 1.0x',
        explanation: 'Clearing break-even ROAS guarantees positive gross contribution before fixed overhead.',
        type: 'math',
      },
      {
        statement: 'High repeat-purchase businesses may intentionally run below first-order break-even',
        explanation: 'Acquiring at a slight order-one loss can still pay off if cohort payback and LTV are proven.',
        type: 'context',
      },
    ],
    whenUp: 'Margin compressed (COGS, shipping, or discounts)—restore pricing/margin before pushing spend.',
    whenDown: 'Wider structural margin lets you profitably clear higher CPAs and outbid lower-margin competitors.',
    relatedIds: ['gross-margin', 'roas', 'poas', 'contribution-margin', 'cost-cap'],
    tags: ['unit-economics', 'roas', 'finance', 'margin'],
  },
  {
    id: 'churn-rate',
    term: 'Churn Rate',
    originalTermName: 'Churn Rate',
    trackId: 'unit-economics',
    difficulty: 'core',
    dir: 'lower',
    origin: 'core-engine',
    expId: 'churn',
    calcId: 'churnLifespan',
    formula: '(Lost Customers ÷ Starting Customers) × 100',
    formulaVars: [
      { symbol: 'Lost Customers', meaning: 'Customers who cancelled or stopped renewing during the period' },
      { symbol: 'Starting Customers', meaning: 'Active customers at the beginning of the period' },
    ],
    plainSummary: 'Percentage of existing customers who cancel or stop buying during a period.',
    explanation:
      'Customer (logo) churn counts departed accounts; revenue churn tracks lost MRR (distinguishing downgrades from cancellations). Under a simplified constant-churn assumption, expected average customer lifespan ≈ 1 ÷ Monthly Churn Rate—meaning small churn reductions compound dramatically.',
    whyItMatters:
      'High churn creates a leaky bucket where acquisition spend must constantly replace lost revenue instead of compounding net growth.',
    example: {
      scenario: 'You start the month with 1,000 subscribers and 50 cancel (5.0% monthly churn).',
      calculation: 'Lost: (50 ÷ 1,000) × 100 = 5% · Implied Lifespan: 1 ÷ 0.05 = 20 mo',
      result: '5.0% monthly churn (~20-month implied average lifespan)',
      check: { fn: 'lifespanMonths', inputs: { churnPct: 5 }, expected: 20 },
    },
    commonMistake:
      'Including newly signed customers inside the denominator—masking real churn during rapid acquisition bursts. Track cohorts cleanly instead.',
    ripples: [
      {
        statement: 'Implied Average Lifespan ≈ 1 ÷ Churn Rate',
        explanation: 'Under constant churn, halving churn from 10% to 5% doubles average lifespan and subscription LTV.',
        type: 'math',
      },
      {
        statement: 'Churn ↑ → MRR growth drag ↑',
        explanation: 'As the customer base grows, even constant % churn creates a larger absolute MRR hole to refill every month.',
        type: 'directional',
      },
      {
        statement: 'Early-month churn behaves differently from mature churn',
        explanation: 'Real cohorts often churn steeply in Months 1–3 before flattening, so 1 ÷ blended churn is only an approximation.',
        type: 'context',
      },
    ],
    whenUp: 'Separate involuntary churn (failed cards/dunning) from voluntary churn (onboarding gaps, missing value, pricing).',
    whenDown: 'Sustained lower churn expands LTV and creates compounding room to invest in customer acquisition.',
    relatedIds: ['retention-rate', 'ltv-clv', 'cohort-analysis', 'mrr-arr', 'nps'],
    tags: ['retention', 'saas', 'unit-economics', 'churn'],
  },
  {
    id: 'retention-rate',
    term: 'Retention Rate',
    originalTermName: 'Retention Rate',
    trackId: 'unit-economics',
    difficulty: 'core',
    dir: 'higher',
    origin: 'core-engine',
    simLever: 'repeat',
    formula: '((End Customers − New Customers Added) ÷ Start Customers) × 100',
    formulaVars: [
      { symbol: 'End Customers', meaning: 'Total active customers at period end' },
      { symbol: 'New Customers Added', meaning: 'Brand-new customers acquired during the period' },
      { symbol: 'Start Customers', meaning: 'Active customers at the start of the period' },
    ],
    plainSummary: 'Percentage of existing customers retained over a given time period.',
    explanation:
      'For subscriptions, customer retention rate equals 100% − Churn Rate for the same fixed cohort. For non-contractual ecommerce, teams typically track N-day Repeat Purchase Rate or cohort return rates rather than monthly cancellations.',
    whyItMatters:
      'Strong retention turns one-time acquisition expenses into recurring, margin-rich revenue—improving MER and LTV simultaneously.',
    example: {
      scenario: 'Start with 1,000 customers, add 200 new, and finish the month with 1,150 total customers.',
      calculation: '((1,150 − 200) ÷ 1,000) × 100 = 95%',
      result: '95% monthly customer retention rate',
      check: { fn: 'retentionPct', inputs: { end: 1150, newAdded: 200, start: 1000 }, expected: 95 },
    },
    commonMistake:
      'Forgetting to subtract newly acquired customers from End Customers—making retention look artificially above 100% during ad-spend spikes.',
    ripples: [
      {
        statement: 'Logo Retention Rate = 100% − Churn Rate',
        explanation: 'Customer retention and logo churn are exact complements on a fixed starting base.',
        type: 'math',
      },
      {
        statement: 'Higher retention tends to lift LTV and blended MER',
        explanation: 'Repeat buyers generate incremental revenue without repeating full cold acquisition costs.',
        type: 'directional',
      },
    ],
    whenUp: 'Double down on what retained cohorts love—onboarding milestones, lifecycle emails, loyalty perks, and product quality.',
    whenDown: 'Inspect cohorts by acquisition channel and promo code to see if low-intent discounts drove fragile buyers.',
    relatedIds: ['churn-rate', 'ltv-clv', 'cohort-analysis', 'mer', 'product-market-fit'],
    tags: ['retention', 'unit-economics', 'lifecycle', 'growth'],
  },
  {
    id: 'cohort-analysis',
    term: 'Cohort Analysis',
    originalTermName: 'Cohort Analysis',
    trackId: 'unit-economics',
    secondaryTrackIds: ['email-lifecycle'],
    difficulty: 'advanced',
    dir: 'context',
    origin: 'core-engine',
    formula: 'Grouped by First-Purchase / Signup Period',
    plainSummary: 'Tracking customer retention, revenue, and LTV grouped by when customers first joined.',
    explanation:
      'Instead of averaging brand-new buyers with loyal two-year veterans, Cohort Analysis plots each signup month (or acquisition channel/offer) as a separate row across Month 0, Month 1, Month 2, etc. It uncovers whether product or lifecycle improvements are genuinely lifting retention.',
    whyItMatters:
      'Prevents fast top-line ad growth from hiding deteriorating customer quality—especially around holiday or heavy-discount surges.',
    example: {
      scenario: 'Comparing 90-day repeat gross profit of the January full-price cohort against the November Black Friday 40%-off cohort.',
      result: 'Reveals whether discount-acquired shoppers stick around or churn immediately',
    },
    commonMistake:
      'Judging retention solely from blended account averages while aggressive ad spend keeps refreshing the customer pool.',
    ripples: [
      {
        statement: 'Cohort curves expose real product-market fit and LTV decay',
        explanation: 'A flattening retention curve signals a sticky core group; a curve dropping straight toward zero flags weak fit.',
        type: 'context',
      },
      {
        statement: 'Channel-segmented cohorts guide acquisition bidding',
        explanation: 'High-CAC search buyers often beat cheap social buyers on 12-month cohort LTV.',
        type: 'directional',
      },
    ],
    relatedIds: ['retention-rate', 'churn-rate', 'ltv-clv', 'product-market-fit', 'cac'],
    tags: ['analytics', 'retention', 'lifecycle', 'unit-economics'],
  },
  {
    id: 'nps',
    term: 'NPS (Net Promoter Score)',
    originalTermName: 'NPS (Net Promoter Score)',
    acronym: 'NPS',
    trackId: 'unit-economics',
    difficulty: 'core',
    dir: 'higher',
    origin: 'core-engine',
    formula: '% Promoters (9–10) − % Detractors (0–6)',
    formulaVars: [
      { symbol: '% Promoters', meaning: 'Share of respondents answering 9 or 10 on the 0–10 recommendation question' },
      { symbol: '% Detractors', meaning: 'Share answering 0 through 6 (Passives 7–8 are excluded from subtraction)' },
    ],
    plainSummary: 'Customer advocacy survey score spanning −100 to +100.',
    explanation:
      'Built around "How likely are you to recommend us to a friend or colleague?", NPS subtracts Detractors from Promoters while keeping Passives (7–8) in the total respondent base. What counts as a "good" score varies widely across industries—for example, +50 is often cited illustratively as strong, yet utilities/banking normally score far lower than beloved consumer brands.',
    whyItMatters:
      'Most useful as a longitudinal trend and qualitative feedback trigger—following up with Detractors uncovers churn drivers early.',
    example: {
      scenario: '60% of respondents are Promoters (9–10), 30% Passives (7–8), and 10% Detractors (0–6).',
      calculation: '60 − 10 = +50',
      result: 'NPS of +50',
      check: { fn: 'nps', inputs: { promotersPct: 60, detractorsPct: 10 }, expected: 50 },
    },
    commonMistake:
      'Treating NPS as a direct predictor of actual referral behavior without tracking real referrals, reviews, or retention—or gaming survey timing right after a promo.',
    ripples: [
      {
        statement: 'NPS = % Promoters − % Detractors (bounded −100 to +100)',
        explanation: 'Converting a Detractor into a Promoter swings the score twice as much as moving a Passive.',
        type: 'math',
      },
      {
        statement: 'Higher customer satisfaction tends to support referrals and retention',
        explanation: 'Real advocacy shows up in word-of-mouth traffic, reviews, and lower churn over time.',
        type: 'directional',
      },
    ],
    whenUp: 'Invite Promoters (9–10) to leave verified reviews or refer peers—do not just celebrate the number.',
    whenDown: 'Read open-text Detractor feedback immediately and fix recurring product, delivery, or support issues.',
    relatedIds: ['retention-rate', 'churn-rate', 'social-proof', 'brand-equity', 'product-market-fit'],
    tags: ['loyalty', 'feedback', 'retention', 'customer-experience'],
  },
  {
    id: 'mrr-arr',
    term: 'MRR / ARR',
    originalTermName: 'MRR / ARR',
    acronym: 'MRR / ARR',
    trackId: 'unit-economics',
    secondaryTrackIds: ['b2b-demand'],
    difficulty: 'core',
    dir: 'higher',
    origin: 'core-engine',
    formula: 'ARR = MRR × 12',
    formulaVars: [
      { symbol: 'MRR', meaning: 'Monthly Recurring Revenue normalized to one month (excluding one-time fees)' },
      { symbol: 'ARR', meaning: 'Annualized Recurring Revenue run rate (MRR × 12)' },
    ],
    plainSummary: 'Predictable recurring subscription revenue normalized per month (MRR) or per year (ARR).',
    explanation:
      'MRR sums recurring subscription fees normalized monthly (e.g., a ₹12,000 annual plan counts as ₹1,000 MRR). ARR multiplies MRR by 12. Exclude one-time setup charges, hardware, or non-recurring services so investors and operators see true recurring scale.',
    whyItMatters:
      'Decomposing Net New MRR into New + Expansion − Contraction − Churned reveals whether growth is coming from fresh sales, upsells, or stalling retention.',
    example: {
      scenario: '500 active subscribers each pay $40/month ($20,000 MRR).',
      calculation: '20,000 × 12 = 240,000',
      result: '$20,000 MRR · $240,000 ARR',
      check: { fn: 'arrFromMrr', inputs: { mrr: 20000 }, expected: 240000 },
    },
    commonMistake:
      'Counting one-time consulting, onboarding fees, or erratic usage spikes inside MRR/ARR—overstating predictable recurring run rate.',
    ripples: [
      {
        statement: 'ARR = MRR × 12',
        explanation: 'Annual run rate scales directly from normalized monthly recurring revenue.',
        type: 'math',
      },
      {
        statement: 'Net New MRR = New + Expansion − Contraction − Churn',
        explanation: 'Lower churn and stronger expansion allow MRR to grow even without increasing acquisition spend.',
        type: 'math',
      },
    ],
    whenUp: 'Break down the growth mix (new logos vs expansion) to evaluate whether momentum is sustainable.',
    whenDown: 'Audit churned vs downgraded accounts immediately before compensating with higher acquisition spend.',
    relatedIds: ['arpu', 'churn-rate', 'retention-rate', 'ltv-clv', 'payback-period'],
    tags: ['saas', 'b2b', 'revenue', 'unit-economics'],
  },

  // =========================================================================
  // TRACK 5: Core Marketing & Strategy (14 terms)
  // =========================================================================
  {
    id: 'tofu-mofu-bofu',
    term: 'TOFU / MOFU / BOFU',
    originalTermName: 'TOFU / MOFU / BOFU',
    acronym: 'TOFU / MOFU / BOFU',
    trackId: 'core-strategy',
    difficulty: 'foundation',
    dir: 'context',
    origin: 'core-engine',
    formula: 'Awareness (TOFU) → Consideration (MOFU) → Decision (BOFU)',
    plainSummary: 'Shorthand mapping marketing touchpoints to Top, Middle, and Bottom of the buyer funnel.',
    explanation:
      'TOFU introduces the brand and problem to cold audiences; MOFU educates warm prospects via proof, demos, and comparisons; BOFU converts high-intent prospects with offers, pricing clarity, and risk-reversal. Real buyers bounce between stages rather than marching strictly linearly.',
    whyItMatters:
      'Prevents mismatches like pitching a hard discount to someone who does not yet know your category exists, or feeding fluff intros to ready buyers.',
    example: {
      scenario: 'TOFU: problem-focused short video · MOFU: case study or comparison guide · BOFU: retargeting review + clear offer.',
      result: 'Aligns creative format and KPI to buyer readiness',
    },
    commonMistake:
      'Judging TOFU awareness ads by the same strict last-click ROAS bar as BOFU branded search or cart-abandon retargeting.',
    ripples: [
      {
        statement: 'Message-to-stage match tends to lift engagement and conversion efficiency',
        explanation: 'Prospects respond better when creative meets their current knowledge and skepticism level.',
        type: 'directional',
      },
      {
        statement: 'Modern buying journeys are nonlinear',
        explanation: 'Consolidating ad structures often beats rigidly forcing separate tiny campaigns for every micro-stage.',
        type: 'context',
      },
    ],
    relatedIds: ['awareness-stages', 'retargeting-remarketing', 'broad-targeting', 'attribution-window'],
    tags: ['strategy', 'funnel', 'messaging'],
  },
  {
    id: '4ps-marketing-mix',
    term: '4Ps (Marketing Mix)',
    originalTermName: '4Ps (Marketing Mix)',
    trackId: 'core-strategy',
    difficulty: 'foundation',
    dir: 'context',
    origin: 'core-engine',
    formula: 'Product · Price · Place · Promotion',
    plainSummary: 'The four foundational commercial levers shaping how a product succeeds in market.',
    explanation:
      'Popularized by E. Jerome McCarthy and Philip Kotler, the 4Ps remind marketers that paid ads ("Promotion") are just one quarter of the system. Product quality and fit, Pricing structure and margin, and Place (distribution, checkout, retail availability) set the ceiling on what advertising can achieve.',
    whyItMatters:
      'When campaigns stall, the real fix is frequently product bundling, price anchoring, or checkout availability—not a new ad button.',
    example: {
      scenario: 'Strong hero SKU (Product) + ₹999 anchor price (Price) + Instagram & Amazon availability (Place) + creator Reels (Promotion).',
      result: 'All four levers reinforce unit economics and conversion',
    },
    commonMistake:
      'Treating marketing purely as "Promotion" and spending more on ads to compensate for uncompetitive pricing or weak product differentiation.',
    ripples: [
      {
        statement: 'Alignment across all 4Ps tends to lower required ad spend per sale',
        explanation: 'Clear value, fair price, and frictionless availability amplify every media rupee.',
        type: 'directional',
      },
      {
        statement: 'Services often extend this framework with People, Process, and Physical Evidence (7Ps)',
        explanation: 'Use the classic 4Ps as a diagnostic checklist, expanding when delivery experience dominates trust.',
        type: 'context',
      },
    ],
    relatedIds: ['positioning', 'value-proposition', 'product-market-fit', 'gross-margin'],
    tags: ['strategy', 'fundamentals', 'framework'],
  },
  {
    id: 'icp',
    term: 'ICP (Ideal Customer Profile)',
    originalTermName: 'ICP (Ideal Customer Profile)',
    acronym: 'ICP',
    trackId: 'core-strategy',
    secondaryTrackIds: ['product-pricing'],
    difficulty: 'foundation',
    dir: 'context',
    origin: 'core-engine',
    formula: 'Highest-Fit, Highest-LTV Segment Definition',
    plainSummary: 'A precise description of the exact type of customer or account that gains maximum value and retains best.',
    explanation:
      'In B2B, an ICP describes firmographics (industry, company size, revenue, tech stack, pain trigger). In consumer/D2C, it narrows down the segment with the strongest problem urgency, willingness to pay, and repeat potential. It also clarifies who you deliberately do NOT target.',
    whyItMatters:
      'Focuses media budgets, landing pages, product roadmaps, and sales cycles on segments with the strongest LTV:CAC rather than chasing every click.',
    example: {
      scenario: 'D2C founders earning ₹10L–₹1Cr/month who rely on Meta Ads and need faster mobile landing pages.',
      result: 'Sharper callouts repel bad-fit leads and lift qualification rates',
    },
    commonMistake:
      'Defining the ICP so broadly ("everyone aged 18–65 who likes wellness") that messaging becomes bland and indistinguishable.',
    ripples: [
      {
        statement: 'Tighter ICP alignment tends to raise CVR, retention, and LTV:CAC',
        explanation: 'Best-fit customers convert more smoothly, churn less, and generate stronger referrals.',
        type: 'directional',
      },
      {
        statement: 'ICP differs from Buyer Persona',
        explanation: 'ICP defines the target company/segment; Buyer Persona profiles the human decision-maker inside it.',
        type: 'context',
      },
    ],
    relatedIds: ['buyer-persona', 'positioning-statement', 'lookalike-audience-lal', 'tam-sam-som', 'ltv-cac-ratio'],
    tags: ['strategy', 'audience', 'b2b', 'pmm'],
  },
  {
    id: 'buyer-persona',
    term: 'Buyer Persona',
    originalTermName: 'Buyer Persona',
    trackId: 'core-strategy',
    secondaryTrackIds: ['product-pricing'],
    difficulty: 'foundation',
    dir: 'context',
    origin: 'core-engine',
    formula: 'Research-Backed Psychographic & Behavioral Profile',
    plainSummary: 'A research-based archetype summarizing an ideal buyer\'s goals, objections, triggers, and language.',
    explanation:
      'Grounded in real customer interviews, reviews, support tickets, and sales calls (not guesswork), a buyer persona captures why someone searches for a solution, what hesitations hold them back, and which alternatives they compare you against.',
    whyItMatters:
      'Translates abstract market segments into concrete hooks, creative angles, and landing-page objection handling.',
    example: {
      scenario: '"Time-Pressed Parent Priya": shops on mobile after 9 PM, skeptical of gimmicks, wants 10-minute healthy dinners.',
      result: 'Shapes ad timing, copy vocabulary, FAQ sections, and UGC creator casting',
    },
    commonMistake:
      'Filling persona slides with fictional trivia ("drinks oat lattes, owns a golden retriever") while omitting buying triggers and switching objections.',
    ripples: [
      {
        statement: 'Research-backed personas tend to sharpen messaging angles and CTR',
        explanation: 'Mirroring actual buyer phrasing and objections improves resonance in feeds and landing pages.',
        type: 'directional',
      },
      {
        statement: 'B2B deals often involve multiple personas (user, champion, CFO/blocker)',
        explanation: 'Messaging and collateral must address distinct concerns across the buying committee.',
        type: 'context',
      },
    ],
    relatedIds: ['icp', 'messaging-angle', 'positioning', 'awareness-stages', 'value-proposition'],
    tags: ['strategy', 'audience', 'research', 'messaging'],
  },
  {
    id: 'positioning',
    term: 'Positioning',
    originalTermName: 'Positioning',
    trackId: 'core-strategy',
    difficulty: 'core',
    dir: 'context',
    origin: 'core-engine',
    formula: 'Target Buyer + Competitive Alternative + Unique Value',
    plainSummary: 'How your brand occupies a distinct, memorable, and valuable place relative to alternatives.',
    explanation:
      'Positioning is not just a tagline—it is the strategic context deciding who you compete with, what makes you uniquely credible, and why your target segment should care. Classic positioning frameworks anchor directly against the status quo or alternative the customer would otherwise choose.',
    whyItMatters:
      'Clear positioning escapes commodity price wars and makes ads, pricing, and sales decks immediately easier to understand.',
    example: {
      scenario: 'Volvo anchored around safety; Liquid Death positioned canned water around entertainment/punk irreverence rather than hydration purity.',
      result: 'Immediate differentiation inside crowded categories',
    },
    commonMistake:
      'Trying to own three generic claims simultaneously ("fastest, cheapest, highest quality")—ending up memorable for none of them.',
    ripples: [
      {
        statement: 'Distinct positioning tends to support pricing power and stronger gross margins',
        explanation: 'Buyers pay more when they see a clear reason alternatives fall short for their needs.',
        type: 'directional',
      },
      {
        statement: 'Effective positioning evolves as competitive categories mature',
        explanation: 'What differentiated a brand at launch can become table stakes years later.',
        type: 'context',
      },
    ],
    relatedIds: ['positioning-statement', 'usp', 'value-proposition', 'brand-equity', '4ps-marketing-mix'],
    tags: ['strategy', 'brand', 'differentiation'],
  },
  {
    id: 'usp',
    term: 'USP (Unique Selling Proposition)',
    originalTermName: 'USP (Unique Selling Proposition)',
    acronym: 'USP',
    trackId: 'core-strategy',
    difficulty: 'foundation',
    dir: 'context',
    origin: 'core-engine',
    formula: 'Specific Differentiating Promise Competitors Lack',
    plainSummary: 'The single sharpest differentiator that makes your offer stand apart from direct competitors.',
    explanation:
      'Coined in mid-century advertising by Rosser Reeves, a strong USP states a concrete, verifiable proposition that matters to the buyer and cannot be effortlessly copied or already claimed by every rival ("great customer service" is rarely a USP).',
    whyItMatters:
      'Compresses complex positioning into a crisp, repeatable hook that lifts ad recall and gives shoppers a clear reason to pick you right now.',
    example: {
      scenario: 'Domino\'s historic launch USP: "Fresh, hot pizza delivered in 30 minutes or less, or it\'s free."',
      result: 'Concrete promise paired with built-in risk reversal',
    },
    commonMistake:
      'Using vague superlatives ("best quality", "made with love") that competitors already claim verbatim.',
    ripples: [
      {
        statement: 'A concrete, credible USP tends to strengthen ad CTR and landing-page CVR',
        explanation: 'Buyers understand immediately why choosing you beats staying with the default.',
        type: 'directional',
      },
    ],
    relatedIds: ['positioning', 'value-proposition', 'messaging-angle', 'brand-equity'],
    tags: ['strategy', 'copywriting', 'differentiation'],
  },
  {
    id: 'value-proposition',
    term: 'Value Proposition',
    originalTermName: 'Value Proposition',
    trackId: 'core-strategy',
    difficulty: 'foundation',
    dir: 'context',
    origin: 'core-engine',
    formula: 'Desired Outcome ÷ (Perceived Time, Effort & Risk)',
    plainSummary: 'Clear promise of the tangible benefit a customer receives—and why it beats the cost and effort.',
    explanation:
      'Whereas Positioning is internal strategic context and a USP highlights a sharp differentiator, the Value Proposition is the customer-facing promise typically anchoring your hero headline, subline, and sales pitch: who it helps, what problem it fixes, and how it saves time, money, or risk.',
    whyItMatters:
      'If visitors cannot articulate your Value Proposition within five seconds above the fold, no amount of paid traffic will convert profitably.',
    example: {
      scenario: '"Close your monthly bookkeeping in 20 minutes with zero manual spreadsheets."',
      result: 'Names a concrete outcome, timeframe, and friction removed',
    },
    commonMistake:
      'Describing internal features ("built on cloud-native AI pipelines") instead of the customer outcome they enable.',
    ripples: [
      {
        statement: 'Clearer value propositions tend to reduce Bounce Rate and lift CVR',
        explanation: 'Fast comprehension anchors buyer motivation before hesitation creeps in.',
        type: 'directional',
      },
    ],
    relatedIds: ['positioning', 'usp', 'above-the-fold', 'buyer-persona', 'messaging-angle'],
    tags: ['strategy', 'messaging', 'landing-page', 'cro'],
  },
  {
    id: 'tam-sam-som',
    term: 'TAM / SAM / SOM',
    originalTermName: 'TAM / SAM / SOM',
    acronym: 'TAM / SAM / SOM',
    trackId: 'core-strategy',
    difficulty: 'core',
    dir: 'context',
    origin: 'core-engine',
    formula: 'Total Addressable → Serviceable Addressable → Serviceable Obtainable',
    plainSummary: 'Nested market-sizing framework spanning total demand down to realistic near-term capture.',
    explanation:
      'TAM is the total revenue opportunity if you owned 100% of the relevant market; SAM narrows to the portion your product, language, geography, and price can realistically serve; SOM estimates the near-term share achievable with current distribution, brand, and budget. Bottom-up sizing (target accounts × ACV) beats top-down "1% of a trillion-dollar market" claims.',
    whyItMatters:
      'Prevents over-investing in tiny saturated niches and clarifies when scaling performance ads hits natural audience ceilings.',
    example: {
      scenario: 'Bottom-up SOM: 2,000 reachable mid-market buyers × ₹50,000/yr ACV × 10% realistic win share = ₹10 Cr.',
      result: 'Grounds growth targets and channel budgets in concrete math',
    },
    commonMistake:
      'Quoting inflated top-down global industry reports and claiming "if we just capture 1%"—which hides real distribution constraints.',
    ripples: [
      {
        statement: 'SOM defines near-term scaling ceiling before CPA climbs',
        explanation: 'Pushing acquisition spend aggressively past obtainable category buyers accelerates saturation and CPM inflation.',
        type: 'context',
      },
    ],
    relatedIds: ['icp', 'product-market-fit', 'reach', 'broad-targeting'],
    tags: ['strategy', 'market-sizing', 'growth', 'planning'],
  },
  {
    id: 'awareness-stages',
    term: 'Awareness Stages',
    originalTermName: 'Awareness Stages',
    trackId: 'core-strategy',
    difficulty: 'core',
    dir: 'context',
    origin: 'core-engine',
    formula: 'Unaware → Problem → Solution → Product → Most Aware',
    plainSummary: 'Eugene Schwartz\'s 5-stage spectrum describing what prospects already know before seeing your ad.',
    explanation:
      'From Breakthrough Advertising: Unaware prospects do not recognize a problem yet; Problem Aware feel the pain but lack a solution frame; Solution Aware know categories exist; Product Aware know your brand specifically; Most Aware just need the right offer, proof, or nudge to buy.',
    whyItMatters:
      'Most scaling breakthroughs happen when brands write copy for the larger Problem/Solution-Aware pools instead of only shouting discounts at tiny Most-Aware audiences.',
    example: {
      scenario: 'Cold video opens with morning back stiffness (Problem Aware); retargeting ad highlights warranty and 15% bundle (Product/Most Aware).',
      result: 'Matches headline depth directly to buyer familiarity',
    },
    commonMistake:
      'Leading cold social ads with brand logos and discount codes—treating Unaware or Problem-Aware strangers as if they already know you.',
    ripples: [
      {
        statement: 'Higher buyer awareness typically permits shorter, more direct-offer copy',
        explanation: 'Most-Aware buyers convert off concise offers, while colder stages need story, education, and problem framing.',
        type: 'context',
      },
      {
        statement: 'Targeting earlier awareness stages expands reachable TAM',
        explanation: 'Problem-Aware pools are typically far larger than in-market Product-Aware searchers.',
        type: 'directional',
      },
    ],
    relatedIds: ['tofu-mofu-bofu', 'messaging-angle', 'buyer-persona', 'vsl'],
    tags: ['copywriting', 'strategy', 'psychology', 'creative'],
  },
  {
    id: 'brand-equity',
    term: 'Brand Equity',
    originalTermName: 'Brand Equity',
    trackId: 'core-strategy',
    secondaryTrackIds: ['brand-positioning'],
    difficulty: 'core',
    dir: 'higher',
    origin: 'core-engine',
    formula: 'Commercial Value Earned by Brand Trust & Recall',
    plainSummary: 'The added willingness-to-pay, preference, and organic demand generated purely by your brand.',
    explanation:
      'Brand equity accumulates over years of consistent product delivery, distinctive assets, and memorable communication. It shows up commercially in branded search volume, direct traffic, lower price sensitivity, higher cold-ad CTRs, and stronger retailer or partner leverage.',
    whyItMatters:
      'Pure performance ads rent attention one click at a time; brand equity lowers blended CAC and shields margins when auction CPMs climb.',
    example: {
      scenario: 'Shoppers typing your exact brand name into Google or Amazon rather than generic category terms.',
      result: 'Signals organic pull that improves MER and insulates against rising paid CPCs',
    },
    commonMistake:
      'Assuming brand equity means vague awareness slogans with zero commercial tracking—track branded search demand, direct share, price realization, and repeat rates.',
    ripples: [
      {
        statement: 'Stronger brand equity tends to lift organic/direct traffic and reduce blended CAC',
        explanation: 'Trusted brands convert cold impressions faster and command higher repeat rates.',
        type: 'directional',
      },
      {
        statement: 'Brand investments pay back over longer horizons than direct-response ads',
        explanation: 'Evaluate alongside MER, search-lift, and cohort retention rather than 7-day click ROAS.',
        type: 'context',
      },
    ],
    whenUp: 'Maintain consistent visual/verbal assets and keep delivering product quality—trust compounds slowly and breaks fast.',
    whenDown: 'Watch for over-discounting, poor customer experience, or pulling upper-funnel visibility entirely in favor of short-term promos.',
    relatedIds: ['positioning', 'mer', 'social-proof', 'nps', 'seo'],
    tags: ['brand', 'strategy', 'long-term', 'moat'],
  },
  {
    id: 'lead-magnet',
    term: 'Lead Magnet',
    originalTermName: 'Lead Magnet',
    trackId: 'core-strategy',
    difficulty: 'foundation',
    dir: 'context',
    origin: 'core-engine',
    formula: 'Free Immediate Value ↔ Contact Info (Email / Phone)',
    plainSummary: 'A useful free resource, tool, or incentive traded for a prospect\'s email, WhatsApp, or phone number.',
    explanation:
      'Examples include interactive ROI calculators, diagnostic quizzes, sample packs, templates, benchmark PDFs, or first-order welcome discounts. Effective lead magnets solve one narrow problem rapidly and naturally attract your ICP—not freebie hunters.',
    whyItMatters:
      'Converts expensive paid clicks who are not ready to buy today into an owned audience you can nurture repeatedly at near-zero media cost.',
    example: {
      scenario: 'A free interactive Break-Even ROAS calculator requiring an email to save and share the scenario.',
      result: 'Captures qualified founders/marketers while demonstrating expertise immediately',
    },
    commonMistake:
      'Giving away broad, unrelated sweepstakes (like an iPad giveaway)—producing huge lists with abysmal open rates and zero purchase intent.',
    ripples: [
      {
        statement: 'Strong lead magnets tend to lower CPL and grow owned-channel reach',
        explanation: 'Lower commitment compared to an immediate purchase invites hesitant prospects into a nurture flow.',
        type: 'directional',
      },
      {
        statement: 'Discount pop-ups trade future margin for list signups',
        explanation: 'Quiz or utility magnets often preserve full-price brand positioning better than blanket 20%-off gates.',
        type: 'context',
      },
    ],
    relatedIds: ['cpl', 'tripwire-offer', 'tofu-mofu-bofu', 'icp'],
    tags: ['lead-gen', 'funnel', 'owned-media', 'acquisition'],
  },
  {
    id: 'tripwire-offer',
    term: 'Tripwire Offer',
    originalTermName: 'Tripwire Offer',
    trackId: 'core-strategy',
    difficulty: 'core',
    dir: 'context',
    origin: 'core-engine',
    formula: 'Low-Ticket First Purchase → Core Offer / Subscription',
    plainSummary: 'A low-priced, high-value entry product designed to turn cold prospects into paying buyers fast.',
    explanation:
      'Because paying even a small amount requires far higher commitment than signing up for a free email list, a tripwire shifts a stranger across the buyer threshold. Profit usually comes not from the tripwire itself (which often aims merely to self-liquidate ad spend), but from immediate order bumps, upsells, and repeat core purchases.',
    whyItMatters:
      'Offsets front-end CAC early and builds a higher-quality buyer list for backend retention and higher-ticket upgrades.',
    example: {
      scenario: 'A ₹199 trial skincare kit or starter bundle that introduces a ₹2,000 monthly replenishment subscription.',
      result: 'Lowers first-purchase perceived risk and funds partial customer acquisition',
    },
    commonMistake:
      'Selling a standalone tripwire with no backend upsell or retention flow—leaving you permanently underwater on acquisition cost and fulfillment fees.',
    ripples: [
      {
        statement: 'Self-liquidating tripwires compress CAC Payback Period',
        explanation: 'Front-end entry revenue offsets part or all of cold media spend immediately.',
        type: 'directional',
      },
      {
        statement: 'Verify that tripwire buyers actually graduate to full-price core offers',
        explanation: 'If trial cohorts never convert into core products, heavy fulfillment costs simply destroy CM2.',
        type: 'context',
      },
    ],
    relatedIds: ['lead-magnet', 'payback-period', 'aov-average-order-value', 'ltv-clv', 'contribution-margin'],
    tags: ['funnel', 'offer', 'acquisition', 'monetization'],
  },
  {
    id: 'positioning-statement',
    term: 'Positioning Statement',
    originalTermName: 'Positioning Statement',
    trackId: 'core-strategy',
    secondaryTrackIds: ['brand-positioning'],
    difficulty: 'core',
    dir: 'context',
    origin: 'core-engine',
    formula: 'For [ICP] who [Need], [Brand] is the [Category] that [Differentiator], unlike [Alternative].',
    plainSummary: 'A structured internal compass aligning product, marketing, and sales around one target and promise.',
    explanation:
      'Popularized by Geoffrey Moore (Crossing the Chasm), a positioning statement is written for internal clarity—not pasted word-for-word onto your homepage. It forces teams to pick one target customer, one category frame, one primary benefit, and the explicit alternative being displaced.',
    whyItMatters:
      'Keeps ads, landing pages, SEO content, and sales pitches reinforcing one cohesive story instead of drifting into contradictory claims.',
    example: {
      scenario: '"For solo ecommerce operators who struggle with ad math, [Brand] is a visual learning engine that connects funnel levers to real profit, unlike static glossary blogs."',
      result: 'Gives copywriters and designers an unambiguous decision filter',
    },
    commonMistake:
      'Publishing raw internal positioning-statement jargon directly as website hero copy—translate it into punchy, human customer language.',
    ripples: [
      {
        statement: 'Unified positioning tends to improve message match across ads and landing pages',
        explanation: 'Consistent framing reduces visitor confusion and strengthens recall over repeated impressions.',
        type: 'directional',
      },
    ],
    relatedIds: ['positioning', 'icp', 'usp', 'value-proposition', 'brand-equity'],
    tags: ['strategy', 'brand', 'messaging', 'framework'],
  },
  {
    id: 'product-market-fit',
    term: 'Product-Market Fit (PMF)',
    originalTermName: 'Product-Market Fit (PMF)',
    acronym: 'PMF',
    trackId: 'core-strategy',
    difficulty: 'core',
    dir: 'higher',
    origin: 'core-engine',
    formula: 'Flattening Cohort Retention + Organic Pull + Willingness to Pay',
    plainSummary: 'The point where a product solves a real, recurring demand strongly enough that buyers stick and spread it.',
    explanation:
      'Coined by Marc Andreessen and widely measured using flattening cohort retention curves, Sean Ellis\'s "very disappointed" survey (often using ~40% as an illustrative rule of thumb, not a universal law), repeat revenue, and organic word-of-mouth. PMF is a spectrum across specific segments—not a permanent one-time binary switch.',
    whyItMatters:
      'Paid ads and viral hooks amplify whatever PMF already exists. Scaling ad spend before PMF accelerates churn and cash burn rather than durable growth.',
    example: {
      scenario: 'Cohort retention flattens cleanly after Month 3 while organic/referral signups rise alongside steady paid conversion rates.',
      result: 'Strong evidence supporting scalable acquisition investment',
    },
    commonMistake:
      'Mistaking high initial paid clicks or launch-week hype for PMF—real fit is revealed by whether customers return, renew, and recommend months later.',
    ripples: [
      {
        statement: 'Stronger PMF tends to lift retention, organic referrals, and LTV:CAC simultaneously',
        explanation: 'Customers stay longer, need fewer discounts, and lower acquisition drag through word-of-mouth.',
        type: 'directional',
      },
      {
        statement: 'PMF can weaken as competition catches up or segments shift',
        explanation: 'Moving upmarket or entering a new geography often requires re-validating fit from scratch.',
        type: 'context',
      },
    ],
    whenUp: 'Scale winning acquisition channels systematically while documenting the exact ICP driving strongest retention.',
    whenDown: 'Pause aggressive ad scaling and return to customer interviews, churn analysis, and core product iteration.',
    relatedIds: ['retention-rate', 'cohort-analysis', 'nps', 'tam-sam-som', 'icp'],
    tags: ['strategy', 'growth', 'retention', 'startups'],
  },

  // =========================================================================
  // TRACK 6: Tracking, Attribution & SEO (13 terms)
  // =========================================================================
  {
    id: 'tracking-pixel',
    term: 'Pixel (Tracking Pixel)',
    originalTermName: 'Pixel (Tracking Pixel)',
    trackId: 'tracking-seo',
    difficulty: 'foundation',
    dir: 'context',
    origin: 'core-engine',
    formula: 'Client-Side Browser JS Snippet',
    plainSummary: 'JavaScript code on your website reporting visitor events (PageView, ATC, Purchase) to ad platforms.',
    explanation:
      'A tracking pixel (such as Meta Pixel or TikTok Pixel) executes inside the visitor\'s browser to measure conversions, build retargeting audiences, and feed machine-learning bidding algorithms. Because it runs client-side, ad blockers, Intelligent Tracking Prevention (ITP), browser privacy settings, and cookie consent rejections can block or shorten its visibility.',
    whyItMatters:
      'Ad AI relies on accurate event feedback to tell buyers apart from casual clickers—broken pixels quickly degrade targeting and CPA.',
    example: {
      scenario: 'Firing ViewContent, AddToCart, InitiateCheckout, and Purchase events with accurate currency and order value.',
      result: 'Lets ad platforms optimize for real purchase revenue rather than cheap clicks',
    },
    commonMistake:
      'Leaving duplicate or misfiring Purchase tags live after a theme edit—double-counting revenue and corrupting ROAS reporting.',
    ripples: [
      {
        statement: 'Cleaner conversion signals tend to improve automated bidding efficiency',
        explanation: 'Accurate buyer events help algorithms narrow delivery toward higher-probability prospects.',
        type: 'directional',
      },
      {
        statement: 'Client-side pixels miss blocked or unconsented browser events',
        explanation: 'Pairing with server-side CAPI (using event_id deduplication) improves reliability without violating user consent choices.',
        type: 'context',
      },
    ],
    relatedIds: ['capi', 'utm-parameters', 'retargeting-remarketing', 'landing-page-view-rate-lpv-rate', 'attribution-window'],
    tags: ['tracking', 'analytics', 'meta-ads', 'privacy'],
  },
  {
    id: 'capi',
    term: 'CAPI (Conversions API)',
    originalTermName: 'CAPI (Conversions API)',
    acronym: 'CAPI',
    trackId: 'tracking-seo',
    difficulty: 'core',
    dir: 'higher',
    origin: 'core-engine',
    formula: 'Server-to-Server Event Pipeline (+ event_id Dedup)',
    plainSummary: 'Direct server-side integration sending conversion events to ad platforms alongside browser pixels.',
    explanation:
      'CAPI transmits permitted web, app, and offline CRM conversion events directly from your server to platforms like Meta or Google (Enhanced Conversions / server-side GTM). Always pass a shared event_id so duplicate browser and server events merge cleanly—and respect regional privacy/consent laws. While industry guides often highlight meaningful signal-recovery gains, there is no fixed universal percentage lift; actual recovery varies with ad-blocker share, browser mix, consent rates, and Event Match Quality.',
    whyItMatters:
      'Preserves cleaner conversion feedback and allows passing offline CRM outcomes (like qualified B2B SQLs or subscription renewals) back into bidding.',
    example: {
      scenario: 'Sending Purchase events via both Pixel and CAPI with the exact same order event_id plus hashed customer identifiers (where consented).',
      result: 'Higher Event Match Quality with zero double-counting of orders',
    },
    commonMistake:
      'Enabling both Pixel and CAPI without matching event_id deduplication—doubling reported purchases and misleading automated bidding.',
    ripples: [
      {
        statement: 'Stronger Event Match Quality tends to stabilize attribution and CPA optimization',
        explanation: 'More accurately matched conversions give delivery algorithms denser signal for learning.',
        type: 'directional',
      },
      {
        statement: 'CAPI is not a workaround for user consent',
        explanation: 'Server-side tracking still requires honoring consent choices and privacy regulations (e.g., GDPR/DPDP).',
        type: 'context',
      },
    ],
    whenUp: 'Audit Events Manager deduplication rates and Event Match Quality (EMQ) scores after checkout updates.',
    whenDown: 'Check server webhooks, failed API tokens, missing hashed parameters, and duplicate event_id mismatches.',
    relatedIds: ['tracking-pixel', 'attribution-window', 'cpl', 'broad-targeting', 'learning-phase'],
    tags: ['tracking', 'server-side', 'meta-ads', 'privacy', 'analytics'],
  },
  {
    id: 'utm-parameters',
    term: 'UTM Parameters',
    originalTermName: 'UTM Parameters',
    acronym: 'UTM',
    trackId: 'tracking-seo',
    difficulty: 'foundation',
    dir: 'context',
    origin: 'core-engine',
    formula: '?utm_source=&utm_medium=&utm_campaign=&utm_content=&utm_term=',
    plainSummary: 'Standard URL query tags telling analytics tools exactly which channel, campaign, and ad drove a click.',
    explanation:
      'UTMs (Urchin Tracking Modules) append structured metadata to destination links: source (e.g., meta, newsletter), medium (cpc, email, social), campaign, plus optional content (creative ID) and term (keyword). Clean lowercase naming conventions keep GA4 and CRM reports readable.',
    whyItMatters:
      'Without UTMs, email clicks, WhatsApp blasts, influencer bio links, and paid social clicks often collapse into "Direct" or generic referral buckets.',
    example: {
      scenario: '?utm_source=meta&utm_medium=paid_social&utm_campaign=summer_sale&utm_content=ugc_hook_v2',
      result: 'Cleanly breaks down traffic, Bounce Rate, and revenue by exact creative in GA4',
    },
    commonMistake:
      'Using inconsistent casing ("Meta" vs "meta" vs "facebook") or placing UTMs on internal website links—which splits reports and breaks session attribution.',
    ripples: [
      {
        statement: 'Consistent UTMs improve analytics hygiene and creative-level comparison',
        explanation: 'Standardized tags prevent fragmentation across spreadsheets and BI dashboards.',
        type: 'directional',
      },
    ],
    relatedIds: ['tracking-pixel', 'first-click-vs-last-click', 'attribution-window', 'cvr-conversion-rate'],
    tags: ['tracking', 'ga4', 'analytics', 'attribution'],
  },
  {
    id: 'attribution-window',
    term: 'Attribution Window',
    originalTermName: 'Attribution Window',
    trackId: 'tracking-seo',
    difficulty: 'core',
    dir: 'context',
    origin: 'core-engine',
    formula: 'e.g., 7-Day Click / 1-Day View (or 28-Day Click)',
    plainSummary: 'The time period after clicking or viewing an ad during which a conversion is credited to that ad.',
    explanation:
      'Common paid-social settings include 7-day click / 1-day view or 1-day click only; search platforms often default to 30-day click windows. Changing the window alters how many conversions appear in reporting—without changing a single real sale in your bank account.',
    whyItMatters:
      'Longer windows suit considered purchases with longer research cycles, while shorter click-only windows apply stricter discipline against over-crediting.',
    example: {
      scenario: 'Comparing the same Meta campaign under 7-day click + 1-day view versus 7-day click only.',
      result: 'Reveals how much reported ROAS depends on non-click view-through credits',
    },
    commonMistake:
      'Comparing a 30-day click Google campaign directly against a 1-day click Meta campaign—or claiming performance jumped right after widening the attribution window.',
    ripples: [
      {
        statement: 'Longer attribution windows mechanically report equal or higher conversion counts',
        explanation: 'Expanding the lookback window captures more delayed conversions inside the same historical data.',
        type: 'math',
      },
      {
        statement: 'Window choice should match actual purchase consideration lag',
        explanation: 'Impulse snacks convert faster than ₹2L mattresses or enterprise software demos.',
        type: 'context',
      },
    ],
    relatedIds: ['view-through-conversion', 'first-click-vs-last-click', 'incrementality', 'roas', 'mer'],
    tags: ['attribution', 'analytics', 'reporting', 'paid-social'],
  },
  {
    id: 'first-click-vs-last-click',
    term: 'First-Click vs Last-Click',
    originalTermName: 'First-Click vs Last-Click',
    trackId: 'tracking-seo',
    difficulty: 'core',
    dir: 'context',
    origin: 'core-engine',
    formula: 'Single-Touch Rule-Based Attribution Models',
    plainSummary: 'Contrasting rules assigning 100% conversion credit to either the very first touch or the final click.',
    explanation:
      'First-Click rewards discovery channels (cold social, SEO blogs, YouTube) that introduced the buyer. Last-Click rewards closing touches (branded search, coupon sites, email reminders). Neither captures a full multi-touch journey, which is why modern analytics adds Data-Driven Attribution (DDA), post-purchase surveys, MMM, and incrementality tests.',
    whyItMatters:
      'Choosing the wrong single-touch model misallocates budgets—often cutting upper-funnel growth channels because Branded Search took the final credit.',
    example: {
      scenario: 'A shopper discovers a brand via a Meta Reel, reads an SEO review, then searches the brand name on Google to buy.',
      result: 'First-Click credits Meta; Last-Click credits Branded Search; neither tells the whole story alone',
    },
    commonMistake:
      'Using Last-Click alone to kill top-of-funnel campaigns—then wondering why Branded Search volume collapses weeks later.',
    ripples: [
      {
        statement: 'Attribution rule changes redistribute credit without altering total revenue',
        explanation: 'Single-touch models always sum to 100% of tracked orders, shifting winners across channels.',
        type: 'math',
      },
      {
        statement: 'Last-Click tends to over-credit high-intent bottom-funnel channels',
        explanation: 'Branded search, retargeting, and discount extensions absorb credit for demand created upstream.',
        type: 'context',
      },
    ],
    relatedIds: ['attribution-window', 'incrementality', 'view-through-conversion', 'mer', 'utm-parameters'],
    tags: ['attribution', 'analytics', 'strategy', 'budgeting'],
  },
  {
    id: 'view-through-conversion',
    term: 'View-Through Conversion',
    originalTermName: 'View-Through Conversion',
    acronym: 'VTC',
    trackId: 'tracking-seo',
    difficulty: 'advanced',
    dir: 'context',
    origin: 'core-engine',
    formula: 'Impressed (No Click) → Converted Within View Window',
    plainSummary: 'A conversion credited to an ad when a user saw it without clicking and bought later.',
    explanation:
      'View-through attribution acknowledges that ads (especially video, CTV, YouTube, and Meta feeds) can influence buyers who later type your URL directly. However, because platforms also serve ads to existing shoppers and loyal subscribers, view-through counts frequently double-count sales that would have happened anyway.',
    whyItMatters:
      'Separating Click-Through vs View-Through revenue prevents over-funding retargeting or broad video displays that merely harvest organic intent.',
    example: {
      scenario: 'A returning customer sees a Meta retargeting ad while scrolling, does not click, and buys via bookmark 6 hours later.',
      result: 'Logged as a 1-day view-through conversion even if the customer already planned to buy',
    },
    commonMistake:
      'Adding View-Through conversions from Meta, YouTube, TikTok, and programmatic together—summing more attributed orders than your store actually fulfilled.',
    ripples: [
      {
        statement: 'Including view-through credit inflates reported platform ROAS vs click-only ROAS',
        explanation: 'Adds non-click conversions into the numerator while ad spend stays unchanged.',
        type: 'math',
      },
      {
        statement: 'Actual incremental value of a view-through varies hugely by audience warmth',
        explanation: 'Cold prospecting view-throughs are far more likely to represent genuine lift than retargeting existing buyers.',
        type: 'context',
      },
    ],
    relatedIds: ['attribution-window', 'incrementality', 'retargeting-remarketing', 'roas', 'mer'],
    tags: ['attribution', 'analytics', 'reporting', 'paid-social'],
  },
  {
    id: 'incrementality',
    term: 'Incrementality',
    originalTermName: 'Incrementality',
    trackId: 'tracking-seo',
    difficulty: 'advanced',
    dir: 'higher',
    origin: 'core-engine',
    formula: 'Incremental Lift = Test Group Conversions − Holdout Control',
    plainSummary: 'Causal measurement proving how many conversions ads actually caused beyond what would happen organically.',
    explanation:
      'Instead of asking "which ad touched this buyer last?", incrementality runs a controlled test—such as a geo-holdout (pausing/scaling ads in matched regions) or PSA/ghost-ad lift study—comparing exposed markets against an unexposed control group to separate true causal lift from baseline organic demand.',
    whyItMatters:
      'Often exposes high-ROAS channels (like Branded Search or heavy retargeting) as largely non-incremental while uncovering undervalued cold prospecting channels.',
    example: {
      scenario: 'Test regions with Meta prospecting running yield 1,200 orders vs 1,000 expected orders in matched holdout control regions.',
      calculation: '1,200 − 1,000 = 200',
      result: '200 truly incremental orders (20% lift above baseline)',
      check: { fn: 'diff', inputs: { a: 1200, b: 1000 }, expected: 200 },
    },
    commonMistake:
      'Treating platform-attributed ROAS as incremental profit—attributed orders routinely blend genuine lift with baseline demand.',
    ripples: [
      {
        statement: 'Incremental ROAS = (Incremental Revenue) ÷ (Ad Spend)',
        explanation: 'Typically lower than platform-reported ROAS, especially on warm retargeting and branded search.',
        type: 'math',
      },
      {
        statement: 'Small brands may lack sufficient volume for tight geo-holdout power',
        explanation: 'Use clean on/off experiments, matched markets, or MER + post-purchase surveys until spend supports formal lift studies.',
        type: 'context',
      },
    ],
    whenUp: 'Higher proven incremental lift justifies shifting budget away from lower-lift warm channels into scalable acquisition.',
    whenDown: 'Low incremental lift signals saturation, cannibalization of organic demand, or mis-targeted warm overlap.',
    relatedIds: ['mer', 'attribution-window', 'view-through-conversion', 'ab-testing', 'statistical-significance'],
    tags: ['attribution', 'causality', 'experimentation', 'analytics'],
  },
  {
    id: 'seo',
    term: 'SEO (Search Engine Optimization)',
    originalTermName: 'SEO (Search Engine Optimization)',
    acronym: 'SEO',
    trackId: 'tracking-seo',
    difficulty: 'foundation',
    dir: 'higher',
    origin: 'core-engine',
    formula: 'Technical Health + Helpful Content + Authority / Links',
    plainSummary: 'Improving website crawlability, content usefulness, and authority to earn organic search traffic.',
    explanation:
      'SEO compounds across three pillars: technical foundations (crawlability, indexing, Core Web Vitals, mobile UX, structured data), content matching search intent with real expertise, and off-page authority signals like relevant backlinks and brand mentions. Unlike paid search, rankings take months to build and adapt continuously to evolving SERP layouts and AI Overviews.',
    whyItMatters:
      'Captures high-intent demand without paying per click—lowering blended CAC and improving MER over multi-quarter horizons.',
    example: {
      scenario: 'Publishing in-depth comparison guides and fast, clean category pages targeting commercial-intent product queries.',
      result: 'Builds recurring organic acquisitions alongside paid campaigns',
    },
    commonMistake:
      'Publishing high-volume generic articles divorced from product intent or neglecting crawl/indexing issues on revenue-generating pages.',
    ripples: [
      {
        statement: 'Growing high-intent organic revenue tends to raise MER and lower blended CAC',
        explanation: 'Incremental organic orders avoid per-click media charges once content ranks.',
        type: 'directional',
      },
      {
        statement: 'SEO ROI compounds slowly and faces shifting SERP competition',
        explanation: 'AI answers, ads, and algorithm updates mean rankings require ongoing refreshes rather than "set and forget."',
        type: 'context',
      },
    ],
    whenUp: 'Protect winning URLs with regular updates, internal links, and conversion-focused CTAs turning traffic into revenue.',
    whenDown: 'Check Google Search Console for indexing drops, intent shifts, SERP feature displacement, or core-update impacts.',
    relatedIds: ['serp', 'search-intent', 'organic-ctr', 'backlinks', 'domain-authority', 'mer'],
    tags: ['seo', 'organic', 'search', 'content'],
  },
  {
    id: 'serp',
    term: 'SERP',
    originalTermName: 'SERP',
    acronym: 'SERP',
    trackId: 'tracking-seo',
    difficulty: 'foundation',
    dir: 'context',
    origin: 'core-engine',
    formula: 'Search Engine Results Page Layout',
    plainSummary: 'The results page Google or another search engine displays after a user enters a query.',
    explanation:
      'Modern SERPs mix paid search/shopping ads, AI Overviews, featured snippets, "People Also Ask" boxes, local map packs, video/image carousels, and standard organic links. Classic click-share studies often show the top organic results capturing a large share of clicks on traditional blue-link layouts, though exact distributions vary sharply with AI Overviews, ads, and query intent.',
    whyItMatters:
      'Inspecting the live SERP shows what content format and intent Google rewards—and whether clicks remain worth chasing organically or require paid search.',
    example: {
      scenario: 'A transactional query showing shopping product grids + 4 ads above organic links versus an informational query showing an AI summary.',
      result: 'Reveals dramatically different organic click potential for identical search volume',
    },
    commonMistake:
      'Evaluating SEO keyword opportunities by raw monthly search volume alone without checking how crowded the live SERP is with zero-click features.',
    ripples: [
      {
        statement: 'Zero-click SERP features tend to depress Organic CTR even when rank holds steady',
        explanation: 'When answers or product grids appear above blue links, fewer searchers scroll down to click organic listings.',
        type: 'context',
      },
    ],
    relatedIds: ['seo', 'search-intent', 'organic-ctr', 'search-impression-share'],
    tags: ['seo', 'search', 'organic'],
  },
  {
    id: 'search-intent',
    term: 'Search Intent',
    originalTermName: 'Search Intent',
    trackId: 'tracking-seo',
    difficulty: 'foundation',
    dir: 'context',
    origin: 'core-engine',
    formula: 'Informational · Navigational · Commercial · Transactional',
    plainSummary: 'The underlying goal a person is trying to accomplish when typing a query.',
    explanation:
      'Search queries broadly fall into four intent buckets: Informational (learn something), Navigational (reach a known brand/site), Commercial Investigation (compare best options/reviews), and Transactional (buy or sign up right now). Both Google SEO and Google Ads match pages to intent.',
    whyItMatters:
      'Targeting the right intent keeps bounce rates low and ensures your page format (guide, comparison, category, or product page) matches what the searcher expects.',
    example: {
      scenario: '"How to wash running shoes" = Informational · "Best marathon shoes 2026" = Commercial · "Buy Nike Pegasus size 10" = Transactional.',
      result: 'Each query warrants a distinct page type and CTA',
    },
    commonMistake:
      'Sending informational blog searchers straight to a hard product checkout page—or writing a 3,000-word essay for a transactional buy query.',
    ripples: [
      {
        statement: 'Stronger intent-to-page alignment tends to raise Organic CTR, Paid QS, and CVR',
        explanation: 'Searchers immediately find the format they wanted instead of bouncing back to the SERP.',
        type: 'directional',
      },
    ],
    relatedIds: ['seo', 'serp', 'match-types-google-ads', 'negative-keywords', 'organic-ctr'],
    tags: ['seo', 'google-ads', 'search', 'intent'],
  },
  {
    id: 'organic-ctr',
    term: 'Organic CTR',
    originalTermName: 'Organic CTR',
    trackId: 'tracking-seo',
    difficulty: 'core',
    dir: 'higher',
    origin: 'core-engine',
    formula: '(Organic Clicks ÷ SERP Impressions) × 100',
    formulaVars: [
      { symbol: 'Organic Clicks', meaning: 'Clicks on your non-paid search listing in Google Search Console' },
      { symbol: 'SERP Impressions', meaning: 'Times your organic URL appeared in search results' },
    ],
    plainSummary: 'Percentage of search impressions that click through to your organic listing.',
    explanation:
      'Tracked inside Google Search Console, Organic CTR reflects both your ranking position and how compelling your title tag, meta description, URL slug, and rich results (stars, FAQ, price) appear compared to neighboring listings.',
    whyItMatters:
      'Lifting Organic CTR on already-ranking pages grows free traffic faster than writing brand-new articles from scratch.',
    example: {
      scenario: 'A ranking guide logs 450 organic clicks from 9,000 SERP impressions.',
      calculation: '(450 ÷ 9,000) × 100 = 5.0%',
      result: '5.0% Organic CTR',
      check: { fn: 'ratioPct', inputs: { part: 450, whole: 9000 }, expected: 5 },
    },
    commonMistake:
      'Evaluating Organic CTR without segmenting Branded vs Non-Branded queries or accounting for position changes—moving from #2 to #5 mechanically drops CTR.',
    ripples: [
      {
        statement: 'Organic Clicks = SERP Impressions × Organic CTR',
        explanation: 'Higher click-through rate multiplies traffic linearly from existing impressions.',
        type: 'math',
      },
      {
        statement: 'SERP layout shifts (ads, AI Overviews) move CTR independently of title quality',
        explanation: 'Always check query-level positions and SERP features before blaming copy.',
        type: 'context',
      },
    ],
    whenUp: 'Verify bounce/engagement and conversions on the landing page—make sure titles deliver on their promise.',
    whenDown: 'Test sharper title tags matching query intent, add valid structured schema where eligible, and check for new SERP modules above you.',
    relatedIds: ['seo', 'serp', 'search-intent', 'ctr'],
    tags: ['seo', 'organic', 'clicks', 'search'],
  },
  {
    id: 'backlinks',
    term: 'Backlinks',
    originalTermName: 'Backlinks',
    trackId: 'tracking-seo',
    difficulty: 'core',
    dir: 'higher',
    origin: 'core-engine',
    formula: 'Relevant Editorial Links from External Domains',
    plainSummary: 'Links from other websites pointing to your pages—acting as external editorial trust votes.',
    explanation:
      'Quality, topical relevance, and editorial context matter vastly more than raw link count. A single authentic citation from a respected industry publication, research partner, or media outlet carries far more value than thousands of spam directory links (which search engines ignore or penalize).',
    whyItMatters:
      'In competitive niches where content quality is similar across top contenders, earned authority and links often tip ranking ties.',
    example: {
      scenario: 'Publishing original benchmark research that industry journalists and SaaS blogs naturally cite and link back to.',
      result: 'Builds durable referral traffic alongside organic authority',
    },
    commonMistake:
      'Buying bulk cheap "link packages" or private blog network (PBN) links—wasting budget and risking manual spam penalties.',
    ripples: [
      {
        statement: 'Relevant editorial backlinks tend to support ranking potential and referral traffic',
        explanation: 'Trusted citations aid discovery, crawling, and perceived authority across competitive queries.',
        type: 'directional',
      },
      {
        statement: 'Raw backlink volume alone does not predict ranking',
        explanation: 'Spammy or off-topic links are routinely discounted; topical relevance and helpful content remain prerequisites.',
        type: 'context',
      },
    ],
    whenUp: 'Direct earned authority toward key commercial pages via clean internal linking.',
    whenDown: 'Invest in digital PR, original data reports, partner integrations, and shareable tools that earn citations naturally.',
    relatedIds: ['seo', 'domain-authority', 'brand-equity', 'serp'],
    tags: ['seo', 'authority', 'organic', 'pr'],
  },
  {
    id: 'domain-authority',
    term: 'Domain Authority (DA)',
    originalTermName: 'Domain Authority (DA)',
    acronym: 'DA',
    trackId: 'tracking-seo',
    difficulty: 'core',
    dir: 'higher',
    origin: 'core-engine',
    formula: 'Moz 0–100 Logarithmic Comparative Score',
    plainSummary: 'A third-party Moz score (0–100) estimating a site\'s relative link-based ranking strength.',
    explanation:
      'Domain Authority (DA, created by Moz; similar to Ahrefs DR or Semrush AS) is strictly a third-party comparative metric—NOT a direct Google ranking factor. Because the scale is logarithmic, moving from DA 15 to 25 takes far less link growth than moving from 70 to 80.',
    whyItMatters:
      'Useful strictly as a rough relative benchmark when assessing keyword competition or vetting PR/partner sites—never as a standalone business KPI.',
    example: {
      scenario: 'Comparing your DA 28 domain against SERP competitors averaging DA 65–80 on a broad head term.',
      result: 'Signals you may rank faster starting with narrower long-tail commercial queries',
    },
    commonMistake:
      'Paying vendors to artificially "boost DA to 50" with spammy redirects—inflating the third-party number while delivering zero Google traffic or revenue.',
    ripples: [
      {
        statement: 'DA is comparative rather than a Google ranking input',
        explanation: 'A focused, lower-DA site with superior search intent match routinely outranks generic high-DA sites on niche queries.',
        type: 'context',
      },
      {
        statement: 'Earning stronger editorial backlinks tends to raise DA gradually over time',
        explanation: 'DA moves indirectly as linking root domains and link quality improve relative to the rest of the web.',
        type: 'directional',
      },
    ],
    whenUp: 'Treat it as a rough side effect of genuine PR/authority growth—verify actual non-branded clicks and conversions in Search Console.',
    whenDown: 'Remember DA can dip simply because competitors gained links faster; diagnose real organic traffic in GSC rather than panicking over the score.',
    relatedIds: ['backlinks', 'seo', 'serp', 'organic-ctr'],
    tags: ['seo', 'authority', 'metrics', 'organic'],
  },
];
