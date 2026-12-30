import type { MetricPlaybook } from '../../types';

export const CORE_PLAYBOOKS: Record<string, MetricPlaybook> = {
  // ─── Paid Ads (25) ──────────────────────────────────────────────────────────
  cpm: {
    whenUp: {
      checks: [
        'Compare frequency, audience size, and recent budget jumps for saturation.',
        'Break down placement mix, geos, and seasonal auction competition.',
        'Review negative feedback, ad relevance signals, and landing page bounce.',
      ],
      actions: [
        'Widen targeting or consolidate overlapping ad sets into broader pools.',
        'Refresh ad hooks and formats to restore engagement-weighted delivery.',
        'Shift budget toward lower-cost placements that still meet CPA targets.',
      ],
    },
    whenDown: {
      checks: [
        'Inspect placement breakdown for cheap, low-intent inventory like audience networks.',
        'Confirm CTR, LPV rate, and downstream conversion rate held steady.',
        'Verify whether new traffic matches core geos, devices, and buyer demographics.',
      ],
      actions: [
        'Scale spend gradually while tracking CPA and new-customer quality.',
        'Exclude low-converting placements if cheap impressions fail to convert.',
        'Bank winning creative hooks as templates for the next test batch.',
      ],
    },
  },
  cpc: {
    whenUp: {
      checks: [
        'Decompose whether higher CPM or lower CTR is driving the click cost rise.',
        'For search ads, check search terms report for pricier or off-intent queries.',
        'Look at competitor auction pressure and recent ad rank or quality drops.',
      ],
      actions: [
        'Test sharper creative angles or headlines to lift click-through rate.',
        'Tighten match types and add negative keywords on wasteful search terms.',
        'Improve ad-to-landing-page message match to raise expected relevance.',
      ],
    },
    whenDown: {
      checks: [
        'Check whether clicks are turning into landing page views and real purchases.',
        'Verify clickbait hooks or loose broad terms are not pulling curious non-buyers.',
        'Confirm placement mix and geo targeting stayed focused on high-value buyers.',
      ],
      actions: [
        'Keep scaling top creatives if post-click CVR and CPA stay profitable.',
        'Add qualifying copy like price or use case if cheap clicks bounce fast.',
        'Redirect budget from high-volume junk placements into converting ones.',
      ],
    },
  },
  ctr: {
    whenUp: {
      checks: [
        'Check post-click LPV rate, CVR, and CPA to confirm clicks carry buyer intent.',
        'Rule out curiosity-gap hooks or accidental taps on mobile placements.',
        'Compare retargeting versus cold share; warm traffic inflates blended CTR.',
      ],
      actions: [
        'Iterate winning hook, visual, and headline elements across new variations.',
        'Increase budget incrementally on high-CTR ads with strong conversion efficiency.',
        'Isolate cold-prospecting CTR so warm retargeting never masks weak hooks.',
      ],
    },
    whenDown: {
      checks: [
        'Pair CTR with frequency and hook rate to spot creative fatigue early.',
        'Review audience expansion or placement shifts into lower-intent feeds.',
        'Check if competitors launched stronger offers or seasonal promos nearby.',
      ],
      actions: [
        'Rotate fresh creative angles, thumbnails, and opening lines immediately.',
        'Tighten messaging to call out a sharper pain point or offer benefit.',
        'Pause fatigued ads dragging delivery before rising CPC inflates CPA.',
      ],
    },
  },
  cpa: {
    whenUp: {
      checks: [
        'Isolate the broken stage: higher CPM, lower CTR, LPV drop, or falling CVR.',
        'Check tracking pixels, server events, and checkout errors for silent breaks.',
        'Segment prospecting versus retargeting and SKU mix to spot hidden drag.',
      ],
      actions: [
        'Fix the single weakest funnel link first instead of resetting everything.',
        'Reallocate budget out of high-CPA ad sets into proven profitable winners.',
        'Test stronger offers, landing page clarity, or fresher creative angles.',
      ],
    },
    whenDown: {
      checks: [
        'Verify conversions are unique new customers, not repeated warm buyers or refunds.',
        'Audit attribution window and view-through credit for over-reporting.',
        'Check whether AOV or gross margin slipped via heavy discount codes.',
      ],
      actions: [
        'Raise spend in controlled steps while watching marginal CPA closely.',
        'Pair winning ads with fresh variations to delay fatigue at higher spend.',
        'Reinvest profit headroom into testing new audiences and cold angles.',
      ],
    },
  },
  cpl: {
    whenUp: {
      checks: [
        'Split the rise between ad traffic cost (CPC) and form conversion rate.',
        'Review lead form length, mobile usability, and load speed for friction.',
        'Check whether recent audience edits narrowed reach and spiked CPM.',
      ],
      actions: [
        'Test a clearer lead magnet promise and stronger ad-to-page message match.',
        'Trim non-essential form fields while keeping key qualifying questions.',
        'Launch fresh creative angles targeting specific problem-aware segments.',
      ],
    },
    whenDown: {
      checks: [
        'Audit sales-qualified rate, pickup rate, and show-up rate on new leads.',
        'Check spam submissions, invalid phone numbers, and giveaway-hunter clicks.',
        'Compare cost per SQL and close rate across platforms, not just raw CPL.',
      ],
      actions: [
        'Keep scaling sources where low CPL also produces qualified pipeline.',
        'Add light friction like a qualifying question if junk leads surge.',
        'Switch bidding optimization deeper down the funnel toward qualified leads.',
      ],
    },
  },
  cpi: {
    whenUp: {
      checks: [
        'Separate ad-to-store click costs from app store page install rate.',
        'Check OS version, geo mix, and SDK attribution latency after updates.',
        'Review ad frequency and creative fatigue inside core install campaigns.',
      ],
      actions: [
        'Test store screenshots, preview videos, and icon variants to lift conversion.',
        'Refresh ad creatives showing real in-app value in the opening moments.',
        'Exclude high-CPI geos or placements that rarely convert past install.',
      ],
    },
    whenDown: {
      checks: [
        'Inspect onboarding completion, early retention, and uninstall rates.',
        'Watch for incentivized traffic, click farms, or low-value geo skew.',
        'Compare cost per activation or trial start alongside raw CPI.',
      ],
      actions: [
        'Shift optimization toward post-install events like signup or purchase.',
        'Scale campaigns driving both low CPI and durable paying users.',
        'Cut placements with cheap installs that vanish after day one.',
      ],
    },
  },
  cpv: {
    whenUp: {
      checks: [
        'Review audience tightness, placement competition, and seasonal CPM surges.',
        'Check whether the first few seconds lost retention and shrunk view rate.',
        'Verify whether view-count definitions or video length changed in tests.',
      ],
      actions: [
        'Sharpen the opening visual and audio hook to earn more qualified views.',
        'Broaden targeting or mix in lower-cost video placements to ease bidding.',
        'Trim slow intros and test tighter edits built for silent mobile viewing.',
      ],
    },
    whenDown: {
      checks: [
        'Confirm cheap views are landing on target geos and real buyer demographics.',
        'Check watch completion, outbound clicks, and assisted conversions downstream.',
        'Inspect whether short looping clips or auto-play feeds inflated view volume.',
      ],
      actions: [
        'Build warm retargeting pools from engaged viewers who watched deeply.',
        'Promote high-performing clips into direct-response conversion tests.',
        'Exclude inventory that drives cheap passive views with zero downstream lift.',
      ],
    },
  },
  roas: {
    whenUp: {
      checks: [
        'Compare platform-reported ROAS with blended MER and actual bank deposits.',
        'Check whether retargeting, brand search, or discounts inflated short-term ratio.',
        'Verify contribution margin and return rates so high ROAS still earns profit.',
      ],
      actions: [
        'Scale winning campaigns gradually until marginal ROAS nears your floor.',
        'Split out cold acquisition reporting to fund genuine new-customer growth.',
        'Document top offer, creative, and landing page combos for repeatable tests.',
      ],
    },
    whenDown: {
      checks: [
        'Check AOV, discount depth, and product mix alongside CPA changes.',
        'Trace whether ad auction costs rose, creative fatigued, or checkout broke.',
        'Review new-customer share; heavier prospecting naturally shows lower ROAS.',
      ],
      actions: [
        'Verify profitability against break-even ROAS before cutting cold spend.',
        'Trim wasted placements and underperforming SKUs dragging blended returns.',
        'Lift AOV with bundles or cross-sells while fixing funnel bottlenecks.',
      ],
    },
  },
  poas: {
    whenUp: {
      checks: [
        'Confirm COGS, shipping, payment fees, and refund rates are fully current.',
        'Check whether profit gains came from durable margin mix or one-time promos.',
        'Verify tracking accuracy and net-new customer share behind profit growth.',
      ],
      actions: [
        'Push budget toward high-margin SKUs and campaigns powering real profit.',
        'Reinvest excess contribution dollars into creative and channel expansion.',
        'Raise spend cautiously while monitoring incremental profit per extra dollar.',
      ],
    },
    whenDown: {
      checks: [
        'Audit product mix shifts toward low-margin items, heavy discounts, or freebies.',
        'Check rising fulfillment, shipping, return, or payment fee deductions.',
        'Separate true CPA inflation from pure gross margin compression.',
      ],
      actions: [
        'Pass server-side profit values or prioritize margin-weighted hero SKUs.',
        'Reduce blanket discounting and replace with value-add bundles or thresholds.',
        'Cut campaigns whose incremental gross profit fails to cover ad spend.',
      ],
    },
  },
  mer: {
    whenUp: {
      checks: [
        'Separate organic demand, PR spikes, email blasts, and repeat orders from ads.',
        'Check whether total revenue growth slowed because spend was capped too tightly.',
        'Verify refunds, cancellations, and wholesale spikes are excluded cleanly.',
      ],
      actions: [
        'Test incremental budget increases if high MER leaves profitable scale unused.',
        'Pair rising MER with customer acquisition volume to avoid starving growth.',
        'Track cohort payback alongside MER before cutting lower-ROAS cold channels.',
      ],
    },
    whenDown: {
      checks: [
        'Compare total paid spend growth against new-customer revenue trajectory.',
        'Check organic traffic drops, stockouts, site downtime, or seasonal demand dips.',
        'Review whether expansion into upper-funnel channels lagged cash conversion.',
      ],
      actions: [
        'Run holdout or channel-level efficiency reviews to spot non-incremental spend.',
        'Tighten wasteful prospecting while protecting core converting demand.',
        'Rebalance spend toward high-intent recovery and higher-margin offers.',
      ],
    },
  },
  impressions: {
    whenUp: {
      checks: [
        'Compare reach and frequency to see if new people saw ads or repeats surged.',
        'Check whether CPM fell into lower-quality placements inflating raw volume.',
        'Confirm CTR, clicks, and downstream conversions scaled alongside delivery.',
      ],
      actions: [
        'Pair volume growth with frequency caps or fresh creative to delay fatigue.',
        'Prune broad placements that rack up impressions without meaningful engagement.',
        'Read rising impressions alongside conversion volume, never as success alone.',
      ],
    },
    whenDown: {
      checks: [
        'Check budget cuts, strict bid or cost caps, policy flags, and schedule rules.',
        'Verify whether rising CPM reduced how many impressions the same budget buys.',
        'Inspect audience size, keyword search volume, and disapproved creative alerts.',
      ],
      actions: [
        'Fix disapprovals, widen tight targeting, or loosen restrictive bid caps.',
        'Increase budget only after confirming efficiency and creative readiness.',
        'Check whether smaller, higher-intent delivery actually improved net CPA.',
      ],
    },
  },
  reach: {
    whenUp: {
      checks: [
        'Check geography, age, and placement splits to ensure new buyers fit your ICP.',
        'Compare impression growth against reach to track how fresh delivery stayed.',
        'Verify downstream click volume, site traffic, and new-customer orders followed.',
      ],
      actions: [
        'Feed fresh top-of-funnel creatives into wide audiences performing efficiently.',
        'Build retargeting pools from newly reached engaged visitors and viewers.',
        'Exclude past buyers on prospecting campaigns to keep reach net-new.',
      ],
    },
    whenDown: {
      checks: [
        'Look for rising frequency, shrinking audience lists, or tighter location filters.',
        'Check higher CPMs, lower budgets, or aggressive bid caps choking auction wins.',
        'Review whether overlapping ad sets are re-serving the same active users.',
      ],
      actions: [
        'Broaden targeting pools and merge duplicate ad sets competing for the same crowd.',
        'Introduce fresh creative angles that unlock new pocket clusters in ad AI.',
        'Loosen tight cost or bid caps when delivery stalls below target spend.',
      ],
    },
  },
  frequency: {
    whenUp: {
      checks: [
        'Check whether CTR is falling while CPM and CPA climb alongside repeats.',
        'Separate retargeting from cold prospecting; warm buyers tolerate more touches.',
        'Measure pool size versus daily spend to calculate audience exhaustion speed.',
      ],
      actions: [
        'Expand audience size, exclude recent buyers, or lower spend on narrow pools.',
        'Rotate new creative concepts and formats to reset viewer attention.',
        'Apply frequency caps on awareness or tight retargeting runs if fatigue shows.',
      ],
    },
    whenDown: {
      checks: [
        'Verify whether reach expanded into fresh buyers or total delivery stalled.',
        'Check if warm prospects are seeing too few reminders in longer buying cycles.',
        'Confirm attribution lag is not hiding repeat-touch conversion lifts.',
      ],
      actions: [
        'Maintain healthy retargeting presence for high-consideration offers.',
        'Scale prospecting gently while fresh reach keeps frequency manageable.',
        'Sequence complementary angles across touches instead of repeating one ad.',
      ],
    },
  },
  'ad-rank': {
    whenUp: {
      checks: [
        'Check if higher position came from stronger Quality Score or pricier bids.',
        'Inspect top-of-page rate alongside actual CPC and conversion efficiency.',
        'Verify landing page relevance and asset extensions stayed active and accurate.',
      ],
      actions: [
        'Hold or carefully tune bids where top rank drives profitable conversions.',
        'Double down on high-relevance ad assets and structured snippets.',
        'Monitor incremental CPA so chasing position one never wastes margin.',
      ],
    },
    whenDown: {
      checks: [
        'Audit Quality Score components: expected CTR, ad relevance, and page experience.',
        'Check lost impression share due to rank versus budget limits.',
        'Look for aggressive competitor bids, policy flags, or slower landing pages.',
      ],
      actions: [
        'Tighten ad-group themes and align ad headlines directly with query intent.',
        'Speed up landing pages and sharpen above-the-fold query relevance.',
        'Raise bids selectively only on proven converting keywords after page fixes.',
      ],
    },
  },
  'quality-score': {
    whenUp: {
      checks: [
        'Identify which pillar rose: expected CTR, ad relevance, or landing experience.',
        'Check whether CPC actually dropped and impression share improved.',
        'Confirm higher-scoring keywords are commercial terms, not cheap info queries.',
      ],
      actions: [
        'Apply winning headline-to-page alignment patterns to adjacent ad groups.',
        'Use lower auction CPC headroom to scale high-intent search volume safely.',
        'Keep pruning off-intent search terms so relevance stays sharp over time.',
      ],
    },
    whenDown: {
      checks: [
        'Inspect the exact sub-component rated below average inside the keyword table.',
        'Scan search terms report for mismatched queries triggering broad keywords.',
        'Test mobile page load speed, pop-up clutter, and keyword-to-copy mismatch.',
      ],
      actions: [
        'Split crowded ad groups into tighter intent themes with tailored ads.',
        'Rewrite landing page headlines to echo the exact search problem clearly.',
        'Add negative keywords to cut irrelevant impressions dragging expected CTR.',
      ],
    },
  },
  'search-impression-share': {
    whenUp: {
      checks: [
        'Confirm gains came on high-intent converting queries, not low-value terms.',
        'Check marginal CPC, CPA, and conversion volume for diminishing returns.',
        'Separate branded from non-branded share so brand strength never hides gaps.',
      ],
      actions: [
        'Maintain strong brand defense while watching incremental return carefully.',
        'Trim expensive non-core queries if higher share pushed CPA past target.',
        'Expand proven keyword themes into related phrasing and new geos.',
      ],
    },
    whenDown: {
      checks: [
        'Split missing share into lost-by-budget versus lost-by-rank columns.',
        'Check competitor auction insights for new entrants pushing up bids.',
        'Verify daily caps, ad schedules, or disapproved assets did not cut eligibility.',
      ],
      actions: [
        'Raise budget first on profitable campaigns losing share purely to budget.',
        'Improve Quality Score, ad assets, and bids when lost-by-rank dominates.',
        'Pause weak keywords to concentrate limited budget on top converters.',
      ],
    },
  },
  'match-types-google-ads': {
    whenUp: {
      checks: [
        'Audit search terms closely when loosening from exact toward phrase or broad.',
        'Check Smart Bidding conversion volume; broad needs clean conversion signals.',
        'Compare CPA and lead quality separately by match type before blending.',
      ],
      actions: [
        'Pair looser match types with disciplined weekly negative keyword reviews.',
        'Route proven high-value queries into dedicated copy when messaging matters.',
        'Restrict broad match until offline or server conversion quality is verified.',
      ],
    },
    whenDown: {
      checks: [
        'Check impression volume and lost reach after tightening toward exact match.',
        'Verify CPC inflation caused by bidding fiercely on fewer narrow queries.',
        'Review missed phrasing opportunities in historical converting search terms.',
      ],
      actions: [
        'Expand proven exact themes with carefully monitored phrase variations.',
        'Use exact match to lock control around tight budgets or branded terms.',
        'Mine search terms regularly to capture emerging buyer vocabulary.',
      ],
    },
  },
  'negative-keywords': {
    whenUp: {
      checks: [
        'Audit new blocks to ensure no valid buyer queries got excluded by mistake.',
        'Check match type scope on negatives; broad negatives can block good traffic.',
        'Review search terms waste trend and impression share on core keywords.',
      ],
      actions: [
        'Use exact or phrase negatives carefully to block junk without throttling reach.',
        'Maintain shared negative lists across campaigns for universal exclusions.',
        'Re-test overly restrictive blocks if qualified search volume drops sharply.',
      ],
    },
    whenDown: {
      checks: [
        'Scan search terms for irrelevant jobs, freebies, DIY, or competitor leaks.',
        'Measure spend share going to zero-conversion queries over recent weeks.',
        'Check whether loose match types expanded faster than exclusion hygiene.',
      ],
      actions: [
        'Add clear irrelevant terms and recurring modifier patterns to negative lists.',
        'Build a recurring search-term triage cadence after every expansion push.',
        'Apply campaign-level negatives to stop sibling campaigns cannibalizing queries.',
      ],
    },
  },
  'bid-cap': {
    whenUp: {
      checks: [
        'Watch average clearing CPA and marginal spend after raising the bid ceiling.',
        'Check whether auctions won moved toward pricier, more competitive buyers.',
        'Confirm delivery speed and creative inventory can absorb higher auction wins.',
      ],
      actions: [
        'Raise bid caps in small steps only while realized CPA stays within margin.',
        'Pair higher caps with strong converting creatives to avoid overpaying.',
        'Track spend pacing closely during peak seasonal auctions.',
      ],
    },
    whenDown: {
      checks: [
        'Check if delivery stalled far below budget due to losing auctions.',
        'Verify remaining low-cost wins are still hitting conversion quality goals.',
        'Look for competitor bid shifts leaving overly tight caps stranded.',
      ],
      actions: [
        'Lower caps carefully when protecting strict unit economics over volume.',
        'Keep fresh creative in rotation so strong CTR lets you win at lower bids.',
        'Lift the cap gradually or switch bidding strategy if spend completely freezes.',
      ],
    },
  },
  'cost-cap': {
    whenUp: {
      checks: [
        'Confirm higher average target CPA still clears contribution margin and LTV.',
        'Check whether delivery jumped into lower-intent pockets or scaled cleanly.',
        'Watch actual realized CPA against the looser ceiling across full learning cycles.',
      ],
      actions: [
        'Step targets up modestly when profitable campaigns are severely under-spending.',
        'Segment high-margin products so looser targets do not erode thin-margin SKUs.',
        'Re-anchor targets using post-refund, net-new customer economics.',
      ],
    },
    whenDown: {
      checks: [
        'Watch for sudden spend drops if the cap sits below market clearing CPA.',
        'Check whether stricter caps pushed delivery heavily into warm retargeting.',
        'Verify conversion tracking stability so the algorithm reads real cost per win.',
      ],
      actions: [
        'Give cost-cap changes time to stabilize before tweaking targets again.',
        'Improve CVR, AOV, or creative hooks rather than forcing impossible caps.',
        'Run a small volume-focused test campaign if tight caps choke discovery.',
      ],
    },
  },
  'learning-phase': {
    whenUp: {
      checks: [
        'Review recent edits: budget swings, creative swaps, bids, or audience splits.',
        'Check if weekly conversion volume is fragmented across too many ad sets.',
        'Verify pixel and server events are firing reliably without sudden drops.',
      ],
      actions: [
        'Consolidate overlapping ad sets so conversion signals pool faster.',
        'Batch edits together instead of making frequent small tweaks mid-week.',
        'Optimize one step higher in the funnel only if bottom-funnel volume starves AI.',
      ],
    },
    whenDown: {
      checks: [
        'Confirm stable or shorter learning aligns with healthy CPA, not stale delivery.',
        'Check frequency and CTR to ensure locked-in winners are not quietly fatiguing.',
        'Verify enough budget headroom exists before scaling past stability.',
      ],
      actions: [
        'Avoid unnecessary structural edits while stable campaigns hit targets.',
        'Scale budgets smoothly and launch new creative tests in isolated spaces.',
        'Re-evaluate optimization events as monthly conversion volume grows.',
      ],
    },
  },
  'auction-overlap': {
    whenUp: {
      checks: [
        'Audit active ad sets for duplicate interests, lookalikes, or broad pools.',
        'Check platform diagnostics for delivery volatility and rising internal CPMs.',
        'Inspect whether separate campaign structures unintentionally target identical users.',
      ],
      actions: [
        'Consolidate overlapping ad sets into fewer, stronger consolidated structures.',
        'Use clean exclusions to separate prospecting, retargeting, and existing buyers.',
        'Limit testing sprawl by retiring losing variations promptly.',
      ],
    },
    whenDown: {
      checks: [
        'Confirm lower overlap did not come from starving reach via tiny exclusions.',
        'Verify prospecting and retargeting budgets still cover key funnel stages.',
        'Check CPA stability and total spend delivery after consolidation.',
      ],
      actions: [
        'Maintain simplified account structures when adding new creative themes.',
        'Re-run overlap checks after major seasonal launches or audience rebuilds.',
        'Reinvest saved internal auction friction into stronger creative production.',
      ],
    },
  },
  'retargeting-remarketing': {
    whenUp: {
      checks: [
        'Check frequency, CPA, and incremental lift when shifting more budget here.',
        'Verify platform ROAS is not just claiming credit for buyers returning anyway.',
        'Confirm prospect pool size supports added spend without annoying visitors.',
      ],
      actions: [
        'Serve objection-handling ads, reviews, and FAQs instead of identical cold ads.',
        'Exclude recent purchasers and enforce tighter recency windows carefully.',
        'Cap spend share if rising frequency signals diminishing incremental returns.',
      ],
    },
    whenDown: {
      checks: [
        'Check if warm traffic pool shrank because top-of-funnel prospecting slowed.',
        'Verify tracking pixel, CAPI matching, and consent banners still populate lists.',
        'Look at abandoned-cart recovery rate across email, SMS, and paid channels.',
      ],
      actions: [
        'Replenish prospecting feeds so retargeting pools stay healthy and fresh.',
        'Use owned channels like email and WhatsApp alongside leaner ad retargeting.',
        'Test broader engagement windows only when short windows saturate quickly.',
      ],
    },
  },
  'lookalike-audience-lal': {
    whenUp: {
      checks: [
        'When widening lookalike percentages, track CPA and customer quality by tier.',
        'Check overlap against broad ad sets and existing interest campaigns.',
        'Verify seed list freshness, size, and exclusion of refunded or low-LTV buyers.',
      ],
      actions: [
        'Test value-based seed lists built from top repeat or high-margin customers.',
        'Refresh static uploaded seed lists regularly so modeled buyers stay current.',
        'Gradually pit widened lookalikes against broad targeting in clean head-to-head tests.',
      ],
    },
    whenDown: {
      checks: [
        'When narrowing lookalike tiers, check CPM spikes and rapid frequency buildup.',
        'Verify small seed pools are not forcing the model to overfit noisy traits.',
        'Check whether shrinking lookalikes throttled budget scaling ceiling.',
      ],
      actions: [
        'Merge narrow tiers or expand into broader audiences once saturation hits.',
        'Switch to higher-signal seed events if purchase counts remain thin.',
        'Retire redundant narrow lookalikes when broad creative targeting outperforms.',
      ],
    },
  },
  'broad-targeting': {
    whenUp: {
      checks: [
        'When opening filters wide, confirm conversion tracking sends clean buyer signals.',
        'Check creative copy clearly calls out the problem, audience, and offer.',
        'Audit geo, language, and placement leakage to prevent irrelevant cheap delivery.',
      ],
      actions: [
        'Let creative act as the targeting filter with diverse problem-specific hooks.',
        'Consolidate tiny interest stacks into broad pools to boost learning velocity.',
        'Feed strong purchase or qualified-lead events via pixel and server tracking.',
      ],
    },
    whenDown: {
      checks: [
        'When tightening filters back down, check CPM rises and lost discovery reach.',
        'Verify whether niche B2B or strict local constraints genuinely need narrowing.',
        'Compare CPA and scale headroom against an unconstrained broad baseline.',
      ],
      actions: [
        'Keep essential hard filters like shippable geos, age limits, or languages.',
        'Re-test broad periodically once pixel history and creative diversity mature.',
        'Use narrow exclusions carefully rather than stacking fragile interest rules.',
      ],
    },
  },

  // ─── Creative & Video (9) ───────────────────────────────────────────────────
  'hook-rate': {
    whenUp: {
      checks: [
        'Check hold rate, CTR, and CPA to verify attention attracts actual buyers.',
        'Rule out shock value or unrelated gimmicks that stop scrolls but kill trust.',
        'Compare opening frames across placements to confirm mobile readability.',
      ],
      actions: [
        'Reuse winning visual patterns and opening lines across new body concepts.',
        'Test different middle pitches and CTAs behind the proven high-stop hook.',
        'Scale variations that lift both hook rate and downstream conversion rate.',
      ],
    },
    whenDown: {
      checks: [
        'Watch the opening frame muted on a phone to spot slow, vague, or cluttered starts.',
        'Check frequency for viewer blindness caused by recycled intros.',
        'Inspect whether placement crop or caption placement obscured the core message.',
      ],
      actions: [
        'Swap just the first few seconds with new hooks while keeping the proven body.',
        'Open on motion, clear product context, or a sharp spoken pain point instantly.',
        'Cut logos, fade-ins, and slow greetings from the start of feed videos.',
      ],
    },
  },
  'hold-rate': {
    whenUp: {
      checks: [
        'Pair strong hold rate with CTR and CVR to ensure watchers actually click and buy.',
        'Identify which story beat, demo, or proof clip held attention best.',
        'Verify shorter video length is not artificially inflating completion-based holds.',
      ],
      actions: [
        'Build a swipe file of pacing, visual proof, and objection-handling segments.',
        'Test tighter CTAs and stronger offers inside high-hold videos to capture demand.',
        'Produce new hooks pointing into the winning retained middle section.',
      ],
    },
    whenDown: {
      checks: [
        'Inspect the exact drop-off timestamp in retention curves to find where viewers bail.',
        'Check if the middle pitch breaks the promise made by the opening hook.',
        'Look for slow talking heads, repetitive copy, or missing captions on muted feeds.',
      ],
      actions: [
        'Add b-roll, visual demonstrations, and pattern interrupts before drop-off points.',
        'Tighten scripting to deliver proof and value earlier in the sequence.',
        'Match body narrative seamlessly to the curiosity opened in the hook.',
      ],
    },
  },
  thruplay: {
    whenUp: {
      checks: [
        'Check cost per ThruPlay alongside outbound clicks, site visits, and CPA.',
        'Verify short clips under fifteen seconds are not skewing raw ThruPlay counts.',
        'Review audience breakdown to ensure engaged viewers match buyer profiles.',
      ],
      actions: [
        'Create warm retargeting audiences from ThruPlay viewers for conversion offers.',
        'Iterate creative structure from videos earning deep watch time efficiently.',
        'Shift optimization toward conversion events when direct sales matter more.',
      ],
    },
    whenDown: {
      checks: [
        'Compare hook rate and hold rate to pinpoint early versus mid-video drop-off.',
        'Check rising CPM or auction placement shifts pulling views onto faster feeds.',
        'Look for creative fatigue or pacing mismatches with platform norms.',
      ],
      actions: [
        'Front-load core benefit, proof, and visual payoff well before fifteen seconds.',
        'Trim filler pauses and refresh on-screen captions for silent viewers.',
        'Test alternate aspect ratios and native UGC cuts built for vertical feeds.',
      ],
    },
  },
  'ad-fatigue': {
    whenUp: {
      checks: [
        'Confirm rising frequency pairs with falling CTR, rising CPC, and weaker CPA.',
        'Rule out landing page outages, pricing edits, or seasonal shifts mimicking fatigue.',
        'Check whether audience size shrunk or spend spiked too fast on few ads.',
      ],
      actions: [
        'Pause decayed ads and promote fresh angles, visuals, and opening hooks.',
        'Broaden targeting or exclude recent buyers to relieve pool exhaustion.',
        'Maintain a rolling creative backlog so replacements launch before dips steepen.',
      ],
    },
    whenDown: {
      checks: [
        'Verify fresher metrics reflect genuine new reach, not just slashed daily budget.',
        'Check which new creative formats or angles revived engagement and conversion.',
        'Monitor pacing so newly refreshed ads do not burn out prematurely.',
      ],
      actions: [
        'Document refresh cadence and creative lifespan for future spend planning.',
        'Build modular variations around winning angles to keep fatigue low at scale.',
        'Scale spend steadily while tracking early CTR and frequency drift.',
      ],
    },
  },
  ugc: {
    whenUp: {
      checks: [
        'When shifting heavier into UGC, verify claims comply with brand and ad rules.',
        'Check whether creator diversity matches actual customer segments and use cases.',
        'Compare hold rate and CPA against studio or static ads before going all-in.',
      ],
      actions: [
        'Brief creators with clear hooks, proof moments, and authentic raw delivery.',
        'Repurpose top organic reviews and unboxing clips into paid test variations.',
        'Pair UGC storytelling with crisp overlay captions and a direct product CTA.',
      ],
    },
    whenDown: {
      checks: [
        'When pulling back UGC, check if polished ads lose native scroll-stop appeal.',
        'Audit whether weak creator selection or overly scripted reads hurt performance.',
        'Check if premium positioning genuinely benefits from cleaner studio visuals.',
      ],
      actions: [
        'Keep a balanced format mix pairing native UGC with sharp static and demo ads.',
        'Replace flat scripted testimonials with specific problem-to-outcome stories.',
        'Test creator whitelisting only where authentic voice beats brand-page delivery.',
      ],
    },
  },
  vsl: {
    whenUp: {
      checks: [
        'When lengthening a VSL, inspect viewer drop-off and time-to-offer engagement.',
        'Confirm high-ticket or complex objections truly require extended education.',
        'Check mobile watch ergonomics, playback speed, and landing page load time.',
      ],
      actions: [
        'Front-load a compelling promise, proof teaser, and roadmap to earn watch time.',
        'Test visible CTA triggers once the offer appears rather than locking viewers out.',
        'Slice standout objection handlers from long VSLs into shorter feed retargeting ads.',
      ],
    },
    whenDown: {
      checks: [
        'When shortening a VSL, watch whether unqualified leads jump or close rate slips.',
        'Check which removed proof, guarantee, or FAQ beat buyers still needed.',
        'Compare cost per completed application or sale, not just play-through rate.',
      ],
      actions: [
        'Cut repetition and fluff first while preserving core proof and offer clarity.',
        'Offer written highlights below the player for impatient skimmers on mobile.',
        'Match VSL depth to traffic warmth: shorter for warm buyers, fuller for cold.',
      ],
    },
  },
  'creative-testing': {
    whenUp: {
      checks: [
        'Check whether test volume explores truly distinct concepts, not tiny tweaks.',
        'Verify each test gets clean spend, fair comparison windows, and clear KPIs.',
        'Confirm winners actually graduate into scaling campaigns and replace fatigue.',
      ],
      actions: [
        'Structure tests around hypotheses: new angle, new format, or new hook.',
        'Kill clear losers quickly using leading metrics alongside conversion quality.',
        'Log findings in a shared library so future briefs compound real learnings.',
      ],
    },
    whenDown: {
      checks: [
        'Spot bottlenecks stalling output: scripting, creator sourcing, editing, or approvals.',
        'Check if rising fatigue and stalling scale trace back to thin fresh testing.',
        'Verify winning ads are carrying disproportionate spend risk alone.',
      ],
      actions: [
        'Set a lightweight recurring creative sprint with modular hook-and-body edits.',
        'Mine support tickets, reviews, and sales calls for fast new test concepts.',
        'Dedicate a protected share of budget solely to validating fresh concepts.',
      ],
    },
  },
  'messaging-angle': {
    whenUp: {
      checks: [
        'When broadening to more angles, track which segments each angle attracts.',
        'Confirm landing pages continue the exact promise opened by each ad angle.',
        'Watch for scattered budget diluting learning across too many thin concepts.',
      ],
      actions: [
        'Test distinct buyer triggers like pain relief, status, savings, or convenience.',
        'Build matching headlines on landing pages for top high-spend winning angles.',
        'Double down on angles yielding high CVR and healthy LTV, not just high CTR.',
      ],
    },
    whenDown: {
      checks: [
        'When relying on one narrow angle, watch rising fatigue and plateaued cold reach.',
        'Check whether competitor copying weakened differentiation on that single claim.',
        'Review audience comments for unanswered objections outside your main pitch.',
      ],
      actions: [
        'Branch out with fresh motivations pulled directly from customer interviews.',
        'Keep proven flagship angles running while rotating challenger hypotheses.',
        'Test reframing the same offer for a different awareness stage or persona.',
      ],
    },
  },
  'scroll-stopper': {
    whenUp: {
      checks: [
        'Confirm pattern interrupts stay relevant to the product and target buyer.',
        'Check hook-to-hold retention and CVR so shock frames do not repel serious buyers.',
        'Verify muted playback and fast mobile feeds still deliver the core hook clearly.',
      ],
      actions: [
        'Test bold first-frame visuals, unexpected comparisons, and sharp problem callouts.',
        'Pair strong interrupt openings immediately with clear product relevance.',
        'Iterate winning visual framing styles across fresh static and video variants.',
      ],
    },
    whenDown: {
      checks: [
        'Compare opening frames against crowded competitor feed aesthetics for sameness.',
        'Check if slow fades, stock imagery, or tiny text blend into autopilot scrolling.',
        'Look at thumbstop rate by placement to see where intros fail hardest.',
      ],
      actions: [
        'Lead with high-contrast framing, human eye contact, or product-in-action motion.',
        'Replace generic intros with specific outcomes or relatable pain visuals.',
        'Test bold on-screen hook captions legible at a glance without sound.',
      ],
    },
  },

  // ─── Funnel & CRO (12) ──────────────────────────────────────────────────────
  'cvr-conversion-rate': {
    whenUp: {
      checks: [
        'Verify conversion gains held across cold traffic, not just warm retargeting spikes.',
        'Check AOV, discount usage, and refund rates for margin-eroding shortcuts.',
        'Confirm event tracking did not double-fire duplicate purchase or lead events.',
      ],
      actions: [
        'Scale top-of-funnel spend into the stronger funnel while tracking CPA closely.',
        'Preserve winning page elements and test complementary upsells or bundles.',
        'Segment CVR by device and channel to replicate winning patterns elsewhere.',
      ],
    },
    whenDown: {
      checks: [
        'Audit mobile checkout, broken scripts, payment failures, and stockouts first.',
        'Check traffic mix shifts; broader cold ads naturally convert lower than brand.',
        'Compare ad copy promises against landing page headline, pricing, and offers.',
      ],
      actions: [
        'Fix technical bugs, slow speed, and checkout friction before redesigning pages.',
        'Tighten message match and surface clear proof and guarantees above the fold.',
        'Remove distracting links and align page layout with primary mobile intent.',
      ],
    },
  },
  'bounce-rate': {
    whenUp: {
      checks: [
        'Inspect page load speed, broken mobile layouts, and intrusive pop-ups on entry.',
        'Compare ad headline or search query promise against the immediate hero message.',
        'Check traffic quality for accidental clicks, bots, or off-intent keywords.',
      ],
      actions: [
        'Compress hero assets, trim heavy scripts, and delay pop-ups on first arrival.',
        'Match landing headline and visual directly to the referring ad or query.',
        'Exclude low-intent placements and queries bouncing immediately with zero scroll.',
      ],
    },
    whenDown: {
      checks: [
        'Confirm lower bounce rate lifted actual conversions, not just idle clicks.',
        'Audit analytics tags for duplicate pageviews or auto-events breaking bounce math.',
        'Check whether forced interstitials or multi-step quizzes masked early exits.',
      ],
      actions: [
        'Guide newly engaged visitors smoothly toward the primary conversion CTA.',
        'Replicate winning hero framing and load improvements across high-traffic pages.',
        'Pair engagement gains with revenue-per-session checks before declaring wins.',
      ],
    },
  },
  'exit-rate': {
    whenUp: {
      checks: [
        'Check exact funnel step context; thank-you or blog pages naturally show high exits.',
        'Inspect high-exit product, cart, or form pages for surprise fees or dead ends.',
        'Watch session recordings to see rage clicks, broken buttons, or confusion.',
      ],
      actions: [
        'Reveal shipping costs, timelines, and FAQs earlier on high-exit money pages.',
        'Add clear next-step CTAs, trust proof, or live support cues where users drop.',
        'Fix form errors, payment declines, and mobile keyboard bugs immediately.',
      ],
    },
    whenDown: {
      checks: [
        'Verify fewer exits lead forward into conversion, not looping endlessly backward.',
        'Check whether page changes improved navigation clarity or forced extra clicks.',
        'Compare downstream completion rate and revenue per visitor from that page.',
      ],
      actions: [
        'Roll winning clarity, navigation, and reassurance patterns to sibling pages.',
        'Measure next-step click-through to keep visitors progressing cleanly.',
        'Trim unnecessary detour links once key money pages flow smoothly.',
      ],
    },
  },
  'landing-page-view-rate-lpv-rate': {
    whenUp: {
      checks: [
        'Verify pixel load timing did not fire artificially early before content paints.',
        'Confirm post-load bounce rate and CVR kept pace with extra arrived visitors.',
        'Check mobile cellular speeds and in-app browser performance across top geos.',
      ],
      actions: [
        'Keep tracking lightweight and protect speed budgets during future page edits.',
        'Carry winning page optimization lessons across slower campaign landing pages.',
        'Use cleaner arrival data to lower effective cost per real session.',
      ],
    },
    whenDown: {
      checks: [
        'Test mobile page speed and redirect chains inside real ad in-app browsers.',
        'Check for tracking pixel placement errors, consent blocks, or broken SSL links.',
        'Audit ad placements generating accidental taps that back out before load.',
      ],
      actions: [
        'Compress images, remove heavy third-party widgets, and strip extra redirects.',
        'Place analytics and pixel snippets high enough to record fast real arrivals.',
        'Exclude placement pockets with high click counts but chronic failed loads.',
      ],
    },
  },
  'atc-rate': {
    whenUp: {
      checks: [
        'Check cart-to-purchase completion to verify added items actually convert.',
        'Rule out promo hunting, free-shipping checks, or accidental mobile sticky taps.',
        'Compare AOV and SKU margin mix behind the higher add-to-cart volume.',
      ],
      actions: [
        'Pair strong ATC velocity with friction-free checkout and timely cart reminders.',
        'Highlight winning product visuals, sizing guidance, and proof on similar SKUs.',
        'Scale traffic to product pages converting both adds and finished orders.',
      ],
    },
    whenDown: {
      checks: [
        'Audit stockouts, missing sizes, price shocks, and broken variant selectors.',
        'Check mobile scroll depth to confirm buy buttons and pricing stay visible.',
        'Verify ad traffic still matches the specific product and offer featured.',
      ],
      actions: [
        'Sharpen value clarity, sizing charts, delivery dates, and review proof near CTA.',
        'Test sticky mobile add-to-cart bars and streamlined variant selection.',
        'Fix ad-to-product mismatch by sending clicks directly to promised SKUs.',
      ],
    },
  },
  'checkout-abandonment': {
    whenUp: {
      checks: [
        'Test full checkout on real phones for broken OTPs, UPI/card errors, or form loops.',
        'Check surprise shipping fees, taxes, COD limits, or slow delivery estimates.',
        'Review forced account creation, coupon-hunting boxes, and missing trust cues.',
      ],
      actions: [
        'Enable guest checkout, auto-fill, and preferred local wallet or express pay.',
        'Show total price, shipping fees, and return policy transparently before checkout.',
        'Trigger clean recovery reminders via email, SMS, or WhatsApp without spamming.',
      ],
    },
    whenDown: {
      checks: [
        'Verify completed orders settled cleanly with no duplicate or failed charges.',
        'Check whether discounts or free-shipping thresholds squeezed gross margin.',
        'Confirm attribution and mobile device splits stayed consistent in testing.',
      ],
      actions: [
        'Keep checkout fast and lock down any newly fixed UX pattern as a baseline.',
        'Test subtle post-purchase upsells instead of adding pre-payment clutter.',
        'Reinvest recovered checkout revenue into acquiring higher-intent cold traffic.',
      ],
    },
  },
  'above-the-fold': {
    whenUp: {
      checks: [
        'When packing more info up top, check mobile visual clutter and scannability.',
        'Verify headline, primary visual, core benefit, and CTA remain immediately clear.',
        'Watch heatmaps and scroll depth across small phone screens, not desktop only.',
      ],
      actions: [
        'Prioritize one crisp value promise, product visual, trust cue, and action button.',
        'Trim competing banners, announcement bars, and pop-ups pushing value downward.',
        'Test mobile-first crops so the key message lands without requiring a scroll.',
      ],
    },
    whenDown: {
      checks: [
        'When simplifying above the fold, check if missing proof or price raised bounce.',
        'Verify visitors still understand what you sell and who it helps in seconds.',
        'Check whether minimalist hero images hide product context or weak contrast.',
      ],
      actions: [
        'Keep whitespace generous while restoring one clear proof cue or benefit line.',
        'Run a quick user comprehension check on the hero before scaling ad spend.',
        'Use directional visual cues when key supporting details sit just below the fold.',
      ],
    },
  },
  friction: {
    whenUp: {
      checks: [
        'Walk the buyer path on mobile looking for slow steps, confusing copy, or bugs.',
        'Check session replays for rage clicks, dead buttons, and repeated form errors.',
        'Audit extra clicks, surprise costs, jargon, and unnecessary required fields.',
      ],
      actions: [
        'Eliminate non-essential steps, fields, and pop-ups from core conversion flows.',
        'Clarify pricing, timelines, privacy assurances, and next steps in plain English.',
        'Add smart defaults, inline validation, and express payment choices.',
      ],
    },
    whenDown: {
      checks: [
        'Watch lead quality, fraud, and returns after removing qualifying or review steps.',
        'Confirm faster flow did not increase accidental orders or support complaints.',
        'Measure net profitable conversions rather than raw step completion alone.',
      ],
      actions: [
        'Reintroduce constructive friction only where it filters spam or prevents regret.',
        'Keep low-value technical hurdles gone and monitor mobile conversion speed.',
        'Apply validated UX simplifications across every high-value landing page.',
      ],
    },
  },
  'ab-testing': {
    whenUp: {
      checks: [
        'When running more parallel tests, check traffic splitting and interaction overlap.',
        'Verify each experiment has one primary metric, clear hypothesis, and clean tracking.',
        'Watch sample size dilution that slows every concurrent test from concluding.',
      ],
      actions: [
        'Prioritize bold, high-impact hypotheses on high-traffic pages before tiny tweaks.',
        'Pause overlapping experiments on the same funnel step to avoid skewed reads.',
        'Archive full test outcomes, losers included, so teams avoid repeating dead ends.',
      ],
    },
    whenDown: {
      checks: [
        'When pausing testing, check if site conversion stagnates against shifting traffic.',
        'Verify low traffic volume is the real blocker before abandoning structured tests.',
        'Ensure major page overhauls are not shipping blindly without measurement.',
      ],
      actions: [
        'Use qualitative research, heatmaps, and user feedback when traffic is modest.',
        'Run clean before-and-after checks or focus tests solely on high-volume steps.',
        'Test bigger offer or hero changes that need smaller traffic differences to spot.',
      ],
    },
  },
  'statistical-significance': {
    whenUp: {
      checks: [
        'Verify the test also achieved practical business impact and sufficient sample size.',
        'Rule out peeking early, novelty effects, weekday skew, or active promo bias.',
        'Check guardrail metrics like AOV, refunds, and page speed before shipping.',
      ],
      actions: [
        'Roll out validated winners broadly and keep monitoring post-launch retention.',
        'Segment results by device and traffic source to catch hidden contradictions.',
        'Document why the winner worked to spark stronger follow-up test hypotheses.',
      ],
    },
    whenDown: {
      checks: [
        'Check traffic allocation errors, broken tracking splits, or sample ratio mismatch.',
        'Verify whether the tested change was too subtle to separate from normal noise.',
        'Confirm the experiment ran through full buying cycles before reading results.',
      ],
      actions: [
        'Avoid declaring winners from noisy underpowered reads or early spikes.',
        'Let valid tests reach planned sample size or halt dead low-impact tests cleanly.',
        'Redesign stronger challenger variants rooted in clear user friction research.',
      ],
    },
  },
  heatmap: {
    whenUp: {
      checks: [
        'When heatmaps show concentrated clicks, confirm those elements are actually interactive.',
        'Check whether rage clicks cluster on static images, broken menus, or disabled buttons.',
        'Segment desktop versus mobile heatmaps so opposite behaviors do not blur.',
      ],
      actions: [
        'Link or clarify high-interest dead elements and move top content closer up.',
        'Turn hot-clicked FAQ or badge topics into clearer visible headline assurances.',
        'Test changes with real conversion metrics rather than chasing raw click clouds.',
      ],
    },
    whenDown: {
      checks: [
        'When scroll or click intensity drops off fast, locate the exact visual drop wall.',
        'Check for false floors created by solid bands, oversized banners, or slow loads.',
        'Verify tracking sampled enough real sessions after excluding bot bursts.',
      ],
      actions: [
        'Shorten bulky sections and break visual dead ends hiding CTAs or proof below.',
        'Reposition vital offers and reviews above the steep scroll drop-off zone.',
        'Combine cold-zone findings with session recordings to see why interest vanished.',
      ],
    },
  },
  'social-proof': {
    whenUp: {
      checks: [
        'Confirm added reviews, badges, and logos look genuine, specific, and relevant.',
        'Check page speed and mobile clutter after embedding heavy review widgets.',
        'Verify claims stay truthful, recent, and matched to the visitor segment.',
      ],
      actions: [
        'Feature specific outcome-driven quotes and real photos near objections and CTAs.',
        'Highlight relatable peer logos, verified ratings, and honest mixed feedback.',
        'Collect fresh customer stories post-purchase to keep proof current and sharp.',
      ],
    },
    whenDown: {
      checks: [
        'Audit whether key product, checkout, or landing pages hide proof too far down.',
        'Check for stale timestamps, generic one-word praise, or irrelevant buyer personas.',
        'Review recent negative ratings pointing to real product or fulfillment gaps.',
      ],
      actions: [
        'Move credible ratings and short customer wins directly beside pricing and buttons.',
        'Fix operational flaws fueling bad reviews before amplifying social proof.',
        'Swap generic testimonials for concrete before-and-after results buyers recognize.',
      ],
    },
  },

  // ─── Unit Economics (14) ────────────────────────────────────────────────────
  cac: {
    whenUp: {
      checks: [
        'Ensure blended CAC includes media spend, fees, promos, agency, and sales payroll.',
        'Separate paid acquisition inflation from weaker sales close rates or site CVR.',
        'Check channel mix shifts into slower-converting colder or enterprise segments.',
      ],
      actions: [
        'Pause unprofitable channels and tighten targeting around proven ICP buyers.',
        'Improve onboarding, CVR, and sales velocity to win more customers per dollar.',
        'Track payback period and LTV:CAC so strategic higher CAC stays cash-safe.',
      ],
    },
    whenDown: {
      checks: [
        'Verify lower CAC did not dilute customer quality, order size, or retention.',
        'Separate organic, referral, and brand spikes from repeatable paid efficiency.',
        'Confirm all fully loaded acquisition expenses are still included accurately.',
      ],
      actions: [
        'Scale repeatable low-CAC channels gradually while monitoring marginal cost.',
        'Reinvest saved headroom into product, brand, or creative expansion tests.',
        'Lock in referral loops and organic content compounding low acquisition costs.',
      ],
    },
  },
  'ltv-clv': {
    whenUp: {
      checks: [
        'Confirm LTV uses gross profit margin, not raw top-line revenue.',
        'Check whether newer cohorts retain as well as older mature cohorts.',
        'Rule out pricing hikes or short promo surges masking slower repeat frequency.',
      ],
      actions: [
        'Use higher durable LTV to fund smarter acquisition bids and retention perks.',
        'Replicate onboarding, replenishment, and product triggers powering top cohorts.',
        'Segment LTV by acquisition channel to double down on sticky customer sources.',
      ],
    },
    whenDown: {
      checks: [
        'Split the decline into lower AOV, thinner gross margin, or faster churn.',
        'Check acquisition mix shifts pulling discount-seekers who never reorder.',
        'Audit product quality, stockouts, support delays, or pricing changes.',
      ],
      actions: [
        'Fix early activation, post-purchase follow-ups, and fulfillment friction first.',
        'Introduce thoughtful bundles, subscriptions, or replenishment nudges.',
        'Trim acquisition spend chasing cheap one-and-done promo hunters.',
      ],
    },
  },
  'ltv-cac-ratio': {
    whenUp: {
      checks: [
        'Verify LTV reflects gross profit minus refunds and CAC is fully loaded.',
        'Check payback period too; strong ratio can still choke cash if slow to return.',
        'Confirm growth is not under-investing and ceding market share to competitors.',
      ],
      actions: [
        'Increase acquisition investment cautiously when payback fits cash runway.',
        'Test broader upper-funnel channels backed by proven lifetime economics.',
        'Re-check cohort retention regularly before treating modeled ratios as permanent.',
      ],
    },
    whenDown: {
      checks: [
        'Isolate whether acquisition costs spiked or lifetime profit retention weakened.',
        'Compare cohorts across channels to find which segment drags blended ratio.',
        'Check heavy discounting reducing both first-order margin and repeat full-price buys.',
      ],
      actions: [
        'Pause weak acquisition sources and narrow focus toward higher-retention ICPs.',
        'Fix retention leaks and lift gross profit before trying to outspend CAC.',
        'Protect pricing integrity and rework bundles to expand customer profit value.',
      ],
    },
  },
  'aov-average-order-value': {
    whenUp: {
      checks: [
        'Check CVR and order volume to ensure higher prices did not crush conversion.',
        'Verify higher baskets kept healthy gross margin after extra shipping weight.',
        'Separate true multi-item baskets from temporary seasonal or whale bulk orders.',
      ],
      actions: [
        'Promote winning bundles, tiered value packs, and free-shipping thresholds.',
        'Test relevant post-purchase cross-sells that lift order size without friction.',
        'Use stronger AOV headroom to unlock profitable acquisition expansion.',
      ],
    },
    whenDown: {
      checks: [
        'Check deeper discounts, promo codes, free-gift promos, or entry-SKU skew.',
        'Inspect whether new customers are buying smaller starter items to test trust.',
        'Verify upsell widgets, bundle defaults, or cart cross-sells did not break.',
      ],
      actions: [
        'Swap flat percentage discounts for spend-threshold perks or curated bundles.',
        'Re-merchandise high-margin multi-pack defaults cleanly on product pages.',
        'Pair entry-item acquisition with fast follow-up offers driving second purchases.',
      ],
    },
  },
  arpu: {
    whenUp: {
      checks: [
        'Check whether ARPU climbed via real upgrades or simply losing low-tier users.',
        'Verify expansion revenue is sticky and free from sudden billing disputes or churn.',
        'Track gross margin per user alongside top-line revenue expansion.',
      ],
      actions: [
        'Scale onboarding paths and triggers nudging users toward higher-value tiers.',
        'Align packaging and usage limits directly with the core outcomes users value.',
        'Target acquisition channels attracting accounts with stronger expansion upside.',
      ],
    },
    whenDown: {
      checks: [
        'Check plan downgrades, heavy discounting, seat shrinkage, or inactive free tiers.',
        'Review acquisition mix shifts toward smaller buyers or lower-income geos.',
        'Inspect whether feature bundling cannibalized paid add-on revenue.',
      ],
      actions: [
        'Refine pricing tiers, add-ons, and value fences tied to measurable usage.',
        'Focus sales and lifecycle outreach on reviving under-utilized accounts.',
        'Tighten discount approvals so legacy cohorts do not re-price downward.',
      ],
    },
  },
  'payback-period': {
    whenUp: {
      checks: [
        'Confirm whether CAC rose, gross margin fell, or repeat purchase velocity slowed.',
        'Check cash runway impact; long payback drains working capital fast at scale.',
        'Segment payback by channel and customer tier to isolate slow-returning spend.',
      ],
      actions: [
        'Shift budget toward channels, offers, and SKUs recovering cash faster.',
        'Boost first-order margin using bundles, annual prepay options, or upsells.',
        'Trim acquisition spend until unit economics and cash velocity recover.',
      ],
    },
    whenDown: {
      checks: [
        'Check whether faster payback reflects durable strength or aggressive discounting.',
        'Verify churn did not worsen later despite stronger upfront cash collection.',
        'Confirm all onboarding, fulfillment, and ad-ops costs are still included.',
      ],
      actions: [
        'Reinvest faster cash recovery into scaling profitable cold acquisition safely.',
        'Test annual-plan incentives or starter bundles preserving early payback speed.',
        'Track post-payback retention to confirm customers remain loyal past month one.',
      ],
    },
  },
  'gross-margin': {
    whenUp: {
      checks: [
        'Verify COGS, packaging, fulfillment, and gateway fees are updated accurately.',
        'Check if higher margin stemmed from price hikes that hurt conversion volume.',
        'Confirm SKU mix shifts stayed sustainable rather than one-off supplier deals.',
      ],
      actions: [
        'Invest part of the expanded margin into stronger acquisition or customer experience.',
        'Feature higher-margin hero products prominently across paid and site flows.',
        'Review break-even ROAS downward to capture profitable volume previously blocked.',
      ],
    },
    whenDown: {
      checks: [
        'Audit rising supplier, freight, returns, packaging, and payment processing costs.',
        'Check coupon stacking, deep promos, free shipping abuse, or low-margin SKU mix.',
        'Verify discounting is not masking weakening demand or poor positioning.',
      ],
      actions: [
        'Raise prices selectively, negotiate supplier terms, or trim bulky low-margin SKUs.',
        'Tighten promo rules, minimum order thresholds, and return-prevention guidance.',
        'Recalculate break-even ROAS immediately so ads do not spend into hidden losses.',
      ],
    },
  },
  'contribution-margin': {
    whenUp: {
      checks: [
        'Check all layers separately—after COGS, fulfillment, and ad spend—for clean truth.',
        'Verify higher contribution dollars did not starve top-line customer growth.',
        'Audit refunds, chargebacks, and COD return fees before locking forecasts.',
      ],
      actions: [
        'Optimize growth around total contribution profit dollars, not vanity ratios.',
        'Scale campaigns generating incremental positive dollars past fixed-cost cover.',
        'Bank cash reserves to cushion seasonal auction spikes and inventory needs.',
      ],
    },
    whenDown: {
      checks: [
        'Pinpoint which deduction grew: COGS, shipping, COD/returns, discounts, or ads.',
        'Separate order-level margin squeeze from rising acquisition spend efficiency.',
        'Inspect SKU, geo, and channel splits to catch silent cash-burning pockets.',
      ],
      actions: [
        'Trim unprofitable SKUs, risky geos, and high-CPA ad sets below variable break-even.',
        'Fix return drivers with clearer sizing, expectations, and delivery reliability.',
        'Lift order value and variable margin before pushing paid spend higher.',
      ],
    },
  },
  'break-even-roas': {
    whenUp: {
      checks: [
        'Confirm gross margin shrinkage from costs, shipping, returns, or discounting.',
        'Audit product mix drifting toward thinner-margin accessories or sale items.',
        'Check live ad account targets; unchanged ROAS goals may now lose money.',
      ],
      actions: [
        'Raise ad ROAS floors immediately until variable margins improve.',
        'Lift unit margins via pricing, bundles, sourcing, or return reduction.',
        'Pause campaigns sitting above old goals but below the new break-even mark.',
      ],
    },
    whenDown: {
      checks: [
        'Verify lower hurdle reflects real durable margin gains, not omitted fees.',
        'Check returns, COD failures, and packaging costs were not accidentally excluded.',
        'Confirm higher pricing behind wider margin did not tank conversion volume.',
      ],
      actions: [
        'Use the lower hurdle to scale profitable cold campaigns once too tight to run.',
        'Re-test broader audiences and mid-funnel content now supported by margin.',
        'Update team reporting targets so optimization reflects true unit economics.',
      ],
    },
  },
  'churn-rate': {
    whenUp: {
      checks: [
        'Split voluntary cancellations from involuntary failed-payment declines first.',
        'Segment churn by acquisition channel, plan tier, and tenure cohort to isolate causes.',
        'Review exit-survey reasons, onboarding drop-offs, and recent product or price bugs.',
      ],
      actions: [
        'Automate smart card retry, dunning reminders, and easy billing updates immediately.',
        'Fix broken onboarding milestones and reach out personally to at-risk accounts.',
        'Stop spending heavily on acquisition channels supplying chronic quick churners.',
      ],
    },
    whenDown: {
      checks: [
        'Verify lower churn held across newer cohorts, not just seasoned legacy buyers.',
        'Rule out billing pauses, free extensions, or annual switches delaying exits.',
        'Check whether shrinking new-buyer inflow made blended churn appear artificially calmer.',
      ],
      actions: [
        'Document onboarding habits and product hooks driving stronger retention.',
        'Update LTV forecasts carefully so acquisition can scale on healthier retention.',
        'Turn long-staying delighted buyers into referral and case-study advocates.',
      ],
    },
  },
  'retention-rate': {
    whenUp: {
      checks: [
        'Inspect retention by cohort curve and usage depth, not raw average alone.',
        'Check if heavy renewal discounts bought temporary loyalty at thinner margin.',
        'Confirm healthy retention matches strong repeat revenue and active engagement.',
      ],
      actions: [
        'Scale acquisition channels feeding cohorts with the strongest repeat curve.',
        'Double down on milestone triggers and lifecycle nudges that sparked habits.',
        'Launch thoughtful referrals, VIP perks, or expansion offers to retained buyers.',
      ],
    },
    whenDown: {
      checks: [
        'Locate where the cohort curve drops steepest: first order, first month, or renewal.',
        'Check product quality drift, competitor poaching, delivery lag, or support queues.',
        'Audit acquisition promos attracting deal-hunters with low natural repeat intent.',
      ],
      actions: [
        'Interview churned buyers promptly to uncover the real trigger behind exit.',
        'Strengthen post-purchase education, replenishment timing, and early wins.',
        'Rebalance spend away from low-loyalty promo traffic toward core ICP buyers.',
      ],
    },
  },
  'cohort-analysis': {
    whenUp: {
      checks: [
        'When widening cohort slicing (by channel, SKU, or offer), verify enough sample size.',
        'Check whether recent cohorts outperform older ones at the exact same age milestone.',
        'Separate seasonal spikes from genuine underlying product or onboarding gains.',
      ],
      actions: [
        'Use cohort comparisons to spot silently decaying acquisition sources fast.',
        'Align paid acquisition payback limits with actual observed cohort profit curves.',
        'Replicate traits of standout high-retaining cohorts inside targeting and creative.',
      ],
    },
    whenDown: {
      checks: [
        'When relying only on blended averages, check for hidden deterioration in new buyers.',
        'Verify older loyal customers are not masking weak recent ad-driven retention.',
        'Check if missing timestamps or user IDs broke cohort grouping accuracy.',
      ],
      actions: [
        'Split reporting by acquisition month and first-order source before major spend shifts.',
        'Fix attribution ID stitching so repeat orders connect cleanly to origin cohorts.',
        'Keep tracking cohort payback rather than reacting solely to blended snapshots.',
      ],
    },
  },
  nps: {
    whenUp: {
      checks: [
        'Check response rate and survey timing so only happy buyers are not skewing data.',
        'Compare promoter scores alongside actual repeat purchases, referrals, and churn.',
        'Read open-text comments for exact product strengths worth highlighting in ads.',
      ],
      actions: [
        'Invite genuine promoters to leave verified reviews or join referral programs.',
        'Extract promoter phrasing directly into ad hooks, headlines, and testimonials.',
        'Keep surveying across segments to catch localized dips before averages move.',
      ],
    },
    whenDown: {
      checks: [
        'Read detractor comments grouped by theme: product, delivery, price, or support.',
        'Check if a recent launch, fulfillment partner shift, or policy change sparked anger.',
        'Segment score drops by cohort tenure, geography, or acquisition promise.',
      ],
      actions: [
        'Follow up quickly with detractors to resolve issues and diagnose root causes.',
        'Align ad promises with realistic outcomes if mismatched expectations drove disappointment.',
        'Fix recurring operational defects before scaling cold awareness spend.',
      ],
    },
  },
  'mrr-arr': {
    whenUp: {
      checks: [
        'Break growth into new, expansion, reactivation, contraction, and churn streams.',
        'Check gross margin, payback, and cash collection behind newly booked ARR.',
        'Verify one-time services or setup fees are excluded from recurring revenue.',
      ],
      actions: [
        'Reinvest predictable gross margin into highest-payback acquisition and retention.',
        'Expand upsell motions inside active accounts driving durable net growth.',
        'Watch cohort retention carefully so fast new bookings do not mask leakages.',
      ],
    },
    whenDown: {
      checks: [
        'Isolate whether slowed new sales, elevated churn, or plan downgrades caused the drop.',
        'Check failed-payment backlogs and renewal dates concentrated in the period.',
        'Compare pipeline conversion and lead velocity against historical baselines.',
      ],
      actions: [
        'Stabilize churn and payment recovery before pouring cash into top-of-funnel ads.',
        'Re-engage high-intent open opportunities and expand existing healthy accounts.',
        'Audit positioning, pricing, and sales enablement if win rates weakened.',
      ],
    },
  },

  // ─── Core Strategy (14) ─────────────────────────────────────────────────────
  'tofu-mofu-bofu': {
    whenUp: {
      checks: [
        'When shifting budget toward TOFU, confirm cash runway tolerates longer payback.',
        'Check whether branded search, direct traffic, and retargeting pools actually expand.',
        'Verify upper-funnel ads teach a clear problem rather than vague vanity reach.',
      ],
      actions: [
        'Measure TOFU via reach, engaged views, branded lift, and blended MER.',
        'Connect each stage with sequential messaging moving buyers toward action.',
        'Keep BOFU capturing existing demand while TOFU steadily replenishes the pool.',
      ],
    },
    whenDown: {
      checks: [
        'When compressing strictly into BOFU, watch retargeting pools shrink and CPM climb.',
        'Check if short-term ROAS looks great only because past awareness is draining.',
        'Inspect new-customer growth rate alongside rising reliance on warm repeat buyers.',
      ],
      actions: [
        'Reopen structured cold education and problem-aware ads before pools dry up.',
        'Match offer friction to funnel stage—lighter asks up top, clear proof at bottom.',
        'Track full-funnel health together instead of judging every stage by last-click CPA.',
      ],
    },
  },
  '4ps-marketing-mix': {
    whenUp: {
      checks: [
        'When expanding product, price, place, or promo levers, verify mix coherence.',
        'Check whether a price jump matches perceived product quality and channel prestige.',
        'Ensure new distribution channels do not undercut core direct margins or brand.',
      ],
      actions: [
        'Audit all four levers together whenever growth slows before blaming ads alone.',
        'Use pricing and channel shifts intentionally alongside promotional messaging.',
        'Test one lever change cleanly so commercial impact stays readable.',
      ],
    },
    whenDown: {
      checks: [
        'When narrowing SKUs, channels, or promos, check if reach or buyer choice suffered.',
        'Verify tighter promotion does not leave real product fit under-discovered.',
        'Inspect whether flat pricing or limited access blocks key buyer segments.',
      ],
      actions: [
        'Simplify SKU complexity around core winners while keeping discovery channels strong.',
        'Strengthen distribution friction fixes where buyers already expect to shop.',
        'Reframe value communication before slashing price as a reactive crutch.',
      ],
    },
  },
  icp: {
    whenUp: {
      checks: [
        'When widening ICP definitions, track CAC, close rate, and churn by new segment.',
        'Confirm support and product fit actually serve broader buyer needs cleanly.',
        'Watch messaging dilute into generic promises that resonate with nobody strongly.',
      ],
      actions: [
        'Validate adjacent buyer segments through small focused pilots before scaling.',
        'Spin up tailored landing pages and angles when serving distinct verticals.',
        'Guard core positioning so expansion never weakens high-LTV flagship fit.',
      ],
    },
    whenDown: {
      checks: [
        'When tightening ICP sharply, check total addressable scale and lead flow.',
        'Verify selection criteria come from real high-LTV retention data, not guesswork.',
        'Ensure sales and paid ads filter cleanly without disqualifying strong fits.',
      ],
      actions: [
        'Focus scarce budget and product roadmap squarely on best-fit sticky customers.',
        'Sharpen ad hooks, case studies, and pricing directly around tight ICP pains.',
        'Revisit expansion only after dominating retention and economics in the core wedge.',
      ],
    },
  },
  'buyer-persona': {
    whenUp: {
      checks: [
        'When adding more personas, confirm each has distinct objections and buying triggers.',
        'Verify research relies on real interviews, reviews, and calls—not internal fiction.',
        'Check whether campaign sprawl splits creative output too thin across profiles.',
      ],
      actions: [
        'Keep a small set of actionable personas tied directly to creative and sales scripts.',
        'Map real customer quotes, fears, and desired outcomes onto each persona brief.',
        'Retire decorative persona slides nobody references during copy or UX decisions.',
      ],
    },
    whenDown: {
      checks: [
        'When collapsing to one persona, watch for missed secondary buyers or gift givers.',
        'Check comments and support tickets for mismatched objections your copy ignores.',
        'Confirm product use cases did not outgrow outdated early-adopter assumptions.',
      ],
      actions: [
        'Refresh persona research after product pivots, price changes, or new channels.',
        'Separate decision-maker and end-user messaging when both affect buying approval.',
        'Test specific objection-led ad sets reflecting newly uncovered buyer voices.',
      ],
    },
  },
  positioning: {
    whenUp: {
      checks: [
        'When repositioning bolder or wider, check comprehension with cold target buyers.',
        'Confirm product reality and customer experience actually deliver the new claim.',
        'Monitor conversion clarity, brand search demand, and sales objection patterns.',
      ],
      actions: [
        'Align homepage, ad hooks, sales decks, and onboarding around one clear frame.',
        'Anchor positioning against real alternatives buyers actually compare you with.',
        'Test positioning headlines directly inside paid ads before full site rebrands.',
      ],
    },
    whenDown: {
      checks: [
        'When positioning blurs toward generic category copy, check falling CTR and pricing power.',
        'Watch rising discount pressure and buyers comparing strictly on lowest price.',
        'Audit competitor ads to see if claims now sound indistinguishable from rivals.',
      ],
      actions: [
        'Interview won and lost buyers to surface the real reason winners picked you.',
        'Reclaim a crisp niche, outcome, or enemy alternative instead of vague claims.',
        'Strip fluffy buzzwords and rewrite core pages around tangible differentiation.',
      ],
    },
  },
  usp: {
    whenUp: {
      checks: [
        'When sharpening or elevating your USP, confirm buyers actually care about that edge.',
        'Check whether competitors can credibly copy the claim overnight without effort.',
        'Verify the proof backing your USP appears immediately alongside the headline.',
      ],
      actions: [
        'Lead ad openings, hero banners, and sales pitches with the sharpest provable edge.',
        'Back bold claims with demos, guarantees, comparisons, or verified customer proof.',
        'Audit market shifts periodically to keep differentiation defensible and vivid.',
      ],
    },
    whenDown: {
      checks: [
        'When USP erodes via copycats or commodity pricing, watch rising CPA and thinner margins.',
        'Check review comparisons to see where buyers struggle to tell you apart.',
        'Spot weak generic lines like quality or fast shipping masquerading as uniqueness.',
      ],
      actions: [
        'Build fresh defensibility through guarantees, speed, specialization, or proprietary proof.',
        'Test sharper challenger claims head-to-head against current control messaging.',
        'Invest in product or service advantages marketing can honestly showcase.',
      ],
    },
  },
  'value-proposition': {
    whenUp: {
      checks: [
        'When strengthening the value stack, confirm total cost and effort remain believable.',
        'Check whether added bonuses or promises raise fulfillment costs or refund rates.',
        'Verify comprehension in quick tests: can a cold visitor repeat the payoff clearly?',
      ],
      actions: [
        'Pair tangible outcomes with reduced risk, effort, or time-to-value.',
        'Express benefits in concrete buyer language instead of internal feature lists.',
        'Test value proposition clarity first when landing pages bounce heavily.',
      ],
    },
    whenDown: {
      checks: [
        'When perceived value weakens, look for rising price resistance and cart exits.',
        'Check if competitors raised category baselines with better speed, proof, or terms.',
        'Audit whether ad copy sells minor features while skipping the core transformation.',
      ],
      actions: [
        'Reframe pricing against the cost of inaction or weaker alternatives.',
        'Add high-perceived-value, low-cost assurances like clear onboarding or guarantees.',
        'Rewrite hero sections to answer what buyers get, why it works, and why now.',
      ],
    },
  },
  'tam-sam-som': {
    whenUp: {
      checks: [
        'When market estimates expand, separate real demand shifts from inflated top-down slides.',
        'Confirm expansion assumes realistic pricing, delivery reach, and product readiness.',
        'Verify near-term SOM matches actual sales capacity, CAC, and cash runway.',
      ],
      actions: [
        'Build bottom-up market sizing from real target accounts and realistic unit prices.',
        'Stage expansion sequentially instead of spreading thin across massive total markets.',
        'Pair large-market ambition with disciplined proof inside a narrow reachable wedge.',
      ],
    },
    whenDown: {
      checks: [
        'When addressable ceiling tightens, watch ad frequency spike and cold scale stall.',
        'Check whether narrow pricing, geography, or single-use cases cap reachable demand.',
        'Separate niche maturity from temporary execution plateaus inside existing channels.',
      ],
      actions: [
        'Unlock growth via adjacent geos, higher LTV products, or fresh ICP segments.',
        'Focus on higher share, pricing power, and retention when total buyers are finite.',
        'Test broader category problem framing to educate unaddressed adjacent buyers.',
      ],
    },
  },
  'awareness-stages': {
    whenUp: {
      checks: [
        'When targeting warmer solution- or product-aware stages, track saturation closely.',
        'Verify retargeting and search ads answer specific comparisons, proof, and pricing.',
        'Check that heavy bottom-funnel focus is not starving future cold demand.',
      ],
      actions: [
        'Speak directly to objections, alternatives, and guarantees for ready buyers.',
        'Keep comparison pages, reviews, and crisp offers visible without long intros.',
        'Reserve fast direct-response CTAs for prospects who already grasp the solution.',
      ],
    },
    whenDown: {
      checks: [
        'When moving colder toward problem- or unaware audiences, avoid hard-sell pitches.',
        'Check LPV bounce, low CVR, and longer payback natural to cold educational traffic.',
        'Verify ads lead with relatable symptoms or stories rather than brand jargon.',
      ],
      actions: [
        'Meet cold viewers with education, curiosity, and diagnostic content first.',
        'Guide newly aware readers into lower-friction steps like quizzes or guides.',
        'Judge early-stage creative on engaged attention and downstream pipeline lift.',
      ],
    },
  },
  'brand-equity': {
    whenUp: {
      checks: [
        'Validate strength via branded search lift, direct traffic, and pricing resilience.',
        'Confirm strong reputation matches consistent product delivery and support quality.',
        'Watch against coasting on past equity while category upstarts win fresh buyers.',
      ],
      actions: [
        'Leverage trust into higher conversion rates, referrals, and smoother new launches.',
        'Test cautious price elasticity or reduced blanket discounting safely.',
        'Keep distinctive visual cues and storytelling consistent across every touchpoint.',
      ],
    },
    whenDown: {
      checks: [
        'Spot warning signals: falling branded search, rising discount reliance, weaker word of mouth.',
        'Audit negative reviews, ad over-saturation, product drift, or support missteps.',
        'Check if heavy short-term promo blasts eroded perceived quality and trust.',
      ],
      actions: [
        'Stop relentless discounting and fix service or quality gaps hurting advocacy.',
        'Rebuild distinctiveness with memorable creative craft and honest proof stories.',
        'Track direct demand and sentiment trends alongside short-term ad metrics.',
      ],
    },
  },
  'lead-magnet': {
    whenUp: {
      checks: [
        'When opt-in volume climbs, verify downstream qualified-lead and customer conversion.',
        'Check deliverability, spam signups, and whether freebie seekers actually fit ICP.',
        'Confirm follow-up sequences bridge cleanly from the free tool into the core offer.',
      ],
      actions: [
        'Scale top-performing assets paired with automated education moving leads to buy.',
        'Keep assets crisp, instantly usable, and tightly tied to the paid product problem.',
        'Segment subscribers by resource topic to personalize later sales outreach.',
      ],
    },
    whenDown: {
      checks: [
        'When downloads or conversions dip, check landing page friction and promise specificity.',
        'Audit whether the format feels dated, bloated, or too generic to trade contact info.',
        'Verify form delivery emails and thank-you links are working cleanly on mobile.',
      ],
      actions: [
        'Replace broad generic ebooks with interactive tools, templates, or fast checklists.',
        'Sharpen the headline around one immediate tangible win delivered within minutes.',
        'Test showing a real preview snippet of the resource right beside the opt-in form.',
      ],
    },
  },
  'tripwire-offer': {
    whenUp: {
      checks: [
        'When entry-offer buyers surge, track upsell take rate and repeat core purchases.',
        'Check fulfillment, support load, and ad spend payback on the low-ticket item.',
        'Rule out attracting chronic bargain-hunters who never graduate to flagship offers.',
      ],
      actions: [
        'Build a seamless, genuinely relevant upsell and onboarding bridge to core products.',
        'Deliver remarkable quick wins inside the entry product to earn immediate trust.',
        'Evaluate tripwire funnels on net customer profit over time, not front-end break-even alone.',
      ],
    },
    whenDown: {
      checks: [
        'When entry sales slow, audit value perception, ad hook fatigue, or checkout friction.',
        'Check whether price or complexity makes it feel like a big commitment, not a low-risk win.',
        'Verify cold audiences immediately see why the starter offer matters right now.',
      ],
      actions: [
        'Repackage a smaller, faster-to-consume piece of your flagship solution with crisp proof.',
        'Remove unnecessary checkout hurdles and clarify instant access or delivery speed.',
        'Re-test positioning against free alternatives so paid entry feels clearly superior.',
      ],
    },
  },
  'positioning-statement': {
    whenUp: {
      checks: [
        'When sharpening or locking internal positioning, check team alignment across sales and ads.',
        'Verify the statement names a specific audience, problem, category, and provable edge.',
        'Confirm external copy translates it into natural buyer language, not internal jargon.',
      ],
      actions: [
        'Use it as a creative brief filter to reject off-brand ideas and muddled features.',
        'Audit live campaigns and sales decks quarterly against the core target promise.',
        'Keep one living version accessible so new hires and agencies stay coherent.',
      ],
    },
    whenDown: {
      checks: [
        'When messaging drifts or teams interpret the brand differently, check conflicting promises.',
        'Spot vague statements trying to cover every buyer segment and benefit simultaneously.',
        'Check lost-deal feedback for confusion over what category or problem you solve.',
      ],
      actions: [
        'Run a short alignment reset with product, sales, and marketing leadership.',
        'Cut bloated qualifier clauses until one sharp target, alternative, and payoff remain.',
        'Validate revised external messaging through rapid customer interviews or ad splits.',
      ],
    },
  },
  'product-market-fit': {
    whenUp: {
      checks: [
        'Verify organic referrals, flattening retention curves, and willing full-price renewals.',
        'Confirm demand repeats across broader buyers beyond founder network or early favors.',
        'Check operations, onboarding, and support capacity before accelerating spend.',
      ],
      actions: [
        'Shift focus from heavy experimentation toward repeatable scalable acquisition channels.',
        'Double down on exact use cases and ICP pockets exhibiting strongest pull.',
        'Protect core product reliability so rapid growth never breaks hard-won satisfaction.',
      ],
    },
    whenDown: {
      checks: [
        'Watch flat activation, weak repeat usage, high discounting, and sluggish word of mouth.',
        'Distinguish true product gap from poor messaging, wrong audience, or buggy onboarding.',
        'Check competitor leaps or shifting buyer needs eroding earlier fit signals.',
      ],
      actions: [
        'Pause aggressive paid scaling; spending hard into weak fit only burns cash faster.',
        'Talk closely with active users and churned trials to locate the missing must-have value.',
        'Narrow focus and iterate core product utility until retention stabilizes strongly.',
      ],
    },
  },

  // ─── Tracking & SEO (13) ────────────────────────────────────────────────────
  'tracking-pixel': {
    whenUp: {
      checks: [
        'When adding events or expanding pixel coverage, check for double-firing duplicates.',
        'Verify event names, currencies, and order values match real backend transactions.',
        'Audit page speed impact and consent compliance across regulated regions.',
      ],
      actions: [
        'Map clean deduplication keys whenever browser pixels run alongside server events.',
        'Test every critical event live using platform diagnostics after any site deployment.',
        'Remove redundant legacy tags bloating load times or polluting optimization.',
      ],
    },
    whenDown: {
      checks: [
        'When pixel event volume drops suddenly, check recent deploys, checkout edits, or blockers.',
        'Verify privacy banners, ad blockers, or broken tag containers did not cut firing.',
        'Inspect whether ad algorithms entered erratic delivery from starved conversion signals.',
      ],
      actions: [
        'Fix broken triggers immediately and monitor diagnostics until volume restores.',
        'Pair browser tracking with server-side events to recover browser-blocked signals.',
        'Avoid making drastic campaign resets until tracking accuracy is confirmed clean.',
      ],
    },
  },
  capi: {
    whenUp: {
      checks: [
        'Verify event match quality, deduplication IDs, and timestamp freshness in diagnostics.',
        'Confirm server events do not double-count alongside browser pixel purchases.',
        'Check hashed customer parameters comply cleanly with privacy and consent rules.',
      ],
      actions: [
        'Send deeper verified signals like qualified leads or net profit values server-side.',
        'Monitor event parity against actual store or CRM order counts routinely.',
        'Maintain server logs and alert hooks to catch silent API credential drops early.',
      ],
    },
    whenDown: {
      checks: [
        'When server match rate or event count drops, inspect tokens, webhooks, and error logs.',
        'Check checkout or CRM field changes removing email, phone, or click ID payloads.',
        'Verify consent logic and payload hashing match current platform specifications.',
      ],
      actions: [
        'Repair dropped parameters like click IDs and hashed contact fields to lift match quality.',
        'Restore broken API connections and confirm clean deduplication with browser pixels.',
        'Backfill or pause major bid shifts until platform conversion signals stabilize.',
      ],
    },
  },
  'utm-parameters': {
    whenUp: {
      checks: [
        'When adding more UTM detail, verify naming stays consistent in lowercase conventions.',
        'Confirm dynamic tokens like campaign or ad IDs actually resolve rather than literal braces.',
        'Ensure UTMs never land on internal site links, which breaks session attribution.',
      ],
      actions: [
        'Standardize a shared naming sheet covering source, medium, campaign, and content.',
        'Enforce link QA checklists before launching paid social, email, or creator posts.',
        'Map clean UTMs into CRM lead records to trace revenue beyond first-click analytics.',
      ],
    },
    whenDown: {
      checks: [
        'When tagged traffic shrinks and direct/unassigned rises, audit untagged links and redirects.',
        'Check URL shorteners, app deep links, or cross-domain jumps stripping query strings.',
        'Verify email, influencer, and WhatsApp links include consistent source and medium tags.',
      ],
      actions: [
        'Audit server redirects to preserve query strings cleanly through landing hops.',
        'Re-tag missing active ad URLs and creator bio links without overwriting active history.',
        'Keep tracking templates locked at the platform account level for safer defaults.',
      ],
    },
  },
  'attribution-window': {
    whenUp: {
      checks: [
        'When lengthening the window, watch reported ROAS rise purely from wider credit capture.',
        'Check whether view-through or older buyers are getting credited for organic returns.',
        'Compare platform totals against true blended revenue to avoid double-counting channels.',
      ],
      actions: [
        'Align windows realistically with actual observed purchase delay and buying cycles.',
        'Separate click-through from view-through reporting before comparing channel returns.',
        'Keep historical benchmarks noted whenever switching window settings.',
      ],
    },
    whenDown: {
      checks: [
        'When shortening the window, expect reported conversions to drop without real sales falling.',
        'Check whether high-consideration products get unfairly penalized for longer research.',
        'Verify ad delivery optimization still gets enough conversion volume to learn smoothly.',
      ],
      actions: [
        'Use shorter click windows carefully when filtering out passive view-through noise.',
        'Track blended MER and cohort payback alongside tight platform windows.',
        'Avoid cutting profitable cold campaigns purely due to shorter-window lag.',
      ],
    },
  },
  'first-click-vs-last-click': {
    whenUp: {
      checks: [
        'When leaning toward first-click credit, check if BOFU capture ads look falsely weak.',
        'Verify upper-funnel touches truly assist revenue rather than driving idle curiosity.',
        'Audit cookie gaps that break long cross-device first-touch histories.',
      ],
      actions: [
        'Use first-click insights to protect discovery channels feeding fresh buyers.',
        'Pair first-click reports with blended revenue and incrementality checks.',
        'Avoid shifting all budget solely to opening touches without closing support.',
      ],
    },
    whenDown: {
      checks: [
        'When leaning toward last-click credit, watch brand search and email over-claim wins.',
        'Check whether cold prospecting looks unprofitable simply because it never gets final clicks.',
        'Inspect multi-touch customer journeys before cutting discovery channels blindly.',
      ],
      actions: [
        'Separate branded from non-branded search when judging last-click efficiency.',
        'Compare last-click reads with post-purchase surveys and holdout testing.',
        'Balance budget across discovery and closing instead of funding only the final tap.',
      ],
    },
  },
  'view-through-conversion': {
    whenUp: {
      checks: [
        'Check whether retargeting or heavy frequency is stamping credit on organic buyers.',
        'Compare view-through surges against actual total store revenue and blended MER.',
        'Inspect placement mix; display and high-impression feeds inflate passive views fast.',
      ],
      actions: [
        'Report view-through conversions separately from click-through wins in decks.',
        'Validate suspected awareness lift with geo-holdout or post-purchase survey checks.',
        'Never scale aggressive retargeting spend solely off inflated view-through ROAS.',
      ],
    },
    whenDown: {
      checks: [
        'Confirm falling view-through counts reflect lower impression reach or cleaner attribution.',
        'Check whether total revenue dipped or simply shifted credit back toward click paths.',
        'Verify shortened view windows or privacy changes altered platform reporting.',
      ],
      actions: [
        'Keep optimizing primary bidding around verified click-based or incremental outcomes.',
        'Evaluate upper-funnel impact through branded search, surveys, and blended MER.',
        'Revisit attribution documentation whenever reported view-through share shifts abruptly.',
      ],
    },
  },
  incrementality: {
    whenUp: {
      checks: [
        'Check holdout design cleanliness, sample size, and contamination between test regions.',
        'Verify lift held across true profit dollars, not just pulled-forward short-term orders.',
        'Confirm no overlapping promos or stockouts distorted control versus test areas.',
      ],
      actions: [
        'Shift budget confidently toward channels and tactics proving strong incremental lift.',
        'Calibrate platform attribution multipliers using measured incrementality factors.',
        'Re-test periodically as spend scale, seasonality, and saturation shift.',
      ],
    },
    whenDown: {
      checks: [
        'Audit high-frequency retargeting, brand search, and overlapping channel credit first.',
        'Check if ads are mostly reaching existing buyers who would convert organically anyway.',
        'Verify test duration covered full buying lag before declaring low lift.',
      ],
      actions: [
        'Trim non-incremental spend pockets and redirect dollars into net-new prospecting.',
        'Broaden targeting or exclude recent buyers when ads cannibalize organic demand.',
        'Combine holdouts with MER tracking and post-purchase surveys for cleaner conviction.',
      ],
    },
  },
  seo: {
    whenUp: {
      checks: [
        'Separate commercial non-brand traffic gains from branded queries or informational spikes.',
        'Confirm rising organic visits actually convert into leads, signups, or revenue.',
        'Check crawl health, index bloat, and Core Web Vitals stay solid as pages scale.',
      ],
      actions: [
        'Build internal links from rising traffic hubs directly toward money pages.',
        'Refresh winning pages periodically to defend rankings against newer competitors.',
        'Expand proven topic clusters into adjacent high-intent buyer questions.',
      ],
    },
    whenDown: {
      checks: [
        'Check Search Console for manual actions, crawl errors, robots blocks, or bad redirects.',
        'Overlay drop dates against Google updates, site migrations, or template edits.',
        'Inspect top lost queries to see if SERP layouts or stronger rivals pushed clicks down.',
      ],
      actions: [
        'Fix indexing, canonical, broken redirect, and speed bugs immediately before rewriting.',
        'Update thin or outdated content to answer current search intent better than rivals.',
        'Rebuild internal link equity and prune duplicate junk diluting crawl quality.',
      ],
    },
  },
  serp: {
    whenUp: {
      checks: [
        'When SERP features expand (snippets, AI summaries, shopping, ads), check organic push-down.',
        'Verify whether impressions rose while clicks dropped due to zero-click answers.',
        'Inspect which content formats—tables, videos, FAQs, product cards—win visibility.',
      ],
      actions: [
        'Adapt page formatting and structured schema to match active SERP feature types.',
        'Target deeper comparison, commercial, or brand-led queries less absorbed by answers.',
        'Pair organic listings with paid shopping or search presence on crowded result pages.',
      ],
    },
    whenDown: {
      checks: [
        'When SERPs simplify to fewer rich widgets, watch classic blue-link CTR shifts.',
        'Check whether competitors lost or shifted ad spend changing page layout balance.',
        'Review mobile versus desktop SERP appearance separately for exact visibility clues.',
      ],
      actions: [
        'Sharpen meta titles and descriptions to claim maximum click share cleanly.',
        'Keep tracking live SERP screenshots rather than relying purely on average rank numbers.',
        'Re-evaluate keyword priority if commercial intent shifts into simpler results.',
      ],
    },
  },
  'search-intent': {
    whenUp: {
      checks: [
        'When moving toward transactional/commercial intent, verify product and pricing clarity.',
        'Check whether landing pages match ready-to-buy comparisons instead of fluff intros.',
        'Monitor rising CPC competition typical on high-intent purchase queries.',
      ],
      actions: [
        'Match commercial queries with comparison pages, clear offers, proof, and fast CTAs.',
        'Add crisp specs, FAQs, and shipping details that resolve final buying doubts.',
        'Protect conversion speed and strong trust signals on transactional landing pages.',
      ],
    },
    whenDown: {
      checks: [
        'When shifting toward informational queries, expect lower direct conversion and longer lag.',
        'Check whether traffic leaves satisfied without ever discovering your product solution.',
        'Audit live ranking pages to confirm searchers expect guides, not sales landers.',
      ],
      actions: [
        'Teach clearly first, then place helpful contextual links or lead magnets naturally.',
        'Build internal pathways steering curious readers toward relevant commercial pages.',
        'Measure informational content on assisted conversions, email capture, and brand lift.',
      ],
    },
  },
  'organic-ctr': {
    whenUp: {
      checks: [
        'Confirm higher CTR brings qualified visitors with healthy engagement and conversion.',
        'Check whether rich results, FAQs, or cleaner titles lifted share vs. rank jumps.',
        'Rule out branded query skew lifting blended site-wide CTR averages.',
      ],
      actions: [
        'Reuse winning title framing and value promises across sibling lower-CTR pages.',
        'Keep meta tags tightly aligned with page content so bounce rates stay healthy.',
        'Protect ranking positions with timely updates as click signals reinforce strength.',
      ],
    },
    whenDown: {
      checks: [
        'Inspect live SERP for new ad blocks, AI boxes, or shopping rows pushing links down.',
        'Check if Google rewrote your title tag or if competitor snippets look sharper.',
        'Segment by query and position; rankings slipping down naturally lowers CTR.',
      ],
      actions: [
        'Rewrite titles and meta descriptions with sharper specificity and intent match.',
        'Add valid structured data where eligible to stand out visually in results.',
        'Focus edits first on high-impression pages sitting on page one with weak click share.',
      ],
    },
  },
  backlinks: {
    whenUp: {
      checks: [
        'Audit new referring domains for genuine topical relevance and editorial quality.',
        'Watch for spam blasts, unnatural anchor-text spikes, or paid link networks.',
        'Check whether fresh links point to helpful resources or strategic money pages.',
      ],
      actions: [
        'Replicate digital PR, original data, or useful tools that earned real citations.',
        'Pass internal links from newly linked assets toward core converting pages.',
        'Monitor Search Console security warnings rather than over-disavowing normal noise.',
      ],
    },
    whenDown: {
      checks: [
        'Check Search Console and link trackers for lost high-value citations or 404 targets.',
        'Inspect recent URL changes, deletions, or broken redirects dropping link equity.',
        'Review whether competitors earned fresh press mentions widening the authority gap.',
      ],
      actions: [
        'Redirect dead linked URLs to the closest live replacement with clean 301 rules.',
        'Reach out politely to reclaim broken brand mentions or updated resource links.',
        'Publish link-worthy original research, calculators, or benchmarks consistently.',
      ],
    },
  },
  'domain-authority': {
    whenUp: {
      checks: [
        'Validate third-party score rises alongside real organic clicks and non-brand rankings.',
        'Confirm gains come from credible editorial links, not spammy low-quality spikes.',
        'Compare growth relative to direct SERP competitors instead of chasing a raw number.',
      ],
      actions: [
        'Use stronger site trust to tackle tougher high-intent commercial keywords carefully.',
        'Keep publishing original, helpful assets that compound earned editorial references.',
        'Report actual organic traffic and pipeline alongside DA as a directional proxy.',
      ],
    },
    whenDown: {
      checks: [
        'Check whether Moz recalibrated scores globally or competitors grew links faster.',
        'Verify real Search Console traffic, indexing, and lost quality backlinks first.',
        'Audit broken redirects, deleted link magnets, or site migrations hurting equity.',
      ],
      actions: [
        'Ignore minor third-party score swings when real organic rankings stay healthy.',
        'Fix lost redirecting URLs and double down on real editorial digital PR.',
        'Measure SEO health through conversions, clicks, and rankings—never DA alone.',
      ],
    },
  },
};
