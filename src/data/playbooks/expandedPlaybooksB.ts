import type { MetricPlaybook } from '../../types';

export const EXPANDED_PLAYBOOKS_B: Record<string, MetricPlaybook> = {
  // ── Track 10: Product Marketing & Pricing ────────────────────────────────
  'jobs-to-be-done': {
    whenUp: {
      checks: [
        'Confirm new JTBD insights come from recent switch interviews, not internal guesswork.',
        'Check whether newly surfaced jobs represent buyers with budget and urgency.',
        'Verify messaging changes tied to those jobs resonate across sales calls and pages.',
      ],
      actions: [
        'Reframe homepage headlines and ad hooks around the core progress buyers hire you for.',
        'Segment onboarding paths and case studies by primary job rather than persona title.',
        'Align roadmap specs with the friction blocking each job from starting or finishing.',
      ],
    },
    whenDown: {
      checks: [
        'Check if teams reverted to feature-list messaging or outdated persona assumptions.',
        'Review recent lost deals to see whether alternative non-competitor habits won.',
        'Verify customer interview cadence has not slipped across core segments.',
      ],
      actions: [
        'Run structured switch interviews with recent buyers, churned users, and evaluations.',
        'Map push, pull, anxiety, and habit forces before launching the next campaign.',
        'Strip vague feature jargon from copy until each claim ties to a concrete buyer outcome.',
      ],
    },
  },
  'messaging-hierarchy': {
    whenUp: {
      checks: [
        'Verify every channel actually adopts the updated promise, pillars, and proof points.',
        'Check sales call recordings to confirm reps deliver the narrative naturally.',
        'Confirm persona-level copy ladders cleanly back to the single core positioning claim.',
      ],
      actions: [
        'Cascade the hierarchy into ad angles, landing pages, decks, and enablement docs.',
        'A/B test pillar headlines on key pages to see which value angle drives conversion.',
        'Lock a shared glossary so product, sales, and brand stop contradicting each other.',
      ],
    },
    whenDown: {
      checks: [
        'Audit live ads, site pages, and sales decks for fragmented or competing promises.',
        'Check whether recent launches bolted on new claims without updating the top story.',
        'Confirm customer-facing proof points still back each pillar with fresh evidence.',
      ],
      actions: [
        'Consolidate into one core promise, a tight set of pillars, and matching proof.',
        'Retire legacy tagline variations and off-message decks across every team hub.',
        'Re-train sales and support teams on updated talk tracks for each buyer role.',
      ],
    },
  },
  'competitive-battlecard': {
    whenUp: {
      checks: [
        'Verify battlecard claims reflect current rival pricing, features, and verified reviews.',
        'Check rep adoption stats and win rates in deals tagged against each named rival.',
        'Confirm landmine questions expose real buyer pain rather than petty feature sniping.',
      ],
      actions: [
        'Add concise objection counters, customer-switch proof, and walk-away cues per rival.',
        'Refresh cards from live call snippets, win/loss notes, and rival release logs.',
        'Embed one-page battlecards directly inside CRM deal views for fast prep.',
      ],
    },
    whenDown: {
      checks: [
        'Check when each card was last updated versus recent competitor launches or repacks.',
        'Ask AEs why they skip the cards—usually clutter, stale intel, or missing proof.',
        'Review competitive loss reasons to spot objections missing from current scripts.',
      ],
      actions: [
        'Cut bloated walls of text down to scannable strengths, traps, and rebuttals.',
        'Assign a clear owner and recurring review cadence tied to field intel.',
        'Pair every updated battlecard with a short role-play drill in sales team meetings.',
      ],
    },
  },
  'win-loss-analysis': {
    whenUp: {
      checks: [
        'Verify sample covers wins, losses, and no-decisions—not just friendly advocates.',
        'Check whether interviews probe beyond polite CRM tags like "price" or "timing".',
        'Confirm insights segment cleanly by deal size, industry, rival, and source channel.',
      ],
      actions: [
        'Feed recurring win drivers into ad proof, decks, and high-converting landing pages.',
        'Route verified product gaps and pricing friction straight to product and leadership.',
        'Update battlecards and qualification criteria when recurring loss patterns emerge.',
      ],
    },
    whenDown: {
      checks: [
        'Check if teams rely solely on rep-entered CRM dropdowns with obvious bias.',
        'Verify whether response rates slipped or interviews stopped covering no-decision deals.',
        'Look for blind spots after pricing changes, new rivals, or upmarket shifts.',
      ],
      actions: [
        'Restart neutral buyer interviews shortly after closed-won and closed-lost dates.',
        'Standardize structured loss reasons backed by verbatim call transcripts.',
        'Share one-page quarterly takeaways with marketing, sales, product, and CS.',
      ],
    },
  },
  'category-design': {
    whenUp: {
      checks: [
        'Check whether analysts, press, and prospects echo your frame unprompted on calls.',
        'Verify branded/category search volume and analyst inquiries grow alongside spend.',
        'Confirm your category problem resonates emotionally without sounding like jargon.',
      ],
      actions: [
        'Publish signature research, benchmarks, and a clear manifesto naming the old flaw.',
        'Align executive keynotes, PR, and partner narratives around the shared point of view.',
        'Ensure sales discovery anchors buyers on your new evaluation criteria early.',
      ],
    },
    whenDown: {
      checks: [
        'Check if buyers still default to legacy category labels and incumbent comparisons.',
        'Verify whether over-abstract messaging is confusing prospects and stalling pipeline.',
        'Assess if budget constraints starved the sustained storytelling education requires.',
      ],
      actions: [
        'Bridge from a familiar category keyword today while differentiating on your thesis.',
        'Tighten narrative copy around a sharp, concrete problem cost buyers already feel.',
        'Focus education on one beachhead segment before trying to reshape the whole market.',
      ],
    },
  },
  'gtm-strategy': {
    whenUp: {
      checks: [
        'Confirm target ICP, promise, pricing, and channel motion align end to end.',
        'Check that sales, marketing, product, and CS share launch goals and readiness dates.',
        'Verify unit economics and onboarding capacity can support the planned GTM push.',
      ],
      actions: [
        'Document clear roles, handoffs, enablement assets, and go/no-go gates before launch.',
        'Pilot the full GTM motion in one focused segment and tighten friction before scaling.',
        'Tie post-launch reviews to pipeline, activation, and retention—not launch-day buzz.',
      ],
    },
    whenDown: {
      checks: [
        'Check for silos where product ships features before sales or demand teams are ready.',
        'Review stalled launches for fuzzy ICP targeting, mismatched pricing, or weak channels.',
        'Verify whether reps lack clear talk tracks, proof points, or onboarding playbooks.',
      ],
      actions: [
        'Re-anchor the launch on one ICP, one primary buying trigger, and one hero channel.',
        'Run a cross-functional alignment reset covering pricing, packaging, and support.',
        'Pause extra spend until acquisition promise matches actual product onboarding value.',
      ],
    },
  },
  'launch-tiering': {
    whenUp: {
      checks: [
        'Confirm tier labels reflect real customer and revenue impact—not team politics.',
        'Verify minor releases stay in lighter tiers so big bets keep full creative focus.',
        'Check that stakeholder expectations match the agreed deliverables for each tier.',
      ],
      actions: [
        'Publish a crisp rubric mapping release impact to PR, sales, web, and email assets.',
        'Bundle several small releases into periodic roundup announcements to avoid fatigue.',
        'Protect hero launch budgets and executive bandwidth for true Tier 1 moments.',
      ],
    },
    whenDown: {
      checks: [
        'Check if every feature gets treated as "major," burning out teams and audiences.',
        'Look for high-impact launches shipping quietly without enablement or web updates.',
        'Verify whether unclear ownership lets sales hear about releases from customers.',
      ],
      actions: [
        'Enforce a strict tiering gate at roadmap intake with shared sign-off criteria.',
        'Automate lighter playbooks (release notes, in-app nudges) for smaller updates.',
        'Audit past launches to recalibrate tier rules against actual adoption and pipeline.',
      ],
    },
  },
  'product-adoption-curve': {
    whenUp: {
      checks: [
        'Verify buyer profiles shifting rightward match proof, trust, and stability demands.',
        'Check if early majority prospects ask for integrations, compliance, and peer logos.',
        'Confirm messaging does not keep pitching novelty when buyers want lower risk.',
      ],
      actions: [
        'Swap visionary hype for ROI proof, reference customers, and predictable onboarding.',
        'Build vertical-specific solutions and playbooks to bridge the chasm across segments.',
        'Expand self-serve docs, training, and partner support for more pragmatic adopters.',
      ],
    },
    whenDown: {
      checks: [
        'Check if growth stalled inside early adopters while mainstream deals keep dragging.',
        'Review whether missing ecosystem proof or reliability blocks pragmatic buyer sign-off.',
        'Confirm outreach still attracts innovators rather than forcing mainstream fit too soon.',
      ],
      actions: [
        'Double down on one tightly defined beachhead niche to earn repeatable references.',
        'Address mainstream objections (security, migration, SLA) before broad paid scaling.',
        'Co-sell with trusted category partners who already carry mainstream credibility.',
      ],
    },
  },
  'switching-cost': {
    whenUp: {
      checks: [
        'Confirm rising stickiness comes from workflow value, not hostile lock-in tactics.',
        'Check NPS, support tickets, and social sentiment for "trapped customer" resentment.',
        'Verify higher switching cost is not slowing new-customer trials or migration deals.',
      ],
      actions: [
        'Deepen value-creating lock-in like integrations, historical analytics, and team habits.',
        'Offer white-glove import tools so new buyers clear switching hurdles effortlessly.',
        'Avoid punitive cancellation traps that trigger backlash and hostile word-of-mouth.',
      ],
    },
    whenDown: {
      checks: [
        'Check if competitors launched easier importers, export standards, or buyout credits.',
        'Review churned accounts for shallow adoption, single-user usage, or few integrations.',
        'Verify whether product commoditization made buyers treat vendors as interchangeable.',
      ],
      actions: [
        'Drive deeper setup—connect key data sources, workflows, and multi-seat collaboration.',
        'Sharpen product differentiation and service quality so loyalty feels earned, not forced.',
        'Monitor renewal risk early on low-embedded accounts before contracts hit price review.',
      ],
    },
  },
  'value-based-pricing': {
    whenUp: {
      checks: [
        'Verify price anchors match measured economic outcomes or clear segment WTP.',
        'Check whether your value metric scales cleanly as customer outcomes grow.',
        'Confirm sales reps can articulate ROI credibly instead of defaulting to discounts.',
      ],
      actions: [
        'Quantify customer impact (revenue gained, hours saved, risk cut) per target segment.',
        'Package tiers around distinct value drivers rather than arbitrary feature gates.',
        'Equip reps with ROI calculators and proof stories backing the premium price point.',
      ],
    },
    whenDown: {
      checks: [
        'Check if pricing drifted back toward cost markups or knee-jerk competitor matching.',
        'Review discounting logs to spot segments rejecting price due to unproven ROI.',
        'Verify whether product changes added value that pricing never captured.',
      ],
      actions: [
        'Run fresh WTP research and buyer interviews tied to quantified business outcomes.',
        'Test repositioning value metrics or tier walls to reconnect price to realized value.',
        'Tighten discount approval rules and coach reps on defending value over price.',
      ],
    },
  },
  'cost-plus-pricing': {
    whenUp: {
      checks: [
        'Verify markup covers rising variable costs, fulfillment, returns, and channel fees.',
        'Check if cost-based prices accidentally leave large surplus on high-value segments.',
        'Confirm overhead allocation reflects true fully loaded unit economics.',
      ],
      actions: [
        'Audit unit COGS regularly to protect contribution margin during input-cost swings.',
        'Benchmark cost-plus outputs against customer WTP before locking final price tags.',
        'Use cost-plus as a margin floor while testing value-based upside on flagship SKUs.',
      ],
    },
    whenDown: {
      checks: [
        'Check if thinner reliance on cost-plus shifts pricing thoughtfully toward WTP.',
        'Verify lower markups do not erode contribution margin below sustainable payback.',
        'Watch for hidden service, shipping, or payment fees quietly squeezing net profit.',
      ],
      actions: [
        'Set strict minimum gross-margin floors before letting sales or promos flex prices.',
        'Pair any shift off cost-plus with elastic demand tracking and profitability audits.',
        'Re-cost custom bundles and add-ons that frequently carry unpriced delivery effort.',
      ],
    },
  },
  'competitive-pricing': {
    whenUp: {
      checks: [
        'Confirm rival comparisons match apples-to-apples scope, support, and contract terms.',
        'Check whether copying rival prices pulls you into an unprofitable race to the bottom.',
        'Verify your brand actually intends a parity, undercut, or deliberate premium stance.',
      ],
      actions: [
        'Monitor rival list prices, promo cadence, and packaging changes without knee-jerk cuts.',
        'Differentiate bundles or guarantees so buyers cannot compare purely on sticker price.',
        'Reserve price-matching rules for strategic deals with clear margin guardrails.',
      ],
    },
    whenDown: {
      checks: [
        'Check if reduced rival benchmarking leaves your price blind to major market shifts.',
        'Verify lost deals are not quietly driven by newly undercut rivals or free tiers.',
        'Confirm independent pricing still earns healthy win rates in head-to-head deals.',
      ],
      actions: [
        'Maintain a lightweight competitive pricing log reviewed ahead of quarterly planning.',
        'Anchor pricing primarily on differentiated buyer value, using rivals as a sanity check.',
        'Test messaging that highlights total cost of ownership versus cheaper headline prices.',
      ],
    },
  },
  'price-elasticity-of-demand': {
    whenUp: {
      checks: [
        'Verify rising sensitivity (more elastic) is not confounded by promo timing or stock.',
        'Check whether close substitutes, comparison tools, or macro pressure drove switching.',
        'Inspect margin math—volume gains from cuts only pay off if gross profit rises.',
      ],
      actions: [
        'Avoid blanket price hikes in elastic segments; test bundles, sizes, or loyalty perks.',
        'Strengthen brand differentiation and switching value to dampen pure price shopping.',
        'Run controlled geo or cohort price tests before scaling discounts or increases.',
      ],
    },
    whenDown: {
      checks: [
        'Confirm falling sensitivity (more inelastic) holds across renewals, not just new sales.',
        'Check whether urgent need, unique IP, or brand loyalty underpins pricing power.',
        'Verify data lags are not hiding delayed churn or multi-year contract timing.',
      ],
      actions: [
        'Test modest price increases or reduced promo frequency to capture margin upside.',
        'Reinvest extra margin into product depth, customer experience, and brand defense.',
        'Monitor satisfaction and competitor entry so high prices never invite backlash.',
      ],
    },
  },
  'willingness-to-pay': {
    whenUp: {
      checks: [
        'Confirm higher WTP comes from core buyer segments rather than outlier enterprise bids.',
        'Verify higher perceived value translates into faster closes or lower discount asks.',
        'Check if feature expansion, stronger brand trust, or urgent pain lifted WTP.',
      ],
      actions: [
        'Capture surplus through higher tiers, add-ons, or trimmed promotional discounting.',
        'Reinvest stronger unit margins into higher-value channels and customer success.',
        'Keep tracking retention post-hike to confirm realized value matches the higher price.',
      ],
    },
    whenDown: {
      checks: [
        'Check if buyer mix drifted down-market or macro budget freezes tightened spend.',
        'Review win/loss data for sharper rivals, eroded differentiation, or missing proof.',
        'Confirm WTP surveys ask realistic tradeoffs rather than wish-list price anchors.',
      ],
      actions: [
        'Sharpen positioning around urgent, quantifiable pain that justifies budget priority.',
        'Introduce lighter entry tiers or smaller pack sizes instead of slashing flagship prices.',
        'Trim CAC and delivery cost structure so economics survive tighter pricing power.',
      ],
    },
  },
  'van-westendorp-psm': {
    whenUp: {
      checks: [
        'Verify respondents match your real ICP—casual non-buyers distort price curves.',
        'Check whether shifting curves reflect true value perception or new rival anchors.',
        'Confirm question flow prevented speeders and logically inconsistent responses.',
      ],
      actions: [
        'Segment price-sensitivity curves by buyer tier, use case, and company size.',
        'Pair PSM ranges with actual behavior tests (fake-door or live pricing cohorts).',
        'Combine PSM outputs with unit COGS floors so "acceptable" prices stay profitable.',
      ],
    },
    whenDown: {
      checks: [
        'Check if teams set prices blindly without gathering directional range data first.',
        'Verify past PSM outputs are not stale after product updates or inflation shifts.',
        'Watch for sticker-shock spikes or "suspiciously cheap" quality doubts on launches.',
      ],
      actions: [
        'Re-run a focused PSM survey ahead of major launches, tier resets, or new markets.',
        'Clean outlier answers and cross-check stated ranges against sales discount data.',
        'Use the resulting acceptable band to narrow live price-test cells efficiently.',
      ],
    },
  },
  'price-anchoring': {
    whenUp: {
      checks: [
        'Confirm the anchor price is credible and legitimately offered—never fake strikethroughs.',
        'Check whether a higher anchor nudges buyers to target tiers without causing bounce.',
        'Verify regulatory compliance on reference pricing and discount comparisons.',
      ],
      actions: [
        'Lead pricing pages with your flagship tier or total cost of the manual alternative.',
        'Quantify the business cost of inaction before revealing your subscription price.',
        'A/B test tier ordering and framing (annual vs. monthly equivalent) on checkout flow.',
      ],
    },
    whenDown: {
      checks: [
        'Check if leading with entry tiers or deep coupons unintentionally lowers buyer reference.',
        'Verify whether reps reveal discounted floor prices before establishing business value.',
        'Audit ads to ensure heavy "from X" promos do not make core plans look expensive.',
      ],
      actions: [
        'Reorder pricing layouts and sales decks to establish premium context first.',
        'Frame price against comparable outcomes, bundles, or incumbent alternatives.',
        'Replace constant strikethrough sales with value-added perks that keep anchors intact.',
      ],
    },
  },
  'decoy-pricing': {
    whenUp: {
      checks: [
        'Confirm decoy options clarify tradeoffs honestly and do not feel manipulative.',
        'Verify total revenue and gross profit rise—not just shift to a lower-margin SKU.',
        'Check if extra choices slow checkout or trigger decision paralysis on mobile.',
      ],
      actions: [
        'Test an asymmetrically dominated middle option tuned to make the target shine.',
        'Track plan-mix distribution, checkout completion, and refund rates post-launch.',
        'Keep comparison tables crisp so the value advantage reads in a single glance.',
      ],
    },
    whenDown: {
      checks: [
        'Check if removing or blurring the decoy pushed buyers down toward entry plans.',
        'Verify rival pricing shifts have not accidentally made the decoy look attractive.',
        'Watch for option bloat or muddled differences confusing self-serve evaluators.',
      ],
      actions: [
        'Simplify to clear distinct tiers where each jump shows unmistakable extra value.',
        'Re-benchmark target vs. decoy attributes to restore clear value separation.',
        'Validate changes with conversion, AOV, and post-purchase satisfaction data.',
      ],
    },
  },
  'tiered-pricing': {
    whenUp: {
      checks: [
        'Confirm each added tier serves a genuinely distinct segment with clear upgrade cues.',
        'Check if tier proliferation confuses buyers or creates messy billing and support ops.',
        'Verify feature fences push growing accounts upward without crippling entry success.',
      ],
      actions: [
        'Tie tier steps to clear value metrics (seats, volume, governance, outcomes).',
        'Highlight the best-fit tier visually with concise "who it is for" labels.',
        'Audit upgrade triggers regularly to ensure entry users hit natural expansion moments.',
      ],
    },
    whenDown: {
      checks: [
        'Check if flattening tiers forces small buyers out or under-monetizes enterprises.',
        'Verify whether overlapping features make buyers hesitate between adjacent plans.',
        'Review sales logs for frequent custom quotes breaking standard tier integrity.',
      ],
      actions: [
        'Consolidate redundant plans into distinct Good / Better / Best value steps.',
        'Use modular add-ons for niche edge features instead of spawning extra core tiers.',
        'Map each tier directly to onboarding milestones and expansion sales motions.',
      ],
    },
  },
  'freemium': {
    whenUp: {
      checks: [
        'Confirm free-tier growth drives qualified PQLs—not just costly non-paying support load.',
        'Check infrastructure and service cost per free user against paid payback math.',
        'Verify organic virality, referrals, or SEO loops actually stem from free adoption.',
      ],
      actions: [
        'Tune free-to-paid upgrade walls around team scale, automation, or governance.',
        'Trigger contextual in-product prompts when free users hit high-value usage limits.',
        'Route high-intent free workspaces straight to lifecycle nudges or sales outreach.',
      ],
    },
    whenDown: {
      checks: [
        'Check if tighter free gates crushed top-of-funnel sign-ups or viral sharing.',
        'Verify whether low free-to-paid conversion stems from giving away too much value.',
        'Inspect whether free users actually reach core activation before hitting paywalls.',
      ],
      actions: [
        'Test time-boxed reverse trials or scoped free limits where perpetual free fails.',
        'Remove friction blocking core "aha" moments before presenting upgrade prompts.',
        'Re-evaluate serving high-support free segments that rarely convert to paid.',
      ],
    },
  },
  'usage-based-pricing': {
    whenUp: {
      checks: [
        'Confirm the usage meter tracks real customer value—not a metric buyers fear using.',
        'Check revenue predictability, invoice spikes, and finance forecasting volatility.',
        'Verify customers can monitor spend clearly to avoid unexpected bill-shock churn.',
      ],
      actions: [
        'Offer committed-use tiers, caps, or alert notifications to keep bills predictable.',
        'Align CS playbooks with helping customers adopt workflows that drive healthy usage.',
        'Pair a modest platform fee with usage scaling if enterprise budgets need stability.',
      ],
    },
    whenDown: {
      checks: [
        'Check if customers throttle product usage out of fear of unpredictable overages.',
        'Verify whether procurement pushes back on uncapped variable spend in annual reviews.',
        'Review NRR to see if dropping usage reflects lower engagement or pricing friction.',
      ],
      actions: [
        'Introduce generous usage bands, volume discounts, or flat-rate bundle options.',
        'Audit meter clarity so buyers easily predict cost before turning features on.',
        'Engage declining-usage accounts early before contraction shows up at renewal.',
      ],
    },
  },
  'price-skimming-vs-penetration': {
    whenUp: {
      checks: [
        'Clarify which lever shifted—higher launch skim prices vs. aggressive low penetration.',
        'For skimming, verify early-adopter demand supports high margins without stalling buzz.',
        'For penetration, confirm low entry pricing stays fundable and converts to durable share.',
      ],
      actions: [
        'For skimming, plan staged price drops or mid-market editions before rivals copy.',
        'For penetration, lock switching habits early and build clear expansion paths upward.',
        'Stress-test cash runway and brand perception before committing to extreme launch pricing.',
      ],
    },
    whenDown: {
      checks: [
        'Check if backing off skimming cuts margins faster than new volume offsets profit.',
        'Verify whether retreating from penetration pricing slows land-grab or fuels churn.',
        'Look for legacy launch pricing lingering long after market conditions changed.',
      ],
      actions: [
        'Grandfather early supporters thoughtfully when pivoting from penetration to standard rates.',
        'Replace steep permanent discounts with time-bound introductory offers or starter tiers.',
        'Re-evaluate competitive moats and CAC payback to confirm the next pricing phase fits.',
      ],
    },
  },

  // ── Track 11: B2B, Sales & Demand Gen ────────────────────────────────────
  'demand-gen-vs-lead-gen': {
    whenUp: {
      checks: [
        'Clarify whether demand-gen investment (ungated education) or lead-gen capture rose.',
        'Verify rising lead volume is not masking declining demo intent or low sales acceptance.',
        'Confirm rising demand-gen spend pairs with branded search, direct traffic, and inbound.',
      ],
      actions: [
        'Shift gated ebook budgets toward ungated value plus high-intent demo/trial paths.',
        'Split reporting tracks: pipeline quality for capture, reach and intent lift for demand.',
        'Keep remarketing and sales triggers aligned as educated buyers raise their hands.',
      ],
    },
    whenDown: {
      checks: [
        'Check if cutting demand-gen starved future inbound while teams chased short-term leads.',
        'Verify whether dropping lead capture reflects intentional pruning of junk downloads.',
        'Audit pipeline lag to spot empty future quarters disguised by current sales closes.',
      ],
      actions: [
        'Rebalance budget between in-market capture and always-on category education.',
        'Track self-reported attribution and qualified pipeline instead of ebook count alone.',
        'Test frictionless "talk to sales" offers for high-intent buyers ready right now.',
      ],
    },
  },
  'mql-marketing-qualified-lead': {
    whenUp: {
      checks: [
        'Verify MQL-to-SAL acceptance and MQL-to-opportunity rates held steady or improved.',
        'Check whether a score threshold change or low-intent content spike inflated volume.',
        'Confirm SDR capacity and response times kept pace with the extra MQL inflow.',
      ],
      actions: [
        'Audit top volume sources and trim campaigns generating high MQLs but weak pipeline.',
        'Separate high-intent "hand-raisers" from content downloads inside routing queues.',
        'Share cohort win rates by channel so marketing chases revenue, not raw lead counts.',
      ],
    },
    whenDown: {
      checks: [
        'Check if scoring tightened or gated offers moved to direct-to-demo (often healthy).',
        'Verify tracking forms, CRM syncs, and ad landing pages did not quietly break.',
        'Compare inbound branded search and campaign traffic to spot real demand softening.',
      ],
      actions: [
        'Prioritize recovery on high-converting intent channels before padding low-fit volume.',
        'Test ungated content plus clearer CTAs if gating friction reduced genuine inquiries.',
        'Review disqualified lead reasons with SDRs to separate noise from missed buyers.',
      ],
    },
  },
  'sql-sales-qualified-lead': {
    whenUp: {
      checks: [
        'Confirm SQL-to-closed-won rate and ACV hold steady rather than dropping post-handoff.',
        'Check whether reps loosened discovery standards just to hit SQL activity quotas.',
        'Verify which channels, offers, and SDR sequences actually produced the lift.',
      ],
      actions: [
        'Reallocate budget and SDR focus toward sources creating high-converting SQLs.',
        'Document winning discovery angles and share snippets across the entire sales team.',
        'Check AE calendar capacity so new SQLs receive crisp, timely next steps.',
      ],
    },
    whenDown: {
      checks: [
        'Check MQL-to-SAL acceptance, speed-to-lead, and connect rates to isolate the break.',
        'Verify whether upstream ad targeting or lead scoring drifted outside the ICP.',
        'Review call recordings to spot weak discovery, poor timing, or missing objection handling.',
      ],
      actions: [
        'Tighten targeting and disqualify chronic low-fit sources clogging SDR queues.',
        'Coach reps on urgency discovery and fast multi-channel follow-up workflows.',
        'Fix form friction, routing bugs, and stale calendars delaying booked meetings.',
      ],
    },
  },
  'pql-product-qualified-lead': {
    whenUp: {
      checks: [
        'Confirm PQL-to-paid conversion and expansion ACV justify sales-assist touchpoints.',
        'Verify usage thresholds reflect real team value, not curiosity clicks or bots.',
        'Check whether rising PQL volume came from organic sign-ups or a loosened trigger.',
      ],
      actions: [
        'Route top-tier PQLs to sales-assist reps with live product-usage context attached.',
        'Automate self-serve upgrade nudges for smaller PQLs not needing rep outreach.',
        'Feed top activation behaviors into paid targeting and onboarding checklists.',
      ],
    },
    whenDown: {
      checks: [
        'Check top-of-funnel sign-up quality, channel mix, and onboarding completion funnels.',
        'Verify product telemetry events and CRM triggers are firing accurately.',
        'Review whether a recent UI, pricing, or paywall tweak blocked key activation steps.',
      ],
      actions: [
        'Fix drop-off steps standing between new sign-ups and the first core "aha" action.',
        'Recalibrate PQL trigger definitions against accounts that actually upgraded.',
        'Run targeted activation emails or in-app guides to revive stalled trial cohorts.',
      ],
    },
  },
  'sal-sales-accepted-lead': {
    whenUp: {
      checks: [
        'Verify accepted leads actually progress to SQL and pipeline rather than stalling.',
        'Confirm SLA follow-up speed stayed sharp as acceptance volume climbed.',
        'Check whether higher SALs reflect tighter ICP targeting or looser sales vetting.',
      ],
      actions: [
        'Double down on the ad audiences and intent offers feeding accepted leads.',
        'Monitor SDR outreach touches per SAL so accepted leads never sit untouched.',
        'Preserve consistent feedback loops between marketing and sales on fit nuances.',
      ],
    },
    whenDown: {
      checks: [
        'Audit rejection reason codes to separate junk leads from picky cherry-picking.',
        'Check if slow speed-to-lead caused reps to mark reachable prospects unqualified.',
        'Verify lead-routing rules did not dump prospects into inactive queues or wrong geos.',
      ],
      actions: [
        'Co-review a weekly sample of rejected MQLs with marketing and sales managers.',
        'Refine ICP filters, form questions, and scoring weights based on verified rejects.',
        'Require concise structured rejection reasons in CRM before closing out a lead.',
      ],
    },
  },
  'sales-pipeline-opportunity': {
    whenUp: {
      checks: [
        'Verify new opportunities meet strict stage-exit criteria rather than padded optimism.',
        'Check aging, next-step dates, and multi-threaded buyer contacts on active deals.',
        'Confirm deal size and segment mix match revenue goals and delivery capacity.',
      ],
      actions: [
        'Inspect early-stage surges to allocate SE, executive sponsor, and demo resources.',
        'Advance momentum with tailored proof assets matched to each buying stage.',
        'Run rigorous hygiene reviews to purge stagnant zombie deals inflating forecasts.',
      ],
    },
    whenDown: {
      checks: [
        'Check upstream creation trends—SQLs, PQLs, outbound replies, and inbound demos.',
        'Spot whether falling totals come from fewer new deals, fast losses, or disqualifies.',
        'Estimate the bookings gap one full sales cycle ahead across territories and reps.',
      ],
      actions: [
        'Launch targeted pipeline plays: reactivation campaigns, partner intros, and ABM.',
        'Accelerate mid-funnel deals already active with executive alignment and clear plans.',
        'Shift budget toward proven pipeline-creating channels over brand-only filler.',
      ],
    },
  },
  'pipeline-coverage-ratio': {
    whenUp: {
      checks: [
        'Confirm close dates are genuine and deals are not inflated with dead renewals.',
        'Verify ratio by segment and rep—aggregate strength can mask thin territories.',
        'Check whether historical win rate dropped, requiring even more coverage than before.',
      ],
      actions: [
        'Focus reps on closing and multi-threading highest-probability deals over padding.',
        'Rebalance leads or outbound support toward reps carrying thinner coverage.',
        'Stress-test forecast bands against stage conversion rates and deal slippage.',
      ],
    },
    whenDown: {
      checks: [
        'Check whether quota jumped faster than pipeline creation or late deals pushed out.',
        'Identify which stage leaked—low top-of-funnel creation or heavy mid-stage fallout.',
        'Verify if win rates improved enough to sustain quota safely on leaner coverage.',
      ],
      actions: [
        'Trigger short-cycle demand plays: expansion, customer referrals, and lost-deal revival.',
        'Pair AEs with marketing/exec sponsors on existing open deals to protect win rate.',
        'Reset leadership forecasts early if the gap exceeds realistic in-quarter closure.',
      ],
    },
  },
  'pipeline-velocity': {
    whenUp: {
      checks: [
        'Decompose all four levers—count, ACV, win rate, and cycle—to spot the real driver.',
        'Confirm faster speed is not driven by heavy discounting or pulling bad-fit deals in.',
        'Verify new velocity holds consistently across reps, segments, and inbound/outbound.',
      ],
      actions: [
        'Scale the specific lever and channel driving clean acceleration in bookings.',
        'Document fast-moving deal habits (mutual action plans, early technical checks).',
        'Check onboarding and implementation staffing so faster bookings do not overwhelm CS.',
      ],
    },
    whenDown: {
      checks: [
        'Isolate which lever dragged velocity: fewer opps, smaller ACV, lower win, or longer cycle.',
        'Compare cohorts by segment and competitor to find where deals began stalling.',
        'Check if new pricing, procurement steps, or upmarket drift slowed late stages.',
      ],
      actions: [
        'Target the single weakest lever first rather than pushing generic rep activity.',
        'Strip friction in legal, security, and pricing reviews to pull close dates forward.',
        'Sharpen qualification early so slow low-probability deals stop choking rep focus.',
      ],
    },
  },
  'win-rate': {
    whenUp: {
      checks: [
        'Check if stricter qualification cut opp volume—great for efficiency, check net bookings.',
        'Verify whether higher wins stemmed from sharper discounting eroding gross margin.',
        'Break down by segment, source, and rival to spot where execution truly improved.',
      ],
      actions: [
        'Codify winning discovery, demo flows, and proof points into team playbooks.',
        'Increase acquisition investment carefully into segments posting durable win gains.',
        'Check early post-sale retention to confirm won deals match realistic expectations.',
      ],
    },
    whenDown: {
      checks: [
        'Review stage-by-stage drop-off to spot discovery, technical, or late procurement leaks.',
        'Segment losses by rival, no-decision, price, and rep to locate the real root cause.',
        'Check if lead mix shifted colder or messaging outpaced actual product readiness.',
      ],
      actions: [
        'Run focused win/loss interviews to surface objections missing from sales enablement.',
        'Tighten qualification rules, battlecards, and business-case support for stalled deals.',
        'Coach specific weak stages with call reviews before blaming marketing demand alone.',
      ],
    },
  },
  'sales-cycle-length': {
    whenUp: {
      checks: [
        'Check if longer cycles simply reflect an intentional upmarket move to bigger ACVs.',
        'Inspect CRM stage durations to pinpoint legal, security, procurement, or demo stalls.',
        'Verify whether buyers lost urgency, added stakeholders, or delayed budget sign-off.',
      ],
      actions: [
        'Deploy mutual action plans, pre-built security packets, and clear exec sponsors.',
        'Multi-thread champions, finance, and technical reviewers before late-stage surprises.',
        'Recast cash-flow and pipeline-coverage forecasts for the slower cycle reality.',
      ],
    },
    whenDown: {
      checks: [
        'Confirm faster closes are not driven by steep discounts or low-fit rushed deals.',
        'Verify early renewal/onboarding health—speed means little if churn spikes later.',
        'Identify which segment, channel, or deal-desk tweak shaved days off stage dwell.',
      ],
      actions: [
        'Replicate fast-track approval flows, packaged quotes, and proof assets across teams.',
        'Feed quicker payback velocity into growth planning and acquisition budgets.',
        'Protect discovery quality so velocity never degrades into poorly scoped promises.',
      ],
    },
  },
  'acv-annual-contract-value': {
    whenUp: {
      checks: [
        'Check if higher ACV reflects real value/upmarket fit or one-off whale skewing averages.',
        'Verify win rate, cycle length, and onboarding cost stay healthy at larger deal sizes.',
        'Inspect median ACV alongside mean ACV and confirm multi-year math is annualized.',
      ],
      actions: [
        'Align CAC payback models and ABM spend limits with durable segment ACVs.',
        'Upgrade enterprise sales assets, security readiness, and customer success coverage.',
        'Package high-value modules cleanly so reps grow ACV without bloated custom work.',
      ],
    },
    whenDown: {
      checks: [
        'Audit discount frequency, smaller landing footprints, and down-market lead drift.',
        'Check if sales reps cut price late in quarter to hit logo or bookings targets.',
        'Verify whether new competitors forced cheaper bundles or unbundled entry pricing.',
      ],
      actions: [
        'Tighten discount guardrails and require trade-offs (term, case study) for concessions.',
        'Build structured expansion paths so small land deals reliably grow over year one.',
        'Refocus campaigns and outbound lists on ICP accounts with stronger budgets.',
      ],
    },
  },
  'tcv-total-contract-value': {
    whenUp: {
      checks: [
        'Separate recurring annualized revenue (ACV) from multi-year term and one-time fees.',
        'Check whether steep multi-year discounts traded long-term margin for headline TCV.',
        'Verify collections schedules and churn/termination clauses back the committed term.',
      ],
      actions: [
        'Track ACV, TCV, and gross margin side by side in deal-desk approvals.',
        'Invest in strong onboarding early so multi-year buyers realize value well ahead of renewal.',
        'Align rep commissions to protect pricing integrity—not just raw multi-year size.',
      ],
    },
    whenDown: {
      checks: [
        'Check if buyers shifted from multi-year commits to cautious annual or monthly terms.',
        'Verify whether shrinking TCV stems from lower ACV, cut services, or shorter terms.',
        'Review renewal calendars for upcoming churn concentration in shorter contracts.',
      ],
      actions: [
        'Offer structured incentives (price locks, priority support) for multi-year terms.',
        'Strengthen ROI proof points to earn buyer confidence for longer commitments.',
        'Keep cash-flow forecasts conservative if monthly/annual mix rises meaningfully.',
      ],
    },
  },
  'nrr-net-revenue-retention': {
    whenUp: {
      checks: [
        'Inspect GRR alongside NRR—strong expansion can hide leaking core churn underneath.',
        'Check if expansion concentrates in a handful of mega-accounts rather than broad cohorts.',
        'Verify expansion stays profitable without heavy custom engineering or support drag.',
      ],
      actions: [
        'Bottle winning expansion triggers and deploy them systematically across healthy cohorts.',
        'Keep investing in retention fundamentals so NRR compounds safely above expansion swings.',
        'Highlight durable NRR by segment in strategic planning and investor narratives.',
      ],
    },
    whenDown: {
      checks: [
        'Split the drop into logo churn, seat/tier downgrades, and stalled upsells.',
        'Compare cohorts by signup channel, product tier, onboarding rep, and tenure.',
        'Review support backlogs, product bugs, or rival attacks driving contraction.',
      ],
      actions: [
        'Fix gross retention leaks first—expansion rarely rescues systemic product churn.',
        'Trigger early health-score interventions well before renewal windows open.',
        'Refresh customer ROI reviews and upgrade messaging where accounts plateau.',
      ],
    },
  },
  'grr-gross-revenue-retention': {
    whenUp: {
      checks: [
        'Confirm GRR stays properly bounded at or below 100% with all expansion excluded.',
        'Check whether rising GRR reflects real satisfaction or just locked multi-year timing.',
        'Verify improvements span SMB and mid-market cohorts—not solely legacy enterprise.',
      ],
      actions: [
        'Document onboarding and adoption behaviors driving durable renewals across tiers.',
        'Use stronger GRR as the stable base before scaling aggressive upsell motions.',
        'Feed retention-proof cohorts into acquisition targeting to attract similar buyers.',
      ],
    },
    whenDown: {
      checks: [
        'Remember expansion cannot fix weak GRR—separate cancellations from downgrades.',
        'Segment losses by tenure, acquisition channel, sales rep, and primary churn reason.',
        'Check for unfulfilled sales promises, poor onboarding, or rival price undercutting.',
      ],
      actions: [
        'Prioritize fixing early activation gaps and top recurring product/support failures.',
        'Pause scaling poor-fit acquisition channels producing elevated churn cohorts.',
        'Launch structured save-and-adoption plays tied to real usage drop alerts.',
      ],
    },
  },
  'expansion-revenue': {
    whenUp: {
      checks: [
        'Verify expansion comes from real usage/value—not forced overages breeding resentment.',
        'Check GRR and downgrade rates so churn does not erase newly added upsell dollars.',
        'Track payback and sales/CS cost to deliver expansions vs. net-new acquisition.',
      ],
      actions: [
        'Map clear upgrade triggers (seats, limits, modules) into CS and in-app playbooks.',
        'Align product, marketing, and CS around customer education and cross-sell launches.',
        'Reward reps for sustainable expansion backed by healthy customer adoption.',
      ],
    },
    whenDown: {
      checks: [
        'Check if customers stall at entry tiers because upgrades lack obvious added value.',
        'Verify whether tighter buyer budgets froze seat growth or optional module purchases.',
        'Inspect whether CS teams are overwhelmed fighting churn fires instead of advising.',
      ],
      actions: [
        'Clarify tier differentiation and build crisp ROI narratives for next-level modules.',
        'Add usage-based nudges and executive business reviews showcasing unrealized value.',
        'Review sales handoffs to spot accounts oversold at land with little room to grow.',
      ],
    },
  },
  'net-new-mrr-revenue-churn': {
    whenUp: {
      checks: [
        'Decompose Net New MRR into New, Expansion, Contraction, and Churned MRR components.',
        'Check if surging new MRR masks climbing churn rates eating future base stability.',
        'Verify unit economics (CAC, gross margin) support how fast MRR is being added.',
      ],
      actions: [
        'Scale profitable acquisition and expansion sources while watching churn cohorts closely.',
        'Protect onboarding capacity so rapid MRR surges do not trigger delayed cancellations.',
        'Track Net New MRR separately by segment to avoid hiding weak pockets inside totals.',
      ],
    },
    whenDown: {
      checks: [
        'Pinpoint which component weakened: fewer new wins, weaker expansion, or higher churn.',
        'Compare churn spike timing against recent pricing hikes, outages, or promo expiries.',
        'Check sales pipeline velocity for early warning on next month’s new-MRR slot.',
      ],
      actions: [
        'Plug revenue churn and contraction first—stopping leaks beats chasing fresh logos.',
        'Deploy targeted win-back offers and expansion plays for quick MRR stabilization.',
        'Rebalance spend toward high-LTV channels producing stickier recurring customers.',
      ],
    },
  },
  'abm-account-based-marketing': {
    whenUp: {
      checks: [
        'Confirm target account lists reflect real ICP fit, buying intent, and revenue upside.',
        'Check account engagement depth, committee reach, and qualified opp creation—not clicks.',
        'Verify sales and marketing genuinely co-own outreach rather than running parallel silos.',
      ],
      actions: [
        'Customize executive briefs, microsites, and ad angles by account cluster or tier.',
        'Run coordinated surround-sound plays combining ads, SDR touches, and peer events.',
        'Review pipeline progression and deal size lift versus non-ABM control cohorts.',
      ],
    },
    whenDown: {
      checks: [
        'Check if sales dropped follow-through on engaged target accounts or drifted off-list.',
        'Verify whether heavy personalization stalled launch speed or overtaxed small teams.',
        'Audit data hygiene—stale titles, wrong domains, and unmapped subsidiaries ruin ABM.',
      ],
      actions: [
        'Right-size tiers: 1:1 depth for top accounts, 1:few industry clusters for the rest.',
        'Refresh target lists with intent signals, closed-won lookalikes, and sales input.',
        'Re-establish weekly joint standups tracking account engagement to booked meetings.',
      ],
    },
  },
  'buying-committee': {
    whenUp: {
      checks: [
        'Confirm new stakeholder roles are mapped cleanly: champion, buyer, tech, user, blocker.',
        'Check whether broader committees are slowing cycle length without proper multi-threading.',
        'Verify messaging addresses each role’s distinct risk—not just the end user’s features.',
      ],
      actions: [
        'Build role-specific proof kits (CFO ROI memo, security brief, user rollout plan).',
        'Coach champions to sell internally and introduce economic buyers early in deals.',
        'Track unique engaged contacts per opportunity in CRM as a deal-health signal.',
      ],
    },
    whenDown: {
      checks: [
        'Check active opps for single-threaded risk where only one contact ever replies.',
        'Review lost deals for surprise vetoes from finance, IT, legal, or procurement late.',
        'Verify if marketing nurtures only end users while neglecting decision-makers.',
      ],
      actions: [
        'Require multi-threading checkpoints before advancing deals into late pipeline stages.',
        'Target adjacent committee personas with relevant retargeting and email proof assets.',
        'Surface security, compliance, and pricing-justification answers proactively.',
      ],
    },
  },
  'lead-scoring': {
    whenUp: {
      checks: [
        'Confirm higher score complexity improves SQL conversion instead of hiding top leads.',
        'Verify explicit ICP fit and implicit behavior stay weighted separately, not mixed blindly.',
        'Check score decay rules so old activity stops floating cold leads above fresh intent.',
      ],
      actions: [
        'Recalibrate weights against actual closed-won vs. closed-lost CRM outcomes.',
        'Fast-track high-intent actions (pricing, demo) directly past slow point totals.',
        'Expose the score breakdown to SDRs so outreach references what the lead actually did.',
      ],
    },
    whenDown: {
      checks: [
        'Check if neglected scoring lets students, bots, or low-fit downloads flood SDR queues.',
        'Verify tracking changes or privacy rules did not break behavioral event feeds.',
        'Review sales trust—reps quickly ignore scores that fail to predict real conversations.',
      ],
      actions: [
        'Reset to a lean, transparent model built on core fit fields and proven intent signals.',
        'Audit negative scoring rules for personal emails, rivals, and non-target geos.',
        'Monitor conversion by score band monthly and prune dead signals promptly.',
      ],
    },
  },
  'sdr-ae-handoff': {
    whenUp: {
      checks: [
        'Confirm richer handoff rigor lifts discovery show rate and AE opportunity acceptance.',
        'Check that notes capture pain, trigger, authority, and next steps—without busywork bloat.',
        'Verify no-show and reschedule workflows remain crisp between SDRs and AEs.',
      ],
      actions: [
        'Standardize a compact CRM handoff template tied directly to AE discovery calls.',
        'Run warm intros (email recap or live transfer) so buyers never repeat themselves.',
        'Share AE acceptance/rejection feedback directly back to SDRs for fast learning.',
      ],
    },
    whenDown: {
      checks: [
        'Check AE rejection rates, show rates, and prospect complaints about repeating answers.',
        'Spot calendar friction, mismatched territories, or slow post-booking confirmations.',
        'Verify whether SDR comp rewards raw booked meetings over qualified accepted opps.',
      ],
      actions: [
        'Tie SDR incentives at least partly to AE-accepted opps or created pipeline quality.',
        'Automate calendar reminders, agenda recaps, and call-recording links inside CRM.',
        'Hold short weekly handoff audits on disputed meetings to align standards fast.',
      ],
    },
  },
  'sla-marketing-sales-alignment': {
    whenUp: {
      checks: [
        'Confirm both sides actually hit SLA commitments—volume, speed, and follow-up touches.',
        'Verify SLAs measure pipeline quality and conversion, not just raw MQL quotas.',
        'Check that escalation paths resolve stalled handoffs quickly without finger-pointing.',
      ],
      actions: [
        'Publish a live shared SLA dashboard reviewed jointly by marketing and sales leads.',
        'Update lead definitions and follow-up windows whenever buyer behavior shifts.',
        'Celebrate SLA wins publicly so cross-team trust reinforces consistent execution.',
      ],
    },
    whenDown: {
      checks: [
        'Check missed speed-to-lead windows, untouched MQL backlogs, and unlogged rejections.',
        'Verify whether outdated targets incentivize gaming volume over real revenue impact.',
        'Spot silent drift where sales and marketing run separate definitions of "qualified."',
      ],
      actions: [
        'Re-sign a simple mutual agreement with clear fit criteria, response times, and cadences.',
        'Automate SLA breach alerts routing untouched high-intent leads before they go cold.',
        'Schedule recurring pipeline reviews co-chaired by marketing and sales leadership.',
      ],
    },
  },

  // ── Track 12: Analytics, Experiments & PR ────────────────────────────────
  'p-value': {
    whenUp: {
      checks: [
        'Read it accurately: higher p means data is more compatible with the null, not "no effect."',
        'Check statistical power, sample size, and variance—noisy tests mask real wins.',
        'Inspect the observed effect size and confidence interval width before judging.',
      ],
      actions: [
        'Do not declare the variant dead if the test was underpowered or stopped early.',
        'Re-run with larger sample, sharper hypothesis, or lower-variance primary metric.',
        'Treat inconclusive results honestly instead of slicing subgroups to hunt low p.',
      ],
    },
    whenDown: {
      checks: [
        'Read accurately: lower p means data is rarer under the null—not probability the variant won.',
        'Check for peeking, multiple comparisons, SRM, tracking bugs, or novelty spikes.',
        'Inspect the effect size and confidence interval to verify practical business value.',
      ],
      actions: [
        'Confirm the full pre-planned sample completed and guardrails stayed healthy.',
        'Translate the estimated lift into real profit after costs before shipping globally.',
        'Archive full test details so future teams avoid repeating or misreading the win.',
      ],
    },
  },
  'confidence-interval': {
    whenUp: {
      checks: [
        'Read widening correctly: wider CI means less precision and higher uncertainty, not lift.',
        'Check whether sample size shrunk, metric variance jumped, or confidence level rose.',
        'Inspect whether the wider range now spans both worthwhile upside and painful downside.',
      ],
      actions: [
        'Collect more data, trim outlier noise, or test higher-impact changes before deciding.',
        'Avoid making bold budget bets when the plausible range covers negative outcomes.',
        'Use variance-reduction methods (like covariate adjustment) where valid.',
      ],
    },
    whenDown: {
      checks: [
        'Read narrowing correctly: narrower CI means higher precision, not zero bias or big lift.',
        'Verify narrowing comes from genuine sample growth, not faulty deduplication or bots.',
        'Check whether the tight interval actually clears your minimum viable business threshold.',
      ],
      actions: [
        'Ship decisively if the lower bound beats break-even and guardrail metrics pass.',
        'Deprioritize tiny precisely-measured lifts whose revenue upside does not cover maintenance.',
        'Report point estimates alongside full intervals so stakeholders see real precision.',
      ],
    },
  },
  'statistical-power': {
    whenUp: {
      checks: [
        'Confirm higher power reflects larger samples or lower variance—not inflated MDE or alpha.',
        'Verify runtime cost and opportunity cost still make sense for the business decision.',
        'Check that power calculations match the true metric distribution and test design.',
      ],
      actions: [
        'Pre-commit the sample size and run full duration without mid-test peeking.',
        'Trust well-powered null results more confidently to close low-impact debates.',
        'Keep alpha and practical effect thresholds disciplined even with abundant traffic.',
      ],
    },
    whenDown: {
      checks: [
        'Remember lower power raises Type II (false negative) risk—real wins go undetected.',
        'Check if low traffic, high variance, overly strict alpha, or tiny MDE starved power.',
        'Watch for winner’s curse: lucky wins from underpowered tests often overstate lift.',
      ],
      actions: [
        'Increase sample duration, consolidate minor variants, or pool coherent segments.',
        'Test bolder hypotheses matching a realistic MDE rather than chasing micro-tweaks.',
        'Skip formal A/B tests if traffic cannot power them; use qualitative checks instead.',
      ],
    },
  },
  'sample-size-calculation': {
    whenUp: {
      checks: [
        'Identify what raised the requirement: smaller MDE, higher power, variance, or stricter alpha.',
        'Check whether traffic forecasts can finish the test before seasonality corrupts data.',
        'Verify the unit of randomization (user vs. session) avoids undercounting correlation.',
      ],
      actions: [
        'Prune extra variants or narrow to a single higher-leverage change to cut runtime.',
        'Raise MDE thoughtfully to the smallest lift that actually justifies shipping effort.',
        'Re-check conversion baseline assumptions from fresh logs before locking launch dates.',
      ],
    },
    whenDown: {
      checks: [
        'Check what cut the sample target—larger MDE, looser alpha, or lower power—and the risk.',
        'Confirm lower targets did not come from ignoring clustering or multiple comparisons.',
        'Verify shorter tests still span full weekday/weekend purchase cycles cleanly.',
      ],
      actions: [
        'Document the minimum effect the shrunk test can detect so stakeholders accept blind spots.',
        'Run at least full behavioral cycles even when raw sample thresholds hit sooner.',
        'Resist peeking or stopping early to salvage an under-sampled test schedule.',
      ],
    },
  },
  'minimum-detectable-effect': {
    whenUp: {
      checks: [
        'Know the tradeoff: higher MDE needs smaller samples but blinds you to real small lifts.',
        'Check whether genuine worthwhile improvements now fall below your detection floor.',
        'Verify teams are not inflating MDE solely to rush tests through low-traffic pages.',
      ],
      actions: [
        'Test bolder redesigns or offer changes capable of clearing the larger threshold.',
        'Pair high-MDE tests with clear notes explaining smaller wins may go undetected.',
        'Shift routine micro-copy tweaks off formal testing if they cannot move the needle.',
      ],
    },
    whenDown: {
      checks: [
        'Know the tradeoff: lower MDE catches subtle lifts but demands much larger samples.',
        'Verify whether tiny detected lifts would even cover engineering and maintenance costs.',
        'Check test duration against seasonality, promo calendars, and creative fatigue limits.',
      ],
      actions: [
        'Anchor MDE to business break-even—the smallest lift worth shipping and maintaining.',
        'Combine weak experiments into larger strategic bets if runtimes stretch too far.',
        'Ensure traffic allocation and metric stability stay clean across longer test windows.',
      ],
    },
  },
  'type-i-vs-type-ii-error': {
    whenUp: {
      checks: [
        'Clarify which error risk rose: Type I (false positive) or Type II (false negative).',
        'Check for peeking, unadjusted multi-variant tests, or SRM raising Type I errors.',
        'Check for small samples, high variance, or tiny MDE targets raising Type II errors.',
      ],
      actions: [
        'Apply multiple-testing corrections and fixed stop rules to curb false positives.',
        'Increase sample size, variance control, or test boldness to reduce missed winners.',
        'Weigh asymmetric costs—strict guards for risky launches, flexibility for cheap tests.',
      ],
    },
    whenDown: {
      checks: [
        'Confirm lower Type I risk did not secretly inflate Type II risk (missing real wins).',
        'Verify lower error rates come from sound design rather than slowing learning to zero.',
        'Check post-launch holdouts or monitoring to validate historical shipped wins stuck.',
      ],
      actions: [
        'Balance alpha and power deliberately based on cost of wrong ships vs. missed upside.',
        'Track replicated wins over time to verify real error rates match planned rigor.',
        'Keep strict QA, logging checks, and pre-registered primary metrics on every test.',
      ],
    },
  },
  'holdout-test': {
    whenUp: {
      checks: [
        'Confirm larger holdout groups stay strictly randomized and contamination-free.',
        'Weigh sharper incrementality precision against temporarily withheld revenue or reach.',
        'Check whether audience spillovers (word-of-mouth, shared households) leak into control.',
      ],
      actions: [
        'Use larger holdouts briefly for major spend questions, then shrink once calibrated.',
        'Track total net profit and retention across both groups—not just click metrics.',
        'Separate geo or user-level holdouts cleanly when cross-device spillovers matter.',
      ],
    },
    whenDown: {
      checks: [
        'Verify smaller holdouts still have enough power to measure meaningful true lift.',
        'Check if shrinking control widens CIs until results bounce wildly on random noise.',
        'Ensure leadership does not mistake tiny noisy holdouts for proven zero lift.',
      ],
      actions: [
        'Extend runtime longer when keeping holdout percentage small to preserve precision.',
        'Reserve permanent always-on holdouts for core high-spend channels and promos.',
        'Revisit calibration whenever creative, pricing, or market saturation shifts sharply.',
      ],
    },
  },
  'multivariate-testing': {
    whenUp: {
      checks: [
        'Check combinatoric math—more elements multiply cells and slash per-variant traffic.',
        'Verify statistical correction accounts for multiple tests to limit false positives.',
        'Confirm every combination renders properly and preserves coherent page messaging.',
      ],
      actions: [
        'Limit MVT strictly to high-traffic assets and top hypotheses with real interaction risk.',
        'Use fractional factorial designs when full-factorial cells exceed traffic capacity.',
        'Validate the winning combo in a clean head-to-head follow-up against current control.',
      ],
    },
    whenDown: {
      checks: [
        'Check if scaling back MVT misses meaningful interactions between key page elements.',
        'Verify simpler A/B tests actually carry enough boldness to move primary metrics.',
        'Review whether teams fell back to sequential guessing without shared test logs.',
      ],
      actions: [
        'Run clean A/B tests on isolated hero levers when traffic cannot feed MVT cells.',
        'Pair headline, proof, and CTA logically as coherent concept variants instead.',
        'Save MVT for mature, high-traffic templates where interaction tweaks pay back.',
      ],
    },
  },
  'simpsons-paradox': {
    whenUp: {
      checks: [
        'When aggregate and subgroup trends diverge sharply, inspect mix weights and allocation.',
        'Check for SRM, rollout ramps, or unequal traffic splits across geos, devices, or cohorts.',
        'Verify segment definitions are pre-defined so splitting does not become cherry-picking.',
      ],
      actions: [
        'Report weighted or stratified results alongside raw totals before making decisions.',
        'Investigate the confounding mix shift—sometimes the mix change is the real story.',
        'Fix uneven randomization across segments immediately and re-run affected tests.',
      ],
    },
    whenDown: {
      checks: [
        'Even when aggregate and subgroup views align, scan overlooked splits (tenure, device, new).',
        'Verify no unlogged product mix shift cancelled out a reversal inside a smaller tier.',
        'Check volume proportions so shrinking subgroups are not silently masked by big ones.',
      ],
      actions: [
        'Standardize core diagnostic cuts (new vs. returning, geo, device) on every report.',
        'Keep subgroup metrics visible in weekly reviews to catch future mix shifts early.',
        'Avoid blindly trusting dashboard totals after major channel, pricing, or geo changes.',
      ],
    },
  },
  'correlation-vs-causation': {
    whenUp: {
      checks: [
        'Stronger co-movement still ≠ causation—check confounders, seasonality, and reverse cause.',
        'Check whether targeting biases or promo overlaps forced both metrics up together.',
        'Inspect temporal ordering to verify the proposed cause truly happened before effect.',
      ],
      actions: [
        'Validate high-stakes correlations with holdouts, A/B tests, or geo-lift experiments.',
        'Treat observational correlations as hypotheses to test, never guaranteed ROI proof.',
        'Control for obvious external drivers (holidays, spend spikes, price cuts) in reviews.',
      ],
    },
    whenDown: {
      checks: [
        'Weaker correlation does not always mean zero causation—check lags, noise, and curves.',
        'Verify tracking delays, small ranges, or offsetting confounders are not masking links.',
        'Inspect nonlinear thresholds where impact only kicks in past a certain spend level.',
      ],
      actions: [
        'Test lagged relationships (e.g., brand awareness today vs. branded search later).',
        'Isolate targeted cohorts or clean experimental arms where noise drops sharply.',
        'Refine measurement quality before discarding channels solely on flat raw correlation.',
      ],
    },
  },
  'vanity-metric': {
    whenUp: {
      checks: [
        'Check whether profit, qualified pipeline, activation, or retention moved alongside it.',
        'Verify bots, clickbait hooks, or broad low-intent targeting did not inflate the count.',
        'Confirm leadership reports do not showcase the metric without economic context.',
      ],
      actions: [
        'Pair every headline reach/like/download number with a downstream quality or profit metric.',
        'Stop optimizing ad bids or team incentives purely on surface-level volume spikes.',
        'Reframe reporting decks around unit economics, incrementality, and customer value.',
      ],
    },
    whenDown: {
      checks: [
        'Check if the drop is actually healthy—pruning junk clicks, bots, or low-fit MQLs.',
        'Verify downstream revenue, win rates, or repeat purchases stayed strong or improved.',
        'Ensure the decline does not stem from real top-of-funnel tracking breaks or outages.',
      ],
      actions: [
        'Retire obsolete vanity dashboards and align teams on revenue-linked alternatives.',
        'Communicate clearly why trimming empty volume improved efficiency and real ROI.',
        'Audit whether creative or channel shifts sacrificed real qualified reach accidentally.',
      ],
    },
  },
  'north-star-metric': {
    whenUp: {
      checks: [
        'Confirm growth reflects real customer value—not gaming, promos, or forced friction.',
        'Verify input drivers (acquisition, activation, retention) and revenue move in sync.',
        'Check whether gains span healthy core segments or come from low-value outliers.',
      ],
      actions: [
        'Decompose the lift into sub-inputs to double down on the strongest repeatable lever.',
        'Guard against Goodhart’s law by pairing the NSM with quality and margin counter-metrics.',
        'Share segment wins across teams to keep product, growth, and CS aligned on value.',
      ],
    },
    whenDown: {
      checks: [
        'Treat a sustained dip as an early warning before lagging bookings or renewals slide.',
        'Break down the input tree—acquisition, activation, depth, or retention—to locate drag.',
        'Verify tracking changes, seasonality, or holiday timing did not trigger a false alarm.',
      ],
      actions: [
        'Focus sprints on the single weakening input lever rather than scattering fixes.',
        'Interview slipping cohorts to uncover friction before churn hits financial statements.',
        'Audit recent launches or pricing shifts that may have traded long-term value for short-term pops.',
      ],
    },
  },
  'leading-vs-lagging-indicator': {
    whenUp: {
      checks: [
        'Check whether emphasis shifted toward leading signals while lagging outcomes got skipped.',
        'Verify chosen leading indicators still reliably predict actual downstream revenue/churn.',
        'Confirm teams are not gaming fast early metrics that no longer convert to real value.',
      ],
      actions: [
        'Pair every leading dashboard tile with the lagging business outcome it should predict.',
        'Re-validate historical lead-to-lag correlations after major channel or product changes.',
        'Act quickly on early leading shifts while reserving final scorecards for lagging truth.',
      ],
    },
    whenDown: {
      checks: [
        'Check if teams swung exclusively to lagging metrics—flying blind until damage locks in.',
        'Verify dropped leading metrics actually broke predictively rather than just lagging.',
        'Audit reporting lag between campaign actions and renewal, LTV, or bookings visibility.',
      ],
      actions: [
        'Add crisp early-warning signals (activation, trial depth, qualified pipeline) upstream.',
        'Set trigger thresholds on leading metrics so teams intervene weeks before quarters close.',
        'Keep executive reviews balanced between early steering inputs and confirmed results.',
      ],
    },
  },
  'regression-to-the-mean': {
    whenUp: {
      checks: [
        'Check if a dramatic spike or slump is extreme noise drifting back to true baseline.',
        'Compare recent points against multi-period historical variance before crowning winners.',
        'Verify whether selection picked only the best or worst ad/cohort right before measuring.',
      ],
      actions: [
        'Avoid crediting tweaks made right after a freak slump—verify via holdout or control.',
        'Run longer pre/post baselines and avoid making permanent budget cuts on one bad week.',
        'Keep randomized controls whenever testing recovery plays on underperforming segments.',
      ],
    },
    whenDown: {
      checks: [
        'Remember quieter swings do not guarantee zero drift—structural shifts can start small.',
        'Check whether larger sample sizes or smoothed rolling averages dampened wild extremes.',
        'Verify sudden metric jumps are not being dismissed lazily as "just noise" without checks.',
      ],
      actions: [
        'Track rolling trends and control bands to distinguish real shifts from normal oscillation.',
        'Require replicated outperformance before locking major channel or creative bets.',
        'Audit instrumentation whenever sustained directional changes break historical averages.',
      ],
    },
  },
  'survivorship-bias': {
    whenUp: {
      checks: [
        'Check if strategy leans too heavily on top winners, power users, or retained reviews.',
        'Verify churned accounts, bounced visitors, and failed tests are missing from analyses.',
        'Audit case studies, surveys, and benchmarks for invisible dropout selection effects.',
      ],
      actions: [
        'Pull lost deals, non-renewals, and failed experiments directly into discovery reviews.',
        'Track full-cohort outcomes from day zero rather than analyzing only active survivors.',
        'Pressure-test winning formulas against the failures that tried the exact same tactic.',
      ],
    },
    whenDown: {
      checks: [
        'Confirm newly included failure/churn data is representative and properly tagged.',
        'Check whether including dropouts exposes tough gaps in messaging or onboarding claims.',
        'Verify teams are not paralyzed by negative bias from over-indexing on outlier flops.',
      ],
      actions: [
        'Balance survivor playbooks with failure post-mortems to sharpen targeting and realism.',
        'Update onboarding, qualification, and expectations using actual dropout drivers.',
        'Keep denominators complete in every cohort, test, and win-rate readout going forward.',
      ],
    },
  },
  'grp-trp': {
    whenUp: {
      checks: [
        'Split gross weight into reach vs. frequency—extra GRPs often over-serve heavy viewers.',
        'Verify TRP vs. GRP ratio so media spend is not wasted outside the target audience.',
        'Check overlap across TV, CTV, radio, and digital so duplicate views are clear.',
      ],
      actions: [
        'Shift excess frequency weight into incremental reach spots, new dayparts, or fresh creative.',
        'Pair weight tracking with brand-lift surveys, branded search, or geo-lift readouts.',
        'Refresh creative versions before high cumulative frequency wears out recall.',
      ],
    },
    whenDown: {
      checks: [
        'Check if lower GRPs cut core reach too low or simply trimmed wasteful over-frequency.',
        'Verify cost-per-GRP inflation did not force thinner schedules on the same budget.',
        'Compare target-audience TRP delivery against rival share-of-voice pressure.',
      ],
      actions: [
        'Concentrate lighter weight in tight flights or key regions instead of spreading too thin.',
        'Prioritize high-TRP programming hitting actual buyers rather than cheap broad impressions.',
        'Reconcile reach losses with complementary CTV or digital video fills.',
      ],
    },
  },
  'out-of-home-advertising': {
    whenUp: {
      checks: [
        'Check site quality, dwell time, sightlines, and commuter traffic vs. raw board counts.',
        'Verify creative legibility—minimal words, bold contrast, instant brand recognition.',
        'Confirm geo-matched branded search, direct traffic, or lift baselines are instrumented.',
      ],
      actions: [
        'Concentrate boards in high-density clusters for frequency instead of scattered singletons.',
        'Pair OOH bursts with local paid search, social retargeting, or distinctive QR/vanity URLs.',
        'Use DOOH flexibility to swap creative by time of day, weather, or regional promos.',
      ],
    },
    whenDown: {
      checks: [
        'Check if pulling OOH weakened mental availability in key launch or metro markets.',
        'Verify whether attribution blind spots caused premature cuts on working placements.',
        'Assess if shifting commute patterns or remote work lowered real impressions per board.',
      ],
      actions: [
        'Run controlled geo-lift tests comparing active OOH metros against matched holdouts.',
        'Reallocate away from low-dwell cluttered placements into high-impact transit hubs.',
        'Keep creative assets consistent with digital ads so smaller footprints retain recall.',
      ],
    },
  },
  'earned-media-value': {
    whenUp: {
      checks: [
        'Treat EMV strictly as directional—never equate estimated ad value to cash or profit.',
        'Audit sentiment, message accuracy, and actual target-audience relevance of coverage.',
        'Verify branded search, referral traffic, backlinks, and direct demos moved alongside it.',
      ],
      actions: [
        'Repurpose verified press logos and quotes inside paid ads, decks, and landing pages.',
        'Capture momentum with follow-up angles, founder commentary, and timely distribution.',
        'Standardize EMV assumptions internally so trend comparisons stay apples-to-apples.',
      ],
    },
    whenDown: {
      checks: [
        'Check if softer pickup stems from weak story hooks, poor timing, or narrower outreach.',
        'Verify monitoring tools did not miss podcast, newsletter, social, or syndication hits.',
        'Compare share of voice against competitors launching fresh news or data studies.',
      ],
      actions: [
        'Build fresh proprietary data, counterintuitive insights, or customer stories worth citing.',
        'Focus fewer, more tailored pitches on beat journalists who actually cover your space.',
        'Pair PR outreach with owned content and creator seeding to sustain visibility.',
      ],
    },
  },
  'press-release-media-pitch': {
    whenUp: {
      checks: [
        'Confirm extra PR output pairs factual releases with tailored journalist-specific hooks.',
        'Check reply rates, briefed interviews, and earned stories—not wire-distribution counts.',
        'Verify claims, dates, quotes, and legal approvals are airtight before embargoes drop.',
      ],
      actions: [
        'Keep wire releases tight on official facts; customize short pitches per reporter beat.',
        'Prep spokespeople with concise proof points and tough-question responses ahead of calls.',
        'Track downstream quality signals (brand search, analyst nods, referrals) post-coverage.',
      ],
    },
    whenDown: {
      checks: [
        'Check if boilerplate blasts and low-news announcements trained reporters to tune out.',
        'Verify media lists are fresh—journalists switch beats and publications constantly.',
        'Review whether spokespeople missed deadlines, embargoes, or follow-up fact requests.',
      ],
      actions: [
        'Pause routine wire releases for minor updates; save pitches for genuine news angles.',
        'Lead outreach with exclusive data, customer impact, or timely trend commentary.',
        'Maintain warm year-round relationships with core beat writers between launch cycles.',
      ],
    },
  },
  'crisis-communications': {
    whenUp: {
      checks: [
        'Confirm stronger readiness includes clear owners, holding statements, and approval paths.',
        'Verify live facts internally across legal, ops, support, and leadership before speaking.',
        'Check sentiment velocity across social, press, support tickets, and review channels.',
      ],
      actions: [
        'Publish fast, empathetic, factual updates stating what happened and next steps clearly.',
        'Pause automated promos, witty social posts, and sales drips that could look tone-deaf.',
        'Run calm post-mortems updating escalation playbooks and customer remediation steps.',
      ],
    },
    whenDown: {
      checks: [
        'Check for slow response gaps letting rumors, screenshots, or critics control the story.',
        'Verify whether unaligned spokespeople or evasive language is eroding customer trust.',
        'Audit if outdated escalation contacts leave teams guessing who approves urgent notes.',
      ],
      actions: [
        'Establish a single spokesperson tree, monitoring alerts, and fast legal review lanes.',
        'Rehearse realistic outage, breach, or PR backlash drills with cross-functional leads.',
        'Commit to transparent updates on a predictable cadence until resolution completes.',
      ],
    },
  },
  'share-of-shelf-trade-promotion': {
    whenUp: {
      checks: [
        'Verify extra space and promos drive profitable incremental sell-through—not forward-buying.',
        'Check net margin after slotting fees, coop ads, and temporary price markdowns.',
        'Confirm eye-level placement, facings, and in-stock replenishment match paid commitments.',
      ],
      actions: [
        'Audit retail compliance via store checks and tie future trade funding to baseline lift.',
        'Pair peak shelf displays with matching digital/OOH bursts to maximize shopper off-take.',
        'Protect brand price perception so frequent trade cuts do not train deal-only buyers.',
      ],
    },
    whenDown: {
      checks: [
        'Check out-of-stocks, delistings, distribution gaps, or rivals buying prime end-caps.',
        'Verify whether cut trade budgets hurt real velocity or only trimmed unprofitable promos.',
        'Inspect competitor promo calendars and private-label encroachments stealing facings.',
      ],
      actions: [
        'Fix supply replenishment and retailer execution before funding fresh promo discounts.',
        'Refocus trade dollars on high-turn doors, winning pack sizes, and proven displays.',
        'Bring sell-through and shopper-demand proof to buyer reviews to reclaim key shelf space.',
      ],
    },
  },
};
