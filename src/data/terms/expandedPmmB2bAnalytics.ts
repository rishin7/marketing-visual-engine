import type { TermRecord } from '../../types';

/**
 * Expanded curriculum terms (Tracks 10–12):
 * - product-pricing (21 terms)
 * - b2b-demand (21 terms)
 * - analytics-pr (21 terms)
 * Total: 63 distinct terms. All `origin` values are 'expanded'.
 * All `relatedIds` and `formulaVars[].termId` references resolve strictly within EXPANDED_TERMS_B.
 */
export const EXPANDED_TERMS_B: TermRecord[] = [
  // ──────────────────────────────────────────────────────────────────────────
  // TRACK 10: product-pricing (21 terms)
  // ──────────────────────────────────────────────────────────────────────────
  {
    id: 'jobs-to-be-done',
    term: 'Jobs-to-be-Done (JTBD)',
    acronym: 'JTBD',
    trackId: 'product-pricing',
    secondaryTrackIds: ['core-strategy'],
    difficulty: 'foundation',
    dir: 'context',
    origin: 'expanded',
    plainSummary:
      'A framework focusing on the real-life progress a buyer hires a product to make, rather than just demographics or feature lists.',
    explanation:
      'JTBD reframes competition around the functional, emotional, and social progress a customer wants in a specific situation. It uncovers the four forces of switching—push from the current pain, pull toward the new solution, anxiety about adopting it, and habit keeping them put—so product and messaging address the actual trigger to buy.',
    whyItMatters:
      'Demographics describe who a buyer is, not why they pull out a credit card today. Products that solve a clear struggling moment win faster adoption and face less direct feature-for-feature price comparison.',
    example: {
      scenario:
        'A team-chat app discovers small law firms are not buying it "for messaging"—they hire it to keep client threads searchable without digging through 40-email chains before court.',
      result:
        'Repositioning from "faster team chat" to "court-ready client timelines" lifts qualified demo requests even against cheaper chat tools.',
    },
    commonMistake:
      'Writing vague job statements like "be more productive" or confusing a product feature with the underlying job the buyer struggles to accomplish.',
    ripples: [
      {
        statement: 'Clearer struggling moment → sharper Messaging Hierarchy',
        explanation:
          'When messaging echoes the exact trigger event, buyers self-identify immediately and bounce less on landing pages.',
        type: 'directional',
      },
      {
        statement: 'True job competitors ≠ same product category',
        explanation:
          'A B2B analytics tool often competes with spreadsheets and manual weekly slides rather than another SaaS vendor.',
        type: 'context',
      },
      {
        statement: 'Stronger job fit → higher Willingness to Pay',
        explanation:
          'Pricing anchored to the cost of leaving an urgent job undone supports value-based tiers better than feature counts.',
        type: 'directional',
      },
    ],
    relatedIds: ['messaging-hierarchy', 'win-loss-analysis', 'value-based-pricing', 'willingness-to-pay'],
    tags: ['pmm', 'research', 'positioning', 'customer-discovery'],
  },
  {
    id: 'messaging-hierarchy',
    term: 'Messaging Hierarchy',
    trackId: 'product-pricing',
    secondaryTrackIds: ['brand-positioning'],
    difficulty: 'core',
    dir: 'context',
    origin: 'expanded',
    plainSummary:
      'A structured blueprint that cascades one core positioning promise into value pillars, proof points, and persona-specific copy.',
    explanation:
      'A messaging hierarchy sits between internal positioning strategy and external campaign assets. It typically stacks a one-line positioning statement, a headline value proposition, 3–4 capability pillars mapped to pain points, concrete proof (data, customer stories, benchmarks), and tailored talking points for each buyer persona.',
    whyItMatters:
      'Without a shared hierarchy, paid ads promise one benefit, the website pitches another, and sales reps invent a third on calls—eroding message match and buyer trust across the funnel.',
    example: {
      scenario:
        'An expense-management SaaS builds a hierarchy around "Close the books in 2 days instead of 10" with pillars for automated receipt capture (Finance Managers), policy guardrails (CFOs), and mobile submission (Employees).',
      result:
        'Website hero copy, LinkedIn ads, and sales decks tell one coherent story while adapting proof points to each stakeholder.',
    },
    commonMistake:
      'Packing the top-level value proposition with internal jargon and feature lists instead of buyer outcomes backed by verifiable proof.',
    ripples: [
      {
        statement: 'Consistent hierarchy → smoother SDR / AE Handoff and Buying Committee alignment',
        explanation:
          'Champions can forward materials internally that resonate with Finance, IT, and end users without contradicting each other.',
        type: 'directional',
      },
      {
        statement: 'Pillars inform Competitive Battlecards directly',
        explanation:
          'Every value pillar pairs naturally with objection-handling responses and landmine questions against rivals.',
        type: 'context',
      },
    ],
    relatedIds: ['jobs-to-be-done', 'competitive-battlecard', 'gtm-strategy', 'buying-committee'],
    tags: ['pmm', 'messaging', 'positioning', 'enablement'],
  },
  {
    id: 'competitive-battlecard',
    term: 'Competitive Battlecard',
    trackId: 'product-pricing',
    difficulty: 'core',
    dir: 'context',
    origin: 'expanded',
    plainSummary:
      'A concise, sales-ready cheat sheet showing how to position, handle objections, and win deals against a specific competitor.',
    explanation:
      'Battlecards translate competitive intelligence into live-call talking points: why prospects look at the rival, where your product wins, honest weaknesses to acknowledge, trap-setting discovery questions, pricing comparisons, and quick proof points. They are built to be scanned in seconds—not read like an encyclopedia.',
    whyItMatters:
      'Sales reps lose competitive deals when caught flat-footed by competitor claims or when they resort to bashing the rival instead of steering evaluation criteria toward differentiated strengths.',
    example: {
      scenario:
        'A mid-market CRM sees Enterprise Rival X appear in 35% of late-stage deals. PMM creates a one-page battlecard highlighting Rival X’s 14-week implementation vs the CRM’s 10-day rollout, plus verified TCO math.',
      result:
        'Reps ask about implementation timeline and admin headcount early in discovery, improving competitive win rate in the next two quarters.',
    },
    commonMistake:
      'Letting battlecards go stale for 12+ months or turning them into biased "we win at everything" sheets that reps stop trusting after one lost call.',
    ripples: [
      {
        statement: 'Honest battlecards + Win/Loss Analysis → higher Win Rate in contested deals',
        explanation:
          'Updating objection handling from real lost-deal transcripts keeps discovery sharp and credible.',
        type: 'directional',
      },
      {
        statement: 'Clear differentiation reduces ad-hoc discounting',
        explanation:
          'When reps defend total value rather than matching feature checklists, realized ACV holds firmer.',
        type: 'directional',
      },
    ],
    relatedIds: ['win-loss-analysis', 'messaging-hierarchy', 'win-rate', 'competitive-pricing'],
    tags: ['pmm', 'competitive-intel', 'sales-enablement'],
  },
  {
    id: 'win-loss-analysis',
    term: 'Win/Loss Analysis',
    trackId: 'product-pricing',
    difficulty: 'core',
    dir: 'context',
    origin: 'expanded',
    plainSummary:
      'Structured interviews and CRM review examining why qualified buyers actually chose you, chose a competitor, or did nothing.',
    explanation:
      'Win/loss analysis combines quantitative CRM closed-deal data with qualitative interviews of recent buyers—ideally run by a neutral party or PMM rather than the sales rep who ran the deal. Including "no decision" outcomes is crucial because status quo often beats every vendor.',
    whyItMatters:
      'CRM drop-down reasons written by reps heavily over-index on "price" and hide true friction like confusing onboarding, weak champion enablement, or missing integrations.',
    example: {
      scenario:
        'CRM tags show 48% of lost deals cited "too expensive." After 25 neutral buyer interviews, PMM finds 14 of those prospects actually doubted ROI proof and feared switching disruption.',
      result:
        'Instead of cutting list price by 20%, the team ships a migration checklist and ROI calculator—protecting margin while improving win rate.',
    },
    commonMistake:
      'Relying solely on sales-rep close-loss notes instead of interviewing buyers directly, which creates self-serving attribution bias.',
    ripples: [
      {
        statement: 'Buyer-verified objections → stronger Competitive Battlecards and Messaging Hierarchy',
        explanation:
          'Real quotes surface the exact moments trust broke down or clicked, guiding both enablement and roadmap.',
        type: 'directional',
      },
      {
        statement: 'Small interview samples can mislead',
        explanation:
          'Pair qualitative themes with segmented CRM Win Rate data before overhauling pricing or roadmap priorities.',
        type: 'context',
      },
    ],
    relatedIds: ['competitive-battlecard', 'jobs-to-be-done', 'win-rate', 'switching-cost'],
    tags: ['pmm', 'research', 'sales-enablement', 'win-rate'],
  },
  {
    id: 'category-design',
    term: 'Category Design',
    trackId: 'product-pricing',
    secondaryTrackIds: ['brand-positioning'],
    difficulty: 'advanced',
    dir: 'context',
    origin: 'expanded',
    plainSummary:
      'Defining and naming a new market problem and solution frame so your company shapes the buying criteria instead of fighting incumbents head-on.',
    explanation:
      'Category design teaches the market why an existing category fails to solve a modern problem, gives the new space a memorable name, and positions the company as the natural benchmark ("category king"). It requires sustained thought leadership, ecosystem buy-in, and analyst/community reinforcement—not just slapping a new buzzword on a homepage.',
    whyItMatters:
      'If buyers evaluate you inside an incumbent’s established category, you fight on their checklist and price floor. Successfully framing a new category shifts evaluation criteria toward your unique strengths.',
    example: {
      scenario:
        'Rather than competing as a "help desk ticketing tool," an early startup defines a space around "conversational customer relationships" combining live messenger, product tours, and proactive support.',
      result:
        'Over multiple years, buyers begin issuing RFPs asking for those new capabilities by name—even when legacy ticketing tools lack them.',
    },
    commonMistake:
      'Inventing an obscure category name when existing search demand is strong, starving the business of in-market buyers who do not yet recognize the label.',
    ripples: [
      {
        statement: 'High category education cost → longer initial Sales Cycle Length',
        explanation:
          'Early-stage category creators spend heavily on Demand Generation before buyers understand what budget line pays for the product.',
        type: 'directional',
      },
      {
        statement: 'Category leaders capture disproportionate brand pricing power',
        explanation:
          'Once a category crystallizes, the perceived standard-bearer typically commands stronger margins and inbound win rates—though only if funded through the chasm.',
        type: 'context',
      },
    ],
    relatedIds: ['product-adoption-curve', 'gtm-strategy', 'demand-gen-vs-lead-gen', 'messaging-hierarchy'],
    tags: ['pmm', 'strategy', 'brand', 'positioning'],
  },
  {
    id: 'gtm-strategy',
    term: 'Go-To-Market (GTM) Strategy',
    acronym: 'GTM',
    trackId: 'product-pricing',
    secondaryTrackIds: ['core-strategy', 'b2b-demand'],
    difficulty: 'core',
    dir: 'context',
    origin: 'expanded',
    plainSummary:
      'The cross-functional blueprint specifying who you target, what you promise, how you price, and which channels sell and onboard the product.',
    explanation:
      'A GTM strategy aligns Product, Marketing, Sales, and Customer Success around one commercial motion—such as product-led growth (PLG), sales-led enterprise, or channel partnerships. It connects ICP definition, messaging, pricing/packaging, distribution channels, enablement, and launch KPIs into a sequenced execution plan.',
    whyItMatters:
      'A strong product can stall if paired with the wrong motion—for instance, deploying a high-touch outbound sales team to sell a $15/month tool whose economics cannot cover sales salaries.',
    example: {
      scenario:
        'A workflow automation tool chooses a hybrid PLG-plus-sales GTM: free self-serve tier drives team sign-ups (tracked via PQLs), while an AE team converts multi-department accounts into annual security-reviewed contracts.',
      result:
        'Marketing spend focuses on bottom-up adoption while sales capacity concentrates only on proven, high-ACV expansion accounts.',
    },
    commonMistake:
      'Treating GTM as a launch-day press release and social calendar instead of aligning pricing, sales compensation, onboarding, and retention ownership.',
    ripples: [
      {
        statement: 'GTM motion dictates unit economics and ACV floor',
        explanation:
          'High-touch enterprise sales requires larger ACV and multi-year TCV to recover longer cycles and CAC.',
        type: 'context',
      },
      {
        statement: 'Aligned GTM + Launch Tiering prevents resource sprawl',
        explanation:
          'Matching effort to commercial impact keeps teams from burning Tier 1 launch energy on minor maintenance releases.',
        type: 'directional',
      },
    ],
    relatedIds: ['launch-tiering', 'messaging-hierarchy', 'tiered-pricing', 'pql-product-qualified-lead'],
    tags: ['pmm', 'gtm', 'strategy', 'launch'],
  },
  {
    id: 'launch-tiering',
    term: 'Launch Tiering',
    trackId: 'product-pricing',
    difficulty: 'core',
    dir: 'context',
    origin: 'expanded',
    plainSummary:
      'A classification system (usually Tier 1, 2, 3) that matches marketing, PR, and sales-enablement effort to a release’s real customer and revenue impact.',
    explanation:
      'Not every shipment warrants a keynote and press push. Tier 1 launches cover major new products or market expansions (full GTM, PR, campaigns, sales certification); Tier 2 covers meaningful feature additions for target segments (blog, customer email, battlecard updates); Tier 3 covers small improvements or fixes (changelog, help docs, in-app tooltip).',
    whyItMatters:
      'Without clear tiering, every engineering team demands a big splash, exhausting marketing bandwidth and fatiguing customers and journalists with overhyped minor updates.',
    example: {
      scenario:
        'A SaaS company ships 18 features in Q2: 1 new AI reporting suite (Tier 1: webinar, PR, outbound play, analyst briefing), 4 workflow upgrades (Tier 2: lifecycle email + release note), and 13 minor tweaks (Tier 3: monthly changelog digest).',
      result:
        'Press pickups and customer adoption concentrate on the flagship release instead of getting diluted across 18 noisy emails.',
    },
    commonMistake:
      'Assigning tiers based on engineering complexity ("it took 9 months to refactor!") rather than external buyer value and revenue impact.',
    ripples: [
      {
        statement: 'Disciplined tiering preserves Earned Media Value and journalist trust',
        explanation:
          'Only pitching Tier 1 news keeps media lists responsive when a truly newsworthy announcement arrives.',
        type: 'directional',
      },
      {
        statement: 'Over-tiering creates internal SLA friction',
        explanation:
          'When sales is repeatedly pulled into mandatory training for trivial features, enablement adoption collapses.',
        type: 'context',
      },
    ],
    relatedIds: ['gtm-strategy', 'press-release-media-pitch', 'messaging-hierarchy'],
    tags: ['pmm', 'launch', 'operations', 'prioritization'],
  },
  {
    id: 'product-adoption-curve',
    term: 'Product Adoption Curve',
    trackId: 'product-pricing',
    secondaryTrackIds: ['core-strategy'],
    difficulty: 'foundation',
    dir: 'context',
    origin: 'expanded',
    plainSummary:
      'Rogers’ diffusion model segmenting buyers into five waves—Innovators, Early Adopters, Early Majority, Late Majority, and Laggards—with a critical "chasm" in between.',
    explanation:
      'Based on Everett Rogers’ diffusion of innovations (and popularized for tech by Geoffrey Moore’s "Crossing the Chasm"), the bell curve splits adoption into Innovators (~2.5%), Early Adopters (~13.5%), Early Majority (~34%), Late Majority (~34%), and Laggards (~16%). Early buyers tolerate rough edges for a breakthrough edge; the Early Majority demands proven references, low risk, and complete solutions.',
    whyItMatters:
      'Messaging, proof, and pricing that delight Early Adopters ("beta visionaries") frequently scare off the pragmatic Early Majority, causing promising launches to stall right after initial hype.',
    example: {
      scenario:
        'An electric commercial-van startup sells its first 200 units to sustainability-focused startups. To win regional delivery fleets (Early Majority), it shifts messaging from "zero-emission future" to total fuel savings, depot charging uptime, and 5-year warranty proof.',
      result:
        'Fleet deals accelerate because risk-averse operators now see a complete, referenceable solution.',
    },
    commonMistake:
      'Assuming viral early-adopter enthusiasm guarantees mainstream demand without adapting the product, onboarding, and proof points for pragmatic buyers.',
    ripples: [
      {
        statement: 'Moving across the chasm changes GTM Strategy and proof requirements',
        explanation:
          'Visionaries buy possibilities; pragmatists buy peer case studies, SLAs, and ecosystem integrations.',
        type: 'context',
      },
      {
        statement: 'Adoption wave dictates Price Skimming vs Penetration fit',
        explanation:
          'Early adopters often exhibit lower price sensitivity than mass-market Late Majority buyers.',
        type: 'directional',
      },
    ],
    relatedIds: ['category-design', 'gtm-strategy', 'price-skimming-vs-penetration'],
    tags: ['pmm', 'strategy', 'adoption', 'frameworks'],
  },
  {
    id: 'switching-cost',
    term: 'Switching Cost',
    trackId: 'product-pricing',
    secondaryTrackIds: ['unit-economics'],
    difficulty: 'core',
    dir: 'higher',
    origin: 'expanded',
    plainSummary:
      'The total financial, time, data, and emotional friction a customer incurs when moving from one product or vendor to another.',
    explanation:
      'Switching costs fall into three buckets: procedural (data migration, retraining teams, workflow disruption), financial (contract break fees, overlapping subscriptions, setup costs), and relational (loss of trusted reps, history, or community status). For incumbents, high switching costs create a moat; for challengers, they are the primary invisible competitor.',
    whyItMatters:
      'A prospect will not switch just because your product is 10% better—your perceived gain must exceed both their switching cost and the risk of a failed rollout.',
    example: {
      scenario:
        'A payroll SaaS costs $12,000/year, while migrating employee tax histories, bank links, and accountant workflows takes ~60 staff hours plus mid-year audit risk.',
      result:
        'Even a competitor offering a $9,000/year license struggles to displace it—so the challenger offers free white-glove migration timed to January 1 to cut procedural friction.',
    },
    commonMistake:
      'Counting only monetary cancellation fees while ignoring retraining fatigue, broken integrations, and career risk for the buyer champion.',
    ripples: [
      {
        statement: 'Higher switching cost → stronger GRR and lower revenue churn',
        explanation:
          'Embedded workflows make customers far less likely to cancel over minor feature gaps or small price increases.',
        type: 'directional',
      },
      {
        statement: 'High switching cost can slow Sales Cycle Length for challengers',
        explanation:
          'Prospects delay evaluation until renewal windows or major pain events justify paying the migration tax.',
        type: 'directional',
      },
    ],
    whenUp:
      'Supports retention, pricing power, and lower elasticity—provided customers stay satisfied rather than feeling unfairly trapped (which fuels hostile word-of-mouth).',
    whenDown:
      'Eases onboarding and new-customer acquisition for challengers, but exposes incumbents to price shopping and faster churn.',
    relatedIds: ['jobs-to-be-done', 'grr-gross-revenue-retention', 'price-elasticity-of-demand', 'win-loss-analysis'],
    tags: ['pmm', 'retention', 'moat', 'pricing'],
  },
  {
    id: 'value-based-pricing',
    term: 'Value-Based Pricing',
    trackId: 'product-pricing',
    difficulty: 'core',
    dir: 'context',
    origin: 'expanded',
    plainSummary:
      'Setting prices around the perceived economic or emotional value delivered to the customer, rather than production cost or competitor price tags.',
    explanation:
      'Value-based pricing estimates the next-best alternative’s cost plus the incremental value your product creates (time saved, revenue gained, risk avoided), then captures a fair share of that differential. It aligns revenue with customer outcomes and typically unlocks higher gross margins than cost-plus formulas.',
    whyItMatters:
      'If software costs $5 per user to host but saves a compliance team $50,000 in annual audit fees, cost-plus leaves massive value on the table—whereas value-based pricing prices a fraction of the $50,000 outcome.',
    example: {
      scenario:
        'A B2B fraud-detection API costs ~$0.02 per check in cloud compute, yet stops ~$180,000/year in chargebacks for an average mid-market merchant. Instead of charging $0.04, the vendor prices at $36,000/year (20% of expected savings).',
      calculation: 'Net savings = $180,000 − $36,000 = $144,000 (Customer ROI = 4.0×)',
      result:
        'Merchants receive a clear 4× net return while the vendor secures strong gross margins to fund R&D.',
      check: { fn: 'diff', inputs: { a: 180000, b: 36000 }, expected: 144000 },
    },
    commonMistake:
      'Guessing "what feels expensive" inside an internal conference room instead of running Willingness-to-Pay research, customer interviews, and ROI validation.',
    ripples: [
      {
        statement: 'Value-based pricing → higher gross margin and ACV ceiling',
        explanation:
          'Capturing value proportional to customer ROI funds healthier unit economics and enables scalable acquisition.',
        type: 'directional',
      },
      {
        statement: 'Requires segmented tiers when buyer value varies widely',
        explanation:
          'A solo freelancer and an enterprise bank derive wildly different dollar value from the same core software.',
        type: 'context',
      },
    ],
    relatedIds: ['willingness-to-pay', 'cost-plus-pricing', 'competitive-pricing', 'tiered-pricing'],
    tags: ['pricing', 'monetization', 'strategy', 'margin'],
  },
  {
    id: 'cost-plus-pricing',
    term: 'Cost-Plus Pricing',
    trackId: 'product-pricing',
    difficulty: 'foundation',
    dir: 'context',
    origin: 'expanded',
    plainSummary:
      'Adding a fixed percentage markup on top of unit production cost to set the selling price.',
    explanation:
      'Cost-plus pricing guarantees a baseline margin over direct unit costs (COGS) and is simple to administer in manufacturing, wholesale, or commodity retail. Crucially, markup % differs from gross margin %: a 50% markup on a $100 cost creates a $150 price, which is only a 33.3% gross margin—not 50%.',
    whyItMatters:
      'Knowing your cost floor prevents selling at a loss, especially on physical goods with freight and packaging fees. However, relying purely on cost-plus ignores customer willingness to pay and competitive positioning.',
    example: {
      scenario:
        'A DTC skincare brand spends ₹200 per jar (formula, jar, box, inbound freight) and adds a 100% markup to sell at ₹400. Its gross margin is (₹400 − ₹200) ÷ ₹400.',
      calculation: '(₹400 − ₹200) ÷ ₹400 × 100 = 50.0% gross margin',
      result: 'A 100% markup yields a 50% gross margin (not 100% margin).',
      check: { fn: 'netMarginPct', inputs: { revenue: 400, variableCosts: 200 }, expected: 50 },
    },
    commonMistake:
      'Confusing markup percentage with gross margin percentage, leading teams to over-budget ad spend and accidentally lose money on every unit sold.',
    ripples: [
      {
        statement: 'Lower unit cost at constant markup → lower price (potentially missing value)',
        explanation:
          'Efficiency gains passed straight through via fixed markup surrender gross profit dollars when buyers would gladly pay more.',
        type: 'math',
      },
      {
        statement: 'Works as a price floor, rarely as a growth strategy',
        explanation:
          'Use unit cost to establish your minimum viable price, then test Value-Based Pricing above it.',
        type: 'context',
      },
    ],
    formula: 'Price = Unit Cost × (1 + Markup %); Gross Margin % = (Price − Cost) ÷ Price',
    formulaVars: [
      { symbol: 'Unit Cost', meaning: 'Direct COGS per unit (materials, fulfillment, hosting)' },
      { symbol: 'Markup %', meaning: 'Percentage added on top of cost (differs from margin %)' },
    ],
    relatedIds: ['value-based-pricing', 'competitive-pricing', 'willingness-to-pay'],
    tags: ['pricing', 'margin', 'unit-economics', 'finance'],
  },
  {
    id: 'competitive-pricing',
    term: 'Competitive Pricing',
    trackId: 'product-pricing',
    difficulty: 'foundation',
    dir: 'context',
    origin: 'expanded',
    plainSummary:
      'Setting prices primarily by benchmarking against direct competitors—either matching, undercutting, or pricing at a deliberate premium.',
    explanation:
      'Competitive pricing treats rival price tags as the central anchor, which is practical in near-commodity categories (airfare, fuel, standard cables) where buyers compare easily. In differentiated products, copying a rival’s price blindly also copies their cost structure, target segment, and strategic mistakes.',
    whyItMatters:
      'Understanding competitor price points is essential context for deal positioning and elasticity, even if you ultimately choose a value-based premium or penetration discount.',
    example: {
      scenario:
        'Three cloud storage providers price 1 TB plans at $9.99/month. A new entrant prices at $11.99/month only after adding end-to-end zero-knowledge encryption—signaling deliberate premium differentiation.',
      result:
        'Privacy-focused buyers accept the 20% premium while avoiding a destructive price war against incumbents with massive scale.',
    },
    commonMistake:
      'Automatically undercutting the cheapest competitor by 10–20%, triggering a race-to-the-bottom margin squeeze and signaling lower product quality.',
    ripples: [
      {
        statement: 'Price matching without lower COGS → margin compression',
        explanation:
          'Incumbents often enjoy volume discounts or bundled subsidies that challengers cannot profitably match.',
        type: 'directional',
      },
      {
        statement: 'Competitor price serves as a natural buyer Price Anchor',
        explanation:
          'Even value-based products must justify any gap above rival quotes with concrete ROI or risk-reduction proof.',
        type: 'context',
      },
    ],
    relatedIds: ['value-based-pricing', 'cost-plus-pricing', 'price-anchoring', 'competitive-battlecard'],
    tags: ['pricing', 'competition', 'positioning'],
  },
  {
    id: 'price-elasticity-of-demand',
    term: 'Price Elasticity of Demand',
    trackId: 'product-pricing',
    difficulty: 'advanced',
    dir: 'context',
    origin: 'expanded',
    plainSummary:
      'A ratio measuring how strongly unit demand changes in response to a 1% change in price.',
    explanation:
      'Price elasticity (Ed = % change in quantity demanded ÷ % change in price) is typically negative for normal goods because higher prices reduce units sold. If |Ed| > 1, demand is elastic (price hikes cut total revenue); if |Ed| < 1, demand is inelastic (price hikes raise total revenue); if |Ed| = 1, demand is unit elastic.',
    whyItMatters:
      'Elasticity tells marketers when a discount drives profitable incremental volume versus simply subsidizing buyers who would have purchased at full price anyway—and when a price hike lifts profit sharply.',
    example: {
      scenario:
        'A DTC coffee subscription raises price by 10% (from $20 to $22). Monthly new subscriptions fall by 15% (from 1,000 to 850).',
      calculation: 'Ed = (−15%) ÷ (+10%) = −1.5 (Elastic)',
      result:
        'Elasticity is −1.5 (elastic): revenue drops from $20,000 to $18,700, so check whether higher gross profit per unit offsets fewer subscribers.',
      check: { fn: 'priceElasticity', inputs: { pctChangeQty: -15, pctChangePrice: 10 }, expected: -1.5 },
    },
    commonMistake:
      'Assuming a drop in unit sales after a price increase always hurts profit—even elastic demand can boost total gross profit if unit margin rises faster than volume drops.',
    ripples: [
      {
        statement: 'Higher Switching Cost / brand loyalty → more inelastic demand (smaller |Ed|)',
        explanation:
          'When substitutes are weak or painful to migrate to, buyers absorb modest price rises with minimal volume loss.',
        type: 'directional',
      },
      {
        statement: 'Short-run elasticity ≠ long-run elasticity',
        explanation:
          'Existing buyers may accept a hike this quarter, then gradually adopt competitors over 12–24 months.',
        type: 'context',
      },
    ],
    formula: 'Ed = %Δ Quantity Demanded ÷ %Δ Price',
    formulaVars: [
      { symbol: '%Δ Quantity', meaning: 'Percentage change in units sold or sign-ups' },
      { symbol: '%Δ Price', meaning: 'Percentage change in selling price' },
    ],
    relatedIds: ['willingness-to-pay', 'switching-cost', 'van-westendorp-psm', 'value-based-pricing'],
    tags: ['pricing', 'economics', 'elasticity', 'quantitative'],
  },
  {
    id: 'willingness-to-pay',
    term: 'Willingness to Pay (WTP)',
    acronym: 'WTP',
    trackId: 'product-pricing',
    difficulty: 'core',
    dir: 'higher',
    origin: 'expanded',
    plainSummary:
      'The maximum price a specific customer segment will pay for a product before choosing an alternative or walking away.',
    explanation:
      'WTP is not a single number across your market—it varies sharply by buyer urgency, budget size, risk tolerance, and perceived alternative. Marketers estimate WTP through stated-preference surveys (Van Westendorp, Gabor-Granger, conjoint analysis) and revealed-preference tests (real A/B checkout offers, win/loss discount tracking).',
    whyItMatters:
      'Price below WTP and you leave margin behind; price above WTP and conversion collapses. Mapping WTP across segments enables smart packaging that monetizes high-value buyers without locking out smaller ones.',
    example: {
      scenario:
        'A design-collaboration app surveys 300 active teams and runs pricing-page tests. Freelancers cap WTP near $12/seat, while agencies running client approvals routinely accept $39/seat with SSO and client guest links.',
      result:
        'Segment-specific packaging captures high-WTP agency budgets without destroying freelancer adoption.',
    },
    commonMistake:
      'Treating survey "stated" WTP as identical to real checkout behavior—buyers routinely overstate or understate what they will actually pay until real money is on the line.',
    ripples: [
      {
        statement: 'Stronger proof & clearer JTBD → higher WTP',
        explanation:
          'Reducing perceived risk and quantifying ROI shifts the maximum price buyers feel comfortable approving.',
        type: 'directional',
      },
      {
        statement: 'Gap between Price and WTP drives conversion surplus',
        explanation:
          'Value-Based Pricing deliberately leaves meaningful surplus below WTP so buyers feel confident recommending the product.',
        type: 'context',
      },
    ],
    whenUp: 'Unlocks healthier gross margins, higher ACV, and room to fund broader acquisition channels.',
    whenDown: 'Compresses pricing power—forcing lower CAC, leaner delivery models, or sharper differentiation.',
    relatedIds: ['value-based-pricing', 'van-westendorp-psm', 'price-elasticity-of-demand', 'tiered-pricing'],
    tags: ['pricing', 'research', 'monetization', 'wtp'],
  },
  {
    id: 'van-westendorp-psm',
    term: 'Van Westendorp Price Sensitivity Meter',
    acronym: 'PSM',
    trackId: 'product-pricing',
    difficulty: 'advanced',
    dir: 'context',
    origin: 'expanded',
    plainSummary:
      'A four-question survey plotting cumulative buyer perceptions to identify an acceptable price range between "too cheap" and "too expensive."',
    explanation:
      'Respondents answer four prices: too cheap (quality feels suspect), cheap/bargain, expensive (worth considering), and too expensive. Plotting the four cumulative curves exposes intersections: Point of Marginal Cheapness (PMC), Point of Marginal Expensiveness (PME), Indifference Price Point (IPP), and Optimal Price Point (OPP)—defining the acceptable price corridor.',
    whyItMatters:
      'It is fast, inexpensive, and ideal for early-stage products or new tiers with zero historical transaction data—preventing catastrophic underpricing (triggering "too cheap to trust") or sticker-shock overpricing.',
    example: {
      scenario:
        'A new B2B scheduling app fields Van Westendorp across 180 ICP operations managers. PMC lands at $18/month, OPP at $29/month, IPP at $34/month, and PME at $48/month.',
      result:
        'The team knows $10 signals low reliability while $60 kills trial starts, narrowing live testing to $29–$45/month.',
    },
    commonMistake:
      'Treating the "Optimal Price Point" intersection as the revenue- or profit-maximizing price—Van Westendorp measures stated price acceptability only, without factoring sales volume or COGS.',
    ripples: [
      {
        statement: 'PMC → PME corridor narrows real price tests',
        explanation:
          'Following up PSM with actual checkout experiments or Gabor-Granger demand curves validates true conversion.',
        type: 'context',
      },
      {
        statement: 'High "too cheap" intersection signals quality sensitivity',
        explanation:
          'In high-risk categories (security, medical, luxury), pricing below PMC can actually lower conversion.',
        type: 'directional',
      },
    ],
    relatedIds: ['willingness-to-pay', 'price-elasticity-of-demand', 'value-based-pricing', 'price-anchoring'],
    tags: ['pricing', 'research', 'survey', 'methodology'],
  },
  {
    id: 'price-anchoring',
    term: 'Price Anchoring',
    trackId: 'product-pricing',
    difficulty: 'foundation',
    dir: 'context',
    origin: 'expanded',
    plainSummary:
      'The cognitive bias where the first price a buyer sees sets the reference point used to judge every price shown afterward.',
    explanation:
      'Buyers rarely assess a price in isolation; they judge it relative to an anchor—such as an enterprise tier listed first, a crossed-out MSRP, or the high cost of a manual alternative ("hiring a full-time analyst costs $85,000/yr"). Anchoring reframes the target offer as comparatively reasonable.',
    whyItMatters:
      'Order and framing on a pricing page or sales slide materially shift which plan feels "sensible" without changing a single product feature.',
    example: {
      scenario:
        'A SaaS pricing page places its Enterprise plan ($499/mo) on the left or leads the ROI deck with "manual error losses average $4,200/mo," then presents the Growth plan at $149/mo.',
      result:
        'The $149/mo tier feels modest against the anchor rather than expensive compared to $0.',
    },
    commonMistake:
      'Using obviously fabricated crossed-out "list prices" that no one ever pays—eroding brand trust and risking false-reference advertising violations in regulated markets.',
    ripples: [
      {
        statement: 'Higher believable anchor → greater mix shift toward mid/upper tiers',
        explanation:
          'Anchoring shifts perceived fairness upward, raising blended ARPU/ACV without heavy discounting.',
        type: 'directional',
      },
      {
        statement: 'Works closely with Decoy Pricing and Tiered Pricing',
        explanation:
          'Tier ordering and comparison columns are practical implementations of visual anchoring.',
        type: 'context',
      },
    ],
    relatedIds: ['decoy-pricing', 'tiered-pricing', 'willingness-to-pay', 'competitive-pricing'],
    tags: ['pricing', 'behavioral', 'psychology', 'cro'],
  },
  {
    id: 'decoy-pricing',
    term: 'Decoy Pricing',
    trackId: 'product-pricing',
    difficulty: 'core',
    dir: 'context',
    origin: 'expanded',
    plainSummary:
      'Adding a deliberately less-attractive option ("asymmetrically dominated decoy") to make a higher-value target option look unmistakably better.',
    explanation:
      'Popularized by Dan Ariely’s classic Economist subscription experiment (print-only at $125 vs print+web at $125, making print+web crush print-only while outshining $59 web-only), decoy pricing exploits human preference for easy pairwise comparisons. Buyers gravitate to the target tier once the decoy provides an obvious win.',
    whyItMatters:
      'Small structural adjustments to option menus can shift buyer choice toward higher-margin bundles or annual commitments without discounting the target SKU.',
    example: {
      scenario:
        'A movie concession sells Small popcorn for $4 and Large for $7. Adding a Medium "decoy" at $6.50 makes the Large feel like only $0.50 more for much more popcorn.',
      result:
        'Few buyers pick Medium, yet Large share climbs sharply compared to a two-option menu.',
    },
    commonMistake:
      'Designing a manipulative or confusing decoy that sparks buyer resentment or decision paralysis once customers inspect the math.',
    ripples: [
      {
        statement: 'Clear dominated option → higher target-tier selection share',
        explanation:
          'Buyers shift from comparing absolute dollars to comparing relative value against the nearby decoy.',
        type: 'directional',
      },
      {
        statement: 'Verify real profit lift, not just mix shift',
        explanation:
          'Measure blended gross profit per visitor across a live test to confirm the decoy boosts total contribution.',
        type: 'context',
      },
    ],
    relatedIds: ['price-anchoring', 'tiered-pricing', 'value-based-pricing'],
    tags: ['pricing', 'behavioral', 'packaging', 'psychology'],
  },
  {
    id: 'tiered-pricing',
    term: 'Tiered Pricing',
    trackId: 'product-pricing',
    difficulty: 'foundation',
    dir: 'context',
    origin: 'expanded',
    plainSummary:
      'Offering multiple distinct packages (e.g., Starter, Growth, Enterprise) at ascending prices tailored to different buyer needs and budgets.',
    explanation:
      'Good-Better-Best tiering pairs features, usage allowances, support SLAs, and compliance controls with distinct buyer personas. It lets smaller buyers start affordably while capturing higher WTP from complex teams—creating a natural internal expansion ladder as customers grow.',
    whyItMatters:
      'A single flat price forces an impossible tradeoff: price low and under-monetize large accounts, or price high and shut out small teams. Tiers capture both sides simultaneously.',
    example: {
      scenario:
        'An email platform offers Starter ($29/mo, 1 user), Growth ($99/mo, automation + A/B testing), and Enterprise (custom, SSO + dedicated IP + SLA).',
      result:
        'Startups onboard cleanly on Starter, graduate to Growth as revenue scales, and power Expansion MRR without new-logo spend.',
    },
    commonMistake:
      'Showing 6+ cluttered tiers or gating arbitrary minor features instead of aligning tier jumps to genuine milestones in customer size or maturity.',
    ripples: [
      {
        statement: 'Clear upgrade fences → higher Expansion Revenue and NRR',
        explanation:
          'Customers naturally cross tier thresholds (seats, automation, compliance) as their own usage matures.',
        type: 'directional',
      },
      {
        statement: 'Too many tiers increase choice overload',
        explanation:
          'Three clearly named tiers plus a custom Enterprise anchor usually keep evaluation friction low.',
        type: 'context',
      },
    ],
    relatedIds: ['price-anchoring', 'decoy-pricing', 'usage-based-pricing', 'expansion-revenue'],
    tags: ['pricing', 'packaging', 'saas', 'monetization'],
  },
  {
    id: 'freemium',
    term: 'Freemium',
    trackId: 'product-pricing',
    difficulty: 'foundation',
    dir: 'context',
    origin: 'expanded',
    plainSummary:
      'A monetization model providing a permanently free core product to drive broad adoption while charging for advanced features, scale, or team governance.',
    explanation:
      'Freemium differs from a free trial: users never hit an abrupt clock expiration on the basic tier. It works best when marginal serving cost per free user is near zero, the product has built-in viral or sharing loops, and a predictable slice of free users eventually hit natural collaboration or capacity walls.',
    whyItMatters:
      'Free plans compress top-of-funnel CAC and seed bottom-up PQL pipelines inside large companies—making freemium a powerful distribution engine when paired with disciplined upgrade fences.',
    example: {
      scenario:
        'A cloud whiteboard tool gives unlimited free viewers and 3 editable boards. Once a product team collaborates on 4+ active projects with external contractors, they upgrade to a paid Team plan for unlimited boards and permissions.',
      result:
        'Even a 3%–5% free-to-paid conversion rate across huge organic reach generates durable enterprise pipeline via PQLs.',
    },
    commonMistake:
      'Giving away so much in the free tier that power users never need to pay—or supporting high human-service costs for free users who will never upgrade.',
    ripples: [
      {
        statement: 'Generous free tier → higher PQL volume, potentially lower free-to-paid %',
        explanation:
          'Watch paid revenue per total active user and hosting cost—not just raw free sign-up counts.',
        type: 'directional',
      },
      {
        statement: 'Marginal serving cost dictates viability',
        explanation:
          'AI products with heavy per-query inference costs often cap free usage tightly rather than offering unlimited freemium.',
        type: 'context',
      },
    ],
    relatedIds: ['pql-product-qualified-lead', 'tiered-pricing', 'usage-based-pricing', 'gtm-strategy'],
    tags: ['pricing', 'plg', 'saas', 'acquisition'],
  },
  {
    id: 'usage-based-pricing',
    term: 'Usage-Based Pricing',
    trackId: 'product-pricing',
    difficulty: 'core',
    dir: 'context',
    origin: 'expanded',
    plainSummary:
      'Charging customers proportionally to how much they consume—such as API calls, GB stored, messages sent, or transactions processed.',
    explanation:
      'Also called consumption-based or pay-as-you-go pricing, usage-based pricing aligns vendor revenue directly with realized customer activity rather than static seat counts. Many modern SaaS vendors use a hybrid model: a predictable base platform fee plus metered usage overages or committed annual credits.',
    whyItMatters:
      'It removes upfront commitment friction for small starters while scaling revenue automatically inside fast-growing customers—often driving top-tier NRR without constant manual seat-renewal negotiations.',
    example: {
      scenario:
        'A transactional-email API charges $0.001 per email above 10,000 free monthly sends. An e-commerce brand sending 200,000 emails in Q1 scales to 800,000 emails during Q4 holiday peaks.',
      calculation: 'Billable Q4 volume = (800,000 − 10,000) × $0.001 = $790/mo vs $190/mo in Q1',
      result:
        'Revenue expands organically with the customer’s own success, with zero seat friction.',
      check: { fn: 'diff', inputs: { a: 800000, b: 10000 }, expected: 790000 },
    },
    commonMistake:
      'Picking an unpredictable or punitive value metric that scares buyers from using the product ("every click costs extra"), creating bill shock and sudden churn.',
    ripples: [
      {
        statement: 'Growing customer consumption → automatic Expansion Revenue and higher NRR',
        explanation:
          'Revenue scales with usage even without selling new contracts, though seasonal dips can create contraction volatility.',
        type: 'directional',
      },
      {
        statement: 'Forecasting accuracy is harder than fixed annual subscriptions',
        explanation:
          'Finance teams often pair metered pricing with annual commit tiers to stabilize predictable revenue.',
        type: 'context',
      },
    ],
    relatedIds: ['tiered-pricing', 'freemium', 'nrr-net-revenue-retention', 'expansion-revenue'],
    tags: ['pricing', 'saas', 'monetization', 'consumption'],
  },
  {
    id: 'price-skimming-vs-penetration',
    term: 'Price Skimming vs Penetration Pricing',
    trackId: 'product-pricing',
    difficulty: 'core',
    dir: 'context',
    origin: 'expanded',
    plainSummary:
      'Two opposite launch-pricing strategies: skimming starts high to monetize early adopters, while penetration starts low to grab market share quickly.',
    explanation:
      'Price skimming launches at a premium to recoup R&D from price-insensitive innovators and signals scarcity, then lowers prices gradually as competitors arrive. Penetration pricing launches aggressively low to maximize rapid adoption, achieve scale economies or network effects, and lock in switching costs before raising prices later.',
    whyItMatters:
      'Choosing the wrong launch strategy breaks unit economics: skimming a commoditized product yields zero trials, while penetration pricing a low-margin product with weak retention simply subsidizes unprofitable churn.',
    example: {
      scenario:
        'A flagship consumer-tech headset launches at $999 (skimming) to harvest enthusiasts and protect R&D payback, while a new cloud backup app launches at $1.99/mo (penetration) to migrate millions of users quickly before incumbents react.',
      result:
        'Each strategy fits its competitive moat, marginal cost structure, and switching-cost dynamics.',
    },
    commonMistake:
      'Using penetration pricing without a credible path to raise prices or monetize add-ons—anchoring the entire market permanently to a money-losing price.',
    ripples: [
      {
        statement: 'Skimming maximizes early unit margin; penetration maximizes early adoption velocity',
        explanation:
          'Skimming works when patents, brand prestige, or novelty restrict substitutes; penetration works when network effects or scale dominate.',
        type: 'directional',
      },
      {
        statement: 'Steep post-launch price drops can anger early buyers',
        explanation:
          'When skimming, pace reductions carefully or differentiate newer SKUs so Innovators feel respected rather than punished.',
        type: 'context',
      },
    ],
    relatedIds: ['product-adoption-curve', 'price-anchoring', 'switching-cost', 'gtm-strategy'],
    tags: ['pricing', 'launch', 'strategy', 'market-entry'],
  },

  // ──────────────────────────────────────────────────────────────────────────
  // TRACK 11: b2b-demand (21 terms)
  // ──────────────────────────────────────────────────────────────────────────
  {
    id: 'demand-gen-vs-lead-gen',
    term: 'Demand Generation vs Lead Generation',
    trackId: 'b2b-demand',
    difficulty: 'foundation',
    dir: 'context',
    origin: 'expanded',
    plainSummary:
      'Demand generation builds awareness and buying intent before prospects are ready to talk; lead generation captures contact details from people willing to raise a hand.',
    explanation:
      'Most B2B buyers are out-of-market at any given moment. Demand gen educates the full ICP through ungated content, research, events, and category storytelling so buyers trust your brand when need strikes; lead gen converts existing in-market intent via demo requests, free trials, or gated assets.',
    whyItMatters:
      'Running only lead gen fights fiercely over the tiny slice of active shoppers while driving up cost per opportunity. Balancing both fills today’s pipeline while creating tomorrow’s organic high-intent demo requests.',
    example: {
      scenario:
        'A cybersecurity SaaS gates a generic checklist on LinkedIn and gets 400 cheap leads—only 2 book real demos (0.5%). It shifts 60% of budget to ungated breach-analysis videos and reserves lead-capture forms solely for "Book a live risk review."',
      result:
        'Total raw lead count drops, but qualified pipeline and win rate climb because inbound hand-raisers arrive pre-sold.',
    },
    commonMistake:
      'Treating gated-PDF downloads as true buying intent and pressuring SDRs to cold-call every reader as if they requested a sales quote.',
    ripples: [
      {
        statement: 'Over-indexing on gated lead gen → inflated MQL volume, depressed SQL conversion',
        explanation:
          'Optimizing strictly for low CPL floods reps with students and freebie-seekers instead of in-market buyers.',
        type: 'directional',
      },
      {
        statement: 'Demand gen effects lag paid capture campaigns',
        explanation:
          'Track branded search, self-reported attribution ("how did you hear about us?"), and inbound SQL velocity alongside immediate form fills.',
        type: 'context',
      },
    ],
    relatedIds: ['mql-marketing-qualified-lead', 'sql-sales-qualified-lead', 'abm-account-based-marketing', 'buying-committee'],
    tags: ['b2b', 'demand-gen', 'strategy', 'funnel'],
  },
  {
    id: 'mql-marketing-qualified-lead',
    term: 'MQL (Marketing Qualified Lead)',
    acronym: 'MQL',
    trackId: 'b2b-demand',
    difficulty: 'foundation',
    dir: 'higher',
    origin: 'expanded',
    plainSummary:
      'A prospect who meets agreed ICP fit and engagement thresholds signaling they are worth sales follow-up or deeper qualification.',
    explanation:
      'MQLs bridge marketing programs and sales outreach. High-integrity definitions combine explicit fit (company size, industry, role seniority) with meaningful behavioral intent (pricing page visit, demo request, product signup) rather than counting a single newsletter open or eBook download.',
    whyItMatters:
      'A clean MQL bar protects sales capacity from low-intent clutter while giving marketing an operational milestone to pace pipeline contributions—provided quality is tracked downstream to SQL and closed revenue.',
    example: {
      scenario:
        'A payroll startup scores inbound forms: a VP of HR at a 150-person company requesting a demo triggers an MQL immediately, while a 2-person agency downloading a template stays in email nurture.',
      result:
        'Marketing logs fewer headline MQLs, yet MQL-to-SQL conversion rises from 14% to 38%.',
    },
    commonMistake:
      'Compensating marketing purely on raw MQL volume, which incentivizes cheap gated campaigns full of non-buyers that sales promptly ignores.',
    ripples: [
      {
        statement: 'Looser MQL definition → higher MQL count, lower MQL→SAL and Win Rate',
        explanation:
          'Quantity without fit drains SDR hours and erodes trust in Marketing-Sales SLAs.',
        type: 'directional',
      },
      {
        statement: 'Pair MQL tracking with downstream pipeline & revenue',
        explanation:
          'Always measure MQLs alongside MQL-to-SQL rate and Pipeline Velocity so quality stays visible.',
        type: 'context',
      },
    ],
    whenUp: 'Healthy only when MQL-to-SQL acceptance and win rates hold steady or improve.',
    whenDown: 'Signals softer inbound demand, tighter scoring rules, or campaign shift away from gated offers toward direct-to-demo intent.',
    relatedIds: ['sql-sales-qualified-lead', 'sal-sales-accepted-lead', 'lead-scoring', 'sla-marketing-sales-alignment'],
    tags: ['b2b', 'funnel', 'leads', 'metrics'],
  },
  {
    id: 'sql-sales-qualified-lead',
    term: 'SQL (Sales Qualified Lead)',
    acronym: 'SQL',
    trackId: 'b2b-demand',
    difficulty: 'foundation',
    dir: 'higher',
    origin: 'expanded',
    plainSummary:
      'A prospect vetted directly by a sales rep (SDR or AE) as having confirmed need, fit, and realistic buying intent worthy of active sales pursuit.',
    explanation:
      'Unlike an MQL—which relies on automated form data and digital signals—an SQL passes a human qualification conversation using a framework like BANT (Budget, Authority, Need, Timeline), MEDDIC, or SPICED. Once verified, an SQL typically converts into a formal Sales Pipeline Opportunity.',
    whyItMatters:
      'SQLs separate real commercial conversations from marketing noise, making SQL volume and conversion rate the most honest near-term gauge of marketing and SDR partnership health.',
    example: {
      scenario:
        'An SDR calls 50 MQLs, reaches 22, and confirms 9 have an active problem, relevant headcount, executive sponsor, and Q2 evaluation timeline.',
      calculation: 'MQL-to-SQL conversion = (9 ÷ 50) × 100 = 18.0%',
      result: '9 SQLs enter active AE discovery; the rest return to targeted nurture or disqualification.',
      check: { fn: 'ratioPct', inputs: { part: 9, whole: 50 }, expected: 18 },
    },
    commonMistake:
      'Letting AEs skip qualification standards just to hit activity quotas, inflating pipeline with dead "hope" deals that drag down Win Rate.',
    ripples: [
      {
        statement: 'More verified SQLs → larger qualified Open Pipeline and Pipeline Velocity',
        explanation:
          'Assuming ACV and Win Rate stay steady, SQL volume scales expected bookings directly.',
        type: 'math',
      },
      {
        statement: 'SQL criteria must be co-authored by Sales and Marketing',
        explanation:
          'Disagreements over what counts as qualified silently break attribution and forecasting.',
        type: 'context',
      },
    ],
    whenUp: 'Positive indicator of healthy demand quality and strong SDR execution when SQL→Close rate holds.',
    whenDown: 'Points to top-of-funnel drift, poor MQL fit, slow speed-to-lead, or weaker discovery execution.',
    relatedIds: ['mql-marketing-qualified-lead', 'sal-sales-accepted-lead', 'sales-pipeline-opportunity', 'sdr-ae-handoff'],
    tags: ['b2b', 'sales', 'qualification', 'pipeline'],
  },
  {
    id: 'pql-product-qualified-lead',
    term: 'PQL (Product Qualified Lead)',
    acronym: 'PQL',
    trackId: 'b2b-demand',
    difficulty: 'core',
    dir: 'higher',
    origin: 'expanded',
    plainSummary:
      'A free-tier or trial user whose in-product behavior demonstrates real realized value and signals strong readiness to upgrade or buy.',
    explanation:
      'Used heavily in product-led growth (PLG), PQLs replace guesswork form-scoring with actual product usage—for example, inviting 3+ teammates, integrating production data, hitting 80% of a free-tier limit, or visiting the enterprise SSO settings page. Sometimes combined with firmographic fit (Product-Qualified Account, PQA).',
    whyItMatters:
      'Because PQLs have already experienced the product’s "aha moment," sales outreach shifts from cold pitching to helpful expansion consulting—typically yielding faster cycles and higher win rates than cold MQLs.',
    example: {
      scenario:
        'A project-tracking SaaS defines a PQL as any workspace at a 50+ employee company that creates 5 projects and invites 4 teammates within 14 days. 24 of 100 team PQLs convert to paid (24%) vs 6 of 100 non-PQL sign-ups (6%).',
      calculation: '24 ÷ 100 × 100 = 24.0% (4.0× higher than non-PQL 6%)',
      result:
        'Account executives ignore passive solo accounts and focus outreach strictly on active team PQLs.',
      check: { fn: 'ratioPct', inputs: { part: 24, whole: 100 }, expected: 24 },
    },
    commonMistake:
      'Flagging surface actions (like logging in twice) as PQLs instead of correlating historical usage milestones strictly with real paid conversion lift.',
    ripples: [
      {
        statement: 'Stronger Freemium activation → higher PQL volume',
        explanation:
          'Improving onboarding to get users to the "aha moment" multiplies qualified sales pipeline without extra ad spend.',
        type: 'directional',
      },
      {
        statement: 'Requires accurate product telemetry synced to CRM',
        explanation:
          'If sales cannot see which features triggered the PQL, outreach sounds creepy or generic instead of helpful.',
        type: 'context',
      },
    ],
    whenUp: 'Shows product activation and organic team adoption are feeding high-converting revenue opportunities.',
    whenDown: 'Signals onboarding friction, lower sign-up quality, or an outdated usage threshold.',
    relatedIds: ['freemium', 'mql-marketing-qualified-lead', 'gtm-strategy', 'lead-scoring'],
    tags: ['b2b', 'plg', 'saas', 'qualification'],
  },
  {
    id: 'sal-sales-accepted-lead',
    term: 'SAL (Sales Accepted Lead)',
    acronym: 'SAL',
    trackId: 'b2b-demand',
    difficulty: 'core',
    dir: 'higher',
    origin: 'expanded',
    plainSummary:
      'An MQL that sales has formally reviewed, accepted for outreach, and committed to follow up with inside the agreed SLA window.',
    explanation:
      'SAL sits cleanly between MQL and SQL. It acts as an explicit accountability handshake: marketing cannot count junk leads toward sales goals until accepted, and sales cannot silently ignore routed leads without documenting a rejection reason (wrong role, duplicate, bad timing, spam).',
    whyItMatters:
      'Tracking MQL → SAL acceptance rate pinpoints whether funnel leakage comes from marketing lead quality or sales follow-up speed and discipline.',
    example: {
      scenario:
        'Marketing routes 100 MQLs in May. Sales reviews all 100 within 24 hours, accepts 76 as SALs for active sequence outreach, and returns 24 with structured rejection codes.',
      calculation: 'MQL-to-SAL acceptance rate = (76 ÷ 100) × 100 = 76.0%',
      result: 'Both teams immediately see why 24% were rejected and tune ad/form filters next week.',
      check: { fn: 'ratioPct', inputs: { part: 76, whole: 100 }, expected: 76 },
    },
    commonMistake:
      'Omitting mandatory rejection reason codes—without feedback on *why* a lead failed acceptance, marketing keeps buying the same wasted audience.',
    ripples: [
      {
        statement: 'Faster SLA response → higher SAL→SQL conversion',
        explanation:
          'Accepted leads contacted within minutes convert far better than leads left sitting untouched for days.',
        type: 'directional',
      },
      {
        statement: 'Clean SAL stage reduces finger-pointing at quarter-end',
        explanation:
          'Clear ownership timestamps expose bottlenecks objectively across marketing, SDRs, and AEs.',
        type: 'context',
      },
    ],
    whenUp: 'Indicates stronger alignment between marketing targeting and sales ICP standards.',
    whenDown: 'Signals either degrading lead quality or sales cherry-picking only ultra-easy demo requests.',
    relatedIds: ['mql-marketing-qualified-lead', 'sql-sales-qualified-lead', 'sla-marketing-sales-alignment', 'sdr-ae-handoff'],
    tags: ['b2b', 'revops', 'sla', 'funnel'],
  },
  {
    id: 'sales-pipeline-opportunity',
    term: 'Sales Pipeline / Opportunity',
    trackId: 'b2b-demand',
    difficulty: 'foundation',
    dir: 'higher',
    origin: 'expanded',
    plainSummary:
      'The structured set of active, qualified deals ("opportunities") tracked across defined sales stages from discovery through closed-won or closed-lost.',
    explanation:
      'Each opportunity represents a potential revenue contract carrying a dollar value (ACV/TCV), target close date, owner, stage probability, and next verified buyer step. Stage exits should be tied to buyer-verifiable milestones (e.g., mutual evaluation plan signed, security review started) rather than seller gut feel.',
    whyItMatters:
      'The pipeline is the B2B revenue forecast engine. Clean stage hygiene reveals future bookings gaps months before quarterly miss alarms go off.',
    example: {
      scenario:
        'An AE holds 12 active opportunities totaling $240,000 across Discovery ($90k), Technical Eval ($100k), and Procurement ($50k).',
      result:
        'Leadership inspects stage conversion rates and aging—catching two stalled $40k Discovery deals that have lacked a next meeting for 45 days.',
    },
    commonMistake:
      'Allowing "zombie opportunities" with pushed-back close dates to linger indefinitely in open pipeline, artificially inflating coverage ratios and misleading forecasts.',
    ripples: [
      {
        statement: 'Qualified opportunity count feeds Pipeline Coverage and Pipeline Velocity',
        explanation:
          'Adding real opportunities boosts expected revenue directly only if deal quality and win rate do not collapse.',
        type: 'math',
      },
      {
        statement: 'Stage-exit criteria dictate forecast reliability',
        explanation:
          'Without strict exit gates, "60% probability" means completely different things to different reps.',
        type: 'context',
      },
    ],
    whenUp: 'Expands revenue capacity when qualified by strict stage-exit criteria and healthy aging.',
    whenDown: 'Warns of an upcoming bookings shortfall one full sales cycle ahead.',
    relatedIds: ['pipeline-coverage-ratio', 'pipeline-velocity', 'sql-sales-qualified-lead', 'win-rate'],
    tags: ['b2b', 'sales', 'pipeline', 'forecasting'],
  },
  {
    id: 'pipeline-coverage-ratio',
    term: 'Pipeline Coverage Ratio',
    trackId: 'b2b-demand',
    difficulty: 'core',
    dir: 'higher',
    origin: 'expanded',
    plainSummary:
      'The multiple comparing open qualified pipeline scheduled to close in a period against the revenue quota for that same period.',
    explanation:
      'Calculated as Open Qualified Pipeline ÷ Quota Target, coverage answers whether you have enough active shots on goal to hit plan. Rather than blindly chasing the cliché "3× coverage," required coverage scales inversely with Win Rate—roughly 1 ÷ Win Rate (adjusted upward for deal slippage into future quarters).',
    whyItMatters:
      'Entering a quarter with inadequate coverage leaves sales teams mathematically unable to hit quota without miraculous win-rate spikes or heavy discounting to pull future deals forward.',
    example: {
      scenario:
        'A regional team carries a $500,000 quarterly quota and starts Q3 with $2,000,000 in open qualified pipeline scheduled to close in Q3 (historical win rate: 25%).',
      calculation: '$2,000,000 ÷ $500,000 = 4.0× coverage',
      result: 'At a 25% win rate, 4.0× matches exact expected attainment ($2M × 25% = $500k) before slippage buffer.',
      check: { fn: 'pipelineCoverage', inputs: { openPipeline: 2000000, quota: 500000 }, expected: 4 },
    },
    commonMistake:
      'Quoting the generic "3× rule" when historical win rate is 15% (which actually needs ~6.7× coverage) or including unqualified zombie deals to hit the ratio.',
    ripples: [
      {
        statement: 'Higher Win Rate → lower required coverage multiple',
        explanation:
          'Doubling win rate cuts the open pipeline needed to deliver the same quota in half.',
        type: 'math',
      },
      {
        statement: 'Coverage ratio ignores deal timing and slippage',
        explanation:
          'Always segment coverage by stage age and expected close date, plus add a buffer for deals slipping into next quarter.',
        type: 'context',
      },
    ],
    formula: 'Pipeline Coverage Ratio = Open Qualified Pipeline ÷ Quota Target',
    formulaVars: [
      { symbol: 'Open Pipeline', meaning: 'Total value of active, qualified deals slated to close in period', termId: 'sales-pipeline-opportunity' },
      { symbol: 'Quota Target', meaning: 'New bookings revenue target for that same period' },
    ],
    whenUp: 'Improves odds of hitting quota—provided pipeline quality and close dates remain genuine.',
    whenDown: 'Signals urgent demand-gen shortfall or premature pipeline qualification fallout.',
    relatedIds: ['sales-pipeline-opportunity', 'pipeline-velocity', 'win-rate'],
    tags: ['b2b', 'pipeline', 'forecasting', 'revops'],
  },
  {
    id: 'pipeline-velocity',
    term: 'Pipeline Velocity',
    trackId: 'b2b-demand',
    difficulty: 'core',
    dir: 'higher',
    origin: 'expanded',
    calcId: 'pipelineVelocity',
    plainSummary:
      'The speed at which qualified pipeline converts into revenue, expressed as expected revenue generated per day.',
    explanation:
      'Pipeline Velocity unifies the four core levers of B2B revenue growth into one equation: (Qualified Opportunities × Average ACV × Win Rate) ÷ Sales Cycle Length in Days. Because the three numerator drivers multiply together, modest simultaneous improvements across all four compound powerfully.',
    whyItMatters:
      'Instead of arguing whether marketing should add leads or sales should close faster, velocity exposes exactly which single lever delivers the biggest incremental revenue per day.',
    example: {
      scenario:
        'A B2B team tracks 40 active qualified opportunities, $10,000 average ACV, 25% win rate, and a 50-day sales cycle.',
      calculation: '(40 × $10,000 × 0.25) ÷ 50 days = $2,000 / day',
      result: 'Velocity equals $2,000 per day (~$60,000 expected bookings per 30-day month).',
      check: {
        fn: 'pipelineVelocity',
        inputs: { opps: 40, acv: 10000, winRatePct: 25, cycleDays: 50 },
        expected: 2000,
      },
    },
    commonMistake:
      'Blending SMB ($3k ACV, 15-day cycle) and Enterprise ($100k ACV, 180-day cycle) into one company-wide average, producing a misleading velocity figure.',
    ripples: [
      {
        statement: 'Any +10% lift in Opps, ACV, or Win Rate raises Velocity +10%',
        explanation:
          'Numerator variables scale velocity linearly—holding the other three inputs constant.',
        type: 'math',
      },
      {
        statement: 'Shorter Sales Cycle Length boosts Velocity disproportionately',
        explanation:
          'Cutting cycle days in half doubles expected revenue generated per day from the same deal flow.',
        type: 'math',
      },
    ],
    formula: 'Pipeline Velocity = (Opportunities × ACV × Win Rate) ÷ Sales Cycle Days',
    formulaVars: [
      { symbol: 'Opportunities', meaning: 'Count of qualified open deals', termId: 'sales-pipeline-opportunity' },
      { symbol: 'ACV', meaning: 'Average Annual Contract Value per won deal', termId: 'acv-annual-contract-value' },
      { symbol: 'Win Rate', meaning: 'Fraction of qualified deals that close-won', termId: 'win-rate' },
      { symbol: 'Sales Cycle Days', meaning: 'Average days from qualified opp to close', termId: 'sales-cycle-length' },
    ],
    whenUp: 'Indicates accelerating bookings efficiency—more revenue produced faster from active pipeline.',
    whenDown: 'Signals slowing deals, shrinking deal sizes, weakening win rates, or thinning opportunity creation.',
    relatedIds: ['sales-pipeline-opportunity', 'acv-annual-contract-value', 'win-rate', 'sales-cycle-length'],
    tags: ['b2b', 'pipeline', 'velocity', 'revops'],
  },
  {
    id: 'win-rate',
    term: 'Win Rate',
    trackId: 'b2b-demand',
    difficulty: 'foundation',
    dir: 'higher',
    origin: 'expanded',
    plainSummary:
      'The percentage of qualified sales opportunities that convert into closed-won customers.',
    explanation:
      'Win rate equals Closed-Won Deals ÷ Total Closed Deals (Closed-Won + Closed-Lost, excluding still-open deals) over a cohort period. It is far more diagnostic when segmented by source (inbound vs outbound), competitor present, deal size, and sales rep than read as a single headline average.',
    whyItMatters:
      'Win rate is one of the highest-leverage SaaS metrics: moving from 20% to 25% produces 25% more closed revenue from the exact same ad spend, SDR hours, and marketing pipeline.',
    example: {
      scenario:
        'In Q4, a sales team closes 18 deals as Won and 57 as Lost (75 total resolved qualified opportunities).',
      calculation: '18 ÷ 75 × 100 = 24.0%',
      result: 'Quarterly opportunity win rate is 24.0% (and should be checked separately for SMB vs Enterprise).',
      check: { fn: 'ratioPct', inputs: { part: 18, whole: 75 }, expected: 24 },
    },
    commonMistake:
      'Excluding "no decision" / stalled deals from the denominator, which artificially inflates win rate and masks weak urgency framing.',
    ripples: [
      {
        statement: 'Higher Win Rate → linearly higher Pipeline Velocity and lower required Coverage Ratio',
        explanation:
          'Every percentage point gained multiplies bookings efficiency across existing opportunities.',
        type: 'math',
      },
      {
        statement: 'Win Rate trades off against aggressive qualification',
        explanation:
          'Ultra-strict gating can raise win rate while leaving valuable winnable deals untouched.',
        type: 'context',
      },
    ],
    formula: 'Win Rate (%) = (Closed-Won Deals ÷ Total Resolved Deals) × 100',
    formulaVars: [
      { symbol: 'Closed-Won', meaning: 'Qualified opportunities converted into paying customers' },
      { symbol: 'Total Resolved', meaning: 'Closed-Won plus Closed-Lost (including no-decision) deals' },
    ],
    whenUp: 'Shows stronger product-market fit, tighter qualification, sharper messaging, or better competitive execution.',
    whenDown: 'Signals fiercer competition, poor lead fit, price misalignment, or weak discovery/demo execution.',
    relatedIds: ['pipeline-velocity', 'pipeline-coverage-ratio', 'win-loss-analysis', 'competitive-battlecard'],
    tags: ['b2b', 'sales', 'conversion', 'metrics'],
  },
  {
    id: 'sales-cycle-length',
    term: 'Sales Cycle Length',
    trackId: 'b2b-demand',
    difficulty: 'foundation',
    dir: 'lower',
    origin: 'expanded',
    plainSummary:
      'The average or median number of days from initial qualified opportunity creation until a contract is signed (closed-won).',
    explanation:
      'Always examine both median and mean cycle length because one slow 300-day enterprise outlier can badly skew a team average. Cycles naturally lengthen with deal size, buying-committee headcount, IT/security reviews, and legal procurement friction.',
    whyItMatters:
      'Long cycles tie up cash flow, delay CAC payback, increase deal-fatigue drop-off, and directly depress daily Pipeline Velocity.',
    example: {
      scenario:
        'A mid-market SaaS shrinks its median cycle from 60 days to 45 days by introducing pre-built SOC 2 security packets and transparent order forms at stage 2.',
      calculation: 'Relative cycle reduction = (60 − 45) ÷ 60 × 100 = 25.0%',
      result: 'A 25% shorter cycle boosts Pipeline Velocity by 33.3% (1 ÷ 0.75) holding other levers constant.',
      check: { fn: 'ratioPct', inputs: { part: 15, whole: 60 }, expected: 25 },
    },
    commonMistake:
      'Comparing average sales cycle across mixed deal sizes or rushing reps to push bad-fit prospects to sign fast (which spikes Year-1 churn).',
    ripples: [
      {
        statement: 'Shorter cycle → higher Pipeline Velocity (denominator effect)',
        explanation:
          'Closing the same deals faster increases realized revenue per unit of time directly.',
        type: 'math',
      },
      {
        statement: 'More Buying Committee stakeholders → longer cycles',
        explanation:
          'Security, Legal, and Procurement reviews add sequential approval delays in enterprise deals.',
        type: 'directional',
      },
    ],
    whenUp: 'Common when moving upmarket toward larger ACVs, or a warning sign of weak urgency and procurement bottlenecks.',
    whenDown: 'Accelerates cash collection and Pipeline Velocity—just confirm win quality and retention do not deteriorate.',
    relatedIds: ['pipeline-velocity', 'buying-committee', 'acv-annual-contract-value'],
    tags: ['b2b', 'sales', 'velocity', 'operations'],
  },
  {
    id: 'acv-annual-contract-value',
    term: 'ACV (Annual Contract Value)',
    acronym: 'ACV',
    trackId: 'b2b-demand',
    difficulty: 'foundation',
    dir: 'higher',
    origin: 'expanded',
    plainSummary:
      'The annualized recurring subscription revenue a customer contract generates over a single 12-month period.',
    explanation:
      'ACV normalizes multi-year or short-term B2B deals onto an annual yardstick (typically excluding one-time setup or consulting fees, though teams must standardize that policy). For example, a 3-year contract worth $90,000 in recurring software fees has a $30,000 ACV.',
    whyItMatters:
      'ACV determines which GTM motion is financially viable: $500 ACV products require self-serve PLG, while $50,000+ ACV supports dedicated field AEs, custom demos, and executive events.',
    example: {
      scenario:
        'An enterprise signs a 3-year SaaS subscription worth $126,000 total recurring license fees ($3,500/month), plus a separate $15,000 one-time onboarding fee.',
      calculation: '$126,000 ÷ 3 years = $3,500 × 12 = $42,000 ACV (excluding one-time onboarding)',
      result: 'Normalized ACV is $42,000 per year.',
      check: { fn: 'arrFromMrr', inputs: { mrr: 3500 }, expected: 42000 },
    },
    commonMistake:
      'Stuffing one-time implementation fees into ACV or confusing ACV with TCV—making recurring revenue look larger than it actually is.',
    ripples: [
      {
        statement: 'Higher ACV → proportionally higher Pipeline Velocity',
        explanation:
          'Every extra dollar of annualized contract size scales expected daily bookings linearly when opp volume and win rate hold.',
        type: 'math',
      },
      {
        statement: 'Moving upmarket (higher ACV) usually lengthens Sales Cycle Length',
        explanation:
          'Bigger checks trigger extra procurement scrutiny and larger Buying Committees.',
        type: 'directional',
      },
    ],
    whenUp: 'Unlocks larger acquisition budgets, healthier sales rep economics, and faster revenue scaling.',
    whenDown: 'Signals discounting pressure, down-market drift, or smaller initial landing footprints.',
    relatedIds: ['tcv-total-contract-value', 'pipeline-velocity', 'sales-cycle-length', 'tiered-pricing'],
    tags: ['b2b', 'saas', 'revenue', 'metrics'],
  },
  {
    id: 'tcv-total-contract-value',
    term: 'TCV (Total Contract Value)',
    acronym: 'TCV',
    trackId: 'b2b-demand',
    difficulty: 'core',
    dir: 'higher',
    origin: 'expanded',
    plainSummary:
      'The total dollar value of a customer contract over its entire committed term, including recurring fees and any one-time services.',
    explanation:
      'Whereas ACV normalizes recurring fees to one year, TCV sums everything committed across the full contract duration—for instance, a 2-year recurring subscription plus onboarding fees and mandatory support packages. Comparing TCV vs ACV clarifies how much multi-year certainty a deal locks in.',
    whyItMatters:
      'Multi-year TCV improves cash predictability (especially with upfront billing), lowers near-term renewal exposure, and matters deeply for finance and enterprise bookings tracking.',
    example: {
      scenario:
        'A customer signs a 3-year deal at $24,000/year recurring license plus $8,000 one-time implementation services.',
      calculation: 'TCV = ($24,000 × 3) + $8,000 = $80,000',
      result: 'ACV is $24,000, while TCV is $80,000 (reflecting committed multi-year + services revenue).',
      check: { fn: 'diff', inputs: { a: 80000, b: 8000 }, expected: 72000 },
    },
    commonMistake:
      'Treating TCV as annual run-rate revenue (ARR) or paying full multi-year sales commissions upfront without verifying annual payment collection or clawback terms.',
    ripples: [
      {
        statement: 'Multi-year commitments raise TCV even at flat ACV',
        explanation:
          'Locking a 3-year term triples recurring TCV while improving predictable revenue duration.',
        type: 'math',
      },
      {
        statement: 'One-time services inflate TCV without compounding',
        explanation:
          'Investors value recurring license ACV/ARR much higher than low-margin setup revenue.',
        type: 'context',
      },
    ],
    formula: 'TCV = (ACV × Contract Years) + One-Time Fees',
    formulaVars: [
      { symbol: 'ACV', meaning: 'Recurring revenue per 12-month period', termId: 'acv-annual-contract-value' },
      { symbol: 'Contract Years', meaning: 'Committed duration of the agreement in years' },
      { symbol: 'One-Time Fees', meaning: 'Setup, migration, training, or onboarding charges' },
    ],
    whenUp: 'Strengthens committed revenue backlog and reduces annual renewal churn risk.',
    whenDown: 'Reflects shorter contract terms (often annual/monthly) or smaller overall deal commitments.',
    relatedIds: ['acv-annual-contract-value', 'pipeline-velocity', 'sales-pipeline-opportunity'],
    tags: ['b2b', 'saas', 'contracts', 'finance'],
  },
  {
    id: 'nrr-net-revenue-retention',
    term: 'NRR (Net Revenue Retention)',
    acronym: 'NRR',
    trackId: 'b2b-demand',
    secondaryTrackIds: ['unit-economics'],
    difficulty: 'core',
    dir: 'higher',
    origin: 'expanded',
    calcId: 'nrr',
    plainSummary:
      'The percentage of recurring revenue retained—and expanded—from an existing customer cohort over a period, excluding any new-logo sales.',
    explanation:
      'NRR starts with a fixed cohort’s MRR/ARR, adds expansion (upgrades, extra seats, higher usage), and subtracts contraction (downgrades) and churn (cancellations). Unlike GRR, NRR CAN exceed 100%: anything above 100% means your existing base compounds automatically even if you sign zero new customers.',
    whyItMatters:
      'Elite B2B SaaS businesses frequently report 110%–130%+ NRR, making growth dramatically more capital-efficient because expansion carries much lower CAC than winning brand-new logos.',
    example: {
      scenario:
        'A cohort begins the period with $100,000 MRR. During the period, existing customers add $20,000 in expansion, downgrade by $5,000, and churn $5,000.',
      calculation: '($100,000 + $20,000 − $5,000 − $5,000) ÷ $100,000 × 100 = 110.0%',
      result: 'Cohort NRR is 110.0%—it grew by $10,000 MRR with zero new logos.',
      check: {
        fn: 'nrr',
        inputs: { startMrr: 100000, expansion: 20000, contraction: 5000, churn: 5000 },
        expected: 110,
      },
    },
    commonMistake:
      'Accidentally mixing new-customer MRR into the numerator—or celebrating 110% NRR without checking GRR, since heavy upsells from a few giants can mask dangerous base churn.',
    ripples: [
      {
        statement: 'Higher Expansion Revenue lifts NRR above 100%',
        explanation:
          'Usage tiers, seat growth, and cross-sells can more than offset moderate contraction and churn.',
        type: 'math',
      },
      {
        statement: 'NRR > 100% compounds enterprise valuation and growth durability',
        explanation:
          'Even flat new-logo bookings produce expanding total revenue year after year.',
        type: 'directional',
      },
    ],
    formula: 'NRR (%) = ((Starting MRR + Expansion − Contraction − Churn) ÷ Starting MRR) × 100',
    formulaVars: [
      { symbol: 'Starting MRR', meaning: 'Cohort recurring revenue at the start of the period' },
      { symbol: 'Expansion', meaning: 'Upsell, seat, or usage growth within that same cohort', termId: 'expansion-revenue' },
      { symbol: 'Contraction', meaning: 'Downgrades or reduced usage within that cohort' },
      { symbol: 'Churn', meaning: 'Canceled recurring revenue from that cohort', termId: 'net-new-mrr-revenue-churn' },
    ],
    whenUp: 'Shows sticky, expanding accounts that fuel capital-efficient compounding.',
    whenDown: 'Signals rising churn/downgrades or stalled expansion inside the existing base.',
    relatedIds: ['grr-gross-revenue-retention', 'expansion-revenue', 'net-new-mrr-revenue-churn', 'usage-based-pricing'],
    tags: ['b2b', 'saas', 'retention', 'nrr'],
  },
  {
    id: 'grr-gross-revenue-retention',
    term: 'GRR (Gross Revenue Retention)',
    acronym: 'GRR',
    trackId: 'b2b-demand',
    secondaryTrackIds: ['unit-economics'],
    difficulty: 'core',
    dir: 'higher',
    origin: 'expanded',
    calcId: 'grr',
    plainSummary:
      'The percentage of recurring revenue retained from an existing cohort excluding all expansion—mathematically capped at 100%.',
    explanation:
      'GRR takes starting cohort MRR/ARR, subtracts only contraction and churn, and ignores upsells or cross-sells completely. Because you cannot retain more than what a cohort originally paid without adding expansion, GRR is strictly capped at 100%.',
    whyItMatters:
      'GRR is the cleanest truth-serum for core product stickiness. High NRR paired with weak GRR reveals a "leaky bucket" propped up by expansion deals that eventually run dry.',
    example: {
      scenario:
        'A cohort starts with $100,000 MRR. During the period, it sees $20,000 expansion (ignored by GRR), $4,000 contraction, and $6,000 churn.',
      calculation: '($100,000 − $4,000 − $6,000) ÷ $100,000 × 100 = 90.0%',
      result: 'Cohort GRR is 90.0%—even though expansion pushed NRR to 110.0%.',
      check: {
        fn: 'grr',
        inputs: { startMrr: 100000, contraction: 4000, churn: 6000 },
        expected: 90,
      },
    },
    commonMistake:
      'Reporting a GRR above 100% by accidentally letting expansion, price hikes, or reactivations slip into the formula.',
    ripples: [
      {
        statement: 'Any contraction or churn pulls GRR straight down below 100%',
        explanation:
          'Unlike NRR, expansion cannot rescue or hide a drop in GRR.',
        type: 'math',
      },
      {
        statement: 'Higher Switching Cost and onboarding quality preserve GRR',
        explanation:
          'Customers who embed workflows deeply rarely downgrade or cancel core seats.',
        type: 'directional',
      },
    ],
    formula: 'GRR (%) = ((Starting MRR − Contraction − Churn) ÷ Starting MRR) × 100  (max 100%)',
    formulaVars: [
      { symbol: 'Starting MRR', meaning: 'Cohort recurring revenue at period start' },
      { symbol: 'Contraction', meaning: 'Downgrades or reduced spend inside the cohort' },
      { symbol: 'Churn', meaning: 'Canceled recurring revenue from the cohort', termId: 'net-new-mrr-revenue-churn' },
    ],
    whenUp: 'Confirms durable product-market fit and a rock-solid recurring revenue base.',
    whenDown: 'Reveals foundational retention trouble that upsells cannot indefinitely conceal.',
    relatedIds: ['nrr-net-revenue-retention', 'switching-cost', 'net-new-mrr-revenue-churn'],
    tags: ['b2b', 'saas', 'retention', 'grr'],
  },
  {
    id: 'expansion-revenue',
    term: 'Expansion Revenue',
    trackId: 'b2b-demand',
    secondaryTrackIds: ['unit-economics'],
    difficulty: 'core',
    dir: 'higher',
    origin: 'expanded',
    plainSummary:
      'Additional recurring revenue earned from existing customers via upgrades, added seats, higher usage, or cross-sold modules.',
    explanation:
      'Expansion revenue captures growth inside accounts already paying you—excluding brand-new logos and reactivated churned accounts. In healthy SaaS companies, expansion is driven by deliberate product triggers (tiered packaging, consumption growth) plus dedicated Customer Success or Account Management motions.',
    whyItMatters:
      'Expanding an existing account avoids top-of-funnel ad spend and lengthy procurement cycles, turning mature cohorts into a profit engine that drives NRR above 100%.',
    example: {
      scenario:
        'A customer on a $1,000/mo plan adds 10 more seats (+$400/mo) and enables the analytics add-on (+$300/mo), lifting total recurring spend to $1,700/mo.',
      calculation: '$1,700 − $1,000 = $700 expansion MRR',
      result: '$700/mo counts as expansion revenue ($8,400 annualized) and feeds directly into NRR—never GRR.',
      check: { fn: 'diff', inputs: { a: 1700, b: 1000 }, expected: 700 },
    },
    commonMistake:
      'Counting one-time consulting add-ons or reactivations of previously churned logos as recurring expansion revenue.',
    ripples: [
      {
        statement: 'Higher Expansion Revenue → higher NRR (zero impact on GRR)',
        explanation:
          'Expansion adds directly to the NRR numerator while GRR intentionally excludes it.',
        type: 'math',
      },
      {
        statement: 'Strong Tiered and Usage-Based Pricing automate expansion',
        explanation:
          'Value-aligned upgrade paths grow accounts organically as customer teams succeed.',
        type: 'directional',
      },
    ],
    whenUp: 'Improves capital efficiency, NRR, and customer lifetime value without raising new-logo ad budgets.',
    whenDown: 'Signals customers are stalling at entry tiers, hitting adoption ceilings, or lacking clear upgrade value.',
    relatedIds: ['nrr-net-revenue-retention', 'tiered-pricing', 'usage-based-pricing', 'net-new-mrr-revenue-churn'],
    tags: ['b2b', 'saas', 'expansion', 'revenue'],
  },
  {
    id: 'net-new-mrr-revenue-churn',
    term: 'Net New MRR / Revenue Churn',
    acronym: 'MRR',
    trackId: 'b2b-demand',
    secondaryTrackIds: ['unit-economics'],
    difficulty: 'core',
    dir: 'higher',
    origin: 'expanded',
    plainSummary:
      'Net change in Monthly Recurring Revenue after adding new and expansion MRR and subtracting churned and contracted MRR.',
    explanation:
      'MRR movement decomposes into four streams: New MRR (new logos), Expansion MRR (upgrades), Contraction MRR (downgrades), and Churned MRR (full cancellations). Tracking Revenue Churn (dollars lost) separately from Logo Churn (customers lost) matters because losing one $50k enterprise hurts far more than losing one $100 starter.',
    whyItMatters:
      'Net New MRR tells executives whether growth is actually outpacing the leaky bucket each month—and shows which exact stream stalled when headline growth slows.',
    example: {
      scenario:
        'In March, a SaaS business adds $30,000 New MRR and $15,000 Expansion MRR ($45,000 gross added), while losing $12,000 Churned MRR and $6,000 Contraction MRR ($18,000 gross lost).',
      calculation: 'Net New MRR = $45,000 − $18,000 = $27,000',
      result: 'Net New MRR is +$27,000—meaning 40% of gross added MRR was consumed replacing churn and contraction.',
      check: { fn: 'diff', inputs: { a: 45000, b: 18000 }, expected: 27000 },
    },
    commonMistake:
      'Reporting only gross new bookings or logo churn percentage—hiding high-dollar contraction and churn quietly draining monthly recurring revenue.',
    ripples: [
      {
        statement: 'Rising Churned/Contraction MRR → erodes Net New MRR, NRR, and GRR',
        explanation:
          'Every dollar lost forces extra new-logo acquisition spend just to stay flat.',
        type: 'math',
      },
      {
        statement: 'Dollar churn vs logo churn diverges when segments mix',
        explanation:
          'Small-account logo churn can look scary while revenue churn stays low—or vice versa if whales cancel.',
        type: 'context',
      },
    ],
    formula: 'Net New MRR = (New + Expansion) − (Churned + Contraction)',
    formulaVars: [
      { symbol: 'New', meaning: 'MRR from brand-new paying customers' },
      { symbol: 'Expansion', meaning: 'Added MRR from existing accounts', termId: 'expansion-revenue' },
      { symbol: 'Churned', meaning: 'MRR lost from canceled accounts' },
      { symbol: 'Contraction', meaning: 'MRR lost from downgrades or reduced usage' },
    ],
    whenUp: 'Accelerates top-line recurring scale and strengthens business momentum.',
    whenDown: 'Signals slowing acquisition, weak upsells, or escalating cancellations/downgrades.',
    relatedIds: ['nrr-net-revenue-retention', 'grr-gross-revenue-retention', 'expansion-revenue'],
    tags: ['b2b', 'saas', 'mrr', 'churn'],
  },
  {
    id: 'abm-account-based-marketing',
    term: 'ABM (Account-Based Marketing)',
    acronym: 'ABM',
    trackId: 'b2b-demand',
    difficulty: 'core',
    dir: 'context',
    origin: 'expanded',
    plainSummary:
      'A focused B2B strategy treating specific high-value target accounts as individual "markets of one" with coordinated marketing and sales plays.',
    explanation:
      'ABM flips the traditional wide-net funnel ("fish with spears, not nets"). Marketing and Sales jointly select a named target account list (TAL), map each Buying Committee, and deliver personalized ads, executive events, custom research, and coordinated outbound sequences tailored to that account’s exact business priorities.',
    whyItMatters:
      'In enterprise deals with large ACVs and multi-person buying committees, spraying broad ads wastes budget on tiny non-ICP visitors while failing to engage all stakeholders inside dream accounts.',
    example: {
      scenario:
        'A supply-chain SaaS selects 80 Fortune 1000 retailers, runs LinkedIn thought-leadership ads exclusively to their VP Logistics/CFO/IT roles, mails custom benchmark briefs, and synchronizes AE outreach once engagement spikes.',
      result:
        'Account engagement climbs across 3+ stakeholders per target logo, yielding higher average ACV and win rate than generic inbound campaigns.',
    },
    commonMistake:
      'Calling basic LinkedIn firmographic retargeting "ABM" without true sales co-ownership, account-level measurement, or multi-stakeholder personalization.',
    ripples: [
      {
        statement: 'Coordinated multi-threading → higher ACV and enterprise Win Rate',
        explanation:
          'Engaging Finance, IT, and end users early prevents late-stage surprises inside large accounts.',
        type: 'directional',
      },
      {
        statement: 'Measure account engagement & pipeline, not single-lead MQLs',
        explanation:
          'ABM success shows up in target-account reach, engaged buying committees, opportunity creation, and deal velocity.',
        type: 'context',
      },
    ],
    relatedIds: ['buying-committee', 'demand-gen-vs-lead-gen', 'sales-pipeline-opportunity', 'sla-marketing-sales-alignment'],
    tags: ['b2b', 'abm', 'enterprise', 'demand-gen'],
  },
  {
    id: 'buying-committee',
    term: 'Buying Committee',
    trackId: 'b2b-demand',
    difficulty: 'core',
    dir: 'context',
    origin: 'expanded',
    plainSummary:
      'The group of internal stakeholders—champions, economic buyers, technical reviewers, end users, and blockers—involved in approving a B2B purchase.',
    explanation:
      'Modern B2B software deals are rarely decided by one person. Typical committees combine a Champion (internal advocate), Economic Buyer (budget sign-off, e.g., CFO/VP), End Users (daily operators), Technical/Security Gatekeepers (IT, InfoSec), and Legal/Procurement. Each role evaluates completely different proof.',
    whyItMatters:
      'Single-threaded deals stall or vanish the moment your champion leaves or gets vetoed by IT or Finance during final review.',
    example: {
      scenario:
        'A marketing team loves a new analytics platform, yet Procurement and InfoSec stall the deal for 5 weeks because data-retention policies and SOC 2 evidence were never shared early.',
      result:
        'Proactively equipping the champion with role-specific CFO ROI memos and InfoSec trust packets keeps all committee members moving together.',
    },
    commonMistake:
      'Building decks and landing pages solely for the day-to-day user while ignoring the CFO’s payback question and IT’s security objections.',
    ripples: [
      {
        statement: 'Larger committee → longer Sales Cycle Length unless multi-threaded early',
        explanation:
          'Parallel stakeholder reviews prevent serial approval bottlenecks in the final month of the quarter.',
        type: 'directional',
      },
      {
        statement: 'Messaging Hierarchy must map distinct proof per role',
        explanation:
          'Users want ease and speed; CFOs want payback and consolidation savings; IT wants compliance and low maintenance.',
        type: 'context',
      },
    ],
    relatedIds: ['abm-account-based-marketing', 'messaging-hierarchy', 'sales-cycle-length', 'win-rate'],
    tags: ['b2b', 'enterprise', 'sales', 'stakeholders'],
  },
  {
    id: 'lead-scoring',
    term: 'Lead Scoring',
    trackId: 'b2b-demand',
    difficulty: 'core',
    dir: 'context',
    origin: 'expanded',
    plainSummary:
      'A points-based model ranking prospects by combining explicit ICP fit with implicit behavioral intent so sales prioritizes the hottest leads first.',
    explanation:
      'Healthy lead scoring splits into two axes: Fit Score (static attributes like company size, industry, seniority—A/B/C/D) and Engagement Score (dynamic actions like pricing-page visits, demo requests, webinar attendance). High-intent actions carry heavier weights, while inactivity triggers score decay so stale contacts drop off.',
    whyItMatters:
      'When hundreds of leads arrive weekly, reps calling alphabetically waste prime hours on students and competitors while warm enterprise buyers cool off and book demos with rivals.',
    example: {
      scenario:
        'A SaaS CRM assigns +30 points for pricing-page visits, +40 for requesting a live demo, +5 for attending a webinar, −25 for personal-email domains, and −10 per 30 days of inactivity.',
      result:
        'An ICP Director visiting pricing twice crosses the MQL routing threshold immediately, while a college student downloading 6 blog PDFs stays out of the SDR queue.',
    },
    commonMistake:
      'Mixing fit and intent blindly so a non-ICP intern who opens 10 newsletters scores higher than a Fortune 500 VP visiting the pricing page once.',
    ripples: [
      {
        statement: 'Calibrated scoring → higher MQL→SAL acceptance and SDR efficiency',
        explanation:
          'Recalibrating weights quarterly against real closed-won history keeps score thresholds accurate.',
        type: 'directional',
      },
      {
        statement: 'Score decay prevents zombie spikes',
        explanation:
          'Old clicks lose predictive value fast; decay keeps routing focused on live buying intent.',
        type: 'context',
      },
    ],
    relatedIds: ['mql-marketing-qualified-lead', 'pql-product-qualified-lead', 'sal-sales-accepted-lead', 'sdr-ae-handoff'],
    tags: ['b2b', 'revops', 'automation', 'scoring'],
  },
  {
    id: 'sdr-ae-handoff',
    term: 'SDR / AE Handoff',
    trackId: 'b2b-demand',
    difficulty: 'core',
    dir: 'context',
    origin: 'expanded',
    plainSummary:
      'The operational transition where a Sales Development Rep (SDR) passes a qualified prospect, context notes, and booked meeting to an Account Executive (AE).',
    explanation:
      'SDRs focus on rapid response, outbound prospecting, and initial qualification; AEs run deep discovery, demos, stakeholder mapping, and closing. A strong handoff transfers complete context (pain triggered, timeline, tools used, stakeholders mentioned, call recording) and introduces the AE warmly so buyers never have to repeat themselves.',
    whyItMatters:
      'Clumsy handoffs leak hard-won SQLs: no-show rates spike and buyers feel annoyed answering the exact same BANT questions twice on consecutive calls.',
    example: {
      scenario:
        'Instead of dropping a bare calendar invite, the SDR writes a 5-line CRM summary, confirms calendar acceptance via email introduction to the AE, and shares the 3-minute discovery clip before the demo.',
      result:
        'Meeting show rate rises from 64% to 82% and AEs open discovery referencing the buyer’s exact operational headache.',
    },
    commonMistake:
      'Paying SDRs purely on meetings booked regardless of whether prospects actually show up or meet AE acceptance criteria—fueling junk calendars and team resentment.',
    ripples: [
      {
        statement: 'Context-rich handoff → higher meeting show rate and SQL→Close conversion',
        explanation:
          'Buyers feel heard immediately, compressing redundant discovery and accelerating early-stage momentum.',
        type: 'directional',
      },
      {
        statement: 'Requires crystal-clear SAL/SQL exit rules',
        explanation:
          'Jointly enforced definitions ensure SDRs and AEs score the same opportunity cleanly.',
        type: 'context',
      },
    ],
    relatedIds: ['sql-sales-qualified-lead', 'sal-sales-accepted-lead', 'sla-marketing-sales-alignment', 'messaging-hierarchy'],
    tags: ['b2b', 'sales', 'operations', 'enablement'],
  },
  {
    id: 'sla-marketing-sales-alignment',
    term: 'SLA (Marketing-Sales Alignment)',
    acronym: 'SLA',
    trackId: 'b2b-demand',
    difficulty: 'foundation',
    dir: 'context',
    origin: 'expanded',
    plainSummary:
      'A documented mutual agreement setting concrete pipeline commitments for marketing and follow-up speed/feedback commitments for sales.',
    explanation:
      'A revenue SLA replaces fuzzy goodwill with explicit numbers: Marketing commits to delivering a defined quota of qualified MQLs/SQLs or pipeline dollars each period; Sales commits to contacting inbound demo requests within a tight window (e.g., <15 minutes or <4 business hours), making a minimum number of outreach attempts, and logging rejection reasons.',
    whyItMatters:
      'Without an SLA, marketing blames sales for letting hot leads go cold while sales blames marketing for poor lead quality—wasting paid acquisition dollars right at the finish line.',
    example: {
      scenario:
        'RevOps formalizes an SLA: Marketing delivers 150 ICP MQLs/month; SDRs contact "demo request" leads within 10 business minutes and log disposition on 100% of routed leads within 48 hours.',
      result:
        'Weekly joint stand-ups review compliance dashboards objectively, lifting speed-to-lead and MQL-to-SQL conversion together.',
    },
    commonMistake:
      'Writing an SLA doc once at kickoff, locking it in a slide deck, and never automating alerts or reviewing compliance weekly.',
    ripples: [
      {
        statement: 'Faster SLA speed-to-lead → higher SAL acceptance and SQL conversion',
        explanation:
          'Contacting warm buyers while the problem is still top-of-mind captures intent before competitors reply.',
        type: 'directional',
      },
      {
        statement: 'Closed-loop feedback improves ad targeting upstream',
        explanation:
          'Rejection tags feed CRM-to-ad-platform loops so campaigns optimize for revenue quality rather than raw clicks.',
        type: 'context',
      },
    ],
    relatedIds: ['mql-marketing-qualified-lead', 'sal-sales-accepted-lead', 'sdr-ae-handoff', 'abm-account-based-marketing'],
    tags: ['b2b', 'revops', 'alignment', 'sla'],
  },

  // ──────────────────────────────────────────────────────────────────────────
  // TRACK 12: analytics-pr (21 terms)
  // ──────────────────────────────────────────────────────────────────────────
  {
    id: 'p-value',
    term: 'P-Value',
    trackId: 'analytics-pr',
    difficulty: 'core',
    dir: 'lower',
    origin: 'expanded',
    plainSummary:
      'The probability of observing results at least as extreme as your test data, assuming the null hypothesis ("no real difference") is true.',
    explanation:
      'In hypothesis testing, the p-value quantifies how surprising your observed difference would be under pure chance (and assuming your test design, randomization, and statistical assumptions hold). It is NOT the probability that the null hypothesis is true, nor the probability that your variant failed—and a tiny p-value does not prove the lift is large or practically profitable.',
    whyItMatters:
      'Marketers use p-values (commonly against an α = 0.05 threshold) to avoid shipping random noise as "winning" campaigns—provided they fix sample size ahead of time and avoid peeking early.',
    example: {
      scenario:
        'An email subject-line A/B test runs to its pre-computed sample size and returns a two-sided p-value of 0.03 (against α = 0.05).',
      result:
        'If there were truly zero difference between subject lines, a gap this large or larger would appear only ~3% of the time by random sampling—so we reject the null hypothesis, while still checking the Confidence Interval for practical lift size.',
    },
    commonMistake:
      'Saying "p = 0.03 means there is a 97% chance the new variant works" or "p = 0.12 proves there is zero effect"—both are statistically false interpretations.',
    ripples: [
      {
        statement: 'Larger sample size shrinks p-value for any real nonzero effect',
        explanation:
          'With millions of visitors, even a tiny +0.01% lift can yield p < 0.001 while being financially meaningless.',
        type: 'math',
      },
      {
        statement: 'Peeking repeatedly at p-values inflates false positives (Type I Error)',
        explanation:
          'Stopping an experiment the first day p drops below 0.05 drastically raises the real false-alarm rate above 5%.',
        type: 'context',
      },
    ],
    whenUp: 'Stronger compatibility with the null hypothesis ("no difference")—either the effect is absent or the test lacked power.',
    whenDown: 'Observed data is less likely under pure chance alone; always inspect effect size and Confidence Interval before shipping.',
    relatedIds: ['confidence-interval', 'type-i-vs-type-ii-error', 'statistical-power', 'sample-size-calculation'],
    tags: ['analytics', 'statistics', 'ab-testing', 'experimentation'],
  },
  {
    id: 'confidence-interval',
    term: 'Confidence Interval',
    trackId: 'analytics-pr',
    difficulty: 'core',
    dir: 'context',
    origin: 'expanded',
    plainSummary:
      'A range of plausible values for a true metric or treatment lift, paired with a confidence level reflecting the procedure’s long-run coverage rate.',
    explanation:
      'In frequentist statistics, a 95% confidence interval means that if you repeated the same randomized sampling and calculation procedure many times, roughly 95% of those intervals would capture the true population parameter. For a single already-computed interval, the true value is fixed (either inside or outside)—not randomly moving with a 95% probability.',
    whyItMatters:
      'Point estimates like "+8% lift" hide uncertainty. Showing the interval ("+8%, 95% CI: +1% to +15%") reveals whether the worst plausible case is still worth engineering effort—and prevents overreacting to noisy estimates.',
    example: {
      scenario:
        'A checkout redesign produces an observed conversion lift of +0.6 percentage points, with a 95% CI spanning +0.1 pp to +1.1 pp (margin of error ±0.5 pp).',
      calculation: 'Interval width = 1.1 − 0.1 = 1.0 percentage point',
      result:
        'Because the interval stays entirely above zero, it aligns with p < 0.05, yet the true lift could be as modest as +0.1 pp or as strong as +1.1 pp.',
      check: { fn: 'diff', inputs: { a: 1.1, b: 0.1 }, expected: 1 },
    },
    commonMistake:
      'Interpreting a 95% CI of [+1%, +15%] as "there is a 95% probability the true lift sits inside this exact range" or assuming two overlapping individual CIs always mean no significant difference.',
    ripples: [
      {
        statement: 'Quadrupling sample size roughly halves Confidence Interval width',
        explanation:
          'Standard error scales inversely with √n, delivering diminishing precision returns as samples grow.',
        type: 'math',
      },
      {
        statement: 'Interval location relative to business break-even beats p-value alone',
        explanation:
          'If your rollout needs at least +0.5 pp to pay back cost, a CI of [+0.1 pp, +0.4 pp] is statistically significant yet unprofitable.',
        type: 'context',
      },
    ],
    formula: 'CI ≈ Estimate ± (z × Standard Error), where SE ∝ 1 ÷ √n',
    formulaVars: [
      { symbol: 'Estimate', meaning: 'Observed sample mean, proportion, or treatment difference' },
      { symbol: 'z', meaning: 'Critical multiplier (≈1.96 for a two-sided 95% interval)' },
      { symbol: 'SE', meaning: 'Standard error measuring sampling variability' },
      { symbol: 'n', meaning: 'Sample size per group', termId: 'sample-size-calculation' },
    ],
    relatedIds: ['p-value', 'sample-size-calculation', 'minimum-detectable-effect', 'statistical-power'],
    tags: ['analytics', 'statistics', 'ab-testing', 'precision'],
  },
  {
    id: 'statistical-power',
    term: 'Statistical Power',
    trackId: 'analytics-pr',
    difficulty: 'advanced',
    dir: 'higher',
    origin: 'expanded',
    plainSummary:
      'The probability (1 − β) that a properly run test will detect a real effect of at least a chosen size when that effect genuinely exists.',
    explanation:
      'Power equals 1 minus the Type II error rate (β). Industry default is typically 80% power (accepting a 20% chance of missing a true winner of size MDE) or 90% for high-stakes pricing/architecture tests. Low power makes tests noisy coin flips: even big real wins frequently look "inconclusive."',
    whyItMatters:
      'Underpowered experiments waste months of traffic producing ambiguous "flat" results that cause teams to kill genuinely profitable ideas prematurely.',
    example: {
      scenario:
        'A landing-page test runs with only 30% power to detect a 10% relative lift. Even if the new page truly boosts CVR by 10%, it fails to hit significance 7 out of 10 times.',
      calculation: 'Type II miss rate (β) = 100% − 80% = 20% at standard power (vs 70% miss rate here)',
      result: 'Upgrading sample size to hit 80%–90% power turns guesswork into reliable decision-making.',
      check: { fn: 'diff', inputs: { a: 100, b: 80 }, expected: 20 },
    },
    commonMistake:
      'Calculating "post-hoc observed power" after a flat test finishes (which simply restates the p-value) or calling an underpowered non-significant test "proven no effect."',
    ripples: [
      {
        statement: 'Higher Power requires larger Sample Size (or larger MDE / looser α)',
        explanation:
          'Detecting smaller true lifts reliably demands substantially more observations per variant.',
        type: 'math',
      },
      {
        statement: 'Low power increases winner’s curse on "significant" hits',
        explanation:
          'When underpowered tests occasionally cross p < 0.05, the reported effect size is often severely exaggerated.',
        type: 'context',
      },
    ],
    formula: 'Power = 1 − β  (commonly 0.80 or 0.90)',
    formulaVars: [
      { symbol: 'β', meaning: 'Probability of a Type II error (false negative)', termId: 'type-i-vs-type-ii-error' },
    ],
    whenUp: 'Reduces missed winners and yields more trustworthy effect-size estimates.',
    whenDown: 'Leaves tests blind to meaningful lifts and wastes traffic on inconclusive outcomes.',
    relatedIds: ['type-i-vs-type-ii-error', 'sample-size-calculation', 'minimum-detectable-effect', 'p-value'],
    tags: ['analytics', 'statistics', 'power', 'experimentation'],
  },
  {
    id: 'sample-size-calculation',
    term: 'Sample Size Calculation',
    trackId: 'analytics-pr',
    difficulty: 'advanced',
    dir: 'context',
    origin: 'expanded',
    plainSummary:
      'Estimating before launch how many users or conversions each test variant needs to detect a target lift reliably without peeking.',
    explanation:
      'For a two-proportion A/B test, required sample size depends on four inputs: baseline conversion rate, Minimum Detectable Effect (MDE), significance level (α, typically 0.05 two-sided), and desired statistical power (1 − β, typically 0.80). Because n scales roughly inversely with MDE², halving the target lift quadruples required traffic.',
    whyItMatters:
      'Computing n upfront tells you honestly whether a test will finish in 2 weeks or 2 years—stopping teams from launching hopeless low-traffic tests or peeking early.',
    example: {
      scenario:
        'A checkout page converts at 4.0% (p₁ = 0.04). You want to detect at least a +1.0 pp absolute lift (to p₂ = 0.05, 25% relative) at two-sided α = 0.05 and 80% power using the standard two-proportion normal approximation.',
      calculation:
        'n ≈ [1.96 × √(2×0.045×0.955) + 0.8416 × √(0.04×0.96 + 0.05×0.95)]² ÷ (0.01)² ≈ 6,745 per variant',
      result:
        'Roughly ~6,745 visitors per arm (~13,490 total) are required—plus full weekly cycles to absorb weekday vs weekend swings.',
    },
    commonMistake:
      'Checking results daily until hitting significance instead of locking the pre-calculated sample size—or undercounting when splitting traffic into MVT combinations.',
    ripples: [
      {
        statement: 'Halving MDE → ~4× larger required sample size',
        explanation:
          'Because MDE sits squared in the denominator, tiny-lift detection explodes test runtime quickly.',
        type: 'math',
      },
      {
        statement: 'Always run full weekly cycles even after hitting n',
        explanation:
          'Weekend and weekday traffic convert differently; stopping mid-week biases the sample.',
        type: 'context',
      },
    ],
    formula: 'n ≈ [z_(α/2)√(2p̄(1−p̄)) + z_β√(p₁(1−p₁)+p₂(1−p₂))]² ÷ (p₂ − p₁)²',
    formulaVars: [
      { symbol: 'p₁, p₂', meaning: 'Baseline conversion rate and target treatment rate' },
      { symbol: 'p₂ − p₁', meaning: 'Absolute Minimum Detectable Effect', termId: 'minimum-detectable-effect' },
      { symbol: 'z_(α/2)', meaning: 'Critical z-value for significance level α (1.96 for 0.05)' },
      { symbol: 'z_β', meaning: 'Critical z-value for statistical power (0.84 for 80%)', termId: 'statistical-power' },
    ],
    relatedIds: ['minimum-detectable-effect', 'statistical-power', 'confidence-interval', 'multivariate-testing'],
    tags: ['analytics', 'statistics', 'ab-testing', 'planning'],
  },
  {
    id: 'minimum-detectable-effect',
    term: 'Minimum Detectable Effect (MDE)',
    acronym: 'MDE',
    trackId: 'analytics-pr',
    difficulty: 'advanced',
    dir: 'context',
    origin: 'expanded',
    plainSummary:
      'The smallest true difference between control and variant that an experiment is statistically powered to reliably detect.',
    explanation:
      'MDE can be expressed in absolute terms (+1.0 percentage point) or relative terms (+25% over a 4% baseline). Setting MDE forces a realistic commercial tradeoff: smaller MDEs catch subtler wins but demand dramatically larger sample sizes and longer test durations.',
    whyItMatters:
      'Many low-traffic sites can only power MDEs of 20%–30% relative lift. Knowing that upfront stops you from testing tiny button-color tweaks that can never clear the noise floor.',
    example: {
      scenario:
        'A store has a 2.0% baseline CVR and plans a test sized for a +0.5 percentage point absolute MDE.',
      calculation: 'Relative MDE = (0.5 ÷ 2.0) × 100 = 25.0%',
      result:
        'This experiment reliably detects a 25% relative lift (to 2.5% CVR), while a subtle +5% relative lift (to 2.1% CVR) will frequently go undetected.',
      check: { fn: 'ratioPct', inputs: { part: 0.5, whole: 2.0 }, expected: 25 },
    },
    commonMistake:
      'Assuming a test that misses significance ruled out *every* positive effect—it only indicates no effect large enough to exceed your MDE was conclusively detected.',
    ripples: [
      {
        statement: 'Smaller MDE → quadratically larger Sample Size requirement',
        explanation:
          'Cutting MDE from 20% to 10% requires roughly 4× as many visitors per variant.',
        type: 'math',
      },
      {
        statement: 'Align MDE with minimum profitable lift',
        explanation:
          'Test hypotheses bold enough (new offer, restructured layout, pricing) to move metrics past your traffic’s MDE.',
        type: 'context',
      },
    ],
    relatedIds: ['sample-size-calculation', 'statistical-power', 'confidence-interval', 'p-value'],
    tags: ['analytics', 'statistics', 'experimentation', 'ab-testing'],
  },
  {
    id: 'type-i-vs-type-ii-error',
    term: 'Type I vs Type II Error',
    trackId: 'analytics-pr',
    difficulty: 'core',
    dir: 'lower',
    origin: 'expanded',
    plainSummary:
      'The two decision mistakes in hypothesis testing: Type I is a false positive (shipping noise), while Type II is a false negative (missing a real win).',
    explanation:
      'Type I error (rate α, commonly 5%) occurs when you reject a true null hypothesis—claiming a winner when no real difference exists. Type II error (rate β, commonly 20%) occurs when you fail to reject a false null hypothesis—discarding a real winner because the signal was buried in noise.',
    whyItMatters:
      'Business cost determines which error hurts more. Rewriting core checkout payments warrants strict low α to avoid breaking revenue (Type I); testing low-cost email copy can tolerate looser α to avoid missing real lifts (Type II).',
    example: {
      scenario:
        'A team runs 20 tests on variants that actually have zero true effect using α = 0.05 (no multiple-testing correction).',
      calculation: 'Expected false positives = 20 × 0.05 = 1.0 false winner',
      result: 'On average, 1 in every 20 completely useless tests will still flash "significant" purely by luck.',
      check: { fn: 'ratioPct', inputs: { part: 1, whole: 20 }, expected: 5 },
    },
    commonMistake:
      'Slashing α down to 0.001 for safety without adding traffic—silently exploding β (Type II errors) so real winning ideas fail constantly.',
    ripples: [
      {
        statement: 'Tightening α (fewer Type I) raises β (more Type II) at fixed sample size',
        explanation:
          'You can only cut both error rates simultaneously by increasing Sample Size or testing larger effects.',
        type: 'math',
      },
      {
        statement: 'Multiple variants without correction multiply family-wise Type I risk',
        explanation:
          'Testing 10 variants simultaneously at α = 0.05 yields ~40% odds of at least one bogus "winner."',
        type: 'math',
      },
    ],
    whenUp: 'Raises odds of either shipping broken noise (Type I) or discarding profitable winners (Type II).',
    whenDown: 'Protects decision integrity and compounds genuine experiment wins over time.',
    relatedIds: ['p-value', 'statistical-power', 'sample-size-calculation', 'multivariate-testing'],
    tags: ['analytics', 'statistics', 'ab-testing', 'errors'],
  },
  {
    id: 'holdout-test',
    term: 'Holdout Test',
    trackId: 'analytics-pr',
    difficulty: 'core',
    dir: 'context',
    origin: 'expanded',
    plainSummary:
      'Deliberately withholding a campaign, discount, or lifecycle flow from a randomized control group to measure true incremental lift.',
    explanation:
      'Unlike last-click attribution—which credits channels for orders that would have happened anyway—a holdout compares an exposed treatment group against an untouched control group (often 5%–20% of eligible users or matched geographies). The gap between treatment and control reveals genuine incrementality.',
    whyItMatters:
      'Retargeting ads, brand search, and win-back coupons often appear wildly profitable in dashboards while mostly claiming credit for loyal repeat shoppers. Holdouts expose real incremental revenue and profit.',
    example: {
      scenario:
        'A DTC brand holds out 10% of its eligible email/retargeting audience (control). Exposed users convert at 4.8% vs 4.0% in the holdout group.',
      calculation: 'Incremental lift = 4.8% − 4.0% = +0.8 percentage points (+20% relative)',
      result: 'True incremental lift is +0.8 pp—far lower than platform-reported attribution claiming all 4.8%.',
      check: { fn: 'diff', inputs: { a: 4.8, b: 4.0 }, expected: 0.8 },
    },
    commonMistake:
      'Choosing a non-random holdout (like excluding recent buyers or picking weak regions) or shutting down the holdout early before delayed conversions finish.',
    ripples: [
      {
        statement: 'Holdout lift replaces inflated platform attribution with causal truth',
        explanation:
          'Separating organic baseline from treatment prevents overspending on cannibalistic retargeting or coupon codes.',
        type: 'directional',
      },
      {
        statement: 'Short-term opportunity cost funds long-term allocation clarity',
        explanation:
          'Withholding 5%–10% briefly sacrifices minor short-run revenue but prevents wasting far larger budgets all year.',
        type: 'context',
      },
    ],
    formula: 'Incremental Lift = Treatment Rate − Holdout Control Rate',
    formulaVars: [
      { symbol: 'Treatment Rate', meaning: 'Conversion or revenue per user in exposed group' },
      { symbol: 'Holdout Control Rate', meaning: 'Baseline outcome in randomized unexposed group' },
    ],
    relatedIds: ['correlation-vs-causation', 'p-value', 'confidence-interval', 'vanity-metric'],
    tags: ['analytics', 'incrementality', 'causality', 'measurement'],
  },
  {
    id: 'multivariate-testing',
    term: 'Multivariate Testing (MVT)',
    acronym: 'MVT',
    trackId: 'analytics-pr',
    difficulty: 'advanced',
    dir: 'context',
    origin: 'expanded',
    plainSummary:
      'Testing multiple page or ad elements simultaneously in combination to identify both individual effects and element-to-element interactions.',
    explanation:
      'A full-factorial MVT tests every possible combination of variants across several components—for example, 3 headlines × 2 hero images × 2 CTAs = 12 distinct experiences. Unlike sequential A/B tests, MVT detects interaction effects (e.g., Headline B works best only when paired with Image 2).',
    whyItMatters:
      'High-traffic websites can uncover winning element combinations faster in a single coordinated test rather than assuming the best headline and best image simply add together.',
    example: {
      scenario:
        'A high-volume travel site tests 3 headlines, 2 hero visuals, and 2 CTA button labels in a full-factorial MVT.',
      calculation: 'Total combinations = 3 × 2 × 2 = 12 cells (needs ~6× traffic of a simple 2-cell A/B test)',
      result: 'Traffic splits evenly across 12 cells—revealing whether headline copy and imagery reinforce or clash.',
    },
    commonMistake:
      'Running MVT on low- or mid-traffic pages, diluting sample size per cell so badly that every combination looks statistically noisy and false winners slip through.',
    ripples: [
      {
        statement: 'Multiplicative cell count explodes required Sample Size',
        explanation:
          'Splitting visitors across 12 cells instead of 2 requires roughly 6× total volume (even more after correcting for multiple comparisons).',
        type: 'math',
      },
      {
        statement: 'Higher false-positive risk without family-wise correction',
        explanation:
          'Comparing 11 variants against control inflates Type I Error unless thresholds are adjusted.',
        type: 'context',
      },
    ],
    relatedIds: ['sample-size-calculation', 'type-i-vs-type-ii-error', 'statistical-power'],
    tags: ['analytics', 'cro', 'experimentation', 'ab-testing'],
  },
  {
    id: 'simpsons-paradox',
    term: "Simpson's Paradox",
    trackId: 'analytics-pr',
    difficulty: 'advanced',
    dir: 'context',
    origin: 'expanded',
    plainSummary:
      'A statistical reversal where a trend appears clearly inside every subgroup, yet reverses direction when all subgroups are combined.',
    explanation:
      'Simpson’s Paradox happens when an unadjusted confounding variable—like device type, traffic channel, or uneven sample-ratio split—distorts group weights in the aggregate table. A variant that genuinely wins on both mobile and desktop can look like the overall loser simply because it received more low-converting mobile traffic.',
    whyItMatters:
      'Reading blended funnel dashboards without checking subgroup splits leads teams to kill winning creatives, pause strong campaigns, or misread A/B test results hit by sample-ratio mismatch.',
    example: {
      scenario:
        'Variant A beats B on BOTH Mobile (10/100 = 10% vs 1/20 = 5%) AND Desktop (20/40 = 50% vs 90/200 = 45%). Yet combined: Variant A converts 30/140 (21.4%) while Variant B converts 91/220 (41.4%).',
      calculation: 'Aggregate B = (91 ÷ 220) × 100 = 41.4% vs A = (30 ÷ 140) × 100 = 21.4%',
      result: 'B appears nearly twice as good overall purely because B received mostly high-converting Desktop traffic.',
      check: { fn: 'ratioPct', inputs: { part: 91, whole: 220 }, expected: 41.36, tolerance: 0.05 },
    },
    commonMistake:
      'Making shipping or budget calls solely on aggregate conversion rates without inspecting channel, device, geo, or cohort splits (or confirming balanced traffic allocation).',
    ripples: [
      {
        statement: 'Traffic-mix shift can invert blended CVR/ROAS without any real performance change',
        explanation:
          'Even if every channel improves individually, shifting more spend into a lower-CVR prospecting channel lowers the blended average.',
        type: 'math',
      },
      {
        statement: 'Randomization prevents confounding inside clean A/B tests',
        explanation:
          'Always run a Sample Ratio Mismatch (SRM) check—imbalanced device splits trigger Simpson’s Paradox inside experiments.',
        type: 'context',
      },
    ],
    relatedIds: ['correlation-vs-causation', 'survivorship-bias', 'holdout-test'],
    tags: ['analytics', 'statistics', 'bias', 'segmentation'],
  },
  {
    id: 'correlation-vs-causation',
    term: 'Correlation vs Causation',
    trackId: 'analytics-pr',
    difficulty: 'foundation',
    dir: 'context',
    origin: 'expanded',
    plainSummary:
      'Two metrics moving together (correlation) does not prove that changing one actually forces the other to change (causation).',
    explanation:
      'Correlations often stem from coincidence, reverse causality (buyers who already plan to purchase also visit the FAQ page), or a hidden third variable/confounder (summer heat drives both ice-cream sales and sunglasses clicks). Establishing causation requires controlled intervention—such as randomized A/B tests, holdouts, or rigorous natural experiments.',
    whyItMatters:
      'Confusing correlation with causation wastes massive marketing budgets—like forcing users to click an FAQ page because "FAQ readers convert 3× higher" when the FAQ simply attracted already-committed buyers.',
    example: {
      scenario:
        'Analytics shows customers who open 5+ emails convert at 4× the rate of non-openers. Blasting 5× more emails does not quadruple revenue—it triggers unsubscribes.',
      result: 'High email opens were a symptom of strong buyer intent (confounding), not the cause of purchases.',
    },
    commonMistake:
      'Scaling spending on high-converting attribution channels like branded search assuming those clicks *caused* demand that actually originated elsewhere.',
    ripples: [
      {
        statement: 'Holdout Tests isolate true causation from observational correlation',
        explanation:
          'Random assignment balances hidden confounders across treatment and control groups simultaneously.',
        type: 'context',
      },
      {
        statement: 'Correlated indicators can still aid segmentation and Lead Scoring',
        explanation:
          'Even non-causal signals predict propensity usefully—just do not assume forcing the signal creates revenue.',
        type: 'directional',
      },
    ],
    relatedIds: ['holdout-test', 'simpsons-paradox', 'survivorship-bias', 'vanity-metric'],
    tags: ['analytics', 'causality', 'statistics', 'foundations'],
  },
  {
    id: 'vanity-metric',
    term: 'Vanity Metric',
    trackId: 'analytics-pr',
    difficulty: 'foundation',
    dir: 'lower',
    origin: 'expanded',
    plainSummary:
      'A surface-level number that looks impressive and trends upward easily, yet cannot reliably guide profitable business decisions.',
    explanation:
      'Classic vanity metrics include cumulative registered users (ignoring churn), raw pageviews, social likes, unsegmented impressions, and raw cheap MQLs. They lack context, ignore unit economics, and fail to answer what to do differently next Monday.',
    whyItMatters:
      'Teams optimize whatever gets put on the executive slide. Rewarding vanity metrics drains budgets into giveaways, clickbait, and bot-heavy traffic while net profit and retention stagnate.',
    example: {
      scenario:
        'An app announces "1,000,000 lifetime downloads!" in a press release while 30-day active retention sits at 3.5% (35,000 returning users).',
      calculation: '(35,000 ÷ 1,000,000) × 100 = 3.5% active share',
      result: 'Switching the headline KPI to retained paying accounts exposes the real activation crisis.',
      check: { fn: 'ratioPct', inputs: { part: 35000, whole: 1000000 }, expected: 3.5 },
    },
    commonMistake:
      'Dismissing *every* top-of-funnel metric as vanity—impressions or reach are essential operational diagnostics when paired with frequency, qualified lift, and downstream economics.',
    ripples: [
      {
        statement: 'Replacing vanity metrics with a North Star Metric realigns team incentives',
        explanation:
          'Outcome-based KPIs steer creative, product, and sales toward durable value delivered.',
        type: 'directional',
      },
      {
        statement: 'Context turns raw counts into actionable metrics',
        explanation:
          'Cumulative totals hide churn; cohort ratios, net growth, and incremental profit tell the truth.',
        type: 'context',
      },
    ],
    whenUp: 'Often gives false comfort without verifying profit, retention, or incremental business impact.',
    whenDown: 'Healthy if teams deliberately drop vanity volume (e.g., junk MQLs) to lift real pipeline quality.',
    relatedIds: ['north-star-metric', 'leading-vs-lagging-indicator', 'earned-media-value', 'demand-gen-vs-lead-gen'],
    tags: ['analytics', 'kpis', 'strategy', 'reporting'],
  },
  {
    id: 'north-star-metric',
    term: 'North Star Metric',
    trackId: 'analytics-pr',
    difficulty: 'foundation',
    dir: 'higher',
    origin: 'expanded',
    plainSummary:
      'The single unifying metric that best captures the core value customers receive and predicts long-term sustainable revenue growth.',
    explanation:
      'A strong North Star sits between raw customer actions and lagging financial statements—such as "weekly active nights booked" (accommodation marketplace), "weekly active learning minutes," or "weekly verified transactions completed." It is paired with input metrics (which individual squads can move) and guardrail metrics (margin, churn, spam) so it cannot be gamed.',
    whyItMatters:
      'When marketing chases clicks, product chases sign-ups, and sales chases discounts, departments pull apart. One North Star aligns the entire company around real value delivery.',
    example: {
      scenario:
        'A music-streaming app picks "Time Spent Listening" rather than "Total Sign-Ups" or "Quarterly Cash Only"—because listening time reflects value delivered and strongly precedes subscription renewals.',
      result:
        'Teams balance recommendations, onboarding, and ad load around genuine listening enjoyment (guarded by paid retention).',
    },
    commonMistake:
      'Picking raw revenue alone without a customer-value bridge—or gaming the North Star without guardrail metrics (e.g., inflating time-in-app via frustrating UI loops).',
    ripples: [
      {
        statement: 'North Star connects Leading Indicators to Lagging Revenue',
        explanation:
          'It translates daily product and marketing execution into predictable compounding renewals and referrals.',
        type: 'directional',
      },
      {
        statement: 'Always pair with guardrail metrics',
        explanation:
          'Gross margin, churn, and NPS prevent short-term hacks from cannibalizing long-term brand trust.',
        type: 'context',
      },
    ],
    whenUp: 'Indicates broader, deeper customer value creation that typically precedes revenue growth.',
    whenDown: 'Provides an early warning before quarterly bookings or renewals visibly slip.',
    relatedIds: ['vanity-metric', 'leading-vs-lagging-indicator', 'nrr-net-revenue-retention'],
    tags: ['analytics', 'kpis', 'strategy', 'alignment'],
  },
  {
    id: 'leading-vs-lagging-indicator',
    term: 'Leading vs Lagging Indicator',
    trackId: 'analytics-pr',
    difficulty: 'foundation',
    dir: 'context',
    origin: 'expanded',
    plainSummary:
      'Leading indicators signal future performance early while you can still act; lagging indicators confirm past outcomes after they have already happened.',
    explanation:
      'In B2B and e-commerce alike, revenue, annual profit, and renewal churn are classic lagging indicators—accurate, important, yet impossible to change retroactively once a quarter closes. Leading indicators (qualified SQLs created, activation rate on day 7, email list health, branded search) are earlier, influenceable levers that foreshadow lagging results.',
    whyItMatters:
      'Managing strictly by lagging indicators is like driving while staring exclusively at the rearview mirror. Pairing both lets teams steer weekly while verifying quarterly truth.',
    example: {
      scenario:
        'A B2B SaaS tracks "Closed-Won Bookings" (lagging) alongside "Weekly Qualified Opportunities Created" and "Day-7 Workspace Activation" (leading) across its 60-day sales cycle.',
      result:
        'When SQLs dip in Week 2 of Q2, leadership corrects paid/outbound mix immediately instead of waiting until Q3 to discover the miss.',
    },
    commonMistake:
      'Tracking leading indicators that have never actually been validated to correlate with lagging revenue—optimizing busywork that moves nothing financially.',
    ripples: [
      {
        statement: 'Leading dips foreshadow Lagging misses by one funnel cycle',
        explanation:
          'Early indicators open a reaction window equal to your average conversion or renewal timeline.',
        type: 'directional',
      },
      {
        statement: 'Goodhart’s Law breaks leading metrics once gamed',
        explanation:
          'If teams inflate a leading proxy (e.g., low-bar MQLs), its link to lagging bookings snaps immediately.',
        type: 'context',
      },
    ],
    relatedIds: ['north-star-metric', 'vanity-metric', 'sales-pipeline-opportunity', 'correlation-vs-causation'],
    tags: ['analytics', 'kpis', 'forecasting', 'management'],
  },
  {
    id: 'regression-to-the-mean',
    term: 'Regression to the Mean',
    trackId: 'analytics-pr',
    difficulty: 'advanced',
    dir: 'context',
    origin: 'expanded',
    plainSummary:
      'The statistical phenomenon where unusually extreme results (lucky spikes or unlucky slumps) naturally drift closer to the true average when measured again.',
    explanation:
      'Any noisy marketing metric blends true underlying performance with random luck. When a campaign posts an extreme week—say 5× ROAS on small spend or a sudden terrible day—random variance likely contributed heavily, so the next period usually lands closer to the long-run mean even if you change nothing.',
    whyItMatters:
      'Regression to the mean fools marketers into inventing false causal stories: intervening right after a terrible week makes the intervention look heroic, while celebrating a lucky early A/B spike leads to disappointing rollouts.',
    example: {
      scenario:
        'An ad set with a true 2.5% CVR randomly hits 0.6% on Monday (tiny click count). The manager rewrites the headline Tuesday morning, and CVR rebounds to 2.4%.',
      result:
        'Most of the "recovery" was pure regression to the mean—not proof that the hasty Tuesday edit saved the campaign.',
    },
    commonMistake:
      'Over-tweaking winning campaigns after one bad day or immediately declaring early-peeking A/B winners whose extreme lifts fade once full sample size arrives.',
    ripples: [
      {
        statement: 'Smaller samples amplify regression swings',
        explanation:
          'Noisy daily data produces wilder outliers; longer measurement windows smooth random luck out.',
        type: 'math',
      },
      {
        statement: 'Control groups separate real lift from natural rebound',
        explanation:
          'If you only test fixes on the worst-performing accounts without a control, natural mean reversion mimics success.',
        type: 'context',
      },
    ],
    relatedIds: ['p-value', 'correlation-vs-causation', 'holdout-test', 'sample-size-calculation'],
    tags: ['analytics', 'statistics', 'bias', 'experimentation'],
  },
  {
    id: 'survivorship-bias',
    term: 'Survivorship Bias',
    trackId: 'analytics-pr',
    difficulty: 'core',
    dir: 'context',
    origin: 'expanded',
    plainSummary:
      'Drawing conclusions strictly from the "winners" or retained subjects still visible, while overlooking those who failed, churned, or dropped out.',
    explanation:
      'Famous from Abraham Wald’s WWII bomber armor analysis—reinforcing bullet-riddled returned planes missed the fatal engine hits on planes that never returned—survivorship bias skews marketing research whenever you survey only happy current customers, copy unicorn brand stunts, or analyze only closed-won deals.',
    whyItMatters:
      'Silent drop-outs hold the sharpest lessons for improving retention, onboarding, and conversion. Studying only survivors breeds overconfidence and copies tactics that quietly killed dozens of similar brands.',
    example: {
      scenario:
        'A SaaS team surveys active 12-month customers and discovers 85% love its advanced keyboard shortcuts. They conclude onboarding should emphasize shortcuts immediately.',
      result:
        'They missed the 60% of trial users who churned in week 1 because basic navigation felt overwhelming—only surviving power users answered the survey.',
    },
    commonMistake:
      'Copying a billion-dollar brand’s cryptic billboard ad without counting the hundreds of startups that burned cash on vague ads and vanished.',
    ripples: [
      {
        statement: 'Excluding churned users systematically overstates satisfaction and product fit',
        explanation:
          'Active-user NPS and surveys reflect survivors unless paired with exit interviews and lost-deal analysis.',
        type: 'directional',
      },
      {
        statement: 'Win/Loss Analysis directly counters survivorship bias',
        explanation:
          'Interviewing closed-lost and no-decision buyers exposes the invisible friction winners navigated past.',
        type: 'context',
      },
    ],
    relatedIds: ['win-loss-analysis', 'simpsons-paradox', 'correlation-vs-causation'],
    tags: ['analytics', 'bias', 'research', 'strategy'],
  },
  {
    id: 'grp-trp',
    term: 'GRP / TRP',
    acronym: 'GRP / TRP',
    trackId: 'analytics-pr',
    secondaryTrackIds: ['brand-positioning'],
    difficulty: 'core',
    dir: 'context',
    origin: 'expanded',
    plainSummary:
      'Legacy mass-media weight metrics multiplying percentage reach by average frequency—across the broad market (GRP) or a specific target audience (TRP).',
    explanation:
      'Gross Rating Points (GRP = Reach % × Average Frequency) measure total advertising delivery weight in TV, radio, print, and OOH without deduplicating repeat exposures. Target Rating Points (TRP) apply the exact same formula scoped strictly to your target demographic (e.g., Adults 25–44) so planners avoid overpaying for irrelevant households.',
    whyItMatters:
      'Offline media buyers price TV/OOH plans using Cost Per Rating Point (CPP/CPRP). Understanding GRPs and TRPs keeps cross-channel brand plans comparable alongside digital reach and frequency.',
    example: {
      scenario:
        'A regional TV campaign reaches 50% of target Adults 25–44 an average of 3 times over a 4-week flight.',
      calculation: 'TRP = 50% × 3 = 150 TRPs',
      result: 'The flight delivers 150 TRPs—NOT 150% reach (only 50% of the target saw the spot).',
      check: { fn: 'grp', inputs: { reachPct: 50, frequency: 3 }, expected: 150 },
    },
    commonMistake:
      'Assuming 100 GRPs means 100% of the population saw the ad once—100 GRPs can equally mean 25% saw it 4 times or 50% saw it twice.',
    ripples: [
      {
        statement: 'Same GRP weight can reflect wildly different Reach vs Frequency mixes',
        explanation:
          'Broad low-frequency flights maximize new mental availability; narrow high-frequency flights saturate a smaller slice quickly.',
        type: 'math',
      },
      {
        statement: 'Gap between GRP and TRP measures audience waste',
        explanation:
          'High GRP with weak TRP signals your media placement reaches mostly non-target demographics.',
        type: 'context',
      },
    ],
    formula: 'GRP (or TRP) = Reach % × Average Frequency',
    formulaVars: [
      { symbol: 'Reach %', meaning: 'Share of total (GRP) or target (TRP) population exposed ≥1 time' },
      { symbol: 'Frequency', meaning: 'Average exposures per reached individual during the flight' },
    ],
    relatedIds: ['out-of-home-advertising', 'earned-media-value', 'share-of-shelf-trade-promotion'],
    tags: ['media', 'offline', 'tv', 'brand'],
  },
  {
    id: 'out-of-home-advertising',
    term: 'Out-of-Home (OOH) Advertising',
    acronym: 'OOH',
    trackId: 'analytics-pr',
    secondaryTrackIds: ['brand-positioning'],
    difficulty: 'foundation',
    dir: 'context',
    origin: 'expanded',
    plainSummary:
      'Physical-world advertising reached outside the home—billboards, transit shelters, metro wraps, airport screens, and digital OOH (DOOH).',
    explanation:
      'OOH excels at broad, unskippable visual presence in high-footfall corridors and often serves as a high-trust "fame anchor" amplifying digital channels. Modern Digital OOH (DOOH) adds programmatic day-parting, weather triggers, and dynamic creative while measurement uses geo-lift holdouts, QR/vanity URLs, and branded search spikes.',
    whyItMatters:
      'Unlike skippable feed ads, physical billboards cannot be ad-blocked and frequently boost click-through and conversion rates of nearby digital retargeting and search campaigns.',
    example: {
      scenario:
        'A fintech app places commuter-rail billboards across Mumbai (treated city) while holding Pune (matched control city) without OOH during a 6-week flight.',
      result:
        'Comparing branded search and app installs in Mumbai vs Pune isolates incremental OOH lift instead of guessing from raw footfall counts.',
    },
    commonMistake:
      'Cramming 25 words of tiny copy and three phone numbers onto a highway billboard that drivers only glimpse for ~3 seconds.',
    ripples: [
      {
        statement: 'OOH lifts branded search and digital CTR in target metros',
        explanation:
          'Physical mental availability makes familiar logos stand out faster in mobile feeds later that day.',
        type: 'directional',
      },
      {
        statement: 'Measure via geo-Holdout Tests, not last-click QR scans alone',
        explanation:
          'Very few commuters scan billboards directly; total metro lift captures true delayed impact.',
        type: 'context',
      },
    ],
    relatedIds: ['grp-trp', 'holdout-test', 'share-of-shelf-trade-promotion'],
    tags: ['media', 'offline', 'ooh', 'brand'],
  },
  {
    id: 'earned-media-value',
    term: 'Earned Media Value (EMV)',
    acronym: 'EMV',
    trackId: 'analytics-pr',
    secondaryTrackIds: ['brand-positioning'],
    difficulty: 'core',
    dir: 'higher',
    origin: 'expanded',
    plainSummary:
      'A directional PR estimate estimating what equivalent unpaid press coverage, mentions, or creator posts would cost if bought as paid media.',
    explanation:
      'EMV approximates earned exposure using assumed paid rates—typically (Earned Impressions ÷ 1,000) × Assumed CPM, or legacy Advertising Value Equivalency (AVE) multiplied by subjective "credibility multipliers." Because rates and multipliers vary wildly across tools, EMV is strictly a rough directional proxy—never realized cash revenue, profit, or bankable ROI.',
    whyItMatters:
      'EMV helps PR teams benchmark campaign-over-campaign reach trends in one comparable currency-like figure when direct last-click links do not exist—provided executives understand its limits.',
    example: {
      scenario:
        'A product launch earns 400,000 verified press and creator impressions. Using a documented, consistent $15 benchmark CPM (1.0× multiplier, no hype inflation):',
      calculation: '(400,000 ÷ 1,000) × $15 = $6,000 directional EMV',
      result: '$6,000 EMV is an estimated ad-buy equivalent—NOT $6,000 of incremental revenue or profit.',
    },
    commonMistake:
      'Reporting inflated EMV (using arbitrary 3×–5× PR multipliers) as cash "ROI" to CFOs—damaging PR credibility the moment Finance compares it against actual sales.',
    ripples: [
      {
        statement: 'Changing assumed CPM swings EMV linearly with zero real audience change',
        explanation:
          'Lock the exact CPM methodology before comparing two campaigns or reporting quarterly trends.',
        type: 'math',
      },
      {
        statement: 'Pair EMV with real downstream signals',
        explanation:
          'Backlinks, branded search lift, referral traffic, and message pull-through validate quality beyond raw impressions.',
        type: 'context',
      },
    ],
    formula: 'EMV ≈ (Earned Impressions ÷ 1,000) × Assumed Benchmark CPM',
    formulaVars: [
      { symbol: 'Earned Impressions', meaning: 'Verified unpaid views from press, organic shares, or mentions' },
      { symbol: 'Assumed CPM', meaning: 'Consistent proxy cost per 1,000 impressions (directional only)' },
    ],
    whenUp: 'Directional signal of broader earned visibility—verify sentiment and real branded search or referral clicks.',
    whenDown: 'Indicates softer press pickup, weaker story hooks, or fewer organic mentions.',
    relatedIds: ['press-release-media-pitch', 'vanity-metric', 'crisis-communications'],
    tags: ['pr', 'brand', 'measurement', 'earned-media'],
  },
  {
    id: 'press-release-media-pitch',
    term: 'Press Release & Media Pitch',
    trackId: 'analytics-pr',
    difficulty: 'foundation',
    dir: 'context',
    origin: 'expanded',
    plainSummary:
      'Two distinct PR tools: a press release puts official facts on record, while a personalized media pitch gives a journalist a specific story hook worth covering.',
    explanation:
      'A press release follows the inverted pyramid—most newsworthy fact first, executive quote, supporting data, boilerplate, and media contact—acting as an accurate public record. A media pitch is a short (100–150 word) tailored email explaining why a specific reporter’s audience cares *today*, ideally backed by fresh data, an exclusive, or a timely angle.',
    whyItMatters:
      'Journalists rarely copy-paste wire press releases into stories; tailored, concise pitches built around genuine news value drive real tier-1 editorial coverage and authoritative backlinks.',
    example: {
      scenario:
        'Instead of blasting a 900-word "thrilled to announce v2.4" release to 500 reporters, PR sends a 4-sentence pitch offering exclusive survey findings on rising holiday return rates to 12 retail-beat journalists.',
      result:
        'Four reporters reply requesting interviews, earning deep coverage, backlinks, and high-trust buyer referral traffic.',
    },
    commonMistake:
      'Using bloated marketing superlatives ("revolutionary, game-changing synergy") or pitching minor Tier 3 feature patches as breaking news.',
    ripples: [
      {
        statement: 'Timely, data-backed pitches → higher journalist reply rate and Earned Media Value',
        explanation:
          'Original benchmarks and contrarian findings save reporters research time and earn organic citations.',
        type: 'directional',
      },
      {
        statement: 'Press releases preserve factual accuracy during announcements and crises',
        explanation:
          'Even if the wire itself drives few clicks, having one clear source of record keeps quotes and dates consistent.',
        type: 'context',
      },
    ],
    relatedIds: ['earned-media-value', 'launch-tiering', 'crisis-communications'],
    tags: ['pr', 'communications', 'media-relations', 'launch'],
  },
  {
    id: 'crisis-communications',
    term: 'Crisis Communications',
    trackId: 'analytics-pr',
    difficulty: 'core',
    dir: 'context',
    origin: 'expanded',
    plainSummary:
      'The rapid, transparent communication playbook used to contain reputational, operational, or customer-trust damage during high-stakes incidents.',
    explanation:
      'Effective crisis response rests on four pillars: speed (acknowledge quickly before rumors fill the vacuum), factual accuracy (never speculate), empathy (center affected customers first), and clear next-step updates (commit to a cadence—e.g., hourly status posts). Prepared holding statements, designated spokespeople, and pausing automated promo posts keep teams aligned under pressure.',
    whyItMatters:
      'Customers often forgive an outage or mistake; they rarely forgive silence, defensive blame-shifting, or cheerful scheduled sales tweets running right beneath angry support threads.',
    example: {
      scenario:
        'A SaaS payment API suffers a 90-minute outage during peak checkout. Within 12 minutes, the team pauses all paid promos, posts an honest status banner owning the issue, emails affected merchants with ETA updates every 30 minutes, and publishes a full root-cause postmortem the next day.',
      result:
        'Social escalation cools quickly and churn stays minimal because merchants trust the team’s transparency.',
    },
    commonMistake:
      'Deleting valid customer complaints, posting vague lawyer-speak denials, or letting scheduled promotional ads keep running tone-deaf during an active incident.',
    ripples: [
      {
        statement: 'Fast, empathetic acknowledgment → contains rumor spread and churn',
        explanation:
          'Proactive transparency protects long-term GRR and brand trust far better than stalling until "everything is resolved."',
        type: 'directional',
      },
      {
        statement: 'Monitor sentiment and support queue volume, not just Earned Media Value',
        explanation:
          'Crisis mentions explode raw impression counts—negative EMV signals damage, never free publicity.',
        type: 'context',
      },
    ],
    relatedIds: ['press-release-media-pitch', 'earned-media-value', 'grr-gross-revenue-retention'],
    tags: ['pr', 'brand', 'communications', 'risk'],
  },
  {
    id: 'share-of-shelf-trade-promotion',
    term: 'Share of Shelf & Trade Promotion',
    trackId: 'analytics-pr',
    secondaryTrackIds: ['brand-positioning'],
    difficulty: 'core',
    dir: 'higher',
    origin: 'expanded',
    plainSummary:
      'Share of Shelf measures a brand’s physical display space relative to its category; trade promotions fund retail placement, displays, and temporary price cuts to boost off-take.',
    explanation:
      'Share of Shelf equals (Brand Facings ÷ Total Category Facings) × 100—the retail equivalent of digital share of voice, with eye-level shelves vastly outperforming bottom rows. Trade promotions spend marketing budget with retailers/distributors (slotting fees, endcaps, off-invoice discounts, TPRs) rather than direct consumer media.',
    whyItMatters:
      'In FMCG/CPG and omnichannel retail, shoppers buy what they physically notice first. If a brand spends heavily on TV/social ads while holding weak shelf facings or frequent stockouts, ads hand sales straight to nearby competitors.',
    example: {
      scenario:
        'A cereal aisle displays 80 total product facings across all brands, and your brand occupies 16 eye-level facings backed by a 10% endcap trade promotion.',
      calculation: '(16 ÷ 80) × 100 = 20.0% share of shelf',
      result: 'Your brand commands 20% visual shelf share; evaluate incremental lift above baseline post-promo to ensure shoppers are not merely stockpiling.',
      check: { fn: 'shareOfShelf', inputs: { brandFacings: 16, totalFacings: 80 }, expected: 20 },
    },
    commonMistake:
      'Measuring trade-promotion success purely on "sell-in" shipments during discount windows—ignoring forward-buying (retailers/shoppers stockpiling early and creating a post-promo slump).',
    ripples: [
      {
        statement: 'Higher eye-level Share of Shelf → stronger physical availability and impulse trial',
        explanation:
          'Visibility inside the store directly converts mental availability created by brand and OOH ads.',
        type: 'directional',
      },
      {
        statement: 'Deep frequent TPRs erode baseline price anchoring and gross margin',
        explanation:
          'Compare promo lift against a baseline Holdout window to measure true incremental margin, not borrowed demand.',
        type: 'context',
      },
    ],
    formula: 'Share of Shelf (%) = (Brand Facings ÷ Total Category Facings) × 100',
    formulaVars: [
      { symbol: 'Brand Facings', meaning: 'Number of front-facing product units for your brand' },
      { symbol: 'Total Category Facings', meaning: 'All competing brand facings on that category shelf/set' },
    ],
    whenUp: 'Expands physical availability and protects shelf visibility against rival challengers.',
    whenDown: 'Signals distribution losses, out-of-stocks, or rivals outspending on trade terms and slotting.',
    relatedIds: ['out-of-home-advertising', 'grp-trp', 'holdout-test', 'price-anchoring'],
    tags: ['retail', 'cpg', 'trade', 'offline'],
  },
];
