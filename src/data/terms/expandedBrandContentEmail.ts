import type { TermRecord } from '../../types';

/**
 * Expanded curriculum terms — Tracks 7, 8, and 9 (63 verified terms, 21 per track):
 * - Track 7: brand-positioning
 * - Track 8: content-social
 * - Track 9: email-lifecycle
 */
export const EXPANDED_TERMS_A: TermRecord[] = [
  // =========================================================================
  // TRACK 7: BRAND & POSITIONING (21 terms)
  // =========================================================================
  {
    id: 'brand-awareness',
    term: 'Brand Awareness',
    trackId: 'brand-positioning',
    difficulty: 'foundation',
    dir: 'higher',
    origin: 'expanded',
    formula: '(Respondents Aware of Brand ÷ Total Surveyed) × 100',
    formulaVars: [
      { symbol: 'Respondents Aware of Brand', meaning: 'Sampled category buyers who can recall or recognize the brand' },
      { symbol: 'Total Surveyed', meaning: 'All eligible respondents in the target audience survey sample' },
    ],
    plainSummary: 'The share of a target audience that knows your brand exists and associates it with its category.',
    explanation:
      'Brand awareness measures whether potential buyers can recall your brand unprompted or recognize it when shown a logo, name, or cue. It sits at the foundation of demand creation because buyers cannot shortlist a brand they have never heard of. Awareness alone does not guarantee preference or purchase, so teams pair it with consideration and brand-lift tracking.',
    whyItMatters:
      'Without awareness, performance ads end up fighting solely over the small pool of buyers already searching for a solution. Broader awareness lowers friction for future campaigns by turning cold impressions into familiar names.',
    example: {
      scenario: 'An illustrative survey asks 800 category buyers whether they know Brand Alpha (aided or unaided), and 320 say yes.',
      calculation: '(320 ÷ 800) × 100',
      result: '40.0% brand awareness among the surveyed sample.',
      check: { fn: 'ratioPct', inputs: { part: 320, whole: 800 }, expected: 40 },
    },
    commonMistake:
      'Treating raw ad impressions or social reach as proof of awareness; exposure only becomes awareness if memory structures actually form.',
    ripples: [
      {
        statement: 'Unaided Awareness + Incremental Aided Recognition ↑ → Overall Brand Awareness ↑',
        explanation: 'Both spontaneous recall and prompted recognition contribute to the aware share of a surveyed audience.',
        type: 'math',
      },
      {
        statement: 'Brand Awareness ↑ → Branded Search & Direct Traffic tend to ↑',
        explanation: 'When more buyers know a brand exists, more of them seek it out directly when a need arises.',
        type: 'directional',
      },
      {
        statement: 'Awareness quality depends on category linkage',
        explanation: 'Fame without knowing what the brand sells creates curiosity or vanity recognition rather than purchase eligibility.',
        type: 'context',
      },
    ],
    whenUp: 'More category buyers enter the funnel already knowing the brand, improving receptivity to mid- and bottom-funnel messaging.',
    whenDown: 'Paid acquisition relies harder on educating strangers from scratch, which typically increases reliance on discounts or heavy repetition.',
    relatedIds: ['aided-vs-unaided-awareness', 'brand-recall', 'brand-recognition', 'mental-availability', 'brand-lift-study'],
    tags: ['brand', 'awareness', 'top-of-funnel', 'survey', 'memory'],
  },
  {
    id: 'aided-vs-unaided-awareness',
    term: 'Aided vs Unaided Awareness',
    trackId: 'brand-positioning',
    difficulty: 'foundation',
    dir: 'context',
    origin: 'expanded',
    formula: 'Awareness Gap = Aided Awareness % − Unaided Awareness %',
    formulaVars: [
      { symbol: 'Aided Awareness %', meaning: 'Share recognizing the brand from a prompted list or visual cue' },
      { symbol: 'Unaided Awareness %', meaning: 'Share naming the brand spontaneously without prompts' },
    ],
    plainSummary: 'The distinction between prompted brand recognition (aided) and unprompted spontaneous recall (unaided) in surveys.',
    explanation:
      'Unaided awareness asks respondents to name brands in a category with no list, capturing strong top-of-mind memory. Aided awareness then shows brand names or logos to check who recognizes them, which is always equal to or higher than unaided recall. Tracking both reveals whether buyers merely know your name when reminded or think of you on their own.',
    whyItMatters:
      'Different buying moments rely on different memory types: online searches and word-of-mouth reward unaided recall, while crowded retail shelves often reward aided recognition. Comparing the two guides whether creative should build category cues or sharpen distinctive packaging.',
    example: {
      scenario: 'In an illustrative category study, 64% of respondents recognize Brand Beta from a list (aided) while 18% name it unprompted (unaided).',
      calculation: '64% − 18%',
      result: '46 percentage-point gap between aided recognition and unaided recall.',
      check: { fn: 'diff', inputs: { a: 64, b: 18 }, expected: 46 },
    },
    commonMistake:
      'Mixing aided numbers from one quarter with unaided numbers from another, which creates artificial spikes or drops.',
    ripples: [
      {
        statement: 'Aided Awareness ≥ Unaided Awareness in the same survey sample',
        explanation: 'Every buyer who can recall a brand without prompts should recognize it when prompted, assuming consistent questionnaire flow.',
        type: 'math',
      },
      {
        statement: 'Sustained Category Entry Point messaging ↑ → Unaided Awareness tends to ↑',
        explanation: 'Repeatedly pairing the brand with buying situations strengthens unprompted memory retrieval.',
        type: 'directional',
      },
      {
        statement: 'Questionnaire order changes reported levels',
        explanation: 'Always ask unaided questions before showing any brand list or ad stimulus so prompts do not contaminate spontaneous recall.',
        type: 'context',
      },
    ],
    whenUp: 'A widening aided-minus-unaided gap indicates many buyers recognize the name on sight but do not retrieve it spontaneously yet.',
    whenDown: 'A narrowing gap at high levels signals the brand is moving from passive familiarity into active shortlist consideration.',
    relatedIds: ['brand-awareness', 'brand-recall', 'brand-recognition', 'brand-salience', 'category-entry-points-ceps'],
    tags: ['brand', 'survey', 'recall', 'recognition', 'measurement'],
  },
  {
    id: 'brand-recall',
    term: 'Brand Recall',
    trackId: 'brand-positioning',
    difficulty: 'core',
    dir: 'higher',
    origin: 'expanded',
    formula: '(Respondents Naming Brand Unprompted ÷ Total Surveyed) × 100',
    formulaVars: [
      { symbol: 'Respondents Naming Brand Unprompted', meaning: 'Buyers who retrieve the brand name from memory without seeing a list' },
      { symbol: 'Total Surveyed', meaning: 'Total target-category respondents completing the unaided question' },
    ],
    plainSummary: 'The ability of a buyer to pull your brand name from memory without seeing or hearing it first.',
    explanation:
      'Brand recall tests deep memory retrieval by giving only a category or need cue (for example, "Which accounting tools come to mind?"). Mentioning a brand first is tracked separately as top-of-mind awareness, while any unprompted mention counts toward total recall. Recall is harder to earn than recognition because it depends on repeated, well-linked memory associations.',
    whyItMatters:
      'When a buyer experiences a problem away from a store shelf or search ad, recall decides which brands get typed into Google or mentioned to a colleague. High recall protects organic demand when paid spend pauses.',
    example: {
      scenario: 'An illustrative B2B survey asks 1,000 finance managers to name payroll software from memory; 180 mention Brand Gamma.',
      calculation: '(180 ÷ 1,000) × 100',
      result: '18.0% unaided brand recall.',
      check: { fn: 'ratioPct', inputs: { part: 180, whole: 1000 }, expected: 18 },
    },
    commonMistake:
      'Assuming a clever ad tagline builds recall when the brand name itself appears briefly at the end and fails to register.',
    ripples: [
      {
        statement: 'Unprompted Mentions ↑ (same sample size) → Brand Recall % ↑',
        explanation: 'Recall is the direct percentage of surveyed buyers naming the brand without prompts.',
        type: 'math',
      },
      {
        statement: 'Share of Voice & Consistent Branding ↑ → Brand Recall tends to ↑',
        explanation: 'Greater reach and consistent brand cues strengthen retrieval pathways over time.',
        type: 'directional',
      },
      {
        statement: 'Recall matters most in out-of-store or early research moments',
        explanation: 'Categories purchased mainly via browsing shelves or marketplaces may lean more heavily on visual recognition.',
        type: 'context',
      },
    ],
    whenUp: 'More prospects think of the brand unprompted when a category need arises, supporting branded search and referrals.',
    whenDown: 'The brand falls off buyers’ mental shortlists, forcing heavier reliance on interception ads and promotions.',
    relatedIds: ['brand-awareness', 'aided-vs-unaided-awareness', 'brand-recognition', 'mental-availability', 'brand-salience'],
    tags: ['brand', 'recall', 'memory', 'research', 'awareness'],
  },
  {
    id: 'brand-recognition',
    term: 'Brand Recognition',
    trackId: 'brand-positioning',
    difficulty: 'foundation',
    dir: 'higher',
    origin: 'expanded',
    formula: '(Respondents Recognizing Brand Cue ÷ Total Surveyed) × 100',
    formulaVars: [
      { symbol: 'Respondents Recognizing Brand Cue', meaning: 'Buyers who identify the brand when shown its name, logo, or packaging' },
      { symbol: 'Total Surveyed', meaning: 'All eligible respondents exposed to the recognition prompt' },
    ],
    plainSummary: 'The ability of a buyer to confirm they know your brand when shown its name, logo, packaging, or audio cue.',
    explanation:
      'Brand recognition measures familiarity at the point of encounter rather than unprompted retrieval from memory. Because visual and verbal prompts assist the brain, recognition scores typically exceed recall scores. Strong recognition relies on distinctive visual identity elements maintained consistently across touchpoints.',
    whyItMatters:
      'In retail aisles, ecommerce marketplaces, and fast-scrolling social feeds, buyers make split-second choices among visible options. Being quickly recognized cuts cognitive effort and prevents ads from being misattributed to competitors.',
    example: {
      scenario: 'An illustrative packaging test shows an unlabelled bottle silhouette and color block to 800 shoppers; 560 correctly identify Brand Delta.',
      calculation: '(560 ÷ 800) × 100',
      result: '70.0% cue-based brand recognition.',
      check: { fn: 'ratioPct', inputs: { part: 560, whole: 800 }, expected: 70 },
    },
    commonMistake:
      'Redesigning logos, colors, and pack shapes frequently before assets accumulate enough repetition to become recognizable.',
    ripples: [
      {
        statement: 'Correct Cue Identifications ↑ (same panel) → Brand Recognition % ↑',
        explanation: 'Recognition is directly measured as the fraction of respondents correctly identifying the brand cue.',
        type: 'math',
      },
      {
        statement: 'Consistent Distinctive Brand Assets ↑ → Brand Recognition tends to ↑',
        explanation: 'Keeping colors, shapes, and sonic cues steady helps memory encode faster across channels.',
        type: 'directional',
      },
      {
        statement: 'Recognition can be inflated by acquiescence bias',
        explanation: 'Surveys often include fictional decoy brands to verify respondents are not claiming to know every option shown.',
        type: 'context',
      },
    ],
    whenUp: 'Shoppers spot the brand faster on shelves and in crowded ad feeds, improving visual stopping power and ad attribution.',
    whenDown: 'Brand messages blend into category clichés or get mistaken for better-known rivals.',
    relatedIds: ['brand-awareness', 'aided-vs-unaided-awareness', 'brand-recall', 'distinctive-brand-assets', 'physical-availability'],
    tags: ['brand', 'recognition', 'packaging', 'assets', 'awareness'],
  },
  {
    id: 'share-of-voice-sov',
    term: 'Share of Voice (SOV)',
    acronym: 'SOV',
    trackId: 'brand-positioning',
    secondaryTrackIds: ['paid-ads', 'analytics-pr'],
    difficulty: 'core',
    dir: 'higher',
    origin: 'expanded',
    formula: '(Brand Media Spend ÷ Total Category Media Spend) × 100',
    formulaVars: [
      { symbol: 'Brand Media Spend', meaning: 'Your brand’s paid media spend (or measured impressions/mentions) in the period' },
      { symbol: 'Total Category Media Spend', meaning: 'Combined spend (or impressions/mentions) across all competing brands in the category' },
    ],
    plainSummary: 'Your brand’s percentage share of total advertising spend, impressions, or conversation in its category.',
    explanation:
      'Share of Voice compares how loudly your brand speaks relative to competitors rather than looking at spend in isolation. Traditional media planning measures SOV using estimated category ad spend, while PR and social teams often compute a separate organic SOV from tracked mentions. Always keep the numerator and denominator on the same metric and market definition.',
    whyItMatters:
      'Doubling your budget still shrinks your visibility if rivals triple theirs during peak season. Tracking SOV explains why brand metrics can stall even when internal spend looks strong on a spreadsheet.',
    example: {
      scenario: 'An illustrative brand spends ₹200,000 on category ads in a quarter while total estimated category ad spend is ₹1,000,000.',
      calculation: '(200,000 ÷ 1,000,000) × 100',
      result: '20.0% paid Share of Voice.',
      check: { fn: 'sov', inputs: { brandSpend: 200000, categorySpend: 1000000 }, expected: 20 },
    },
    commonMistake:
      'Mixing spend-based SOV with impression-based or social-mention SOV in the same comparison, or ignoring indirect category competitors.',
    ripples: [
      {
        statement: 'Brand Spend ↑ (Category Spend fixed) → SOV ↑',
        explanation: 'With the denominator constant, increasing the brand numerator lifts SOV proportionally.',
        type: 'math',
      },
      {
        statement: 'Category Spend ↑ (Brand Spend fixed) → SOV ↓',
        explanation: 'Competitors spending more expands the denominator and dilutes a flat brand budget.',
        type: 'math',
      },
      {
        statement: 'SOV definition depends on data availability',
        explanation: 'Spend estimates rely on third-party media trackers and often miss dark social or private creator deals, so label the scope explicitly.',
        type: 'context',
      },
    ],
    whenUp: 'The brand captures a larger slice of category attention relative to rivals, setting up potential gains in awareness and ESOV.',
    whenDown: 'Competitors dominate category visibility, raising the risk of memory decay and lost market share over time.',
    relatedIds: ['excess-share-of-voice-esov', 'brand-awareness', 'mental-availability', 'brand-salience'],
    tags: ['brand', 'media', 'competition', 'sov', 'strategy'],
  },
  {
    id: 'excess-share-of-voice-esov',
    term: 'Excess Share of Voice (ESOV)',
    acronym: 'ESOV',
    trackId: 'brand-positioning',
    secondaryTrackIds: ['core-strategy', 'analytics-pr'],
    difficulty: 'advanced',
    dir: 'higher',
    origin: 'expanded',
    formula: 'ESOV = Share of Voice (%) − Share of Market (%)',
    formulaVars: [
      { symbol: 'Share of Voice (%)', meaning: 'Brand’s share of total category advertising voice', termId: 'share-of-voice-sov' },
      { symbol: 'Share of Market (%)', meaning: 'Brand’s share of total category revenue or sales volume' },
    ],
    plainSummary: 'The gap between a brand’s Share of Voice and its Share of Market, used as a growth indicator in brand planning.',
    explanation:
      'When a brand invests at a higher share of advertising voice than its current market share, its ESOV is positive; below its market share, ESOV is negative. Research by Les Binet and Peter Field using the IPA Databank reports an empirical correlation between positive ESOV and market share growth on average over time. It is a probabilistic planning relationship—not a guaranteed deterministic law—because creative effectiveness, pricing, distribution, and competitive retaliation strongly alter outcomes.',
    whyItMatters:
      'ESOV helps executives size brand budgets realistically against competitive reality instead of relying solely on an arbitrary percentage of sales. Maintaining a flat market share generally requires keeping voice roughly aligned with market size unless creative efficiency compensates.',
    example: {
      scenario: 'An illustrative brand holds a 20% paid Share of Voice while currently holding a 12% Share of Market.',
      calculation: '20% − 12%',
      result: '+8 percentage points of Excess Share of Voice (positive ESOV).',
      check: { fn: 'diff', inputs: { a: 20, b: 12 }, expected: 8 },
    },
    commonMistake:
      'Treating ESOV as a guaranteed formula for revenue growth regardless of creative quality, product availability, or price competitiveness.',
    ripples: [
      {
        statement: 'SOV ↑ (SOM fixed) → ESOV ↑',
        explanation: 'Because ESOV equals SOV minus SOM, any rise in SOV at constant market share increases ESOV point for point.',
        type: 'math',
      },
      {
        statement: 'Positive ESOV sustained over time → Market Share tends to ↑ (empirical correlation)',
        explanation: 'IPA Databank analyses associate positive ESOV with gradual share gains on average, though outcomes vary widely by execution.',
        type: 'directional',
      },
      {
        statement: 'Extra-effective creative amplifies effective ESOV',
        explanation: 'Memorable, distinctive creative and strong physical availability can stretch media budgets beyond raw spend parity.',
        type: 'context',
      },
    ],
    whenUp: 'The brand speaks louder than its current market footprint, creating tailwinds for gradual awareness and market share expansion if execution holds up.',
    whenDown: 'Negative ESOV signals under-investment relative to size; prolonged deficits often erode market share, especially for larger established brands.',
    relatedIds: ['share-of-voice-sov', 'mental-availability', 'physical-availability', 'brand-lift-study'],
    tags: ['brand', 'esov', 'budgeting', 'market-share', 'empirical'],
  },
  {
    id: 'mental-availability',
    term: 'Mental Availability',
    trackId: 'brand-positioning',
    secondaryTrackIds: ['core-strategy'],
    difficulty: 'core',
    dir: 'higher',
    origin: 'expanded',
    plainSummary: 'The likelihood that a buyer thinks of your brand across real-world buying situations.',
    explanation:
      'Popularized by Byron Sharp and the Ehrenberg-Bass Institute, mental availability reflects both the breadth of buying situations linked to a brand in memory (Category Entry Points) and the freshness of those links. Unlike narrow brand love, it focuses on simply being easily thought of when a need occurs. Brands build it through broad reach, consistent distinctive assets, and repeated links to relevant cues.',
    whyItMatters:
      'Most buyers in any category are not actively shopping at a given moment. When they finally enter the market, brands with stronger mental availability enter the shortlist immediately without relying purely on last-click bids.',
    example: {
      scenario: 'A beverage brand repeatedly sponsors post-workout running events, hot-weather commuter ads, and afternoon desk-break videos so buyers think of it across three distinct hydration moments.',
      result: 'Wider memory network linking the brand to multiple buying situations rather than a single occasion.',
    },
    commonMistake:
      'Confusing mental availability with simple logo awareness; knowing a logo exists does not help unless the brand surfaces during actual buying triggers.',
    ripples: [
      {
        statement: 'Mental Availability ↑ → Organic consideration & branded demand tend to ↑',
        explanation: 'Easier retrieval in more buying moments brings the brand into consideration sets naturally.',
        type: 'directional',
      },
      {
        statement: 'Mental Availability + Physical Availability → Buyer acquisition easier',
        explanation: 'Being easy to think of works best when paired with being easy to find and purchase.',
        type: 'directional',
      },
      {
        statement: 'Measured via CEP survey matrices, not a single ad-platform metric',
        explanation: 'Tracking requires periodic category-buyer surveys measuring which brands attach to each buying situation.',
        type: 'context',
      },
    ],
    whenUp: 'The brand comes to mind across more buyer occasions and geographies, reducing sole dependence on capturing existing search demand.',
    whenDown: 'Buyers default to competitors when needs arise, leaving paid search and discounting to shoulder acquisition.',
    relatedIds: ['physical-availability', 'category-entry-points-ceps', 'distinctive-brand-assets', 'brand-salience', 'brand-recall'],
    tags: ['brand', 'ehrenberg-bass', 'memory', 'growth', 'strategy'],
  },
  {
    id: 'physical-availability',
    term: 'Physical Availability',
    trackId: 'brand-positioning',
    secondaryTrackIds: ['core-strategy', 'funnel-cro'],
    difficulty: 'core',
    dir: 'higher',
    origin: 'expanded',
    plainSummary: 'How easy a brand is to find, access, and buy across retail shelves, search results, apps, and checkout flows.',
    explanation:
      'Physical availability covers presence (being stocked or listed where buyers shop), prominence (shelf height, search ranking, clear packaging), and portfolio fit (having the right size, tier, or pack format). Online, it includes marketplace listings, payment options, delivery speed, and site reliability. Even the most famous brand loses sales when it is out of stock or awkward to purchase.',
    whyItMatters:
      'Growth stalls if marketing sends motivated buyers toward friction-heavy, hidden, or unavailable purchase paths. Improving physical availability converts existing mental availability into completed transactions.',
    example: {
      scenario: 'A snack brand adds single-serve packs at convenience counters alongside family packs in supermarkets and enables 1-day marketplace delivery.',
      result: 'Higher purchase accessibility across impulse, weekly grocery, and online occasions.',
    },
    commonMistake:
      'Investing heavily in top-of-funnel brand ads while ignoring out-of-stock SKUs, missing payment methods, or buried marketplace listings.',
    ripples: [
      {
        statement: 'Distribution & In-Stock Coverage ↑ → Conversion of existing demand tends to ↑',
        explanation: 'Removing dead ends lets buyers who already want the brand complete a purchase immediately.',
        type: 'directional',
      },
      {
        statement: 'Physical Availability ↑ → Brand-campaign efficiency tends to ↑',
        explanation: 'Awareness ads waste less reach when exposed viewers can actually find and buy the product locally or online.',
        type: 'directional',
      },
      {
        statement: 'Takes both offline and digital forms',
        explanation: 'Digital physical availability includes app-store visibility, local payment rails, shipping coverage, and frictionless checkout.',
        type: 'context',
      },
    ],
    whenUp: 'More potential buyers encounter the brand effortlessly at buying moments, lifting sales velocity from existing demand.',
    whenDown: 'Stockouts, narrow distribution, or clunky checkout quietly hand ready buyers to available competitors.',
    relatedIds: ['mental-availability', 'brand-recognition', 'distinctive-brand-assets', 'brand-extension'],
    tags: ['brand', 'distribution', 'availability', 'retail', 'ecommerce'],
  },
  {
    id: 'category-entry-points-ceps',
    term: 'Category Entry Points (CEPs)',
    acronym: 'CEPs',
    trackId: 'brand-positioning',
    secondaryTrackIds: ['core-strategy'],
    difficulty: 'advanced',
    dir: 'higher',
    origin: 'expanded',
    plainSummary: 'The everyday situations, needs, feelings, and triggers that prompt a buyer to start shopping a category.',
    explanation:
      'Category Entry Points describe why, when, where, with whom, and how buyers enter a category—often summarized using the "5 Ws" (Why, When, Where, With whom, While/With what). Examples include "need a quick gift for a coworker" or "outgrowing spreadsheets for team billing." Linking a brand to multiple relevant CEPs builds durable mental availability.',
    whyItMatters:
      'Buyers rarely wake up thinking about product features; they react to a moment or problem. Messaging built around real CEPs intercepts more buying occasions and uncovers growth segments competitors overlook.',
    example: {
      scenario: 'A meal-delivery brand discovers three core CEPs through customer interviews: "late worknight with empty fridge," "hosting unexpected guests," and "recovery day after travel."',
      result: 'Three distinct creative hooks aligned directly to real triggers instead of generic "delicious food" ads.',
    },
    commonMistake:
      'Writing internal product-feature slogans instead of mapping the external situations that actually start a purchase journey.',
    ripples: [
      {
        statement: 'Number of Strongly Linked CEPs ↑ → Mental Availability tends to ↑',
        explanation: 'Covering more real buying triggers creates more memory routes back to the brand.',
        type: 'directional',
      },
      {
        statement: 'CEP Research → Sharper Creative & Content Pillars',
        explanation: 'Each verified entry point translates naturally into targeted ad angles, SEO topics, and landing-page headlines.',
        type: 'context',
      },
    ],
    whenUp: 'The brand attaches credibly to a broader set of category buying situations, enlarging its addressable pool of spontaneous demand.',
    whenDown: 'If trapped in a single niche CEP, growth slows once that occasion saturates or shifts seasonally.',
    relatedIds: ['mental-availability', 'brand-salience', 'brand-recall', 'aided-vs-unaided-awareness'],
    tags: ['brand', 'cep', 'positioning', 'ehrenberg-bass', 'creative-strategy'],
  },
  {
    id: 'distinctive-brand-assets',
    term: 'Distinctive Brand Assets',
    trackId: 'brand-positioning',
    secondaryTrackIds: ['creative-video'],
    difficulty: 'core',
    dir: 'higher',
    origin: 'expanded',
    formula: 'Fame % = (Buyers Linking Asset to Brand ÷ Total Surveyed) × 100',
    formulaVars: [
      { symbol: 'Buyers Linking Asset to Brand', meaning: 'Respondents who correctly tie the unbranded cue (color, shape, sound) to your brand' },
      { symbol: 'Total Surveyed', meaning: 'Total target-category sample tested on the unbranded asset' },
    ],
    plainSummary: 'Non-name cues—like colors, shapes, mascots, taglines, or sonic jingles—that uniquely trigger your brand in buyers’ minds.',
    explanation:
      'Distinctive brand assets stand in for or reinforce the brand name when attention is scarce. Research frameworks evaluate them on two axes: Fame (how many category buyers link the asset to your brand) and Uniqueness (how exclusively they link it to you rather than competitors). Strong assets require disciplined, long-term consistency across channels.',
    whyItMatters:
      'When viewers scroll past an ad in under a second or scan a shelf from across an aisle, distinctive visual or audio codes identify who is speaking immediately. Without them, ad spend risks crediting the category leader instead.',
    example: {
      scenario: 'An illustrative blind test removes the logo from a brand’s signature mascot and jingle; 750 of 1,000 category buyers still identify the brand (and rarely name rivals).',
      calculation: '(750 ÷ 1,000) × 100',
      result: '75.0% Fame score on the tested asset (pair with Uniqueness to confirm exclusivity).',
      check: { fn: 'ratioPct', inputs: { part: 750, whole: 1000 }, expected: 75 },
    },
    commonMistake:
      'Assuming a new color palette or slogan is "distinctive" because executives like it, without testing whether buyers actually associate it exclusively with the brand.',
    ripples: [
      {
        statement: 'Correct Asset-to-Brand Links ↑ (same sample) → Asset Fame % ↑',
        explanation: 'Fame is directly calculated from the proportion of surveyed buyers connecting the unbranded cue to your brand.',
        type: 'math',
      },
      {
        statement: 'Fame & Uniqueness ↑ → Ad Branding Efficiency & Recognition tend to ↑',
        explanation: 'More viewers correctly credit your ads, reducing wasted media impressions.',
        type: 'directional',
      },
      {
        statement: 'Consistency beats novelty in asset building',
        explanation: 'New marketers often refresh visual codes out of internal boredom just as buyers are finally learning them.',
        type: 'context',
      },
    ],
    whenUp: 'More ads, packs, and posts get attributed accurately to your brand within seconds—even before the logo appears.',
    whenDown: 'Generic aesthetics or frequent visual resets weaken memory links and increase competitor confusion.',
    relatedIds: ['brand-recognition', 'brand-guidelines-tone-of-voice', 'mental-availability', 'rebranding'],
    tags: ['brand', 'assets', 'creative', 'identity', 'recognition'],
  },
  {
    id: 'brand-architecture',
    term: 'Brand Architecture (Branded House / House of Brands)',
    trackId: 'brand-positioning',
    secondaryTrackIds: ['core-strategy', 'product-pricing'],
    difficulty: 'advanced',
    dir: 'context',
    origin: 'expanded',
    plainSummary: 'The organizational hierarchy defining how a company’s master brand, sub-brands, and product lines relate to each other.',
    explanation:
      'Brand architecture sits on a spectrum from a Branded House (one master brand spans every product, maximizing shared awareness and media efficiency) to a House of Brands (independent brands target separate segments, isolating positioning and reputational risk). Hybrid and Endorsed models sit in between, combining a parent endorsement with distinct product identities. The right structure depends on audience overlap, price tiers, and acquisition strategy.',
    whyItMatters:
      'Architecture dictates whether marketing dollars compound behind one name or get split across multiple identities. A mismatched structure either confuses buyers across conflicting price tiers or starves individual products of awareness budget.',
    example: {
      scenario: 'A consumer conglomerate sells luxury skincare and budget laundry detergent under separate names (House of Brands), whereas a cloud software suite sells docs, mail, and storage under one parent logo (Branded House).',
      result: 'Each portfolio matches brand separation or unity to audience expectations and budget efficiency.',
    },
    commonMistake:
      'Spawning a new standalone sub-brand for every product launch, scattering media budgets and forcing teams to build awareness from zero repeatedly.',
    ripples: [
      {
        statement: 'Leaning toward Branded House → Media & awareness efficiency tend to ↑',
        explanation: 'Every campaign reinforces one shared brand name and asset pool rather than splitting spend.',
        type: 'directional',
      },
      {
        statement: 'Leaning toward House of Brands → Risk & positioning isolation',
        explanation: 'A crisis or discount positioning in one brand is less likely to spill over onto sibling brands targeting other tiers.',
        type: 'context',
      },
    ],
    whenUp: 'Greater unification (more Branded House) concentrates equity and lowers launch costs for aligned offerings, though it concentrates reputational risk.',
    whenDown: 'Greater separation (more House of Brands) protects distinct positioning and price integrity, though it demands separate marketing investments.',
    relatedIds: ['brand-extension', 'rebranding', 'co-branding', 'distinctive-brand-assets'],
    tags: ['brand', 'architecture', 'portfolio', 'strategy', 'sub-brands'],
  },
  {
    id: 'brand-lift-study',
    term: 'Brand Lift Study',
    trackId: 'brand-positioning',
    secondaryTrackIds: ['analytics-pr', 'paid-ads'],
    difficulty: 'core',
    dir: 'higher',
    origin: 'expanded',
    formula: 'Brand Lift (pp) = Exposed Group Positive % − Control Group Positive %',
    formulaVars: [
      { symbol: 'Exposed Group Positive %', meaning: 'Share of ad-exposed respondents answering positively (recall, awareness, favorability, or intent)' },
      { symbol: 'Control Group Positive %', meaning: 'Share of matched unexposed holdout respondents answering positively' },
    ],
    plainSummary: 'A controlled survey experiment comparing ad-exposed and unexposed audiences to measure true incremental brand impact.',
    explanation:
      'Brand lift studies randomize eligible viewers into a test group eligible to see the campaign and a holdout control group prevented from seeing it. Both groups receive short survey questions measuring metrics such as ad recall, awareness, consideration, or purchase intent. The difference in positive responses isolates the lift caused by the ads rather than baseline popularity.',
    whyItMatters:
      'Click-through rates miss viewers who never click an ad yet remember the brand weeks later. Lift studies give upper-funnel teams causal evidence to justify or refine creative and media mix.',
    example: {
      scenario: 'In an illustrative video-campaign lift study, 42% of exposed respondents recall the brand compared with 36% of the randomized holdout group.',
      calculation: '42% − 36%',
      result: '+6.0 percentage points of incremental brand lift (confirm statistical significance before acting).',
      check: { fn: 'diff', inputs: { a: 42, b: 36 }, expected: 6 },
    },
    commonMistake:
      'Interpreting tiny point differences as wins without checking sample size, confidence intervals, or whether the campaign had sufficient reach.',
    ripples: [
      {
        statement: 'Exposed % ↑ (Control % fixed) → Measured Brand Lift ↑',
        explanation: 'Lift is defined mathematically as the percentage-point gap between test and holdout positive rates.',
        type: 'math',
      },
      {
        statement: 'Clearer Branding & Sufficient Reach → Statistical power to detect lift tends to ↑',
        explanation: 'Well-branded creative delivered broadly widens both effect size and sample detectability.',
        type: 'directional',
      },
      {
        statement: 'Self-reported intent is not identical to revenue',
        explanation: 'Survey lift proves perceptual movement, which should still be triangulated with sales, search lift, or holdout revenue tests.',
        type: 'context',
      },
    ],
    whenUp: 'Stronger positive lift shows the campaign moved attitudes or memory beyond what would have happened organically.',
    whenDown: 'Flat or non-significant lift signals weak creative branding, insufficient frequency, wrong audience targeting, or already-saturated baselines.',
    relatedIds: ['brand-awareness', 'brand-affinity', 'excess-share-of-voice-esov', 'brand-salience'],
    tags: ['brand', 'measurement', 'experiment', 'survey', 'incrementality'],
  },
  {
    id: 'brand-guidelines-tone-of-voice',
    term: 'Brand Guidelines & Tone of Voice',
    trackId: 'brand-positioning',
    difficulty: 'foundation',
    dir: 'context',
    origin: 'expanded',
    plainSummary: 'The documented visual and verbal rules that keep a brand recognizable and coherent across channels and teams.',
    explanation:
      'Brand guidelines codify logo usage, color palettes, typography, imagery principles, and layout spacing. Tone of voice defines how the brand speaks—such as warm versus formal, plainspoken versus technical—including phrasing examples and words to avoid. Together they let internal teams, agencies, and creators produce distinct work without diluting identity.',
    whyItMatters:
      'As headcount and channels multiply, ad-hoc choices rapidly fragment how a brand looks and sounds. Consistent rules protect memory cues while speeding up review and onboarding.',
    example: {
      scenario: 'A fintech team pairs its visual color/type guide with a voice table showing "Say: Your payout arrives Tuesday" instead of "Disbursement processing will execute within standard SLA windows."',
      result: 'Support emails, product UI, and social ads sound like the same helpful brand.',
    },
    commonMistake:
      'Writing restrictive 100-page PDFs full of abstract adjectives ("bold, innovative, human") with no concrete do/don’t examples or flexibility for social channels.',
    ripples: [
      {
        statement: 'Clear, Used Guidelines → Cross-channel consistency tends to ↑',
        explanation: 'Shared standards reduce off-brand execution across paid, organic, email, and sales decks.',
        type: 'directional',
      },
      {
        statement: 'Voice stays steady; tone adapts by context',
        explanation: 'A playful brand stays clear and empathetic during an outage or refund dispute rather than cracking jokes.',
        type: 'context',
      },
    ],
    whenUp: 'Stronger clarity and adoption accelerate production and strengthen distinctive brand assets across teams.',
    whenDown: 'Overly rigid or neglected rules either bottleneck creative output or let every channel invent a competing personality.',
    relatedIds: ['distinctive-brand-assets', 'brand-promise', 'rebranding', 'employee-generated-content-egc'],
    tags: ['brand', 'guidelines', 'voice', 'copywriting', 'identity'],
  },
  {
    id: 'brand-affinity',
    term: 'Brand Affinity',
    trackId: 'brand-positioning',
    difficulty: 'core',
    dir: 'higher',
    origin: 'expanded',
    formula: '(Aware Respondents Expressing Favorable Preference ÷ Aware Respondents Surveyed) × 100',
    formulaVars: [
      { symbol: 'Aware Respondents Expressing Favorable Preference', meaning: 'Buyers who know the brand and hold positive warmth, trust, or preference toward it' },
      { symbol: 'Aware Respondents Surveyed', meaning: 'All respondents familiar enough with the brand to evaluate attitude' },
    ],
    plainSummary: 'The emotional warmth, trust, and positive preference buyers hold toward a brand they already know.',
    explanation:
      'While awareness asks whether people know you exist, brand affinity asks how positively they feel about you and whether they prefer you over comparable options. Affinity builds slowly through reliable product experiences, aligned messaging, helpful content, and fair customer service. Note that high affinity among a tiny niche matters differently than moderate affinity across the full market.',
    whyItMatters:
      'Positive affinity reduces buyer skepticism, supports word-of-mouth recommendations, and cushions price sensitivity during competitive promotions. It bridges awareness into repeat loyalty and advocacy.',
    example: {
      scenario: 'In an illustrative attitude tracker among 600 brand-aware buyers, 240 rate the brand favorably and say they would actively recommend or choose it again.',
      calculation: '(240 ÷ 600) × 100',
      result: '40.0% favorable affinity among aware respondents.',
      check: { fn: 'ratioPct', inputs: { part: 240, whole: 600 }, expected: 40 },
    },
    commonMistake:
      'Mistaking high affinity among current customers for broad market strength; existing buyers naturally rate brands they chose more warmly.',
    ripples: [
      {
        statement: 'Favorable Ratings ↑ (same aware base) → Brand Affinity % ↑',
        explanation: 'Calculated directly from the proportion of aware respondents expressing positive preference.',
        type: 'math',
      },
      {
        statement: 'Brand Affinity ↑ → Organic referrals & repeat consideration tend to ↑',
        explanation: 'Buyers who trust and like a brand are more inclined to recommend it and come back.',
        type: 'directional',
      },
      {
        statement: 'Product reality caps marketing-built affinity',
        explanation: 'Heartwarming campaigns cannot sustain affinity if shipping, support, or product quality disappoints.',
        type: 'context',
      },
    ],
    whenUp: 'Stronger sentiment lowers resistance to trials, upgrades, and full-price purchases.',
    whenDown: 'Falling affinity warns of broken brand promises, poor customer service, or mounting competitive dissatisfaction.',
    relatedIds: ['brand-promise', 'brand-purpose', 'brand-lift-study', 'brand-awareness', 'community-led-growth-clg'],
    tags: ['brand', 'affinity', 'sentiment', 'trust', 'preference'],
  },
  {
    id: 'brand-extension',
    term: 'Brand Extension',
    trackId: 'brand-positioning',
    secondaryTrackIds: ['core-strategy', 'product-pricing'],
    difficulty: 'core',
    dir: 'context',
    origin: 'expanded',
    plainSummary: 'Launching a product or service in a new category using an established brand name to borrow existing equity and trust.',
    explanation:
      'A brand extension leverages an existing brand’s awareness and credibility to reduce the cost of entering an adjacent market—for example, a running-shoe brand releasing running watches or recovery apparel. Extensions succeed fastest when buyers perceive a logical fit between the original expertise and the new category. Over-stretching into unrelated categories can dilute what the parent brand stands for.',
    whyItMatters:
      'Building a new standalone brand from scratch demands heavy media spend and years of trust-building. Well-chosen extensions expand addressable revenue and lift lifetime value among existing customers.',
    example: {
      scenario: 'A popular cast-iron cookware maker introduces enameled Dutch ovens and silicone oven mitts under its existing name rather than forming a new company.',
      result: 'Immediate credibility and retail buyer interest carried over from existing kitchen trust.',
    },
    commonMistake:
      'Assuming customer goodwill grants permission to sell anything, leading to low-fit extensions that confuse buyers and weaken core perception.',
    ripples: [
      {
        statement: 'High Perceived Fit → Trial adoption tends to ↑ with lower launch spend',
        explanation: 'Familiarity and relevant quality cues speed up early buyer trust.',
        type: 'directional',
      },
      {
        statement: 'Shared name carries bidirectional risk',
        explanation: 'A defective or off-positioning extension can hurt the flagship brand’s reputation just as a strong one reinforces it.',
        type: 'context',
      },
    ],
    whenUp: 'Disciplined adjacent extensions enlarge customer share-of-wallet and compound parent-brand equity.',
    whenDown: 'Excessive or mismatched extensions blur positioning and drain focus from the core profit driver.',
    relatedIds: ['brand-architecture', 'co-branding', 'physical-availability', 'brand-promise'],
    tags: ['brand', 'extension', 'growth', 'portfolio', 'strategy'],
  },
  {
    id: 'rebranding',
    term: 'Rebranding',
    trackId: 'brand-positioning',
    difficulty: 'advanced',
    dir: 'context',
    origin: 'expanded',
    plainSummary: 'Updating a brand’s name, visual identity, positioning, or messaging to reflect a major strategic shift or fix equity issues.',
    explanation:
      'Rebranding ranges from a light refresh (modernizing typography or packaging while preserving core recognition assets) to a full overhaul (new name, logo, and positioning after a merger, pivot, or serious reputational break). Because existing buyers rely on visual shortcuts, full rebrands temporarily erase accumulated memory equity and carry real short-term recognition risk. Smart teams audit which distinctive assets still carry value before discarding them.',
    whyItMatters:
      'Done for sound strategic reasons—like entering enterprise markets or unifying acquired companies—a rebrand unlocks new segments. Done prematurely out of internal fatigue, it destroys hard-earned recognition and search equity.',
    example: {
      scenario: 'Two merged regional logistics firms retire their old names, redirect legacy domains carefully, and preserve their familiar fleet color accent so existing shippers recognize the continuity.',
      result: 'Unified market story with lower customer-confusion risk during the transition.',
    },
    commonMistake:
      'Changing brand name, colors, logo, and URLs abruptly without customer communication or SEO redirects, causing drops in recognition and organic traffic.',
    ripples: [
      {
        statement: 'Discarding High-Fame Assets → Short-term Recognition tends to ↓',
        explanation: 'Buyers must relearn new visual cues before ads and packs register automatically again.',
        type: 'directional',
      },
      {
        statement: 'Evolution vs revolution is a risk trade-off',
        explanation: 'Preserving core colors or naming elements softens transition loss compared with a clean-slate relaunch.',
        type: 'context',
      },
    ],
    whenUp: 'Greater scope (deeper overhaul) can reset outdated perceptions or unify M&A portfolios, at higher execution cost and risk.',
    whenDown: 'Lighter evolutionary refreshes protect existing memory structures while polishing execution.',
    relatedIds: ['distinctive-brand-assets', 'brand-recognition', 'brand-guidelines-tone-of-voice', 'brand-architecture'],
    tags: ['brand', 'rebrand', 'identity', 'risk', 'strategy'],
  },
  {
    id: 'brand-purpose',
    term: 'Brand Purpose',
    trackId: 'brand-positioning',
    difficulty: 'foundation',
    dir: 'context',
    origin: 'expanded',
    plainSummary: 'The broader reason a company claims to exist beyond generating profit, guiding long-term decisions and culture.',
    explanation:
      'Brand purpose articulates the meaningful impact a business aims to have for customers, society, or an industry—such as democratizing access to a skill or reducing packaging waste. It differs from a tagline or CSR donation campaign because it only earns credibility when reflected in product choices, pricing, and operations. For many everyday purchases, functional reliability and availability still outweigh lofty purpose claims.',
    whyItMatters:
      'An authentic, operationalized purpose can align internal teams, attract values-aligned talent, and differentiate products where functional specs look nearly identical. Conversely, overstated or hypocritical purpose messaging quickly invites skepticism.',
    example: {
      scenario: 'An outdoor gear maker states a repair-and-longevity purpose and backs it up with free lifetime mending programs and recycled material sourcing.',
      result: 'Consistent operational proof rather than purely decorative campaign copy.',
    },
    commonMistake:
      'Bolting a grand social-justice slogan onto an unrelated commodity product whose day-to-day operations contradict the claim.',
    ripples: [
      {
        statement: 'Purpose backed by operational proof → Brand Affinity & Employer Brand tend to ↑',
        explanation: 'Consistent actions reinforce credibility with both customers and prospective employees.',
        type: 'directional',
      },
      {
        statement: 'Purpose is not a substitute for core product fit',
        explanation: 'Buyers rarely choose an inconvenient, poor-performing product solely for its mission statement.',
        type: 'context',
      },
    ],
    whenUp: 'Stronger authenticity aligns culture, partners, and customers around shared priorities.',
    whenDown: 'When purpose disconnects from reality, cynicism and accusations of performative marketing erode trust.',
    relatedIds: ['brand-promise', 'brand-affinity', 'employer-branding', 'brand-guidelines-tone-of-voice'],
    tags: ['brand', 'purpose', 'mission', 'trust', 'culture'],
  },
  {
    id: 'brand-promise',
    term: 'Brand Promise',
    trackId: 'brand-positioning',
    secondaryTrackIds: ['core-strategy'],
    difficulty: 'foundation',
    dir: 'context',
    origin: 'expanded',
    plainSummary: 'The core value or experience customers can reliably expect every single time they interact with your brand.',
    explanation:
      'A brand promise translates positioning into an operational commitment—for instance, effortless reliability, transparent pricing, or rapid delivery. It lives in product quality, checkout clarity, and customer support just as much as in advertising copy. Every kept interaction builds trust; every broken interaction weakens equity faster than ads can repair it.',
    whyItMatters:
      'Marketing sets expectations, while product and operations deliver them. Clear alignment around the brand promise prevents campaigns from over-promising and guides service teams on what to prioritize.',
    example: {
      scenario: 'A cloud backup company anchors its promise on "zero-effort recovery in minutes" and designs onboarding, status alerts, and support SLAs explicitly around restore speed.',
      result: 'Expectation set in ads matches what customers actually experience during an incident.',
    },
    commonMistake:
      'Writing vague, unprovable promises ("we deliver excellence") or letting ad teams promise speed/features that fulfillment cannot consistently meet.',
    ripples: [
      {
        statement: 'Kept Promises over repeat uses → Brand Affinity & Trust tend to ↑',
        explanation: 'Reliability turns trial claims into credible, lived reputation.',
        type: 'directional',
      },
      {
        statement: 'Promise-delivery gap erodes campaigns',
        explanation: 'Stronger advertising that brings more buyers to an unkept promise accelerates negative word of mouth.',
        type: 'context',
      },
    ],
    whenUp: 'Consistently exceeding a clear, focused promise deepens credibility and repeat buying.',
    whenDown: 'Frequent misses drive dissatisfaction, churn, and unfavorable reviews.',
    relatedIds: ['brand-purpose', 'brand-affinity', 'brand-guidelines-tone-of-voice', 'post-purchase-flow'],
    tags: ['brand', 'promise', 'cx', 'positioning', 'trust'],
  },
  {
    id: 'brand-salience',
    term: 'Brand Salience',
    trackId: 'brand-positioning',
    secondaryTrackIds: ['core-strategy'],
    difficulty: 'advanced',
    dir: 'higher',
    origin: 'expanded',
    formula: 'CEP Salience % = (Target Buyers Linking Brand to Trigger ÷ Total Category Buyers) × 100',
    formulaVars: [
      { symbol: 'Target Buyers Linking Brand to Trigger', meaning: 'Surveyed buyers who recall or associate the brand when prompted with a specific buying situation' },
      { symbol: 'Total Category Buyers', meaning: 'All eligible category buyers evaluated in the survey' },
    ],
    plainSummary: 'The prominence and speed with which a brand comes to mind specifically during a buying moment.',
    explanation:
      'Brand salience goes one step beyond general awareness by asking whether a brand is prominent *at the moment of choice*—linked to the right cues rather than merely recognized in isolation. It is closely tied to mental availability and often measured across multiple Category Entry Points. A brand can be famous in pop culture yet suffer low salience in actual purchase moments.',
    whyItMatters:
      'Buyers satisfice rather than researching every option exhaustively. High salience places your brand in the tiny mental shortlist formed during the first moments of a purchase.',
    example: {
      scenario: 'An illustrative survey asks 1,000 category buyers which brands come to mind when "needing a same-day replacement charger during travel"; 300 name Brand Epsilon.',
      calculation: '(300 ÷ 1,000) × 100',
      result: '30.0% brand salience for that specific travel-replacement CEP.',
      check: { fn: 'ratioPct', inputs: { part: 300, whole: 1000 }, expected: 30 },
    },
    commonMistake:
      'Using "brand salience" as a synonym for generic fame or social buzz without anchoring it to specific purchase situations.',
    ripples: [
      {
        statement: 'Brand-to-Trigger Links ↑ (same sample) → CEP Salience % ↑',
        explanation: 'Directly reflects the share of buyers retrieving the brand for that cue.',
        type: 'math',
      },
      {
        statement: 'Brand Salience ↑ → Shortlist Inclusion Rate tends to ↑',
        explanation: 'Being prominently linked to buying moments increases the odds of being evaluated.',
        type: 'directional',
      },
      {
        statement: 'Salience varies dramatically by situation',
        explanation: 'One brand can dominate emergency purchases while trailing completely in planned gift purchases.',
        type: 'context',
      },
    ],
    whenUp: 'The brand springs to mind quickly when relevant buying triggers occur, lowering friction at early consideration.',
    whenDown: 'Buyers may still recognize the logo if shown, yet overlook the brand when actually ready to buy.',
    relatedIds: ['mental-availability', 'category-entry-points-ceps', 'brand-recall', 'aided-vs-unaided-awareness', 'share-of-voice-sov'],
    tags: ['brand', 'salience', 'cep', 'shortlist', 'memory'],
  },
  {
    id: 'co-branding',
    term: 'Co-Branding',
    trackId: 'brand-positioning',
    secondaryTrackIds: ['content-social'],
    difficulty: 'core',
    dir: 'context',
    origin: 'expanded',
    plainSummary: 'A strategic partnership where two distinct brands jointly market a product, feature, or campaign under both names.',
    explanation:
      'Co-branding combines each partner’s audience reach, credibility, and distinctive equity into one shared offering—such as a co-branded credit card, limited-edition apparel drop, or native software integration. Successful partnerships pair complementary strengths and overlapping target buyers rather than direct competitors. Contracts should specify visual control, revenue splits, data ownership, and exit terms upfront.',
    whyItMatters:
      'Partnering lets brands borrow trust and distribution in adjacent audiences far faster than cold advertising alone. However, reputational missteps by either partner immediately reflect on the other.',
    example: {
      scenario: 'An outdoor footwear brand partners with a waterproof-membrane fabric specialist to launch a co-branded trail shoe highlighted on both companies’ channels.',
      result: 'Both brands share technical credibility and cross-pollinate loyal customer bases.',
    },
    commonMistake:
      'Partnering solely for headline PR with a brand whose audience, quality bar, or pricing tier clashes with your own.',
    ripples: [
      {
        statement: 'Complementary Audience Fit → Shared Reach & Credibility tend to ↑',
        explanation: 'Each brand introduces the other to warm buyers who already trust the endorsing partner.',
        type: 'directional',
      },
      {
        statement: 'Dual branding shares downside risk too',
        explanation: 'Quality failures or controversies at Partner B can spill onto Partner A during and after the collaboration.',
        type: 'context',
      },
    ],
    whenUp: 'Strong, well-matched partnerships expand reach and reinforce brand attributes on both sides.',
    whenDown: 'Mismatched or overused collaborations dilute positioning and create partner-dependency risk.',
    relatedIds: ['brand-extension', 'brand-architecture', 'product-seeding', 'brand-affinity'],
    tags: ['brand', 'partnerships', 'co-branding', 'distribution', 'equity'],
  },
  {
    id: 'employer-branding',
    term: 'Employer Branding',
    trackId: 'brand-positioning',
    secondaryTrackIds: ['content-social'],
    difficulty: 'foundation',
    dir: 'higher',
    origin: 'expanded',
    plainSummary: 'How current employees, former staff, and prospective candidates perceive a company as a place to work.',
    explanation:
      'Employer branding covers the Employee Value Proposition (EVP), career-site storytelling, interview experience, leadership transparency, and authentic employee voices. It is shaped continuously by workplace reality—including public review sites and alumni commentary—not just recruiting ads. Strong alignment between internal culture and external consumer branding makes both more credible.',
    whyItMatters:
      'High-performing talent directly impacts product quality, customer experience, and execution speed. A credible employer brand expands qualified applicant pools and reduces recruiting friction.',
    example: {
      scenario: 'An engineering-led software company publishes honest technical post-mortems, transparent salary bands, and employee-authored project stories on its careers hub.',
      result: 'Candidates arrive better informed and aligned with actual team norms before applying.',
    },
    commonMistake:
      'Staging overly polished recruiting videos celebrating "perks" that contradict employee reviews and everyday management behavior.',
    ripples: [
      {
        statement: 'Employer Brand Strength ↑ → Qualified inbound applications & acceptance rates tend to ↑',
        explanation: 'Clear, trusted workplace reputation lowers skepticism among prospective candidates.',
        type: 'directional',
      },
      {
        statement: 'Internal employees shape external consumer trust too',
        explanation: 'Candid employee voices often feed into Employee-Generated Content and broader brand perception.',
        type: 'context',
      },
    ],
    whenUp: 'Stronger talent reputation attracts better-fit candidates and supports smoother retention and internal advocacy.',
    whenDown: 'Weak or inconsistent reputation pushes up recruiting effort and drives attrition when expectations mismatch reality.',
    relatedIds: ['employee-generated-content-egc', 'brand-purpose', 'brand-promise', 'brand-affinity'],
    tags: ['brand', 'recruiting', 'culture', 'evp', 'talent'],
  },
  // =========================================================================
  // TRACK 8: CONTENT, SOCIAL & COMMUNITY (21 terms)
  // =========================================================================
  {
    id: 'engagement-rate',
    term: 'Engagement Rate',
    trackId: 'content-social',
    difficulty: 'foundation',
    dir: 'higher',
    origin: 'expanded',
    formula: '(Total Engagements ÷ Reach, Impressions, or Followers) × 100',
    formulaVars: [
      { symbol: 'Total Engagements', meaning: 'Combined interactions counted (likes, comments, shares, saves, or clicks depending on platform definition)' },
      { symbol: 'Reach / Impressions / Followers', meaning: 'Chosen denominator—keep identical across every comparison' },
    ],
    plainSummary: 'The percentage of people who saw a post (or follow an account) and actively interacted with it.',
    explanation:
      'Engagement rate normalizes raw interaction counts by audience size or exposure so small and large accounts can be compared fairly. Platforms and reporting tools define both the numerator (some include clicks or video views; others count only reactions, comments, shares, and saves) and the denominator (reach, impressions, or followers) differently. Always state which formula you are using before comparing channels or periods.',
    whyItMatters:
      'Raw follower counts easily hide dormant or low-relevance audiences. Engagement rate reveals whether content actually resonates with viewers and feeds positive signals into algorithmic distribution.',
    example: {
      scenario: 'An illustrative carousel post reaches 15,000 unique accounts and receives 450 combined likes, comments, saves, and shares (engagement rate by reach).',
      calculation: '(450 ÷ 15,000) × 100',
      result: '3.0% engagement rate by reach.',
      check: { fn: 'engagementRate', inputs: { engagements: 450, denominator: 15000 }, expected: 3 },
    },
    commonMistake:
      'Comparing Engagement Rate by Reach on one report against Engagement Rate by Followers on another, which drastically shifts the percentage.',
    ripples: [
      {
        statement: 'Engagements ↑ (same Reach denominator) → Engagement Rate ↑',
        explanation: 'More interactions over an identical exposure base increase the ratio directly.',
        type: 'math',
      },
      {
        statement: 'Weighted Engagements (saves/shares) ↑ → Algorithmic Feed Distribution tends to ↑',
        explanation: 'Stronger interaction signals often encourage platforms to test the post with wider audiences.',
        type: 'directional',
      },
      {
        statement: 'Rage-bait inflates engagement without building trust',
        explanation: 'Angry comment threads boost raw engagement rate while potentially damaging brand affinity and buyer intent.',
        type: 'context',
      },
    ],
    whenUp: 'Content is prompting stronger audience response relative to exposure—still verify whether interactions come from target buyers.',
    whenDown: 'Weak hooks, mismatched topics, or rising exposure to colder non-followers may be diluting interaction intensity.',
    relatedIds: ['save-rate', 'share-rate', 'amplification-rate', 'algorithmic-feed-distribution', 'impressions-vs-reach-social'],
    tags: ['social', 'engagement', 'content', 'metrics', 'analytics'],
  },
  {
    id: 'save-rate',
    term: 'Save Rate',
    trackId: 'content-social',
    difficulty: 'core',
    dir: 'higher',
    origin: 'expanded',
    formula: '(Saves ÷ Reach or Impressions) × 100',
    formulaVars: [
      { symbol: 'Saves', meaning: 'Number of times users bookmarked the post for later reference' },
      { symbol: 'Reach or Impressions', meaning: 'Total unique accounts reached (or total impressions, stated explicitly)' },
    ],
    plainSummary: 'The percentage of viewers who bookmark a post to revisit later, signaling high reference value.',
    explanation:
      'Unlike a casual tap on a like button, a save signals deliberate future utility—such as a checklist, tutorial, template, or product comparison worth keeping. Save rate tracks how often exposure converts into bookmarks, typically using reach as the denominator on Instagram, TikTok, or LinkedIn. It is especially diagnostic for educational and product-discovery content.',
    whyItMatters:
      'Posts with high save rates often continue earning attention after initial feed decay because buyers return when ready to act. Saves also distinguish genuinely useful content from purely entertaining scroll-stoppers.',
    example: {
      scenario: 'An illustrative how-to skincare routine graphic reaches 12,000 unique accounts and generates 240 saves.',
      calculation: '(240 ÷ 12,000) × 100',
      result: '2.0% save rate by reach.',
      check: { fn: 'ratioPct', inputs: { part: 240, whole: 12000 }, expected: 2 },
    },
    commonMistake:
      'Judging tutorial or reference content purely on likes and discarding high-save posts that quietly drove repeat visits and buying consideration.',
    ripples: [
      {
        statement: 'Saves ↑ (same Reach) → Save Rate ↑',
        explanation: 'Bookmarked count sits directly in the numerator of Save Rate.',
        type: 'math',
      },
      {
        statement: 'High Save Rate → Delayed consideration & evergreen revisit behavior tend to ↑',
        explanation: 'Viewers bookmarking guides or products often revisit them when entering an active purchase moment.',
        type: 'directional',
      },
      {
        statement: 'Format strongly influences saving habits',
        explanation: 'Dense checklists and step-by-step carousels earn saves more naturally than time-sensitive news updates.',
        type: 'context',
      },
    ],
    whenUp: 'Content delivers practical reference value strong enough that viewers want it accessible again.',
    whenDown: 'Posts may be fleetingly enjoyable or overly promotional without giving buyers a concrete takeaway worth keeping.',
    relatedIds: ['engagement-rate', 'share-rate', 'evergreen-content', 'content-pillar', 'zero-click-content'],
    tags: ['social', 'saves', 'bookmarks', 'content', 'utility'],
  },
  {
    id: 'share-rate',
    term: 'Share Rate',
    trackId: 'content-social',
    difficulty: 'core',
    dir: 'higher',
    origin: 'expanded',
    formula: '(Shares ÷ Reach or Impressions) × 100',
    formulaVars: [
      { symbol: 'Shares', meaning: 'Total sends/shares (public reposts plus private DM sends where platforms report them)' },
      { symbol: 'Reach or Impressions', meaning: 'Unique accounts reached (or total impressions, stated explicitly)' },
    ],
    plainSummary: 'The percentage of viewers who send or share a post with someone else, measuring word-of-mouth resonance.',
    explanation:
      'Share rate captures both public reposts and, on platforms that expose the count, private sends via direct message or messaging apps. Because sharing puts a viewer’s own reputation behind the content, it acts as a stronger endorsement signal than a passive like. High-share formats typically articulate a relatable truth, useful insight, surprising data point, or helpful recommendation.',
    whyItMatters:
      'Shares push content into new social circles—including private group chats and DMs—without additional paid media spend. That makes share rate a leading indicator of organic reach expansion.',
    example: {
      scenario: 'An illustrative short video reaches 10,000 accounts and earns 150 combined DM sends and reposts.',
      calculation: '(150 ÷ 10,000) × 100',
      result: '1.5% share rate by reach.',
      check: { fn: 'ratioPct', inputs: { part: 150, whole: 10000 }, expected: 1.5 },
    },
    commonMistake:
      'Assuming share counts capture 100% of sharing; screenshots and copy-pasted links often evade native share buttons and feed Dark Social.',
    ripples: [
      {
        statement: 'Shares ↑ (same Reach) → Share Rate ↑',
        explanation: 'Total share actions divided by reach or impressions defines the rate.',
        type: 'math',
      },
      {
        statement: 'Share Rate ↑ → Organic Reach & Dark Social referrals tend to ↑',
        explanation: 'Every send introduces the brand to new people who may never have seen the original feed post.',
        type: 'directional',
      },
      {
        statement: 'Public reposts vs private DM sends carry different intent',
        explanation: 'A product link sent privately to a friend often signals higher buying relevance than a humorous meme reposted broadly.',
        type: 'context',
      },
    ],
    whenUp: 'Content resonates strongly enough that viewers attach their social credibility to pass it along.',
    whenDown: 'Posts feel generic, self-promotional, or lack a clear insight someone wants to send to a friend or colleague.',
    relatedIds: ['amplification-rate', 'save-rate', 'dark-social', 'organic-reach', 'viral-coefficient-k-factor'],
    tags: ['social', 'shares', 'virality', 'distribution', 'word-of-mouth'],
  },
  {
    id: 'amplification-rate',
    term: 'Amplification Rate',
    trackId: 'content-social',
    difficulty: 'advanced',
    dir: 'higher',
    origin: 'expanded',
    formula: '(Public Reposts or Shares per Post ÷ Total Followers) × 100',
    formulaVars: [
      { symbol: 'Public Reposts or Shares', meaning: 'Actions that broadcast the post onto another user’s public feed (repost, retweet, reshare)' },
      { symbol: 'Total Followers', meaning: 'Account follower count during the reporting period (often averaged across posts)' },
    ],
    plainSummary: 'The rate at which followers publicly reshare your content to their own networks relative to follower count.',
    explanation:
      'Originally framed in social analytics (notably by Avinash Kaushik) alongside applause and conversation rates, amplification rate isolates public advocacy relative to your follower base. While Share Rate frequently divides total shares (including private sends) by reach, Amplification Rate specifically tracks how effectively your existing audience broadcasts your message outward. Note that one viral reshare by a huge account can spike reach without raising your baseline amplification rate.',
    whyItMatters:
      'Public amplification compounds follower growth because each reshare turns an existing fan into a distribution node. Monitoring it shows whether your audience merely consumes content passively or actively advocates for it.',
    example: {
      scenario: 'An illustrative brand account with 8,000 followers publishes a research thread that receives 120 public reposts.',
      calculation: '(120 ÷ 8,000) × 100',
      result: '1.5% amplification rate.',
      check: { fn: 'ratioPct', inputs: { part: 120, whole: 8000 }, expected: 1.5 },
    },
    commonMistake:
      'Treating Amplification Rate and Share Rate as interchangeable when one uses Followers + public reposts and the other often uses Reach + private DM sends.',
    ripples: [
      {
        statement: 'Public Reshares ↑ (Followers constant) → Amplification Rate ↑',
        explanation: 'More followers actively broadcasting the post raises the percentage mathematically.',
        type: 'math',
      },
      {
        statement: 'Amplification Rate ↑ → Non-follower Impressions & Organic Reach tend to ↑',
        explanation: 'Public reposts expose content to secondary networks outside your current follower graph.',
        type: 'directional',
      },
      {
        statement: 'Growing follower count with inactive followers compresses the ratio',
        explanation: 'Giveaways or broad ads that attract low-fit followers inflate the denominator and lower amplification rate.',
        type: 'context',
      },
    ],
    whenUp: 'Your follower base contains engaged advocates willing to endorse your ideas visibly to peers.',
    whenDown: 'Audience quality may be diluted, or posts lack quotable, opinionated, or identity-affirming takeaways.',
    relatedIds: ['share-rate', 'engagement-rate', 'organic-reach', 'employee-generated-content-egc'],
    tags: ['social', 'amplification', 'reposts', 'advocacy', 'metrics'],
  },
  {
    id: 'organic-reach',
    term: 'Organic Reach',
    trackId: 'content-social',
    difficulty: 'foundation',
    dir: 'higher',
    origin: 'expanded',
    formula: 'Organic Reach Rate (%) = (Unique Unpaid Viewers ÷ Total Followers) × 100',
    formulaVars: [
      { symbol: 'Unique Unpaid Viewers', meaning: 'Distinct accounts that saw the content without paid ad promotion (includes non-followers on algorithmic feeds)' },
      { symbol: 'Total Followers', meaning: 'Baseline follower count used to normalize reach into a rate' },
    ],
    plainSummary: 'The number of unique people who see your unpaid content in their feeds without any ad spend behind it.',
    explanation:
      'Organic reach counts unique individuals reached via unpaid feed distribution, hashtag/search discovery, profile visits, and reshares. On modern recommendation-driven feeds, organic reach frequently includes both existing followers and non-followers—so Organic Reach Rate can even exceed 100% on a viral post. Because platforms prioritize retention and ads, organic reach naturally fluctuates with algorithm updates.',
    whyItMatters:
      'Strong organic reach earns brand exposure and testing feedback without direct media cost. Paid budgets work harder when layered on top of formats already proven organically.',
    example: {
      scenario: 'An illustrative page with 40,000 followers publishes an unpaid video that reaches 4,800 unique accounts.',
      calculation: '(4,800 ÷ 40,000) × 100',
      result: '12.0% organic reach rate relative to follower base.',
      check: { fn: 'ratioPct', inputs: { part: 4800, whole: 40000 }, expected: 12 },
    },
    commonMistake:
      'Promising executives guaranteed reach solely by growing a follower count, overlooking how algorithmic feed selection gates unpaid exposure.',
    ripples: [
      {
        statement: 'Unique Unpaid Viewers ↑ (Followers fixed) → Organic Reach Rate ↑',
        explanation: 'Expanding unpaid viewer count increases the reach ratio proportionally.',
        type: 'math',
      },
      {
        statement: 'Shares, Watch Time & Save Rate ↑ → Organic Reach tends to ↑',
        explanation: 'Algorithms tend to widen distribution when early viewer cohorts show strong completion and sharing behavior.',
        type: 'directional',
      },
      {
        statement: 'Platform monetization & feed shifts move baselines',
        explanation: 'Declining unpaid reach on a mature network can reflect platform-wide algorithm shifts rather than sudden creative failure.',
        type: 'context',
      },
    ],
    whenUp: 'Unpaid distribution is efficiently finding both followers and new recommendation-feed audiences.',
    whenDown: 'Check early hook retention, format shifts, posting relevance, or broader platform distribution changes.',
    relatedIds: ['impressions-vs-reach-social', 'algorithmic-feed-distribution', 'share-rate', 'engagement-rate', 'peso-media-model'],
    tags: ['social', 'organic', 'reach', 'distribution', 'unpaid'],
  },
  {
    id: 'impressions-vs-reach-social',
    term: 'Impressions vs Reach (Social)',
    trackId: 'content-social',
    difficulty: 'foundation',
    dir: 'context',
    origin: 'expanded',
    formula: 'Average Frequency = Social Impressions ÷ Social Reach',
    formulaVars: [
      { symbol: 'Social Impressions', meaning: 'Total times a post appeared on a screen, including repeat views by the same person' },
      { symbol: 'Social Reach', meaning: 'Unique accounts/people who saw the post at least once' },
    ],
    plainSummary: 'Impressions count total displays (including repeats), whereas Reach counts unique accounts who saw the post.',
    explanation:
      'If one person scrolls past your post three times, that generates 3 impressions and 1 reach. Dividing impressions by reach gives average social frequency—how many times the average reached viewer saw the post. Tracking both separately reveals whether a surge came from new people discovering your content or the same audience seeing it repeatedly.',
    whyItMatters:
      'Confusing impressions with reach exaggerates unique audience size—especially on looping short-form video platforms. Separating the two keeps awareness reporting honest and spots audience saturation early.',
    example: {
      scenario: 'An illustrative social campaign logs 36,000 total impressions across 12,000 unique reached accounts.',
      calculation: '36,000 ÷ 12,000',
      result: 'Average frequency of 3.0 impressions per reached account.',
      check: { fn: 'frequency', inputs: { impressions: 36000, reach: 12000 }, expected: 3 },
    },
    commonMistake:
      'Summing reach numbers across five individual posts and calling it "unique people reached"; the same follower often saw all five posts.',
    ripples: [
      {
        statement: 'Impressions = Reach × Average Frequency',
        explanation: 'Total displays always equal unique accounts reached multiplied by average views per account.',
        type: 'math',
      },
      {
        statement: 'High Impressions with flat Reach → Audience seeing repeats',
        explanation: 'Looping videos or heavy retargeting inflate impressions faster than they expand net-new viewer count.',
        type: 'directional',
      },
      {
        statement: 'Cross-post reach is not additive',
        explanation: 'Always pull deduplicated account-level reach from analytics instead of adding post-by-post reach.',
        type: 'context',
      },
    ],
    whenUp: 'Higher frequency (Impressions ÷ Reach) means viewers are seeing content more times—helpful for memory up to a point, stale beyond saturation.',
    whenDown: 'Frequency approaching 1.0 indicates mostly single-view discovery across fresh, unique accounts.',
    relatedIds: ['organic-reach', 'engagement-rate', 'algorithmic-feed-distribution', 'brand-awareness'],
    tags: ['social', 'impressions', 'reach', 'frequency', 'fundamentals'],
  },
  {
    id: 'dark-social',
    term: 'Dark Social',
    trackId: 'content-social',
    secondaryTrackIds: ['tracking-seo', 'analytics-pr'],
    difficulty: 'core',
    dir: 'context',
    origin: 'expanded',
    formula: 'Illustrative Direct Share (%) = (Untracked Direct / Dark Visits ÷ Total Visits) × 100',
    formulaVars: [
      { symbol: 'Untracked Direct / Dark Visits', meaning: 'Sessions arriving with no referrer metadata (e.g., pasted from private chats) that lack campaign tags' },
      { symbol: 'Total Visits', meaning: 'All website sessions recorded in analytics during the same window' },
    ],
    plainSummary: 'Invisible sharing and word-of-mouth in private channels—like Slack, WhatsApp, email, and DMs—where analytics loses the referral trail.',
    explanation:
      'When someone copies a link and pastes it into a private chat, SMS, or desktop email client, browsers frequently strip the HTTP referrer, causing web analytics to mislabel that visit as "Direct" traffic. Dark social also encompasses untrackable offline mentions, podcasts, and screenshots shared inside buying committees. Teams surface its influence using self-reported attribution ("How did you hear about us?") alongside branded search trends.',
    whyItMatters:
      'B2B and considered consumer purchases rely heavily on private peer recommendations. Over-relying on last-click software analytics systematically under-credits content, communities, and podcasts that actually spark private sharing.',
    example: {
      scenario: 'In an illustrative month with 2,000 total website visits, 600 arrive marked "Direct" without UTM tags—many likely originating from bookmarks, typed URLs, or private chat links.',
      calculation: '(600 ÷ 2,000) × 100',
      result: '30.0% untracked Direct share (a directional ceiling indicator, not exact dark social volume).',
      check: { fn: 'ratioPct', inputs: { part: 600, whole: 2000 }, expected: 30 },
    },
    commonMistake:
      'Labeling 100% of "Direct" traffic as Dark Social (some is genuine bookmarks or typed URLs), or cutting podcast/content spend purely because click attribution looks small.',
    ripples: [
      {
        statement: 'Private Link Shares without UTMs ↑ → Misclassified "Direct" Traffic tends to ↑',
        explanation: 'Missing referrer headers lump private social shares together with typed-URL visits.',
        type: 'directional',
      },
      {
        statement: 'Cannot be solved with pixels alone',
        explanation: 'Pair self-reported attribution questions on forms/checkouts with cohort and branded-search tracking to quantify dark-social demand.',
        type: 'context',
      },
    ],
    whenUp: 'Rising unexplained direct traffic and self-reported peer mentions often signal strong offline/private word of mouth from content or community.',
    whenDown: 'Low dark-social activity can reflect either clean link tagging or weaker shareability in private buyer conversations.',
    relatedIds: ['share-rate', 'zero-click-content', 'community-led-growth-clg', 'brand-recall'],
    tags: ['social', 'dark-social', 'attribution', 'word-of-mouth', 'b2b'],
  },
  {
    id: 'viral-coefficient-k-factor',
    term: 'Viral Coefficient (K-Factor)',
    acronym: 'K',
    trackId: 'content-social',
    secondaryTrackIds: ['unit-economics'],
    difficulty: 'advanced',
    dir: 'higher',
    origin: 'expanded',
    calcId: 'kFactor',
    formula: 'K = Invites Sent per User × (Invite Conversion Rate % ÷ 100)',
    formulaVars: [
      { symbol: 'Invites Sent per User', meaning: 'Average number of invitations or referrals generated by each existing user' },
      { symbol: 'Invite Conversion Rate %', meaning: 'Percentage of invited recipients who sign up or become active users' },
    ],
    plainSummary: 'The average number of new users generated by each existing user through referrals, invites, or sharing loops.',
    explanation:
      'Borrowed from epidemiology, the Viral Coefficient multiplies how many invites an average user sends by the conversion rate of those invites. Mathematically, K > 1.0 produces self-sustaining exponential growth per cycle (rare to sustain long-term due to market saturation), while K < 1.0 acts as a viral multiplier that amplifies paid and organic acquisition. Viral *cycle time* matters just as much as K itself because shorter cycles compound far faster.',
    whyItMatters:
      'Even a modest K-factor below 1.0 meaningfully lowers effective blended acquisition cost because every paid user pulls in fractional free users. Optimizing invite prompts and recipient onboarding improves K directly.',
    example: {
      scenario: 'Each new customer sends an average of 4 referral invites, and 15% of invited recipients convert into new customers.',
      calculation: '4 × (15 ÷ 100)',
      result: 'K = 0.60 (every 100 acquired users generate 60 additional users in the next cycle).',
      check: { fn: 'kFactor', inputs: { invitesPerUser: 4, inviteCvrPct: 15 }, expected: 0.6 },
    },
    commonMistake:
      'Ignoring viral cycle time—a K of 0.8 repeating every 2 days compounds dramatically faster than a K of 0.8 repeating every 6 months.',
    ripples: [
      {
        statement: 'Invites per User ↑ or Invite CVR ↑ → K-Factor ↑',
        explanation: 'K is strictly the product of invite volume per user and invite conversion rate.',
        type: 'math',
      },
      {
        statement: '0 < K < 1 → Total organic multiplier = 1 ÷ (1 − K) over infinite cycles (theoretical)',
        explanation: 'Assuming constant K and no saturation, K = 0.5 yields 1 extra user for every 1 acquired user over successive waves.',
        type: 'math',
      },
      {
        statement: 'Real-world K decays as addressable networks saturate',
        explanation: 'Early adopters share within enthusiastic circles; later cohorts invite people who already heard of the product or fit less tightly.',
        type: 'context',
      },
    ],
    whenUp: 'Each cohort brings more referrals per user, compounding growth speed and easing effective customer acquisition costs.',
    whenDown: 'Referrals dry up—check invite friction, recipient landing experience, or lack of natural share incentive.',
    relatedIds: ['share-rate', 'amplification-rate', 'community-led-growth-clg', 'organic-reach'],
    tags: ['growth', 'virality', 'k-factor', 'referrals', 'loops'],
  },
  {
    id: 'content-pillar',
    term: 'Content Pillar',
    trackId: 'content-social',
    secondaryTrackIds: ['tracking-seo'],
    difficulty: 'foundation',
    dir: 'context',
    origin: 'expanded',
    plainSummary: 'A core recurring theme around which a brand organizes its editorial calendar, social series, and search content.',
    explanation:
      'Content pillars typically span 3 to 5 broad strategic topics sitting at the intersection of audience pain points, brand expertise, and business goals. Every individual post, video, newsletter, or guide maps back to one pillar so messaging stays coherent rather than chasing random trends. Pillars make ideation repeatable and train audiences on what they can expect from following you.',
    whyItMatters:
      'Without clear pillars, calendars oscillate wildly between off-topic memes and dry product pitches, weakening audience retention and brand positioning. Pillars turn chaotic publishing into recognizable topical authority.',
    example: {
      scenario: 'A bookkeeping SaaS structures its editorial engine around four pillars: Cash-Flow Basics, Tax-Prep Checklists, Founder Stories, and Product Workflows.',
      result: 'Weekly output balances discovery, trust-building, and product education systematically.',
    },
    commonMistake:
      'Choosing internal org-chart topics ("company news", "product updates") as pillars instead of themes buyers actually care to follow.',
    ripples: [
      {
        statement: 'Clear Content Pillars → Topical focus & production consistency tend to ↑',
        explanation: 'Reusable templates and recurring themes lower brainstorming friction for teams.',
        type: 'directional',
      },
      {
        statement: 'Revisit pillars periodically using audience data',
        explanation: 'Archive under-performing themes and double down on pillars linked to saves, shares, or pipeline conversations.',
        type: 'context',
      },
    ],
    whenUp: 'Sharper pillar discipline deepens topical recognition and helps audiences immediately know why to follow.',
    whenDown: 'Too many unfocused topics scatter effort and dilute audience expectations.',
    relatedIds: ['content-hub-spoke-model', 'evergreen-content', 'category-entry-points-ceps', 'brand-guidelines-tone-of-voice'],
    tags: ['content', 'strategy', 'editorial', 'pillars', 'planning'],
  },
  {
    id: 'content-hub-spoke-model',
    term: 'Content Hub / Spoke Model',
    trackId: 'content-social',
    secondaryTrackIds: ['tracking-seo'],
    difficulty: 'core',
    dir: 'higher',
    origin: 'expanded',
    plainSummary: 'An architecture linking one comprehensive "hub" asset to multiple focused "spoke" pieces—often repurposed across channels.',
    explanation:
      'In SEO, a hub (pillar page) covers a broad core subject comprehensively while linked spoke articles answer narrower sub-questions, passing internal link equity and clarity to readers. In content distribution, a flagship hub asset (such as a webinar, research report, or long-form video) gets sliced into spoke clips, threads, carousels, and email segments tailored to each native format. Both versions maximize return on deep original work.',
    whyItMatters:
      'Creating high-effort original assets for a single channel wastes research value. Hub-and-spoke repurposing boosts consistency, topical authority, and multi-channel reach without linearly multiplying creative cost.',
    example: {
      scenario: 'A team produces one flagship annual pricing benchmark report (hub) and spins it into 10 topic-specific blog guides, 12 social carousels, 6 short videos, and a 4-part email sequence (spokes).',
      result: 'Weeks of coordinated, platform-native content anchored to one authoritative asset.',
    },
    commonMistake:
      'Copy-pasting identical text or raw video crops across platforms instead of adapting each spoke to its native hook, aspect ratio, and intent.',
    ripples: [
      {
        statement: 'Well-linked Hub & Spokes → Topical coverage & content ROI tend to ↑',
        explanation: 'Reusing flagship research across specialized formats raises total audience touchpoints per production hour.',
        type: 'directional',
      },
      {
        statement: 'Serve both SEO and social distribution differently',
        explanation: 'SEO spokes prioritize clean internal linking and search intent; social spokes prioritize native standalone consumption.',
        type: 'context',
      },
    ],
    whenUp: 'Cohesive hub-and-spoke execution strengthens search architecture and stretches production budgets across channels.',
    whenDown: 'Publishing isolated, unlinked one-off pieces leaves value stranded after launch day.',
    relatedIds: ['content-pillar', 'evergreen-content', 'zero-click-content', 'content-decay'],
    tags: ['content', 'repurposing', 'seo', 'architecture', 'distribution'],
  },
  {
    id: 'evergreen-content',
    term: 'Evergreen Content',
    trackId: 'content-social',
    secondaryTrackIds: ['tracking-seo'],
    difficulty: 'foundation',
    dir: 'higher',
    origin: 'expanded',
    plainSummary: 'Content addressing timeless questions or fundamentals that stays useful and searchable long after publication.',
    explanation:
      'Unlike news commentary, meme trends, or seasonal announcements that peak briefly and vanish, evergreen content answers durable problems—such as "how to size a solar battery" or "glossary of margin formulas." While still needing periodic updates for accuracy, it compounds traffic, saves, and leads over months or years. Most balanced content libraries pair evergreen foundations with timely topical pieces.',
    whyItMatters:
      'Timely news spikes create a publishing treadmill where traffic collapses whenever you stop posting. Evergreen assets build durable distribution equity that works continuously in the background.',
    example: {
      scenario: 'A B2B HR software firm publishes an explanatory guide to employee onboarding checklists and updates it once a year with current compliance links.',
      result: 'Consistent monthly organic traffic, newsletter sign-ups, and sales-team link sharing over multiple years.',
    },
    commonMistake:
      'Publishing "evergreen" pieces once and never revisiting them—outdated screenshots, broken links, or old rules eventually trigger content decay.',
    ripples: [
      {
        statement: 'Share of Evergreen Assets ↑ → Baseline traffic stability tends to ↑',
        explanation: 'Durable search and reference demand smooths out the sharp decay curve of news-only calendars.',
        type: 'directional',
      },
      {
        statement: 'Timeless does not mean static forever',
        explanation: 'Competitive shifts and changing best practices still require scheduled refresh audits.',
        type: 'context',
      },
    ],
    whenUp: 'A stronger evergreen library compounds organic discovery and feeds sales/email assets continuously.',
    whenDown: 'Heavy reliance on ephemeral trends forces relentless daily output just to hold flat reach.',
    relatedIds: ['content-decay', 'save-rate', 'content-pillar', 'content-hub-spoke-model'],
    tags: ['content', 'evergreen', 'seo', 'compounding', 'reference'],
  },
  {
    id: 'content-decay',
    term: 'Content Decay',
    trackId: 'content-social',
    secondaryTrackIds: ['tracking-seo'],
    difficulty: 'core',
    dir: 'lower',
    origin: 'expanded',
    formula: 'Traffic Decay (%) = ((Peak Period Traffic − Current Traffic) ÷ Peak Period Traffic) × 100',
    formulaVars: [
      { symbol: 'Peak Period Traffic', meaning: 'Comparable baseline period traffic when the asset performed near its peak' },
      { symbol: 'Current Traffic', meaning: 'Recent equivalent-length period traffic (watch seasonality before declaring decay)' },
    ],
    plainSummary: 'The gradual decline in organic traffic, rankings, or engagement on previously high-performing content over time.',
    explanation:
      'Even strong evergreen assets lose ground as competitors publish fresher alternatives, search intent shifts, platform rules change, or stats and screenshots grow outdated. On social feeds, decay happens over hours or days; in SEO and YouTube search, decay unfolds over months. Teams combat decay with content audits that refresh, consolidate, expand, or retire aging assets.',
    whyItMatters:
      'Refreshing an established URL that already earned links and history is often faster and higher-leverage than writing a brand-new post from scratch. Leaving decayed pages untouched quietly leaks compounding traffic.',
    example: {
      scenario: 'An illustrative SEO guide drew 1,000 monthly organic visits a year ago and now draws 400 visits in the same non-seasonal month.',
      calculation: '((1,000 − 400) ÷ 1,000) × 100',
      result: '600 lost monthly visits — a 60.0% traffic decline from peak baseline.',
      check: { fn: 'diff', inputs: { a: 1000, b: 400 }, expected: 600 },
    },
    commonMistake:
      'Changing only the publication date without actually updating facts, structure, examples, or competitive depth.',
    ripples: [
      {
        statement: 'Current Traffic ↓ (Peak Traffic fixed) → Content Decay % ↑',
        explanation: 'A larger gap below the historical peak directly increases the decay percentage.',
        type: 'math',
      },
      {
        statement: 'Regular Substantive Refreshes ↑ → Content Decay rate tends to ↓',
        explanation: 'Updating data, addressing new sub-questions, and fixing links helps retain search competitiveness.',
        type: 'directional',
      },
      {
        statement: 'Distinguish decay from seasonality',
        explanation: 'Compare year-over-year periods—a tax guide dipping in July is seasonal, not decayed.',
        type: 'context',
      },
    ],
    whenUp: 'Rising decay flags pages losing relevance, freshness, or SERP competitiveness—prime candidates for audit and refresh.',
    whenDown: 'Low decay means existing assets continue holding rankings and earning durable demand.',
    relatedIds: ['evergreen-content', 'content-hub-spoke-model', 'content-pillar', 'algorithmic-feed-distribution'],
    tags: ['content', 'seo', 'maintenance', 'decay', 'audit'],
  },
  {
    id: 'peso-media-model',
    term: 'Owned vs Earned vs Paid Media (PESO)',
    acronym: 'PESO',
    trackId: 'content-social',
    secondaryTrackIds: ['core-strategy', 'analytics-pr'],
    difficulty: 'foundation',
    dir: 'context',
    origin: 'expanded',
    plainSummary: 'A channel framework separating Paid, Earned, Shared, and Owned media to balance control, credibility, and reach.',
    explanation:
      'The PESO model (popularized by Gini Dietrich) maps four integrated media buckets: Paid (ads, sponsorships, whitelisted boosts), Earned (editorial press, third-party reviews, organic media coverage), Shared (social conversations, reposts, community discussions), and Owned (website, email list, blog, podcast). Owned media gives maximum control, Earned builds third-party credibility, Shared drives peer discovery, and Paid guarantees scalable reach.',
    whyItMatters:
      'Relying on one bucket creates fragility—paid-only brands panic when auction CPMs spike, while earned-only brands lack predictable timing. Integrating all four lets earned credibility boost paid ads while paid traffic fills owned lists.',
    example: {
      scenario: 'A launch pairs an owned guide and email list (Owned), journalist product reviews (Earned), customer video posts (Shared), and paid creator boosts (Paid).',
      result: 'Each channel reinforces the others rather than working in isolated silos.',
    },
    commonMistake:
      'Treating social media followers as "owned media"; platforms control the algorithm and account access, making email lists and websites far more truly owned.',
    ripples: [
      {
        statement: 'Paid + Shared Distribution ↑ → Owned List Growth tends to ↑',
        explanation: 'Routing rented attention toward newsletter or community sign-ups builds durable direct access.',
        type: 'directional',
      },
      {
        statement: 'Control vs credibility trade-off',
        explanation: 'You control every word of Owned and Paid assets, whereas Earned and Shared channels gain trust precisely because you do not control them completely.',
        type: 'context',
      },
    ],
    whenUp: 'Stronger integration across PESO buckets multiplies reach and lowers single-channel dependency risk.',
    whenDown: 'Over-concentrating in Paid alone exposes margins to platform auction volatility.',
    relatedIds: ['organic-reach', 'creator-whitelisting-spark-ads', 'product-seeding', 'employee-generated-content-egc'],
    tags: ['media', 'peso', 'channels', 'strategy', 'owned-media'],
  },
  {
    id: 'employee-generated-content-egc',
    term: 'Employee-Generated Content (EGC)',
    acronym: 'EGC',
    trackId: 'content-social',
    secondaryTrackIds: ['brand-positioning'],
    difficulty: 'core',
    dir: 'higher',
    origin: 'expanded',
    plainSummary: 'Brand-relevant posts, insights, and behind-the-scenes stories voluntarily created and shared by employees on their own channels.',
    explanation:
      'Employee-Generated Content taps the firsthand expertise of engineers, designers, store teams, founders, and support reps instead of relying solely on polished corporate handles. Because personal accounts carry human faces and authentic perspectives, they often earn stronger peer trust than faceless brand logos. Effective programs offer light guidance, story prompts, and safe approval guardrails rather than forcing canned copy-paste scripts.',
    whyItMatters:
      'EGC humanizes complex B2B and consumer brands simultaneously supporting demand generation, thought leadership, and employer branding. It also diversifies distribution across many personal networks.',
    example: {
      scenario: 'A developer-tools startup encourages product engineers to post short weekly walkthroughs of tricky bugs they solved, linking back to documentation when relevant.',
      result: 'Credible peer-to-peer reach among technical buyers who typically ignore corporate banner ads.',
    },
    commonMistake:
      'Mandating employees to repost identical corporate marketing copy word-for-word, which looks robotic and kills both authenticity and engagement.',
    ripples: [
      {
        statement: 'Authentic Employee Publishing ↑ → Brand Reach & Employer Brand visibility tend to ↑',
        explanation: 'Personal networks amplify domain expertise to peers who may never follow the company page.',
        type: 'directional',
      },
      {
        statement: 'Voluntary participation protects credibility',
        explanation: 'Clear guardrails around confidential data and disclosure keep employees safe without sanitizing their natural voice.',
        type: 'context',
      },
    ],
    whenUp: 'Credible internal voices expand organic footprint, trust, and inbound recruiting interest.',
    whenDown: 'Low trust or over-scripted mandates turn advocacy into awkward silence or obvious corporate spam.',
    relatedIds: ['employer-branding', 'amplification-rate', 'peso-media-model', 'brand-guidelines-tone-of-voice'],
    tags: ['social', 'egc', 'advocacy', 'employees', 'b2b'],
  },
  {
    id: 'creator-whitelisting-spark-ads',
    term: 'Creator Whitelisting / Spark Ads',
    trackId: 'content-social',
    secondaryTrackIds: ['paid-ads', 'creative-video'],
    difficulty: 'core',
    dir: 'context',
    origin: 'expanded',
    plainSummary: 'Running paid ads directly through a creator’s or partner’s social handle—with their permission—rather than the brand’s own account.',
    explanation:
      'Also called Partnership Ads (Meta) or Spark Ads (TikTok), whitelisting lets an advertiser put media budget behind an authentic creator post while retaining targeting, bidding, CTA buttons, and conversion tracking. Viewers see the trusted creator’s name and profile header in-feed rather than an unfamiliar brand logo. Agreements must specify licensing duration, usage rights, creative edit rights, and clear ad-disclosure compliance.',
    whyItMatters:
      'Whitelisting merges organic creator credibility with paid media precision, letting teams scale winning influencer posts beyond the creator’s follower cap. It also lets brands test multiple faces and angles cleanly.',
    example: {
      scenario: 'A skincare brand licenses a dermatologist creator’s organic 30-second review post for 90 days and boosts it as a Spark Ad / Partnership Ad targeting lookalike buyers.',
      result: 'Scalable paid delivery carrying native creator social proof and tracked landing-page clicks.',
    },
    commonMistake:
      'Forgetting expiration windows on creator usage rights, failing to align with advertising disclosure rules, or running creator handles straight to generic homepage links.',
    ripples: [
      {
        statement: 'Native Creator Context → Stopping Power & CTR often tend to ↑ (test vs brand handle)',
        explanation: 'Familiar human faces and editorial framing can blend more naturally into social feeds than polished brand ads.',
        type: 'directional',
      },
      {
        statement: 'Paid control requires explicit usage-rights licensing',
        explanation: 'Always document paid-amplification fees, duration, exclusivity, and whether the brand can edit hooks or captions.',
        type: 'context',
      },
    ],
    whenUp: 'Scaling proven organic creator content via whitelisting widens reach efficiently while preserving native creative tone.',
    whenDown: 'Skipping organic validation or ignoring contract rights creates wasted spend or legal friction.',
    relatedIds: ['product-seeding', 'peso-media-model', 'organic-reach', 'algorithmic-feed-distribution'],
    tags: ['social', 'creators', 'paid-social', 'whitelisting', 'spark-ads'],
  },
  {
    id: 'product-seeding',
    term: 'Product Seeding',
    trackId: 'content-social',
    secondaryTrackIds: ['brand-positioning'],
    difficulty: 'foundation',
    dir: 'context',
    origin: 'expanded',
    plainSummary: 'Gifting free products to relevant creators, reviewers, or community voices with no mandatory posting contract to spark authentic exposure.',
    explanation:
      'Product seeding prioritizes volume, relevance, and genuine product fit over scripted sponsored posts. Brands send products thoughtfully to creators who naturally match the category, accepting that some will decline to post while those who genuinely enjoy it share candid reactions. When combined with optional follow-up licensing, top organic mentions can later graduate into paid whitelisting.',
    whyItMatters:
      'Seeding gives emerging brands rapid creative feedback, authentic social proof, and discovery of genuine advocates before committing large flat sponsorship fees.',
    example: {
      scenario: 'A specialty coffee roaster mails tasting kits with a personal note—and zero posting mandate—to 50 home-barista micro-creators.',
      result: 'A subset share honest brew videos organically, revealing favorite roasts and standout creator partners.',
    },
    commonMistake:
      'Mass-shipping expensive units to mismatched follower counts with zero personalization, or demanding scripted praise while calling it "no-strings gifting."',
    ripples: [
      {
        statement: 'Strong Creator-Product Fit → Voluntary Post Rate & Authenticity tend to ↑',
        explanation: 'Recipients who genuinely use that category are far more likely to share honest reactions.',
        type: 'directional',
      },
      {
        statement: 'Gifting still carries disclosure obligations in many jurisdictions',
        explanation: 'Advise recipients clearly to follow local advertising rules (e.g., disclosing gifted products) where applicable.',
        type: 'context',
      },
    ],
    whenUp: 'Smart seeding builds earned buzz and feeds authentic creative candidates into paid partnerships.',
    whenDown: 'Untargeted gifting burns inventory COGS and shipping costs with little memorable brand association.',
    relatedIds: ['creator-whitelisting-spark-ads', 'peso-media-model', 'co-branding', 'dark-social'],
    tags: ['social', 'gifting', 'influencers', 'seeding', 'creators'],
  },
  {
    id: 'community-led-growth-clg',
    term: 'Community-Led Growth (CLG)',
    acronym: 'CLG',
    trackId: 'content-social',
    secondaryTrackIds: ['unit-economics', 'core-strategy'],
    difficulty: 'advanced',
    dir: 'higher',
    origin: 'expanded',
    plainSummary: 'A growth model where peer-to-peer user communities drive product education, retention, advocacy, and organic acquisition.',
    explanation:
      'In Community-Led Growth, value flows not just from brand-to-user broadcasts but from member-to-member help—forums, Discord/Slack spaces, user groups, templates, and local meetups. Members troubleshoot questions, share workflows, welcome newcomers, and provide continuous product feedback. Community compounds slowly and requires authentic moderation rather than disguised sales pitches.',
    whyItMatters:
      'Active communities reduce support load, strengthen switching costs, and generate authentic word of mouth and dark-social referrals that ad budgets cannot easily replicate.',
    example: {
      scenario: 'A design-software platform hosts regional user chapters, template galleries, and peer Q&A forums where experienced designers help beginners ramp faster.',
      result: 'Higher activation support, steady organic templates discovery, and stronger long-term loyalty.',
    },
    commonMistake:
      'Spinning up an empty Slack or Discord server as a broadcast channel for blog links without giving members a genuine peer-value reason to gather.',
    ripples: [
      {
        statement: 'Active Peer Help & Templates ↑ → Customer Retention & Word-of-Mouth tend to ↑',
        explanation: 'Users connected to helpful peers get more value from the product and advocate more readily.',
        type: 'directional',
      },
      {
        statement: 'Community ROI is long-horizon and multi-department',
        explanation: 'Benefits span support deflection, product discovery, retention, and brand affinity—not just immediate sign-ups.',
        type: 'context',
      },
    ],
    whenUp: 'Thriving peer engagement creates a defensible moat, organic content ideas, and trusted referrals.',
    whenDown: 'Inactive or over-moderated promotional spaces erode trust and become maintenance overhead.',
    relatedIds: ['brand-affinity', 'dark-social', 'viral-coefficient-k-factor', 'social-listening'],
    tags: ['community', 'clg', 'retention', 'growth', 'word-of-mouth'],
  },
  {
    id: 'social-listening',
    term: 'Social Listening',
    trackId: 'content-social',
    secondaryTrackIds: ['brand-positioning', 'analytics-pr'],
    difficulty: 'core',
    dir: 'context',
    origin: 'expanded',
    plainSummary: 'Monitoring public conversations across social platforms, forums, and reviews for brand mentions, themes, competitors, and sentiment shifts.',
    explanation:
      'Unlike social *monitoring* (which replies individually to direct tags and support DMs), social listening aggregates untagged mentions, category keywords, competitor praise, and complaint patterns over time. It uncovers real buyer language, emerging objections, crisis spikes, and unmet product needs. Automated sentiment tools still struggle with sarcasm and slang, so human review of sample threads matters.',
    whyItMatters:
      'Listening provides continuous, unscripted voice-of-customer intelligence without waiting for formal quarterly surveys. Teams use it to sharpen messaging hooks, anticipate PR issues, and inform product roadmaps.',
    example: {
      scenario: 'A cookware brand tracks Reddit and social threads mentioning "non-stick flaking" and notices buyers repeatedly asking about metal-utensil durability.',
      result: 'Messaging pivots toward real abrasion-test proof instead of generic chef endorsements.',
    },
    commonMistake:
      'Relying blindly on automated sentiment percentages without reading actual posts to catch sarcasm, regional slang, or bot spam.',
    ripples: [
      {
        statement: 'Faster Detection of Emerging Complaints → Crisis escalation risk tends to ↓',
        explanation: 'Spotting unusual mention spikes early lets teams investigate and respond before misinformation spreads.',
        type: 'directional',
      },
      {
        statement: 'Public platforms miss private sentiment',
        explanation: 'Combine social listening with support tickets, reviews, and sales-call notes because major objections live outside public threads.',
        type: 'context',
      },
    ],
    whenUp: 'Systematic listening keeps copy, product priorities, and PR responses tightly tuned to real buyer language.',
    whenDown: 'Blind spots let competitor strengths and product frustrations fester unnoticed until churn rises.',
    relatedIds: ['dark-social', 'community-led-growth-clg', 'brand-affinity', 'category-entry-points-ceps'],
    tags: ['social', 'research', 'listening', 'sentiment', 'voc'],
  },
  {
    id: 'algorithmic-feed-distribution',
    term: 'Algorithmic Feed Distribution',
    trackId: 'content-social',
    difficulty: 'core',
    dir: 'context',
    origin: 'expanded',
    plainSummary: 'How social platforms rank and serve posts dynamically based on predicted viewer interest rather than chronological follower order.',
    explanation:
      'Modern social feeds blend social-graph signals (who a user follows) with interest-graph signals (what topics and formats they linger on, replay, save, or share). Posts are typically tested on an initial small cohort and widened progressively if completion, retention, and meaningful engagement signals outperform competing inventory. Distribution rules shift regularly as platforms tune for session length and advertiser inventory.',
    whyItMatters:
      'Understanding algorithmic ranking reframes creative priorities: earning the first few seconds of retention, sparking shares/saves, and holding attention outweigh rigid posting-time hacks or chasing vanity follower totals.',
    example: {
      scenario: 'A brand account with 2,000 followers posts a sharply paced 25-second repair tutorial; strong replays and saves lead the platform to serve it primarily to non-followers.',
      result: 'Reach decouples from raw follower count because interest-graph relevance drives distribution.',
    },
    commonMistake:
      'Chasing leaked "secret algorithm hacks" or engagement bait instead of improving topic fit, opening hook clarity, and viewer satisfaction.',
    ripples: [
      {
        statement: 'Early Watch Time, Saves & Shares ↑ → Broader test-cohort expansion tends to ↑',
        explanation: 'Positive satisfaction signals raise a post’s predicted value relative to alternative feed items.',
        type: 'directional',
      },
      {
        statement: 'Distribution signals are proprietary and change frequently',
        explanation: 'Avoid building an entire acquisition model on one platform’s current ranking weightings; route winners toward owned lists.',
        type: 'context',
      },
    ],
    whenUp: 'Stronger alignment with platform retention signals expands unpaid discovery to relevant non-followers.',
    whenDown: 'Weak early holds or irrelevant audience clicks throttle expansion after initial seed impressions.',
    relatedIds: ['organic-reach', 'engagement-rate', 'zero-click-content', 'impressions-vs-reach-social'],
    tags: ['social', 'algorithm', 'feeds', 'distribution', 'interest-graph'],
  },
  {
    id: 'link-in-bio-funnel',
    term: 'Link-in-Bio Funnel',
    trackId: 'content-social',
    secondaryTrackIds: ['funnel-cro'],
    difficulty: 'foundation',
    dir: 'higher',
    origin: 'expanded',
    formula: 'Profile-to-Link CTR (%) = (Bio Link Clicks ÷ Profile Visits) × 100',
    formulaVars: [
      { symbol: 'Bio Link Clicks', meaning: 'Taps on the profile’s single outbound link or hub page' },
      { symbol: 'Profile Visits', meaning: 'Users who navigated from a post to the account profile page' },
    ],
    plainSummary: 'The conversion path moving social viewers from a post to your profile link, destination landing page, and desired action.',
    explanation:
      'Because several social networks restrict or penalize outbound links inside captions, creators and brands use a streamlined profile link (either a single dedicated landing page or a minimal link hub) to route interested viewers off-platform. Every extra tap between seeing a post, visiting the profile, picking a link, and loading a mobile page causes steep drop-off. Clear CTA alignment and fast mobile landing pages preserve intent.',
    whyItMatters:
      'A cluttered bio page with 18 equal-priority buttons paralyzes visitors and leaks high-intent traffic earned from hard-won organic posts. Tracking profile-to-click conversion isolates whether the bottleneck is the post hook or the bio destination.',
    example: {
      scenario: 'An illustrative social profile logs 6,000 profile visits after a product demo video and generates 180 clicks on the bio link.',
      calculation: '(180 ÷ 6,000) × 100',
      result: '3.0% profile-to-link click-through rate.',
      check: { fn: 'ratioPct', inputs: { part: 180, whole: 6000 }, expected: 3 },
    },
    commonMistake:
      'Linking to a generic homepage instead of the exact offer, guide, or email capture promised in the post, or stuffing dozens of competing links onto the bio hub.',
    ripples: [
      {
        statement: 'Bio Link Clicks ↑ (same Profile Visits) → Profile-to-Link CTR ↑',
        explanation: 'Calculated directly from outbound bio taps divided by profile visits.',
        type: 'math',
      },
      {
        statement: 'Fewer Choices & Strong Message Match → Outbound Clicks & Sign-Ups tend to ↑',
        explanation: 'Reducing decision friction helps warm social visitors complete the intended next step.',
        type: 'directional',
      },
      {
        statement: 'Multi-step funnels inherently trade reach for traffic',
        explanation: 'Expect smaller click volume compared with on-platform zero-click consumption, so reserve hard bio CTAs for high-intent moments.',
        type: 'context',
      },
    ],
    whenUp: 'Warm viewers transition cleanly from rented social attention into owned email lists, product pages, or demos.',
    whenDown: 'Check whether the post CTA matched the bio destination, whether link clutter confused visitors, or whether mobile load speed stalled.',
    relatedIds: ['zero-click-content', 'peso-media-model', 'organic-reach', 'welcome-flow'],
    tags: ['social', 'funnel', 'bio-link', 'conversion', 'traffic'],
  },
  {
    id: 'zero-click-content',
    term: 'Zero-Click Content',
    trackId: 'content-social',
    secondaryTrackIds: ['tracking-seo', 'brand-positioning'],
    difficulty: 'core',
    dir: 'context',
    origin: 'expanded',
    formula: 'Zero-Click Ratio (%) = (Posts Delivering Full Value In-Feed ÷ Total Published Posts) × 100',
    formulaVars: [
      { symbol: 'Posts Delivering Full Value In-Feed', meaning: 'Posts whose core insight is consumable natively without requiring an external click' },
      { symbol: 'Total Published Posts', meaning: 'All feed posts published during the planning window' },
    ],
    plainSummary: 'Standalone content that delivers complete value directly inside a social feed or search result without forcing an outbound click.',
    explanation:
      'Popularized by Amanda Natividad / SparkToro, zero-click content accepts that platforms want users to stay on-platform and viewers prefer learning immediately rather than clicking teasers. Rather than writing "5 ways to fix churn—click the link in bio!", zero-click posts teach the 5 ways directly inside the carousel, video, or thread. Trust and brand recall accumulate in-feed, generating downstream branded search, direct visits, and warm conversions later.',
    whyItMatters:
      'Teaser links often get suppressed distribution and low clicks anyway, losing both reach and goodwill. Teaching fully upfront earns far more saves, shares, and future shortlist inclusion.',
    example: {
      scenario: 'An illustrative B2B editorial calendar publishes 20 LinkedIn posts in a month; 16 teach standalone lessons natively with no external link and 4 promote webinar sign-ups.',
      calculation: '(16 ÷ 20) × 100',
      result: '80.0% zero-click content mix.',
      check: { fn: 'ratioPct', inputs: { part: 16, whole: 20 }, expected: 80 },
    },
    commonMistake:
      'Evaluating zero-click posts solely by immediate referral clicks in Google Analytics, which guarantees they look like "failures" despite lifting reach, saves, and branded search.',
    ripples: [
      {
        statement: 'Standalone Value Posts ↑ (Total Posts fixed) → Zero-Click Mix % ↑',
        explanation: 'Directly reflects the proportion of content readable completely inside the feed.',
        type: 'math',
      },
      {
        statement: 'Zero-Click Execution → Saves, Shares & Brand Recall tend to ↑',
        explanation: 'Frictionless utility keeps viewers reading and encourages organic endorsement.',
        type: 'directional',
      },
      {
        statement: 'Still pair with conversion paths',
        explanation: 'Mix standalone authority posts with periodic direct offers, email captures, or link-in-bio invitations so demand can convert.',
        type: 'context',
      },
    ],
    whenUp: 'Higher in-feed utility builds organic reach, trust, and mental availability—harder to attribute on last-click dashboards.',
    whenDown: 'Over-relying on click-bait teasers often sacrifices both algorithmic reach and reader patience.',
    relatedIds: ['link-in-bio-funnel', 'dark-social', 'algorithmic-feed-distribution', 'save-rate', 'mental-availability'],
    tags: ['social', 'zero-click', 'content', 'distribution', 'trust'],
  },
  // =========================================================================
  // TRACK 9: EMAIL, CRM & LIFECYCLE (21 terms)
  // =========================================================================
  {
    id: 'email-deliverability',
    term: 'Email Deliverability',
    trackId: 'email-lifecycle',
    difficulty: 'foundation',
    dir: 'higher',
    origin: 'expanded',
    formula: 'Delivery Rate (%) = (Delivered Emails ÷ Sent Emails) × 100',
    formulaVars: [
      { symbol: 'Delivered Emails', meaning: 'Messages accepted by recipient mail servers (sent minus bounces; note this alone does not prove inbox placement)' },
      { symbol: 'Sent Emails', meaning: 'Total email messages dispatched by your sending platform' },
    ],
    plainSummary: 'The ability of your emails to reach subscribers’ primary inboxes rather than bouncing or getting filtered into spam.',
    explanation:
      'Email deliverability depends on sender reputation, technical authentication (SPF, DKIM, DMARC), list hygiene, sending cadence, and positive recipient engagement. Crucially, "delivery rate" in ESP dashboards only counts messages accepted by receiving servers without bouncing—it does not guarantee the message landed in the inbox rather than spam or junk. Mailbox placement tests and click/reply trends help diagnose true inbox reach.',
    whyItMatters:
      'Even brilliant copy and high-converting offers generate zero revenue if messages silently land in the spam folder. Deliverability is the infrastructure multiplier beneath every email flow and campaign.',
    example: {
      scenario: 'An illustrative broadcast sends 10,000 emails; 600 bounce (soft or hard) and 9,400 are accepted by receiving mail servers.',
      calculation: '(9,400 ÷ 10,000) × 100',
      result: '94.0% delivery rate (pair with inbox-placement checks and click trends to confirm spam-folder avoidance).',
      check: { fn: 'ratioPct', inputs: { part: 9400, whole: 10000 }, expected: 94 },
    },
    commonMistake:
      'Equating a 99% ESP "delivered" rate with 99% inbox placement; spam-filtered emails are still counted as "delivered" by servers.',
    ripples: [
      {
        statement: 'Bounces ↑ (Sent fixed) → Delivery Rate ↓',
        explanation: 'Every hard or soft bounce reduces the delivered numerator relative to emails sent.',
        type: 'math',
      },
      {
        statement: 'SPF/DKIM/DMARC + List Hygiene + Low Complaints ↑ → Inbox Placement tends to ↑',
        explanation: 'Mailbox providers reward authenticated, wanted mail with stronger primary-inbox visibility.',
        type: 'directional',
      },
      {
        statement: 'Delivery ≠ Inbox Placement',
        explanation: 'Monitor postmaster tools (e.g., Google Postmaster Tools) and domain click trends to detect quiet spam-foldering.',
        type: 'context',
      },
    ],
    whenUp: 'More subscribers actually see your messages in their inbox, lifting downstream clicks, flow conversions, and revenue per send.',
    whenDown: 'Check bounce spikes, unauthenticated DNS records, complaint rates, sudden volume jumps, or unengaged list bloat.',
    relatedIds: ['sender-reputation', 'spf-dkim-dmarc', 'list-hygiene', 'hard-bounce-vs-soft-bounce', 'ip-warming'],
    tags: ['email', 'deliverability', 'inbox', 'infrastructure', 'crm'],
  },
  {
    id: 'email-open-rate',
    term: 'Open Rate',
    trackId: 'email-lifecycle',
    difficulty: 'foundation',
    dir: 'context',
    origin: 'expanded',
    formula: 'Reported Open Rate (%) = (Unique Opens Logged ÷ Delivered Emails) × 100',
    formulaVars: [
      { symbol: 'Unique Opens Logged', meaning: 'Distinct recipients whose email client loaded the tracking pixel (includes automated privacy proxy fetches)' },
      { symbol: 'Delivered Emails', meaning: 'Emails accepted by receiving mail servers (sent minus bounces)' },
    ],
    plainSummary: 'The percentage of delivered emails that trigger a tracking-pixel load—now heavily inflated by Apple Mail Privacy Protection (MPP).',
    explanation:
      'Historically, email open rate relied on a tiny invisible image pixel loading inside a subscriber’s email client to infer reading activity. Since Apple launched Mail Privacy Protection (MPP) in iOS 15 and macOS Monterey (2021), Apple Mail pre-fetches tracking pixels through proxy servers regardless of whether the human actually opens the message—creating false opens and hiding real open timing. Some security scanners on corporate gateways also pre-fetch images, so open rate should be treated as a noisy directional signal rather than a primary KPI.',
    whyItMatters:
      'Misreading MPP-inflated opens leads teams to declare losing subject lines winners, keep dead subscribers on lists forever, and misfire open-triggered sunset or re-engagement automations.',
    example: {
      scenario: 'An illustrative campaign delivers 10,000 emails and logs 4,200 unique opens—an unknown share of which may be automated Apple MPP pre-fetches.',
      calculation: '(4,200 ÷ 10,000) × 100',
      result: '42.0% reported open rate (verify real engagement via clicks, replies, and site visits).',
      check: { fn: 'ratioPct', inputs: { part: 4200, whole: 10000 }, expected: 42 },
    },
    commonMistake:
      'Treating reported open rate as exact human attention, or triggering sunset suppressions exclusively on "has never opened" without separating MPP users from real non-openers.',
    ripples: [
      {
        statement: 'Logged Opens ↑ (Delivered fixed) → Reported Open Rate ↑',
        explanation: 'The ratio moves directly with tracking-pixel loads divided by delivered emails.',
        type: 'math',
      },
      {
        statement: 'Apple MPP Adoption ↑ → Reported Open Rate tends to ↑ artificially',
        explanation: 'Automated proxy pixel fetches inflate logged opens and distort subject-line A/B tests.',
        type: 'directional',
      },
      {
        statement: 'Shift primary decisions to downstream behavior',
        explanation: 'Evaluate email performance primarily with unique Click Rate (CTR), conversions, replies, revenue per recipient, and unsubscribe/complaint rates.',
        type: 'context',
      },
    ],
    whenUp: 'Only trust rising opens when corroborated by flat MPP mix, rising click rates, replies, or site sessions.',
    whenDown: 'A sharp drop (especially on non-MPP segments) can signal spam-foldering, subject-line fatigue, or weakened sender reputation.',
    relatedIds: ['ctor-click-to-open-rate', 'email-click-rate-ctr', 'sunset-policy-flow', 'email-deliverability'],
    tags: ['email', 'open-rate', 'mpp', 'privacy', 'metrics'],
  },
  {
    id: 'ctor-click-to-open-rate',
    term: 'CTOR (Click-to-Open Rate)',
    acronym: 'CTOR',
    trackId: 'email-lifecycle',
    difficulty: 'core',
    dir: 'context',
    origin: 'expanded',
    formula: 'CTOR (%) = (Unique Clicks ÷ Unique Opens) × 100',
    formulaVars: [
      { symbol: 'Unique Clicks', meaning: 'Distinct recipients who clicked at least one tracked link inside the email' },
      { symbol: 'Unique Opens', meaning: 'Distinct recipients who logged an open (caveat: inflated by Apple MPP proxy pre-fetches)' },
    ],
    plainSummary: 'The percentage of opened emails that earned a click, designed to evaluate body copy, design, and CTA relevance.',
    explanation:
      'CTOR isolates post-open effectiveness by dividing unique clicks by unique opens instead of all delivered emails. Historically, it separated subject-line appeal (open rate) from in-email creative and offer clarity (CTOR). However, because Apple Mail Privacy Protection (MPP) inflates the denominator with automated pixel loads, reported CTOR now skews artificially lower on Apple-heavy lists and should be paired with overall Email Click Rate (CTR).',
    whyItMatters:
      'Within comparable non-MPP segments or controlled A/B tests of body layouts, CTOR still helps diagnose whether readers who saw the message found the offer compelling enough to click.',
    example: {
      scenario: 'An illustrative email earns 2,500 unique opens and 300 unique clicks.',
      calculation: '(300 ÷ 2,500) × 100',
      result: '12.0% CTOR (verify non-MPP segment or overall CTR to avoid proxy distortion).',
      check: { fn: 'ctor', inputs: { clicks: 300, opens: 2500 }, expected: 12 },
    },
    commonMistake:
      'Panicking when CTOR drops after an increase in Apple Mail opens—even when total unique clicks and revenue stayed flat or grew.',
    ripples: [
      {
        statement: 'Unique Clicks ↑ (Opens fixed) → CTOR ↑',
        explanation: 'More clickers from the same open count raises CTOR linearly.',
        type: 'math',
      },
      {
        statement: 'Inflated MPP Opens ↑ (Clicks fixed) → Reported CTOR ↓',
        explanation: 'Proxy pre-fetches enlarge the denominator without adding human clicks, depressing CTOR mathematically.',
        type: 'math',
      },
      {
        statement: 'Pair with CTR and conversions on modern lists',
        explanation: 'Comparing CTOR cleanly requires filtering out machine opens where ESP heuristics support it, or shifting body-test readouts to click rate per delivered email.',
        type: 'context',
      },
    ],
    whenUp: 'Stronger offer clarity, visual hierarchy, and CTA alignment convert readers into site visitors—just verify opens did not artificially shrink.',
    whenDown: 'Check both creative friction inside the email and whether automated privacy opens artificially swelled the denominator.',
    relatedIds: ['email-open-rate', 'email-click-rate-ctr', 'welcome-flow', 'rfm-segmentation'],
    tags: ['email', 'ctor', 'clicks', 'mpp', 'creative'],
  },
  {
    id: 'email-click-rate-ctr',
    term: 'Email Click Rate (CTR)',
    acronym: 'CTR',
    trackId: 'email-lifecycle',
    difficulty: 'foundation',
    dir: 'higher',
    origin: 'expanded',
    formula: 'Email Click Rate (%) = (Unique Clicks ÷ Delivered Emails) × 100',
    formulaVars: [
      { symbol: 'Unique Clicks', meaning: 'Distinct recipients clicking at least one tracked link (watch corporate bot-scanner link pre-clicks)' },
      { symbol: 'Delivered Emails', meaning: 'Total messages accepted by recipient mail servers' },
    ],
    plainSummary: 'The percentage of all delivered emails that generate a click—more reliable than Open Rate in the privacy-proxy era.',
    explanation:
      'Email Click Rate divides unique clickers by total delivered emails, bypassing the tracking-pixel denominator inflation caused by Apple Mail Privacy Protection. It captures the combined performance of inbox placement, sender trust, subject line, body copy, and offer appeal in one end-to-end ratio. Still watch for automated security scanners (especially in B2B domains) that click links to inspect safety before humans do.',
    whyItMatters:
      'Unlike reported opens, clicks represent verifiable intent to leave the inbox and engage on your site or product. It is the workhorse engagement metric for modern CRM reporting and sunset segmentation.',
    example: {
      scenario: 'An illustrative promotional email delivers to 10,000 subscribers and drives 250 unique clicks.',
      calculation: '(250 ÷ 10,000) × 100',
      result: '2.5% email click rate (CTR).',
      check: { fn: 'ratioPct', inputs: { part: 250, whole: 10000 }, expected: 2.5 },
    },
    commonMistake:
      'Confusing total clicks (one bot or eager user clicking five links) with unique clicks, or overlooking B2B security-bot clicks hitting hidden links within seconds of delivery.',
    ripples: [
      {
        statement: 'Unique Clicks ↑ (Delivered fixed) → Email CTR ↑',
        explanation: 'Every additional unique clicker lifts the percentage directly.',
        type: 'math',
      },
      {
        statement: 'Stronger Segmentation & Relevant Offers → Email CTR tends to ↑',
        explanation: 'Sending narrower, timely messages to matched buyer needs improves click propensity.',
        type: 'directional',
      },
      {
        statement: 'Include reply/conversion tracking for B2B lists',
        explanation: 'Automated link scanners can trigger fake clicks in corporate inboxes; verify downstream landing-page sessions and human replies.',
        type: 'context',
      },
    ],
    whenUp: 'Subscribers are genuinely responding to subject lines, offers, and landing-page promises.',
    whenDown: 'Check audience relevance, link prominence, mobile rendering, deliverability dips, or sending frequency fatigue.',
    relatedIds: ['ctor-click-to-open-rate', 'email-open-rate', 'rfm-segmentation', 'list-hygiene'],
    tags: ['email', 'ctr', 'clicks', 'engagement', 'crm'],
  },
  {
    id: 'hard-bounce-vs-soft-bounce',
    term: 'Hard Bounce vs Soft Bounce',
    trackId: 'email-lifecycle',
    difficulty: 'foundation',
    dir: 'lower',
    origin: 'expanded',
    formula: 'Bounce Rate (%) = (Total Bounced Emails ÷ Sent Emails) × 100',
    formulaVars: [
      { symbol: 'Total Bounced Emails', meaning: 'Sum of permanent hard bounces and temporary soft bounces returned by receiving servers' },
      { symbol: 'Sent Emails', meaning: 'Total email messages attempted during the send' },
    ],
    plainSummary: 'Hard bounces are permanent delivery failures (invalid address), while soft bounces are temporary issues (full mailbox, server outage).',
    explanation:
      'A hard bounce returns a permanent SMTP failure—most often because an email address does not exist, contains a typo, or the domain was deactivated—so it must be suppressed immediately. A soft bounce signals a temporary refusal, such as a full inbox, oversized attachment, or receiving-server throttling; ESPs typically retry soft bounces before suppressing addresses that repeatedly fail. Separating the two prevents wiping out valid contacts during a temporary outage while protecting sender reputation from dead addresses.',
    whyItMatters:
      'Continuing to email hard-bounced addresses tells mailbox providers your list is outdated or scraped, rapidly damaging sender reputation and inbox placement.',
    example: {
      scenario: 'An illustrative send of 10,000 emails records 120 soft bounces and 30 hard bounces (150 total bounces).',
      calculation: '(150 ÷ 10,000) × 100',
      result: '1.5% total bounce rate (suppress the 30 hard bounces immediately; inspect soft-bounce reasons).',
      check: { fn: 'ratioPct', inputs: { part: 150, whole: 10000 }, expected: 1.5 },
    },
    commonMistake:
      'Buying third-party lists or skipping sign-up validation, then blaming the ESP when hard bounces spike and trigger suspension.',
    ripples: [
      {
        statement: 'Hard Bounces + Soft Bounces ↑ (Sent fixed) → Bounce Rate ↑ & Delivery Rate ↓',
        explanation: 'Every bounce directly subtracts from delivered emails in send accounting.',
        type: 'math',
      },
      {
        statement: 'Persistent Hard Bounces ↑ → Sender Reputation & Deliverability tend to ↓',
        explanation: 'Repeatedly mailing nonexistent addresses flags poor acquisition and list-hygiene practices to ISPs.',
        type: 'directional',
      },
      {
        statement: 'Policy blocks sometimes masquerade as soft bounces',
        explanation: 'Read the SMTP diagnostic code—throttling or reputation blocks require pausing volume rather than retrying aggressively.',
        type: 'context',
      },
    ],
    whenUp: 'Audit recent acquisition sources for typos, bot sign-ups, stale imports, or ISP throttling errors.',
    whenDown: 'Clean intake forms, double opt-in, and automated suppression keep lists healthy and reachable.',
    relatedIds: ['email-deliverability', 'list-hygiene', 'suppression-list', 'double-opt-in', 'sender-reputation'],
    tags: ['email', 'bounces', 'smtp', 'hygiene', 'deliverability'],
  },
  {
    id: 'spam-complaint-rate',
    term: 'Spam Complaint Rate',
    trackId: 'email-lifecycle',
    difficulty: 'core',
    dir: 'lower',
    origin: 'expanded',
    formula: 'Spam Complaint Rate (%) = (Spam Complaints ÷ Delivered Emails) × 100',
    formulaVars: [
      { symbol: 'Spam Complaints', meaning: 'Number of recipients clicking "Report Spam" or "Mark as Junk" (reported via ISP feedback loops or Postmaster tools)' },
      { symbol: 'Delivered Emails', meaning: 'Total messages delivered in the same window' },
    ],
    plainSummary: 'The percentage of delivered emails that recipients manually mark as spam—one of the sharpest threats to inbox placement.',
    explanation:
      'Spam complaints occur when recipients actively tell their mailbox provider a message is unwanted instead of using the unsubscribe link. Published bulk-sender requirements from Google and Yahoo (effective February 2024) require high-volume senders to keep spam complaint rates below 0.3% and strongly recommend staying below 0.1%. Note that Gmail reports complaints via Google Postmaster Tools rather than individual recipient feedback loops.',
    whyItMatters:
      'Even a small cluster of spam complaints harms domain reputation far more severely than dozens of polite unsubscribes. Keeping complaints low protects every automated revenue flow.',
    example: {
      scenario: 'An illustrative broadcast delivers 10,000 emails and registers 8 spam complaints across feedback tools.',
      calculation: '(8 ÷ 10,000) × 100',
      result: '0.08% spam complaint rate (below the 0.1% recommended guideline from Google/Yahoo bulk-sender guidance).',
      check: { fn: 'ratioPct', inputs: { part: 8, whole: 10000 }, expected: 0.08 },
    },
    commonMistake:
      'Hiding the unsubscribe link in tiny low-contrast text—trapped subscribers hit "Report Spam" instead, causing far worse deliverability damage.',
    ripples: [
      {
        statement: 'Complaints ↑ (Delivered fixed) → Spam Complaint Rate ↑',
        explanation: 'Calculated directly from manual spam reports divided by delivered emails.',
        type: 'math',
      },
      {
        statement: 'Spam Complaint Rate ↑ → Sender Reputation & Primary Inbox Placement tend to ↓',
        explanation: 'Mailbox providers treat user spam votes as a direct negative trust signal.',
        type: 'directional',
      },
      {
        statement: 'One-click unsubscribe protects against complaints',
        explanation: 'Making exit effortless (including RFC 8058 one-click List-Unsubscribe headers required for bulk senders) lets uninterested users leave safely.',
        type: 'context',
      },
    ],
    whenUp: 'Immediately inspect recent list additions, send frequency spikes, misleading subject lines, or missing consent expectations.',
    whenDown: 'Low complaints indicate accurate permissioning, relevant cadence, and easy opt-out controls.',
    relatedIds: ['unsubscribe-rate', 'sender-reputation', 'email-deliverability', 'double-opt-in', 'suppression-list'],
    tags: ['email', 'spam', 'complaints', 'postmaster', 'deliverability'],
  },
  {
    id: 'unsubscribe-rate',
    term: 'Unsubscribe Rate',
    trackId: 'email-lifecycle',
    difficulty: 'foundation',
    dir: 'lower',
    origin: 'expanded',
    formula: 'Unsubscribe Rate (%) = (Unsubscribes ÷ Delivered Emails) × 100',
    formulaVars: [
      { symbol: 'Unsubscribes', meaning: 'Recipients opting out via the unsubscribe link or one-click header from that send' },
      { symbol: 'Delivered Emails', meaning: 'Total messages accepted by recipient mail servers' },
    ],
    plainSummary: 'The percentage of delivered recipients who explicitly opt out of receiving future emails from your list.',
    explanation:
      'Unsubscribe rate tracks voluntary list attrition per campaign or automated email. While lower is generally healthier—showing strong content-audience fit—some unsubscribes are natural and even beneficial because they self-clean disinterested readers before they mark messages as spam. Evaluate unsubscribes per segment, since re-engagement and cold-lead sends naturally see higher opt-outs than loyal repeat buyers.',
    whyItMatters:
      'Spikes in unsubscribes give fast, unambiguous feedback that a frequency increase, tone shift, discount blast, or segment mismatch alienated readers.',
    example: {
      scenario: 'An illustrative campaign delivers 10,000 emails and 40 subscribers click unsubscribe.',
      calculation: '(40 ÷ 10,000) × 100',
      result: '0.40% unsubscribe rate (inspect whether driven by cadence, segment mismatch, or re-engagement sends).',
      check: { fn: 'ratioPct', inputs: { part: 40, whole: 10000 }, expected: 0.4 },
    },
    commonMistake:
      'Panicking over modest unsubscribes on sunset/cleanup campaigns, or obstructing unsubscribes with login walls that push users to hit "Report Spam" instead.',
    ripples: [
      {
        statement: 'Unsubscribes ↑ (Delivered fixed) → Unsubscribe Rate ↑ & Active List Size ↓',
        explanation: 'Every opt-out immediately raises the unsubscribe ratio and moves the contact to suppression.',
        type: 'math',
      },
      {
        statement: 'Honoring Unsubscribes Quickly → Spam Complaint Rate tends to ↓',
        explanation: 'Providing a frictionless exit keeps reluctant contacts from escalating to spam reports.',
        type: 'directional',
      },
      {
        statement: 'Expected attrition varies by list age and flow type',
        explanation: 'Post-lead-magnet and win-back sends typically experience higher opt-outs than regular VIP newsletters.',
        type: 'context',
      },
    ],
    whenUp: 'Diagnose which acquisition source, topic, or send-frequency jump triggered the spike before cutting the list indiscriminately.',
    whenDown: 'Low opt-outs paired with healthy click rates signal strong relevance and well-calibrated frequency.',
    relatedIds: ['spam-complaint-rate', 'suppression-list', 'sunset-policy-flow', 'list-hygiene'],
    tags: ['email', 'unsubscribe', 'opt-out', 'churn', 'list-health'],
  },
  {
    id: 'list-hygiene',
    term: 'List Hygiene',
    trackId: 'email-lifecycle',
    difficulty: 'core',
    dir: 'higher',
    origin: 'expanded',
    formula: 'Suppressed/Cleaned Share (%) = (Invalid or Inactive Contacts Removed ÷ Starting List Size) × 100',
    formulaVars: [
      { symbol: 'Invalid or Inactive Contacts Removed', meaning: 'Hard bounces, role/typo traps, unengaged sunset contacts, or spam-trap risks suppressed' },
      { symbol: 'Starting List Size', meaning: 'Total email contacts prior to the hygiene cycle' },
    ],
    plainSummary: 'The ongoing practice of validating, cleaning, and suppressing invalid, risky, or persistently unengaged email contacts.',
    explanation:
      'Email lists decay continuously as people switch jobs, abandon old inboxes, mistype sign-ups, or lose interest. List hygiene combines intake protection (syntax checks, bot/honeypot blocking, double opt-in) with periodic maintenance (suppressing hard bounces, recurring soft bounces, role addresses where irrelevant, and long-term non-engagers via sunset flows). It prioritizes engaged reach over inflated subscriber totals.',
    whyItMatters:
      'Sending repeatedly to dead or dormant addresses wastes ESP billing, drags down sender reputation, and can push even active customers’ transactional or promotional mail into spam.',
    example: {
      scenario: 'An illustrative quarterly audit flags and suppresses 2,400 invalid, bounced, or long-unengaged addresses from a 20,000-contact list.',
      calculation: '(2,400 ÷ 20,000) × 100',
      result: '12.0% of the list cleaned/suppressed to protect deliverability on the remaining 17,600 contacts.',
      check: { fn: 'ratioPct', inputs: { part: 2400, whole: 20000 }, expected: 12 },
    },
    commonMistake:
      'Hoarding years-old unengaged subscribers out of fear of shrinking total list size—smaller engaged lists routinely generate more inbox reach and revenue.',
    ripples: [
      {
        statement: 'List Hygiene Discipline ↑ → Hard Bounces & Spam-Trap Hits tend to ↓',
        explanation: 'Removing stale and mistyped addresses cuts negative ISP signals before sends go out.',
        type: 'directional',
      },
      {
        statement: 'Active Engagement Ratios ↑ (denominator shrunk) → Email Deliverability tends to ↑',
        explanation: 'Concentrating sends on responsive contacts lifts mailbox-provider trust.',
        type: 'directional',
      },
      {
        statement: 'Verify carefully when using opens alone',
        explanation: 'Because Apple MPP fakes opens, hygiene logic should weigh clicks, site visits, and recent purchases alongside open signals.',
        type: 'context',
      },
    ],
    whenUp: 'Stronger hygiene keeps sender reputation durable, controls ESP bill bloat, and stabilizes revenue per thousand emails.',
    whenDown: 'Neglected lists accumulate bounces, dormant addresses, and spam-trap risk that slowly degrade inbox placement.',
    relatedIds: ['sunset-policy-flow', 'suppression-list', 'hard-bounce-vs-soft-bounce', 'double-opt-in', 'email-deliverability'],
    tags: ['email', 'hygiene', 'cleaning', 'deliverability', 'maintenance'],
  },
  {
    id: 'sunset-policy-flow',
    term: 'Sunset Policy / Sunset Flow',
    trackId: 'email-lifecycle',
    difficulty: 'core',
    dir: 'context',
    origin: 'expanded',
    formula: 'Sunset Save Rate (%) = (Re-engaged Subscribers Kept ÷ Subscribers Entering Sunset Flow) × 100',
    formulaVars: [
      { symbol: 'Re-engaged Subscribers Kept', meaning: 'Dormant contacts who confirmed interest (click, reply, purchase, or explicit opt-in) during the flow' },
      { symbol: 'Subscribers Entering Sunset Flow', meaning: 'Total contacts meeting the inactivity rule (e.g., no click/purchase/visit for N days)' },
    ],
    plainSummary: 'An automated last-chance sequence that checks if inactive subscribers still want emails and suppresses everyone who stays silent.',
    explanation:
      'A sunset policy defines exact criteria for when a subscriber becomes too inactive to keep emailing regularly (for instance, no clicks, site activity, or purchases across a chosen window suited to your purchase cycle). Before removing them, the sunset flow sends 1–3 clear check-in emails asking if they want to stay subscribed via an explicit click or preference update. Anyone who does not respond is automatically moved to suppression.',
    whyItMatters:
      'Sending indefinitely to ghosts erodes mailbox reputation and distorts campaign metrics. A clean sunset flow respects user attention, lowers spam complaints, and trims wasted ESP contact costs.',
    example: {
      scenario: 'An illustrative sunset flow enrolls 3,000 dormant subscribers; 120 click "Keep me subscribed" or make a purchase, and the remaining 2,880 are suppressed.',
      calculation: '(120 ÷ 3,000) × 100',
      result: '4.0% sunset save rate (2,880 inactive contacts safely suppressed).',
      check: { fn: 'ratioPct', inputs: { part: 120, whole: 3000 }, expected: 4 },
    },
    commonMistake:
      'Counting Apple MPP pixel "opens" as proof a subscriber re-engaged, keeping genuinely inactive contacts trapped on the active list.',
    ripples: [
      {
        statement: 'Saved Contacts ↑ (Entered fixed) → Sunset Save Rate ↑',
        explanation: 'Calculated directly from verified active confirmations divided by enrolled dormant contacts.',
        type: 'math',
      },
      {
        statement: 'Consistent Sunset Policy → Spam Complaints & Dormant Sends tend to ↓',
        explanation: 'Automatically stopping unwanted mail lowers negative engagement signals over time.',
        type: 'directional',
      },
      {
        statement: 'Match inactivity window to natural buying cycle',
        explanation: 'A daily news digest sunsets unengaged readers far faster than a brand selling mattresses purchased every several years.',
        type: 'context',
      },
    ],
    whenUp: 'Stronger re-engagement offers save genuinely interested readers while keeping the active list lean.',
    whenDown: 'Low save rates are normal—they simply confirm the sunset flow is accurately retiring disengaged contacts.',
    relatedIds: ['list-hygiene', 'suppression-list', 'win-back-flow', 'email-open-rate', 'sender-reputation'],
    tags: ['email', 'sunset', 'automation', 'hygiene', 're-engagement'],
  },
  {
    id: 'double-opt-in',
    term: 'Double Opt-In',
    trackId: 'email-lifecycle',
    difficulty: 'foundation',
    dir: 'context',
    origin: 'expanded',
    formula: 'Confirmation Rate (%) = (Confirmed Opt-Ins ÷ Raw Form Sign-Ups) × 100',
    formulaVars: [
      { symbol: 'Confirmed Opt-Ins', meaning: 'Subscribers who clicked the verification link inside the confirmation email' },
      { symbol: 'Raw Form Sign-Ups', meaning: 'Total valid-syntax email submissions captured on the sign-up form' },
    ],
    plainSummary: 'A two-step subscription method requiring users to click a confirmation link in an email before joining your active marketing list.',
    explanation:
      'Unlike single opt-in (which adds addresses instantly upon form submit), double opt-in (confirmed opt-in) sends an automated verification message first. Only recipients who confirm access to that inbox enter promotional campaigns. It blocks typos, bots, prank entries, and unauthorized sign-ups while establishing clear consent proof for strict privacy jurisdictions.',
    whyItMatters:
      'Double opt-in trades slightly higher sign-up friction and fewer raw contacts for dramatically cleaner lists, lower hard-bounce risk, and stronger baseline engagement from day one.',
    example: {
      scenario: 'An illustrative newsletter form collects 1,000 raw submissions under double opt-in; 680 click the confirmation link.',
      calculation: '(680 ÷ 1,000) × 100',
      result: '68.0% confirmation rate (320 unconfirmed, typo, or bot addresses kept off the list).',
      check: { fn: 'ratioPct', inputs: { part: 680, whole: 1000 }, expected: 68 },
    },
    commonMistake:
      'Burying the confirmation email in slow queues or writing dull subject lines—delays and confusion cause genuinely interested humans to miss the verification link.',
    ripples: [
      {
        statement: 'Confirmed Sign-Ups ↑ (Raw Form Submits fixed) → Confirmation Rate ↑',
        explanation: 'Tracks the exact share of form submitters completing email verification.',
        type: 'math',
      },
      {
        statement: 'Double Opt-In Enabled → Hard Bounces, Bot Sign-Ups & Spam Complaints tend to ↓',
        explanation: 'Proof of inbox ownership stops fake and mistyped addresses before marketing mail begins.',
        type: 'directional',
      },
      {
        statement: 'Single vs Double opt-in trade-off',
        explanation: 'Single opt-in maximizes short-term raw list volume (useful when paired with strong bot protection/CAPTCHAs), while double opt-in maximizes consent certainty and hygiene.',
        type: 'context',
      },
    ],
    whenUp: 'Higher confirmation rate keeps clean list acquisition efficient without sacrificing friction protection.',
    whenDown: 'Low confirmation rates often flag slow confirmation delivery, spam-foldered verification emails, or low-intent form traffic.',
    relatedIds: ['list-hygiene', 'hard-bounce-vs-soft-bounce', 'spam-complaint-rate', 'welcome-flow'],
    tags: ['email', 'opt-in', 'consent', 'compliance', 'hygiene'],
  },
  {
    id: 'rfm-segmentation',
    term: 'RFM Segmentation',
    acronym: 'RFM',
    trackId: 'email-lifecycle',
    secondaryTrackIds: ['unit-economics'],
    difficulty: 'advanced',
    dir: 'context',
    origin: 'expanded',
    plainSummary: 'Grouping customers by Recency (last purchase), Frequency (how often), and Monetary value (total spend) to tailor lifecycle messaging.',
    explanation:
      'RFM scores each customer across three behavioral dimensions—typically on tiered buckets (such as 1 to 5)—using first-party order history. Combining those scores separates high-value "Champions" (recent, frequent, high spend) from "At-Risk" (high past spend/frequency, fading recency), "New Buyers," and "Hibernating" cohorts. Because it relies on real transaction behavior, RFM stays unaffected by email privacy proxies.',
    whyItMatters:
      'Sending identical discounts to everyone wastes margin on loyal VIPs who would buy full-price while under-investing in slipping high-value customers. RFM focuses incentives and retention effort where incremental payoff is highest.',
    example: {
      scenario: 'An ecommerce CRM splits orders into three action segments: Champions (high R/F/M) get early-access launches with no discount; At-Risk repeat buyers (low R, high F/M) get tailored check-ins; One-time lapsed buyers get win-back incentives.',
      result: 'Higher relevance and protected gross margin versus one-size-fits-all promo blasts.',
    },
    commonMistake:
      'Applying identical RFM day cutoffs across radically different product categories (e.g., consumable coffee vs durable luggage).',
    ripples: [
      {
        statement: 'Behavioral Tailoring via RFM → Email Clicks & Margin Efficiency tend to ↑',
        explanation: 'Matching offers to purchase recency and value avoids unnecessary discounting and improves relevance.',
        type: 'directional',
      },
      {
        statement: 'RFM is backward-looking by design',
        explanation: 'Combine RFM with forward-looking intent signals (recent browse behavior, product usage) and gross margin—not just top-line revenue.',
        type: 'context',
      },
    ],
    whenUp: 'Stronger segmentation discipline raises lifecycle relevance, protects margin, and guides win-back prioritization.',
    whenDown: 'Static or overly granular micro-segments create heavy copy overhead with too few buyers per bucket to measure cleanly.',
    relatedIds: ['lifecycle-marketing', 'win-back-flow', 'post-purchase-flow', 'email-click-rate-ctr'],
    tags: ['crm', 'rfm', 'segmentation', 'retention', 'lifecycle'],
  },
  {
    id: 'welcome-flow',
    term: 'Welcome Flow',
    trackId: 'email-lifecycle',
    difficulty: 'foundation',
    dir: 'higher',
    origin: 'expanded',
    formula: 'Welcome Flow Conversion Rate (%) = (First-Time Buyers or Goal Completions ÷ Flow Entrants) × 100',
    formulaVars: [
      { symbol: 'First-Time Buyers or Goal Completions', meaning: 'New subscribers converting on the desired activation or first-purchase goal within the flow window' },
      { symbol: 'Flow Entrants', meaning: 'Unique new subscribers entering the automated welcome series' },
    ],
    plainSummary: 'An automated sequence greeting new subscribers right after sign-up to deliver promised value, build trust, and guide a first action.',
    explanation:
      'The welcome flow triggers when someone joins your list—whether from a newsletter form, lead magnet, pop-up offer, or account creation—when curiosity and brand attention peak. Effective flows immediately fulfill the sign-up promise (such as a guide or code), explain what the subscriber will receive and how often, highlight key differentiators or social proof, and present a clear first step. Multi-email pacing spreads proof and objections across days rather than dumping everything into one cluttered message.',
    whyItMatters:
      'Welcome emails routinely capture subscribers at their highest moment of intent and help mailbox providers see positive early engagement signals (clicks and replies) from your newest domain relationship.',
    example: {
      scenario: 'An illustrative 3-email ecommerce welcome series enrolls 2,500 new non-buyer sign-ups and converts 200 into first-time customers.',
      calculation: '(200 ÷ 2,500) × 100',
      result: '8.0% welcome flow conversion rate.',
      check: { fn: 'ratioPct', inputs: { part: 200, whole: 2500 }, expected: 8 },
    },
    commonMistake:
      'Delaying the first email by hours, hiding the promised offer, or continuing to send "first-order welcome" reminders to someone who already purchased.',
    ripples: [
      {
        statement: 'Goal Completions ↑ (Entrants fixed) → Welcome Flow CVR ↑',
        explanation: 'Directly computed as converters divided by total flow entrants.',
        type: 'math',
      },
      {
        statement: 'Immediate Delivery + Clear Expectations → Early Clicks & Deliverability Reputation tend to ↑',
        explanation: 'Prompt, expected emails generate positive interaction signals right after sign-up.',
        type: 'directional',
      },
      {
        statement: 'Branch logic prevents awkward messaging',
        explanation: 'Exclude or move subscribers straight into a Post-Purchase Flow the moment they place an order.',
        type: 'context',
      },
    ],
    whenUp: 'Stronger onboarding turns cold opt-ins into activated users or first-time buyers efficiently.',
    whenDown: 'Check pop-up promise match, email delay timing, discount friction, or low-intent giveaway sign-ups.',
    relatedIds: ['double-opt-in', 'post-purchase-flow', 'browse-abandonment-flow', 'lifecycle-marketing', 'link-in-bio-funnel'],
    tags: ['email', 'welcome', 'automation', 'onboarding', 'flow'],
  },
  {
    id: 'browse-abandonment-flow',
    term: 'Browse Abandonment Flow',
    trackId: 'email-lifecycle',
    secondaryTrackIds: ['funnel-cro'],
    difficulty: 'core',
    dir: 'higher',
    origin: 'expanded',
    formula: 'Browse Recovery Rate (%) = (Attributed Orders ÷ Unique Browse Flow Sends) × 100',
    formulaVars: [
      { symbol: 'Attributed Orders', meaning: 'Completed purchases attributed inside the flow’s conversion window (note incrementality caveat)' },
      { symbol: 'Unique Browse Flow Sends', meaning: 'Identified subscribers receiving a browse-abandonment email' },
    ],
    plainSummary: 'An automated reminder triggered when an identified subscriber views a product or key page without adding to cart or purchasing.',
    explanation:
      'Sitting upstream of cart abandonment, browse abandonment catches softer research intent—such as checking a product page repeatedly or viewing a pricing tier. To avoid feeling invasive or noisy, smart flows apply frequency caps, exclude active cart/checkout/recent-buyer flows, and lead with helpful reassurance (reviews, sizing guides, FAQs) rather than aggressive immediate discounts. Remember that only already-identified, opted-in visitors with consented tracking can legally and technically receive it.',
    whyItMatters:
      'Many high-intent visitors leave early while comparing options. A helpful, well-timed nudge returns them straight to the exact item they explored without paying ad-retargeting CPMs.',
    example: {
      scenario: 'An illustrative browse flow triggers to 2,000 identified product-page viewers and records 60 purchases within its tracking window.',
      calculation: '(60 ÷ 2,000) × 100',
      result: '3.0% browse recovery rate (validate incremental lift periodically with a holdout split).',
      check: { fn: 'ratioPct', inputs: { part: 60, whole: 2000 }, expected: 3 },
    },
    commonMistake:
      'Firing an email every single time someone visits a page without cooldown caps, creating creepy over-messaging and spike unsubscribes.',
    ripples: [
      {
        statement: 'Recovered Orders ↑ (Flow Sends fixed) → Browse Recovery Rate ↑',
        explanation: 'Calculated directly from flow-window orders divided by unique sends.',
        type: 'math',
      },
      {
        statement: 'Cooldown Caps + Helpful Product Proof → Unsubscribes tend to ↓ while Recovery holds steady',
        explanation: 'Respectful timing avoids annoying casual window-shoppers.',
        type: 'directional',
      },
      {
        statement: 'Platform attribution often over-credits returning buyers',
        explanation: 'Test a small holdout group to verify how many orders were truly incremental versus buyers returning anyway.',
        type: 'context',
      },
    ],
    whenUp: 'Timely, non-pushy nudges convert mid-funnel research intent back into product sessions and orders.',
    whenDown: 'Check cooldown rules, broken site-tracking events, weak product relevance, or mismatched mobile landing links.',
    relatedIds: ['welcome-flow', 'post-purchase-flow', 'lifecycle-marketing', 'unsubscribe-rate'],
    tags: ['email', 'browse-abandonment', 'automation', 'ecommerce', 'recovery'],
  },
  {
    id: 'win-back-flow',
    term: 'Win-Back Flow',
    trackId: 'email-lifecycle',
    secondaryTrackIds: ['unit-economics'],
    difficulty: 'core',
    dir: 'higher',
    origin: 'expanded',
    formula: 'Win-Back Rate (%) = (Reactivated Customers ÷ Lapsed Customers Enrolled) × 100',
    formulaVars: [
      { symbol: 'Reactivated Customers', meaning: 'Previously lapsed buyers placing a repeat order or renewing during the win-back sequence' },
      { symbol: 'Lapsed Customers Enrolled', meaning: 'Past customers exceeding the expected repurchase/renewal interval' },
    ],
    plainSummary: 'An automated sequence aimed at reactivating past paying customers who have stopped buying or engaging past their normal cycle.',
    explanation:
      'Unlike a sunset flow (which cleans silent email subscribers broadly), a win-back flow specifically targets *former customers* using elapsed time since their last order or subscription churn. Good sequences remind buyers of product benefits, introduce what is new since their last visit, ask why they drifted away, and optionally reserve an incentive for high-LTV segments. Trigger timing should reflect actual cohort repurchase intervals rather than an arbitrary 60- or 90-day guess.',
    whyItMatters:
      'Reactivating someone who already trusted you and bought once is often far cheaper than acquiring a total stranger through cold paid ads—lifting lifetime value and repeat purchase rate.',
    example: {
      scenario: 'An illustrative win-back sequence enrolls 1,500 one-time buyers who passed their normal 90-day reorder mark; 45 place a repeat order.',
      calculation: '(45 ÷ 1,500) × 100',
      result: '3.0% customer win-back reactivation rate.',
      check: { fn: 'ratioPct', inputs: { part: 45, whole: 1500 }, expected: 3 },
    },
    commonMistake:
      'Immediately leading with a steep 30% discount before reminding buyers of new products or value, training customers to pause orders just to trigger coupons.',
    ripples: [
      {
        statement: 'Reactivated Buyers ↑ (Enrolled fixed) → Win-Back Rate ↑',
        explanation: 'Directly calculated as returning buyers divided by lapsed customers entered into the flow.',
        type: 'math',
      },
      {
        statement: 'Win-Back Rate ↑ → Repeat Revenue & Customer LTV tend to ↑',
        explanation: 'Saving slipping cohorts preserves past acquisition investments over longer horizons.',
        type: 'directional',
      },
      {
        statement: 'Bridge unrecovered non-engagers into sunset logic',
        explanation: 'If past customers ignore both win-back emails and broadcasts persistently, suppress them cleanly to protect deliverability.',
        type: 'context',
      },
    ],
    whenUp: 'More slipping customers return for repeat orders, improving retention curves and LTV economics.',
    whenDown: 'Inspect whether core product satisfaction lagged, timing triggered too late, or incentives failed margin discipline.',
    relatedIds: ['rfm-segmentation', 'sunset-policy-flow', 'post-purchase-flow', 'lifecycle-marketing'],
    tags: ['email', 'win-back', 'retention', 'reactivation', 'flow'],
  },
  {
    id: 'post-purchase-flow',
    term: 'Post-Purchase Flow',
    trackId: 'email-lifecycle',
    secondaryTrackIds: ['unit-economics', 'brand-positioning'],
    difficulty: 'foundation',
    dir: 'higher',
    origin: 'expanded',
    formula: 'Repeat Conversion Rate (%) = (Second-Order Customers ÷ Flow Entrants) × 100',
    formulaVars: [
      { symbol: 'Second-Order Customers', meaning: 'Buyers placing an additional order after completing the post-purchase sequence window' },
      { symbol: 'Flow Entrants', meaning: 'Customers entering the flow immediately after a completed purchase' },
    ],
    plainSummary: 'An automated sequence after a sale that reassures buyers, guides product setup, gathers reviews, and encourages repeat purchases.',
    explanation:
      'The post-purchase window is when buyer attention and emotional investment are highest—yet many brands stop communicating after a robotic receipt. A well-structured sequence eases buyer’s remorse, teaches best-practice usage or care instructions, asks for honest reviews or referrals only *after* delivery is confirmed, and introduces natural cross-sells or replenishment reminders. Separate first-time buyer onboarding from repeat-buyer appreciation.',
    whyItMatters:
      'Turning one-time shoppers into confident repeat buyers multiplies customer lifetime value and lowers support tickets, reviews frustration, and return rates.',
    example: {
      scenario: 'An illustrative coffee-equipment brand sends care tips, brew recipes, and a timely bean-replenishment link to 1,200 first-time buyers; 180 place a second order within the follow-up window.',
      calculation: '(180 ÷ 1,200) × 100',
      result: '15.0% repeat conversion rate from the post-purchase flow window.',
      check: { fn: 'ratioPct', inputs: { part: 180, whole: 1200 }, expected: 15 },
    },
    commonMistake:
      'Asking for a 5-star review or pitching an upsell *before* shipping has even delivered—which frustrates customers waiting on their first package.',
    ripples: [
      {
        statement: 'Second-Order Buyers ↑ (Entrants fixed) → Repeat Conversion Rate ↑',
        explanation: 'Tracks the exact fraction of buyers converting to an extra order within the measured window.',
        type: 'math',
      },
      {
        statement: 'Clear Setup & Care Emails → Support Tickets & Returns tend to ↓; Brand Affinity tends to ↑',
        explanation: 'Helping buyers succeed with the first purchase reinforces the brand promise.',
        type: 'directional',
      },
      {
        statement: 'Differentiate transactional vs promotional content',
        explanation: 'Order confirmations and shipping notices carry transactional rules; cross-sells and discounts must honor marketing opt-in status.',
        type: 'context',
      },
    ],
    whenUp: 'Higher satisfaction, stronger review volume, and healthier second-order rates compound lifetime economics.',
    whenDown: 'Check whether fulfillment delays clashed with review requests, or cross-sell offers arrived irrelevant or too soon.',
    relatedIds: ['transactional-vs-promotional-email', 'brand-promise', 'win-back-flow', 'welcome-flow', 'rfm-segmentation'],
    tags: ['email', 'post-purchase', 'retention', 'reviews', 'lifecycle'],
  },
  {
    id: 'ip-warming',
    term: 'IP Warming',
    trackId: 'email-lifecycle',
    difficulty: 'advanced',
    dir: 'context',
    origin: 'expanded',
    plainSummary: 'Gradually ramping up send volume on a new dedicated IP (or domain) starting with your most engaged subscribers to build mailbox-provider trust.',
    explanation:
      'Mailbox providers like Gmail, Microsoft, and Yahoo treat brand-new IP addresses or sending domains with zero history as suspicious if they suddenly blast tens of thousands of emails overnight. IP warming solves this by starting with very small daily sends solely to highly engaged recipients (recent clickers, active customers, or opted-in replies), then doubling or stepping up volume gradually over several weeks while monitoring bounces, deferrals, and complaints. Shared IPs managed by ESPs already carry pooled reputation, whereas dedicated IPs require deliberate warm-up discipline.',
    whyItMatters:
      'Skipping warm-up when migrating ESPs or launching a dedicated IP routinely triggers sudden throttling, temporary blocks, and weeks of spam-folder recovery.',
    example: {
      scenario: 'A high-volume retailer moving to a new dedicated IP sends its first days exclusively to subscribers who clicked or purchased in the last 30 days, stepping up daily volume steadily only while bounce and complaint rates stay clean.',
      result: 'Smooth reputation transfer with minimal inbox-placement disruption during migration.',
    },
    commonMistake:
      'Choosing a dedicated IP when monthly send volume is too small to keep reputation warm consistently—low, sporadic volume leaves an IP cold.',
    ripples: [
      {
        statement: 'Engaged-First Gradual Ramp → ISP Deferrals & Spam-Foldering tend to ↓',
        explanation: 'Positive early engagement teaches receiving servers that the new sender is legitimate.',
        type: 'directional',
      },
      {
        statement: 'Domain reputation now travels alongside IP reputation',
        explanation: 'Warming applies to new custom sending domains too—even when using a shared ESP IP pool.',
        type: 'context',
      },
    ],
    whenUp: 'Patiently ramping volume on engaged cohorts builds durable trust and unlocks full send capacity smoothly.',
    whenDown: 'Rushing unengaged segments early triggers throttling, blocks, and extended remediation.',
    relatedIds: ['sender-reputation', 'email-deliverability', 'spf-dkim-dmarc', 'list-hygiene'],
    tags: ['email', 'ip-warming', 'infrastructure', 'migration', 'deliverability'],
  },
  {
    id: 'sender-reputation',
    term: 'Sender Reputation',
    trackId: 'email-lifecycle',
    difficulty: 'core',
    dir: 'higher',
    origin: 'expanded',
    plainSummary: 'The rolling trust score mailbox providers assign to your sending domain and IP based on authentication, hygiene, and recipient behavior.',
    explanation:
      'Every major mailbox provider privately evaluates both your sending *domain* reputation and your sending *IP* reputation (domain reputation now weighs heavily across cloud providers like Gmail). Inputs include spam complaint rates, hard bounces, spam-trap hits, authentication alignment (SPF/DKIM/DMARC), sending consistency, and positive engagement signals like replies, clicks, and moving mail out of spam. High reputation opens the primary inbox; low reputation routes messages straight to spam or rejects them.',
    whyItMatters:
      'Because reputation updates dynamically across all messages on a domain, one sloppy promotional blast to an uncleaned list can drag down urgent password resets and revenue-critical lifecycle flows.',
    example: {
      scenario: 'A SaaS company separates transactional mail (`notify.brand.com`) from marketing mail (`news.brand.com`) on distinct subdomains and tracks Google Postmaster Tools weekly.',
      result: 'Clearer reputation visibility and partial isolation protecting critical login and receipt emails.',
    },
    commonMistake:
      'Assuming switching ESPs erases a damaged reputation—domain reputation follows your brand domain wherever you migrate.',
    ripples: [
      {
        statement: 'Positive Engagement + Clean Auth ↑ → Sender Reputation tends to ↑',
        explanation: 'Consistent wanted mail signals legitimacy to mailbox filtering algorithms.',
        type: 'directional',
      },
      {
        statement: 'Complaints, Bounces & Spam-Trap Hits ↑ → Sender Reputation tends to ↓',
        explanation: 'Negative signals rapidly erode trust and push messages toward spam.',
        type: 'directional',
      },
      {
        statement: 'No single universal public score exists',
        explanation: 'Each ISP calculates its own internal scoring; third-party sender scores are proxies—always watch native Postmaster tools too.',
        type: 'context',
      },
    ],
    whenUp: 'Stronger reputation gives campaigns better inbox visibility and resilience during peak seasonal volume.',
    whenDown: 'Falling reputation forces pausing unengaged sends, diagnosing root causes, and rebuilding trust slowly.',
    relatedIds: ['email-deliverability', 'spf-dkim-dmarc', 'spam-complaint-rate', 'ip-warming', 'list-hygiene'],
    tags: ['email', 'reputation', 'domain', 'deliverability', 'trust'],
  },
  {
    id: 'spf-dkim-dmarc',
    term: 'SPF / DKIM / DMARC',
    trackId: 'email-lifecycle',
    difficulty: 'advanced',
    dir: 'context',
    origin: 'expanded',
    plainSummary: 'Three DNS email-authentication protocols that prove senders are authorized, messages are untampered, and spoofing should be handled.',
    explanation:
      'SPF (Sender Policy Framework) publishes a DNS TXT record listing which IP addresses/servers may send email for a domain. DKIM (DomainKeys Identified Mail) attaches a cryptographic digital signature verified against a public DNS key, confirming the message was not altered in transit. DMARC (Domain-based Message Authentication, Reporting & Conformance) builds on SPF and DKIM alignment—telling receiving servers whether to monitor (`none`), send failing mail to junk (`quarantine`), or block it (`reject`), and sending aggregate reports back to the domain owner.',
    whyItMatters:
      'Authentication prevents scammers from spoofing your brand domain and is mandatory under modern bulk-sender requirements from major inbox providers such as Google and Yahoo. Without aligned SPF/DKIM/DMARC, legitimate campaigns risk rejection or spam placement.',
    example: {
      scenario: 'A marketing team publishes an SPF record authorizing its ESP, turns on custom DKIM signing on `brand.com`, starts DMARC at `p=none` to audit legitimate senders, then progresses toward `p=quarantine` or `p=reject` once all tools align.',
      result: 'Verified sender identity, spoofing defense, and compliance with major mailbox-provider policies.',
    },
    commonMistake:
      'Jumping straight to `p=reject` without auditing every billing, CRM, and support tool sending mail on the domain—accidentally blocking legitimate invoices or tickets.',
    ripples: [
      {
        statement: 'Passing Aligned SPF + DKIM + Valid DMARC → Impersonation risk ↓ & Deliverability baseline tends to ↑',
        explanation: 'Verified DNS authentication clears mandatory entry gates at major mailbox providers.',
        type: 'directional',
      },
      {
        statement: 'Authentication proves identity, not wantedness',
        explanation: 'Passing SPF/DKIM/DMARC stops spoofing blocks, yet mailing unengaged lists or triggering spam complaints still lands authenticated mail in spam.',
        type: 'context',
      },
    ],
    whenUp: 'Stronger policy enforcement (`none` → `quarantine` → `reject`) increases spoofing protection once all valid sources align cleanly.',
    whenDown: 'Missing or broken DNS records trigger verification failures, spam-foldering, or outright delivery rejections.',
    relatedIds: ['email-deliverability', 'sender-reputation', 'ip-warming', 'transactional-vs-promotional-email'],
    tags: ['email', 'spf', 'dkim', 'dmarc', 'authentication'],
  },
  {
    id: 'transactional-vs-promotional-email',
    term: 'Transactional vs Promotional Email',
    trackId: 'email-lifecycle',
    difficulty: 'foundation',
    dir: 'context',
    origin: 'expanded',
    plainSummary: 'Transactional emails fulfill user-triggered actions (receipts, resets); promotional emails market offers, content, or products.',
    explanation:
      'Transactional emails respond one-to-one to a specific customer action or legal/account update—such as password resets, order confirmations, shipping notices, or invoices—and usually require no marketing opt-in or marketing unsubscribe link. Promotional emails (newsletters, discounts, product launches, lifecycle upsells) require valid marketing permission and clear unsubscribe mechanisms under regulations like GDPR, CAN-SPAM, and CASL. Many teams route them through separate subdomains or streams so promotional risk never delays critical account messages.',
    whyItMatters:
      'Sneaking heavy promotional pitches into transactional receipts violates regulatory thresholds in several jurisdictions and risks frustrating unsubscribed customers into marking password resets as spam.',
    example: {
      scenario: 'An app sends password resets and billing invoices from `mail.brand.com` (transactional, never suppressed by marketing opt-outs) and weekly newsletters from `hello.brand.com` (promotional, strict opt-in + one-click unsubscribe).',
      result: 'Clean compliance separation and protected deliverability for essential account messages.',
    },
    commonMistake:
      'Stuffing primary promo banners into an order receipt so it flips classification from transactional to commercial—triggering unsubscribe and consent compliance rules.',
    ripples: [
      {
        statement: 'Dedicated Streams/Subdomains → Marketing reputation dips less likely to block urgent receipts',
        explanation: 'Isolating traffic classes helps protect mission-critical account messages from promo volatility.',
        type: 'directional',
      },
      {
        statement: 'Classification depends on primary purpose',
        explanation: 'If the main message intent promotes a purchase rather than completing an agreed transaction, treat it strictly as promotional.',
        type: 'context',
      },
    ],
    whenUp: 'Clear stream separation keeps legal compliance crisp and protects urgent customer communications.',
    whenDown: 'Blurring the two mixes opt-out handling, breaks regulations, and risks customer lockouts if resets hit spam.',
    relatedIds: ['spf-dkim-dmarc', 'sender-reputation', 'suppression-list', 'post-purchase-flow'],
    tags: ['email', 'transactional', 'promotional', 'compliance', 'architecture'],
  },
  {
    id: 'lifecycle-marketing',
    term: 'Lifecycle Marketing',
    trackId: 'email-lifecycle',
    secondaryTrackIds: ['unit-economics', 'core-strategy'],
    difficulty: 'core',
    dir: 'higher',
    origin: 'expanded',
    plainSummary: 'Coordinating timely, stage-specific messaging across acquisition, onboarding, retention, expansion, and win-back throughout a customer’s journey.',
    explanation:
      'Lifecycle marketing zooms out from isolated campaigns to treat every subscriber and customer as progressing through distinct stages—from prospect and new sign-up to active user, repeat advocate, at-risk, and lapsed. Instead of sending the same calendar blast to everyone, it pairs automated behavioral triggers (welcome, onboarding, browse, post-purchase, win-back) with targeted multi-channel touches (email, SMS, push, in-app). Its north-star goal is growing customer lifetime value and retention rather than single-send clicks.',
    whyItMatters:
      'Acquisition costs keep rising across ad auctions; disciplined lifecycle execution monetizes existing demand, smooths payback windows, and compounds profit from repeat purchases and referrals.',
    example: {
      scenario: 'A subscription software team maps email + in-app triggers to each stage: setup checklist on day 1, milestone celebration after first project, usage nudge if quiet for 14 days, renewal reminder, and win-back sequence if canceled.',
      result: 'Coordinated retention system operating continuously rather than ad-hoc monthly newsletters.',
    },
    commonMistake:
      'Treating lifecycle marketing as "just sending more emails"—overlapping flows and calendar blasts collide without clear suppression priority and goal metrics.',
    ripples: [
      {
        statement: 'Stage-Matched Automation ↑ → Repeat Purchase Rate & LTV tend to ↑',
        explanation: 'Right-timed guidance and offers reduce friction during key transition moments across the journey.',
        type: 'directional',
      },
      {
        statement: 'Requires orchestration across channels and teams',
        explanation: 'Email, SMS, in-app, support, and paid retargeting should share suppression rules so customers do not receive contradictory messages.',
        type: 'context',
      },
    ],
    whenUp: 'Cohesive lifecycle orchestration raises retention, smooths revenue predictability, and boosts unit economics.',
    whenDown: 'Disjointed blasts frustrate buyers with irrelevant offers while missing critical activation and renewal moments.',
    relatedIds: ['welcome-flow', 'browse-abandonment-flow', 'post-purchase-flow', 'win-back-flow', 'rfm-segmentation'],
    tags: ['lifecycle', 'crm', 'retention', 'orchestration', 'ltv'],
  },
  {
    id: 'suppression-list',
    term: 'Suppression List',
    trackId: 'email-lifecycle',
    difficulty: 'foundation',
    dir: 'context',
    origin: 'expanded',
    formula: 'Emailable Audience = Total Contacts − Suppressed Contacts',
    formulaVars: [
      { symbol: 'Total Contacts', meaning: 'All historical email records stored in your CRM/ESP database' },
      { symbol: 'Suppressed Contacts', meaning: 'Deduplicated set of unsubscribes, hard bounces, spam complainers, sunset contacts, and manual do-not-email entries' },
    ],
    plainSummary: 'A master exclusion list of addresses blocked from receiving promotional emails—such as unsubscribes, hard bounces, and spam complainers.',
    explanation:
      'Unlike deleting a contact outright (which risks accidentally re-importing them later and emailing them again!), suppressing a contact retains a minimal do-not-contact flag so your platform automatically skips them during promotional sends. Suppression lists include global opt-outs, hard bounces, spam complainants, sunsetted non-engagers, and optional campaign-specific exclusions (like suppressing existing customers from prospect discounts). Essential transactional emails like password resets typically override *marketing* suppression only.',
    whyItMatters:
      'Maintaining a clean, persistent suppression list keeps you legally compliant, prevents accidental re-mailing of angry complainers, and protects sender reputation during migrations or manual imports.',
    example: {
      scenario: 'An illustrative CRM holds 50,000 total historical records; 6,500 are on the global suppression list (unsubscribes, hard bounces, complaints, and sunsetted contacts).',
      calculation: '50,000 − 6,500',
      result: '43,500 maximum emailable promotional contacts.',
      check: { fn: 'diff', inputs: { a: 50000, b: 6500 }, expected: 43500 },
    },
    commonMistake:
      'Deleting unsubscribed or complained records permanently instead of suppressing them—then re-uploading an old CSV backup months later and spamming them again.',
    ripples: [
      {
        statement: 'Suppressed Contacts ↑ (Total Contacts fixed) → Emailable Audience ↓',
        explanation: 'Every suppressed record is subtracted directly from eligible promotional sends.',
        type: 'math',
      },
      {
        statement: 'Strict Global Suppression Enforcement → Bounces, Complaints & Compliance Violations tend to ↓',
        explanation: 'Blocking opted-out, complained, and invalid records prevents repeat reputation damage.',
        type: 'directional',
      },
      {
        statement: 'Always migrate suppression lists first when changing ESPs',
        explanation: 'Import global suppressions *before* turning on any flow or broadcast in a new tool so opt-outs carry over uninterrupted.',
        type: 'context',
      },
    ],
    whenUp: 'A larger suppression list shrinks vanity database totals while shielding inbox placement and compliance on active subscribers.',
    whenDown: 'An incomplete or bypassed suppression list exposes the domain to repeat bounces, complaints, and legal penalties.',
    relatedIds: ['list-hygiene', 'unsubscribe-rate', 'spam-complaint-rate', 'hard-bounce-vs-soft-bounce', 'sunset-policy-flow'],
    tags: ['email', 'suppression', 'compliance', 'hygiene', 'crm'],
  },
];
