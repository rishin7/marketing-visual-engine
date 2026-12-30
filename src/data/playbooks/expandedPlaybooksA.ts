import type { MetricPlaybook } from '../../types';

export const EXPANDED_PLAYBOOKS_A: Record<string, MetricPlaybook> = {
  // ── Track 7: Brand & Positioning (21 terms) ──────────────────────────
  'brand-awareness': {
    whenUp: {
      checks: [
        'Confirm lift comes from incremental category buyers, not just repeat exposure to existing fans.',
        'Check whether branded search volume and direct traffic rise alongside survey awareness.',
        'Verify awareness gains hold across both aided and unaided prompts, not only prompted cues.',
      ],
      actions: [
        'Pair reach spend with landing pages, search presence, and retail availability to capture demand.',
        'Maintain steady, broad reach with consistent distinctive cues to keep new buyers entering the funnel.',
        'Shift a slice of budget toward consideration assets so newly aware buyers understand why to choose you.',
      ],
    },
    whenDown: {
      checks: [
        'Audit recent reach cuts, channel shifts, or heavy skew toward bottom-funnel retargeting.',
        'Compare your survey trend against competitor media surges and seasonal category noise.',
        'Check if creative rotation diluted brand cues or moved them past the opening seconds.',
      ],
      actions: [
        'Restore consistent top-of-funnel reach across broad category buyers instead of only hot audiences.',
        'Move brand name, logo, and distinctive cues earlier into video, social, and display creative.',
        'Run a controlled brand lift test to isolate which formats and channels rebuild awareness fastest.',
      ],
    },
  },
  'aided-vs-unaided-awareness': {
    whenUp: {
      checks: [
        'Compare whether unaided recall rises with aided recognition, or if only aided is climbing.',
        'Review survey question order and sample quotas to ensure unprompted prompts come before brand lists.',
        'Check if recent PR, product launches, or competitor news briefly spiked top-of-mind recall.',
      ],
      actions: [
        'Bridge the aided-to-unaided gap by linking your brand repeatedly to high-frequency buying triggers.',
        'Retire vague taglines in favor of clear category cues that strengthen spontaneous memory retrieval.',
        'Track both metrics on the same wave cadence to measure how recognition converts into true recall.',
      ],
    },
    whenDown: {
      checks: [
        'Spot whether unaided fell faster than aided—a sign of slipping freshness rather than forgotten identity.',
        'Audit distribution drops, paused brand flighting, or narrower audience targeting during the period.',
        'Verify survey panel mix, region, and screening rules match prior waves before blaming campaigns.',
      ],
      actions: [
        'Increase reach frequency among light category buyers to refresh memory links in real buying contexts.',
        'Reinforce one unmistakable category association across every ad, headline, and packaging surface.',
        'Run qualitative recall interviews to uncover which rival brands displaced you in unprompted lists.',
      ],
    },
  },
  'brand-recall': {
    whenUp: {
      checks: [
        'Verify recall lifts appear in non-customer segments, not just active buyers surveyed post-purchase.',
        'Check branded search demand and direct site visits to corroborate unprompted survey strength.',
        'Identify which creative, sponsorship, or PR burst coincided with the recall jump.',
      ],
      actions: [
        'Keep the winning story, sonic cue, or visual hook alive consistently instead of resetting creative early.',
        'Tie strong recall to clear conversion paths across search, retail shelves, and product pages.',
        'Expand into adjacent category entry points where buyers still name competitors first.',
      ],
    },
    whenDown: {
      checks: [
        'Check if brand-building spend went dark or narrowed exclusively to short-term performance ads.',
        'Inspect whether new creative changed logos, colors, or messaging enough to break memory continuity.',
        'Review competitor share of voice to see if rivals flooded your core category triggers.',
      ],
      actions: [
        'Rebuild consistent always-on visibility anchored around repeatable visual and verbal memory cues.',
        'Prioritize high-attention formats where buyers associate your brand with a specific problem or need.',
        'Standardize brand-name prominence and verbal repetition in audio, video, and headline openings.',
      ],
    },
  },
  'brand-recognition': {
    whenUp: {
      checks: [
        'Test whether recognition tracks to your brand specifically or gets misattributed to a bigger rival.',
        'Confirm packaging, ad thumbnails, and social assets remain legible on small mobile screens.',
        'Check if recognition spans new geographic or demographic cohorts beyond your core base.',
      ],
      actions: [
        'Lock in high-fame, high-uniqueness assets across ads, packaging, web headers, and unboxing moments.',
        'Use proven recognition cues to speed up thumb-stopping in feeds and shelf discovery in retail.',
        'Pair visual familiarity with explicit category context so buyers know what you actually sell.',
      ],
    },
    whenDown: {
      checks: [
        'Audit recent logo refreshes, packaging redesigns, or visual template overhauls for broken continuity.',
        'Review creative across teams and agencies to spot drifting colors, fonts, or inconsistent framing.',
        'Check if category competitors adopted lookalike colors, layouts, or naming styles.',
      ],
      actions: [
        'Revert or strengthen core visual identifiers rather than discarding familiar equity too quickly.',
        'Enforce shared asset templates across paid, organic, email, and retail touchpoints.',
        'Test unbranded creative cutouts with real buyers to verify which assets still register uniquely.',
      ],
    },
  },
  'share-of-voice-sov': {
    whenUp: {
      checks: [
        'Check whether your SOV rose from increased spend/reach or from competitors cutting budgets.',
        'Verify paid impression share and organic social conversation share agree, rather than one skewing it.',
        'Compare SOV rise against CPM inflation—higher spend does not always mean more human attention.',
      ],
      actions: [
        'Use windows of softer rival spend to lock in mental availability and test broader category reach.',
        'Reinvest efficient reach gains into high-creative-quality ads so extra share translates into recall.',
        'Track downstream branded search and market share lag over subsequent quarters to validate payoff.',
      ],
    },
    whenDown: {
      checks: [
        'Separate true spend cuts from surging competitor budgets or newly entered category challengers.',
        'Check whether rising CPMs or bid caps reduced impressions even at a steady dollar budget.',
        'Audit measurement scope to ensure new channels (CTV, creator, retail media) are not missed.',
      ],
      actions: [
        'Concentrate spend on priority markets or dayparts where you can defend meaningful category presence.',
        'Supplement paid SOV with earned PR, creator partnerships, and organic community conversation.',
        'Re-evaluate creative reach efficiency and channel mix before simply asking for more budget.',
      ],
    },
  },
  'excess-share-of-voice-esov': {
    whenUp: {
      checks: [
        'Confirm ESOV rose because SOV grew—not because Share of Market (SOM) shrank beneath a flat budget.',
        'Check creative effectiveness, pricing, and physical availability; ESOV growth assumes those hold steady.',
        'Verify both SOV and SOM use matching category definitions, geographies, and time windows.',
      ],
      actions: [
        'Sustain positive ESOV steadily rather than pulsing briefly; market-share effects compound over time.',
        'Fix distribution or checkout bottlenecks so newly built mental availability converts to actual share.',
        'Monitor profit margins and payback horizon—positive ESOV signals growth potential, not instant ROI.',
      ],
    },
    whenDown: {
      checks: [
        'Check if SOM outpaced your SOV (a growth squeeze) or if rival ad spend jumped past yours.',
        'Audit whether creative wear-out or lower-reach placements eroded effective SOV per dollar spent.',
        'Inspect category boundary shifts—new substitutes may expand the true denominator of market share.',
      ],
      actions: [
        'Rebalance brand budgets upward relative to current market share if you intend to keep growing share.',
        'Boost creative attention and media efficiency so each unit of spend yields stronger effective SOV.',
        'Narrow geographic or segment focus temporarily to hold positive ESOV where you can actually win.',
      ],
    },
  },
  'mental-availability': {
    whenUp: {
      checks: [
        'Check how many distinct buying situations now link to your brand, not just overall familiarity.',
        'Verify lift holds among infrequent category buyers who drive most incremental growth.',
        'Cross-check against branded search breadth, direct traffic, and organic inbound mentions.',
      ],
      actions: [
        'Defend your strongest Category Entry Points while expanding thoughtfully into underserved occasions.',
        'Keep creative fresh in execution while holding brand codes steady so memory structures deepen.',
        'Coordinate sales, retail, and site merchandising so recalled buyers immediately spot and choose you.',
      ],
    },
    whenDown: {
      checks: [
        'Audit whether category entry points disappeared from creative in favor of generic feature slogans.',
        'Check for extended pauses in broad reach or over-concentration inside existing customer retargeting.',
        'Review buyer-research waves to pinpoint which occasions shifted toward emerging competitors.',
      ],
      actions: [
        'Rebuild ad concepts around concrete real-world triggers that prompt buyers to shop the category.',
        'Refresh media reach across light buyers using distinctive brand cues tied cleanly to need states.',
        'Map lost memory links against your product lineup to confirm messaging still matches current habits.',
      ],
    },
  },
  'physical-availability': {
    whenUp: {
      checks: [
        'Confirm new doors, SKUs, or digital listings actually stay in stock with healthy sell-through.',
        'Verify pricing, shipping windows, and checkout UX remain consistent across newly added channels.',
        'Check whether broader availability is cannibalizing high-margin direct channels or adding net buyers.',
      ],
      actions: [
        'Align brand and performance ads to point buyers toward the easiest, highest-converting channel.',
        'Optimize retail shelf placement, marketplace search listings, and local inventory visibility.',
        'Tighten fulfillment and stock forecasting so promoted demand never hits out-of-stock dead ends.',
      ],
    },
    whenDown: {
      checks: [
        'Audit stockouts, delisted SKUs, broken checkout flows, or missing payment/delivery options.',
        'Check marketplace buy-box loss, deindexed product pages, or falling local search visibility.',
        'Verify distribution cuts did not drop stores or regions where brand ads are still running.',
      ],
      actions: [
        'Fix stock, checkout, and listing blockers immediately before spending more to drive top-funnel demand.',
        'Pause or geo-suppress paid ads pointing to unavailable products or unsupported delivery areas.',
        'Broaden buying options—simplified checkout, trusted retailers, or clear "where to buy" routing.',
      ],
    },
  },
  'category-entry-points-ceps': {
    whenUp: {
      checks: [
        'Confirm expanded CEP coverage reflects real buyer triggers from research, not internal jargon.',
        'Check whether each targeted CEP builds distinct recall rather than muddying the core promise.',
        'Verify creative executes each occasion naturally without cramming too many use cases into one ad.',
      ],
      actions: [
        'Dedicate separate creative hooks and landing pages to top-volume, high-margin entry situations.',
        'Measure brand linkage per CEP in tracking surveys to double down on the stickiest occasions.',
        'Sequence product merchandising and SEO pages around the exact language buyers use in each trigger.',
      ],
    },
    whenDown: {
      checks: [
        'Review whether campaigns collapsed back onto a single niche use case or generic promo messaging.',
        'Check search queries, support logs, and sales calls for emerging buying triggers you stopped addressing.',
        'Audit seasonality or lifestyle shifts that made older entry points less relevant to buyers.',
      ],
      actions: [
        'Refresh customer interviews and reviews to surface the everyday moments that spark category shopping.',
        'Broaden creative testing across underserved who/when/where/why triggers to grow mental reach.',
        'Update copy on ad hooks, product pages, and emails to mirror real buyer situations explicitly.',
      ],
    },
  },
  'distinctive-brand-assets': {
    whenUp: {
      checks: [
        'Verify assets score high on both fame (recognized) and uniqueness (tied only to you, not rivals).',
        'Check whether sonic, color, shape, and character cues work consistently across video, audio, and print.',
        'Ensure teams are not mistaking a logo lockup for the only asset doing recognition work.',
      ],
      actions: [
        'Protect and codify high-scoring assets in templates so campaigns stay recognizable even with sound off.',
        'Deploy distinctive assets early in short-form ads, email headers, thumbnails, and retail displays.',
        'Test unbranded mockups periodically to guard against copycats eroding asset uniqueness.',
      ],
    },
    whenDown: {
      checks: [
        'Spot if frequent visual resets, trend-chasing filters, or rogue sub-brands fractured asset consistency.',
        'Check whether competitors copied your color palette, typography, mascot style, or tagline structure.',
        'Audit creator and agency outputs for missing brand codes or watered-down execution.',
      ],
      actions: [
        'Consolidate around fewer, sharper assets and commit to using them across every channel.',
        'Replace generic stock aesthetics with visual/audio cues competitors cannot easily mimic.',
        'Brief internal designers, agencies, and creators with clear do/don’t examples of asset usage.',
      ],
    },
  },
  'brand-architecture': {
    whenUp: {
      checks: [
        'As structure grows more complex (new sub-brands/lines), check whether buyers can still navigate options.',
        'Verify naming conventions clearly signal how each tier, bundle, or product relates to the master brand.',
        'Audit whether separate sub-brand budgets are fragmenting reach and duplicating media spend.',
      ],
      actions: [
        'Document strict naming and endorsement rules deciding when products share the master brand vs. stand alone.',
        'Cross-link product pages and emails to clarify hierarchy and steer buyers cleanly between lines.',
        'Consolidate overlapping sub-brands when audience, positioning, and margin profiles converge.',
      ],
    },
    whenDown: {
      checks: [
        'When loosening oversight or flattening into one brand, check if niche products lose credibility.',
        'Watch for reputation spillover where one underperforming product drags down master-brand trust.',
        'Audit sales decks, app navigation, and site menus for conflicting legacy names confusing customers.',
      ],
      actions: [
        'Re-establish explicit portfolio boundaries—Branded House, House of Brands, or endorsed hybrid.',
        'Align packaging, domains, and CRM branding immediately after acquisitions or product sunsettings.',
        'Run buyer comprehension tests to ensure customers grasp the portfolio without internal explanations.',
      ],
    },
  },
  'brand-lift-study': {
    whenUp: {
      checks: [
        'Verify exposed vs. unexposed lift reached statistical significance with adequate cell sample sizes.',
        'Check for control-group contamination, heavy overlap, or biased platform survey delivery.',
        'Confirm lift aligns with real behavioral signals like branded search, direct visits, or sales tests.',
      ],
      actions: [
        'Deconstruct winning creatives, placements, and frequencies to scale what drove true incremental lift.',
        'Pair survey lift results with downstream revenue or MMM reads before reallocating large budgets.',
        'Archive benchmarked creative learnings so future brand flights start from a proven baseline.',
      ],
    },
    whenDown: {
      checks: [
        'Check if low reach, under-powered sample sizes, or short flight durations masked real movement.',
        'Audit survey question wording and timing—asking about awareness too late or with weak prompts skews reads.',
        'Inspect creative branding prominence, targeting fit, and frequency capping across exposed cells.',
      ],
      actions: [
        'Redesign the next flight with cleaner holdouts, sharper creative branding, and sufficient exposure.',
        'Cut placements or formats showing zero incremental lift once sample and delivery issues are ruled out.',
        'Test distinct creative territories against each other in-study rather than averaging weak and strong ads.',
      ],
    },
  },
  'brand-guidelines-tone-of-voice': {
    whenUp: {
      checks: [
        'As enforcement tightens, check whether brand voice feels rigid, robotic, or mismatched to social channels.',
        'Verify fast-moving teams (support, social, creators) can actually follow rules without bottlenecks.',
        'Audit whether strict visual polish is hurting native authenticity in short-form feeds or UGC.',
      ],
      actions: [
        'Build flexible "core invariants vs. channel flex" rules so voice stays coherent yet platform-native.',
        'Replace dense PDFs with living examples, copy rewrites, and ready-to-use Figma/email templates.',
        'Review guidelines on a regular cadence with frontline writers and designers to keep them practical.',
      ],
    },
    whenDown: {
      checks: [
        'Watch for drifting logos, clashing tones, and conflicting product claims across regions or teams.',
        'Check whether rapid hiring, new agencies, or unreviewed AI copy sped up off-brand publishing.',
        'Audit customer touchpoints end-to-end—ads, onboarding, invoices, and support replies—for jarring breaks.',
      ],
      actions: [
        'Run a cross-channel brand audit and fix the highest-traffic inconsistencies first.',
        'Embed lightweight approval checks or shared prompt/voice libraries into content and ad workflows.',
        'Host brief calibration workshops showing real on-brand vs. off-brand examples side by side.',
      ],
    },
  },
  'brand-affinity': {
    whenUp: {
      checks: [
        'Confirm warmth and preference translate into real behavior—repeat rates, referrals, or price tolerance.',
        'Check whether affinity is growing broadly or concentrated only among a tiny vocal community.',
        'Review sentiment sources to ensure positive buzz isn’t skewed by temporary discounts or giveaways.',
      ],
      actions: [
        'Channel strong affinity into referral programs, reviews, UGC, and early-access community launches.',
        'Protect the service quality, policies, and tone that earned trust as you scale volume.',
        'Feature authentic customer stories in acquisition creative to transfer warmth to cold prospects.',
      ],
    },
    whenDown: {
      checks: [
        'Mine reviews, support tickets, and social comments for product defects, delivery pain, or policy friction.',
        'Check whether aggressive discounting, intrusive ads, or tone-deaf messaging eroded emotional trust.',
        'Verify if competitor innovation or better customer experience shifted buyer preference.',
      ],
      actions: [
        'Fix the underlying customer-experience grievance before running feel-good brand campaigns.',
        'Respond transparently to public criticism and follow through visibly on policy or quality fixes.',
        'Dial back spammy cadence and shift messaging toward helpful, trustworthy proof over hype.',
      ],
    },
  },
  'brand-extension': {
    whenUp: {
      checks: [
        'As you expand into more categories, check whether each extension fits what buyers trust you for.',
        'Verify new lines attract incremental spend rather than cannibalizing core high-margin products.',
        'Inspect early reviews and return rates—a weak extension can stain master-brand equity.',
      ],
      actions: [
        'Anchor launch messaging on the shared brand strength that makes entering the new category credible.',
        'Gate further expansion behind repeat-purchase proof and healthy NPS on the latest extension.',
        'Ensure operational readiness, support training, and quality control match your flagship standard.',
      ],
    },
    whenDown: {
      checks: [
        'When pulling back or stalling extensions, check if overreach caused confused positioning.',
        'Audit whether low distribution, weak R&D differentiation, or mismatched pricing doomed adoption.',
        'Confirm sunsetting a line won’t strand loyal customers without migration paths or replacement parts.',
      ],
      actions: [
        'Refocus resources on core categories and adjacent extensions where brand equity genuinely transfers.',
        'Communicate product retirements clearly with fair alternatives to preserve master-brand goodwill.',
        'Evaluate sub-brand or standalone naming if a future venture sits too far from core expectations.',
      ],
    },
  },
  'rebranding': {
    whenUp: {
      checks: [
        'As rebrand intensity rises (full identity/name change), verify strategy drives it—not internal boredom.',
        'Check SEO redirect plans, trademark filings, social handles, and customer lookup continuity.',
        'Audit how much existing visual recognition and legacy trust you risk resetting overnight.',
      ],
      actions: [
        'Sequence rollout with clear pre-launch teasers, transition banners, and FAQ messaging for loyal buyers.',
        'Preserve at least one bridge cue—name heritage, color anchor, or signature promise—during transition.',
        'Track branded search, direct traffic, support tickets, and conversion closely across launch weeks.',
      ],
    },
    whenDown: {
      checks: [
        'If scaling back to a light refresh, check whether deep reputation or positioning flaws remain unsolved.',
        'Review whether outdated packaging or messaging still blocks entry into target buyer segments.',
        'Audit mixed old/new assets lingering across retail, partners, or paid ads that confuse shoppers.',
      ],
      actions: [
        'Complete a disciplined cleanup of stale assets everywhere so even a light refresh looks intentional.',
        'Pair incremental visual updates with sharper messaging if perception—not aesthetics—is the real drag.',
        'Schedule clear completion milestones for packaging, web, and partner directories to prevent half-states.',
      ],
    },
  },
  'brand-purpose': {
    whenUp: {
      checks: [
        'As purpose claims get louder, verify product quality, supply chain, and policies actually back them up.',
        'Test whether target buyers genuinely value the mission or see it as distracting virtue signaling.',
        'Check for internal skepticism or greenwashing/purpose-washing risk from journalists and regulators.',
      ],
      actions: [
        'Substantiate every purpose claim with auditable actions, metrics, and third-party verification.',
        'Keep core buyer benefits, value, and category relevance front and center alongside mission stories.',
        'Align leadership incentives and customer policies to reflect the stated purpose in tough moments.',
      ],
    },
    whenDown: {
      checks: [
        'When muting purpose messaging, check whether customers feel a loss of authenticity or cultural connection.',
        'Audit employee morale and recruiting feedback to see if internal alignment weakened.',
        'Verify whether competitors claimed the meaningful cause territory you quietly stepped away from.',
      ],
      actions: [
        'Anchor brand communication in concrete, provable customer impact rather than sweeping slogans.',
        'Keep purpose operational—guiding product, sourcing, and hiring—even when dialing back ad claims.',
        'Listen to core advocates before dropping commitments that previously drove loyalty or advocacy.',
      ],
    },
  },
  'brand-promise': {
    whenUp: {
      checks: [
        'As you raise promise boldness (faster, easier, guaranteed), confirm operations can deliver every time.',
        'Check refund, SLA, and complaint logs to ensure the bolder promise is not outrunning fulfillment.',
        'Verify the sharpened promise differentiates you clearly from rivals instead of repeating table stakes.',
      ],
      actions: [
        'Stress-test operational capacity, support workflows, and exception handling before broadcasting claims.',
        'Back the promise with concrete proof points, guarantees, or transparent performance tracking.',
        'Train customer-facing teams so every interaction reinforces the exact expectation set by ads.',
      ],
    },
    whenDown: {
      checks: [
        'Audit gaps between marketing claims and post-purchase reality driving churn or negative reviews.',
        'Check if hedging, vague copy, or constant qualifiers softened what buyers expect from you.',
        'Inspect whether new product tiers or partners diluted a once-clear reliability standard.',
      ],
      actions: [
        'Tighten delivery consistency first, then restate one crisp, believable promise buyers can remember.',
        'Eliminate conflicting promises across sales scripts, landing pages, and lifecycle emails.',
        'Track promise-delivery metrics alongside NPS and repeat rate to spot erosion early.',
      ],
    },
  },
  'brand-salience': {
    whenUp: {
      checks: [
        'Confirm your brand is thought of specifically at buying moments—not merely recognized in trivia surveys.',
        'Check whether salience lifted across high-volume category situations and competitive comparisons.',
        'Corroborate with branded search spikes, direct navigation, and organic shortlist mentions.',
      ],
      actions: [
        'Maintain always-on continuity so buying-moment salience does not decay between promo bursts.',
        'Connect salience smoothly to frictionless buying—strong SEO, clear offers, and instant availability.',
        'Test creative formats that link brand cues closely to peak need triggers rather than generic awareness.',
      ],
    },
    whenDown: {
      checks: [
        'Check if seasonal pauses, smaller reach budgets, or heavy promo-only ads weakened category presence.',
        'Inspect whether rivals won key buying moments via retail media, sponsorships, or stronger search share.',
        'Verify if new buyer cohorts entering the category simply have fewer memory links to your brand.',
      ],
      actions: [
        'Restore steady reach among category buyers anchored in the moments when purchase intent sparks.',
        'Audit top funnel-entry channels—search, social discovery, retail aisles—for visibility gaps.',
        'Sharpen distinctive cues so even brief passive impressions refresh buying-moment memory.',
      ],
    },
  },
  'co-branding': {
    whenUp: {
      checks: [
        'As partnership scope expands, check that audiences overlap enough for credibility without total redundancy.',
        'Verify shared legal, attribution, data-sharing, and customer-support ownership are clearly defined.',
        'Audit partner reputation continuously so a scandal or outage doesn’t spill onto your brand.',
      ],
      actions: [
        'Design the joint offer around mutual strengths so both names earn incremental buyers and PR.',
        'Give each partner balanced visual lockups, clear messaging, and dedicated tracking links/codes.',
        'Measure new-to-brand buyers and repeat retention—not just launch-day social buzz.',
      ],
    },
    whenDown: {
      checks: [
        'When winding down co-brands, check whether customers feel confused about support or warranty ownership.',
        'Audit why partnerships stalled: misaligned goals, weak promo execution, or lopsided value exchange.',
        'Verify expired partner logos, links, and landing pages aren’t still running in ads or retail listings.',
      ],
      actions: [
        'Capture post-campaign learnings on audience fit and economics before committing to the next partner.',
        'Transition joint customers cleanly with clear standalone branding and uninterrupted service.',
        'Retire co-branded assets promptly across paid feeds, emails, and partner sites.',
      ],
    },
  },
  'employer-branding': {
    whenUp: {
      checks: [
        'Verify candidate-pipeline lift reflects qualified applicants, not just higher raw application volume.',
        'Check whether internal employee sentiment matches external recruiting claims (avoid culture-gap backlash).',
        'Review offer-acceptance rate, employee referrals, and review-site themes for corroborated strength.',
      ],
      actions: [
        'Equip employees with real day-in-the-life stories and transparent role details to sustain authenticity.',
        'Streamline hiring communication and onboarding so candidate experience honors the employer promise.',
        'Track quality of hire, retention, and recruiting cost alongside social reach on career content.',
      ],
    },
    whenDown: {
      checks: [
        'Audit employer review sites, exit interviews, and social chatter for recurring leadership or burnout themes.',
        'Check whether layoffs, policy reversals, or stalled recruiting communication triggered reputational drag.',
        'Compare careers-page drop-off and interview ghosting rates against prior hiring cycles.',
      ],
      actions: [
        'Address substantive workplace, compensation, or manager-training issues before polishing careers copy.',
        'Respond professionally and non-defensively to candid candidate and former-employee feedback.',
        'Publish honest expectations about roles, growth paths, and culture to rebuild trust with talent.',
      ],
    },
  },

  // ── Track 8: Content, Social & Community (21 terms) ──────────────────
  'engagement-rate': {
    whenUp: {
      checks: [
        'Check denominator first—engagement by reach can spike simply because low reach kept only core fans.',
        'Inspect whether comments and replies show genuine intent/praise rather than controversy or bots.',
        'Separate organic vs. boosted performance to confirm creative—not paid targeting—drove interaction.',
      ],
      actions: [
        'Analyze the hook, format, and topic behind top posts and build repeatable series around them.',
        'Reply promptly in comments to deepen community rapport and sustain algorithmic conversation signals.',
        'Test linking high-engagement topics to clear next steps—saves, profile visits, or relevant offers.',
      ],
    },
    whenDown: {
      checks: [
        'Check if reach expanded broadly into colder audiences (expected dilution) or stayed flat while interactions fell.',
        'Audit post formats, hook clarity, and posting cadence for creative fatigue or overly promotional copy.',
        'Verify whether platform algorithm tweaks favored video, carousels, or native text over your current mix.',
      ],
      actions: [
        'Rewrite opening hooks and visual pacing to deliver an unmistakable payoff inside the first moment.',
        'Trim filler promo posts in favor of specific insights, sharp debates, stories, or usable takeaways.',
        'Compare saves, shares, and watch time alongside likes before killing a quiet-but-valuable format.',
      ],
    },
  },
  'save-rate': {
    whenUp: {
      checks: [
        'Check which formats—checklists, frameworks, templates, or tutorials—earned disproportionate saves.',
        'Verify saves pair with solid reach and profile visits, not just a tiny niche audience bookmarking once.',
        'Check whether saved posts also convert downstream when repurposed into lead magnets or email guides.',
      ],
      actions: [
        'Turn top-saved posts into deeper evergreen hubs, downloadable templates, or carousel series.',
        'Add subtle save prompts where reference value is genuinely dense (steps, formulas, comparisons).',
        'Repurpose high-save concepts into paid top-funnel creative or onboarding education assets.',
      ],
    },
    whenDown: {
      checks: [
        'Audit whether content shifted toward fleeting memes, hot takes, or vague tips with little revisit value.',
        'Check visual scannability—dense walls of text or cramped slides discourage bookmarking for later.',
        'Inspect if key takeaways were hidden in outbound links instead of delivered cleanly in-post.',
      ],
      actions: [
        'Publish more structured, practical reference content: playbooks, side-by-side tables, and step lists.',
        'Design clean summary slides or recap blocks so viewers instantly see why the post merits keeping.',
        'Archive low-reference topics and expand the specific pain points audiences actually revisit.',
      ],
    },
  },
  'share-rate': {
    whenUp: {
      checks: [
        'Inspect comment sentiment and DM context to confirm people share out of endorsement, not outrage.',
        'Check if reach grew beyond existing followers—a strong sign shares opened fresh networks.',
        'Watch for accompanying spikes in Direct traffic or branded search (dark social spillover).',
      ],
      actions: [
        'Double down on original data, relatable truths, and crisp explanations people look smart sharing.',
        'Pin or follow up on high-share posts with deeper resources to capture newly arrived visitors.',
        'Turn share-worthy charts and single-frame takeaways into partner, PR, and newsletter placements.',
      ],
    },
    whenDown: {
      checks: [
        'Check if posts became overly self-centered ("our update") rather than useful or identity-affirming.',
        'Verify whether framing is too narrow, jargon-heavy, or brand-locked for viewers to pass to peers.',
        'Review format friction—long videos without captions or buried payoffs rarely get forwarded.',
      ],
      actions: [
        'Craft punchy, standalone insights, original stats, or relatable scenarios viewers want to send teammates.',
        'Lead with the core takeaway or striking visual so anyone scanning understands its value instantly.',
        'Invite targeted sharing naturally (e.g., "send to the teammate owning this metric") when relevant.',
      ],
    },
  },
  'amplification-rate': {
    whenUp: {
      checks: [
        'Distinguish genuine organic reshares from paid boosts, employee obligations, or giveaway entries.',
        'Check the follower size and relevance of amplifiers—quality reach beats raw reshare counts.',
        'Monitor whether reshares attract net-new followers or just recycle the same small inner circle.',
      ],
      actions: [
        'Thank, quote, and collaborate with organic amplifiers to build lasting advocate relationships.',
        'Create co-branded assets, benchmarks, or shoutouts that give peers natural reasons to repost.',
        'Update profile bios and pinned posts so wave visitors from reshares immediately grasp your value.',
      ],
    },
    whenDown: {
      checks: [
        'Audit whether follower growth added passive or mismatched accounts that lower per-follower amplification.',
        'Check if content drifted toward safe, generic summaries nobody wants attached to their own public feed.',
        'Verify whether platform reshare mechanics changed or fewer posts include clear quotable viewpoints.',
      ],
      actions: [
        'Publish bolder, clearer points of view and original findings worthy of public endorsement.',
        'Spotlight customers, partners, and creators directly—tagged contributors naturally amplify features.',
        'Remove low-value posting habits that train followers to scroll past your brand without engaging.',
      ],
    },
  },
  'organic-reach': {
    whenUp: {
      checks: [
        'Verify reach grew from non-followers discovering your content, not just repeated impressions on fans.',
        'Check whether high-reach posts drove meaningful downstream signals: follows, saves, or site visits.',
        'Identify whether one viral outlier inflated the average while baseline post reach stayed flat.',
      ],
      actions: [
        'Deconstruct top-reach hooks and topics to replicate underlying patterns without copying gimmicks.',
        'Convert fresh eyeballs with tight profile positioning, pinned guides, and relevant next-step CTAs.',
        'Test top organic winners as paid ads or creator-amplified units while attention is still warm.',
      ],
    },
    whenDown: {
      checks: [
        'Check platform account health, spam flags, shadow/policy restrictions, or sudden algorithm shifts.',
        'Audit early-retention signals (watch time, skips, saves, shares) that trigger non-follower distribution.',
        'Check if excessive outbound links, watermarks, or off-topic posts suppressed feed ranking.',
      ],
      actions: [
        'Strengthen opening hooks and native format fit so audiences finish, save, and share the post.',
        'Reduce posting bloat—concentrate effort on fewer, sharper pieces tailored to each platform’s feed.',
        'Diversify into owned channels (email, community, search) so algorithm swings cannot stall distribution.',
      ],
    },
  },
  'impressions-vs-reach-social': {
    whenUp: {
      checks: [
        'When impressions rise faster than reach (higher frequency), check whether repetition signals loyalty or fatigue.',
        'Verify repeat views come from algorithmic resurfacing or multi-slide swipes rather than ad over-serving.',
        'Compare saves, shares, and hides/unfollows to tell helpful reinforcement from annoyance.',
      ],
      actions: [
        'Refresh creative variations or hooks when rising impressions stop generating new unique reach.',
        'Use multi-slide carousels or strong rewatch loops deliberately when repeat impressions lift comprehension.',
        'Track reach alongside impressions on every report so total views never masquerade as audience growth.',
      ],
    },
    whenDown: {
      checks: [
        'When impressions converge close to reach (low repeat exposure), check if hooks fail to earn rewatches.',
        'Check whether falling total impressions reflect reduced posting volume or fewer non-follower reshares.',
        'Audit ad frequency caps or distribution limits if paid boosts drove previous multi-impression lift.',
      ],
      actions: [
        'Create denser, rewatchable, or save-worthy posts that naturally bring viewers back more than once.',
        'Resurface high-performing evergreen themes at fresh angles to reach missed segments of your audience.',
        'Evaluate creative recall—very low repeat exposure may need stronger brand cues to stick on first glance.',
      ],
    },
  },
  'dark-social': {
    whenUp: {
      checks: [
        'Look for rising Direct traffic, branded search, and "friend/Slack/WhatsApp" answers on lead forms.',
        'Remember private sharing strips referral tags—do not credit last-click search or Direct blindly.',
        'Cross-check copy-link events, PDF downloads, and community chatter against pipeline spikes.',
      ],
      actions: [
        'Add a required or high-visibility "How did you hear about us?" free-text field at conversion.',
        'Make links, screenshots, and executive summaries effortless to paste cleanly into Slack or DMs.',
        'Protect budget for dark-social drivers (podcasts, communities, zero-click posts) even with weak last-click ROAS.',
      ],
    },
    whenDown: {
      checks: [
        'Audit whether self-reported attribution shifts reflect genuine word-of-mouth cooling or form changes.',
        'Check if gated walls, clunky mobile pages, or missing Open Graph previews blocked private sharing.',
        'Verify UTMs, redirects, and tracking didn’t simply start tagging previously "Direct" referrals differently.',
      ],
      actions: [
        'Remove unnecessary friction and clean up link preview cards so posts look credible inside private chats.',
        'Publish frank, high-signal product comparisons, templates, and stories buyers forward to peers.',
        'Seed active peer communities and customer advocates with useful insights rather than sales scripts.',
      ],
    },
  },
  'viral-coefficient-k-factor': {
    whenUp: {
      checks: [
        'Verify invite conversion rate and invite volume—not just incentivized spam—drove the K-Factor climb.',
        'Check viral cycle time: a high K with a slow cycle compounds far more slowly than a tight loop.',
        'Inspect referred users’ activation and retention to ensure growth is durable, not low-intent bonus hunting.',
      ],
      actions: [
        'Shorten the path from sign-up to first share/invite so viral cycle time compresses.',
        'Keep referral rewards tied to real product value so referred cohorts retain alongside organic buyers.',
        'Recognize K ≥ 1 sustains self-propelling growth; even K < 1 meaningfully multiplies paid acquisition.',
      ],
    },
    whenDown: {
      checks: [
        'Split K into its two levers—invites sent per user vs. invite conversion rate—to isolate the break.',
        'Audit invite UX friction, buried sharing triggers, broken deep links, or stale reward messaging.',
        'Check whether newer acquisition channels brought lower-fit users unlikely to recommend you.',
      ],
      actions: [
        'Trigger share/invite prompts right at peak aha-moments rather than on cold onboarding screens.',
        'Make invite landing pages personalized, fast, and clear about what the recipient gets.',
        'Test double-sided incentives and native product collaboration loops that create natural sharing.',
      ],
    },
  },
  'content-pillar': {
    whenUp: {
      checks: [
        'As you add more pillars, verify each ties clearly to both audience pain points and your product’s strengths.',
        'Check whether splitting effort across too many themes diluted authority and editorial consistency.',
        'Audit production workload—every extra pillar needs repeatable research, experts, and distribution.',
      ],
      actions: [
        'Prune weak or tangential pillars and concentrate depth on core themes driving search, shares, and pipeline.',
        'Assign clear audience stage, funnel goal, and recurring formats to every active content pillar.',
        'Interlink pillar pieces systematically so readers and search engines recognize topical depth.',
      ],
    },
    whenDown: {
      checks: [
        'When collapsing pillars too narrowly, check for audience fatigue or missed segments of the buying journey.',
        'Inspect search queries, sales objections, and community questions for recurring themes left uncovered.',
        'Verify declining pillar discipline hasn’t turned the calendar into disconnected one-off trend posts.',
      ],
      actions: [
        'Rebalance the editorial mix across core pillars so awareness, education, and proof stay represented.',
        'Test one fresh hypothesis pillar lightly before reorganizing the whole calendar around it.',
        'Anchor every weekly brainstorm back to documented pillars to stop random reactive publishing.',
      ],
    },
  },
  'content-hub-spoke-model': {
    whenUp: {
      checks: [
        'Confirm spokes genuinely add focused depth or channel adaptation instead of thin duplicate rewrites.',
        'Check internal links cleanly connect every spoke back to the hub—and hub back out to priority spokes.',
        'Verify hub traffic, dwell time, and assisted conversions rise as new spokes go live.',
      ],
      actions: [
        'Repurpose each core hub deliberately across formats—SEO articles, carousels, threads, video, and email.',
        'Refresh hubs whenever a new spoke uncovers sharper data, examples, or buyer questions.',
        'Audit navigation and schema markup so crawlers and readers move smoothly across the cluster.',
      ],
    },
    whenDown: {
      checks: [
        'Look for orphaned spokes, broken internal links, or cannibalized pages targeting the same query.',
        'Check whether teams stopped maintaining the hub while churning out disconnected social/blog spokes.',
        'Inspect if outdated hub stats undermine trust across every spoke linking into it.',
      ],
      actions: [
        'Consolidate overlapping spokes and rebuild clear anchor-text paths back to the canonical hub.',
        'Design one high-substance hub brief per cycle before assigning derivative spoke pieces.',
        'Set periodic hub-health audits covering freshness, broken links, and conversion paths.',
      ],
    },
  },
  'evergreen-content': {
    whenUp: {
      checks: [
        'Verify traffic stays resilient across non-promo weeks without relying on social pushes or ads.',
        'Check whether evergreen readers convert or subscribe—high volume alone can skew toward non-buyers.',
        'Inspect SERP rankings and AI-overview citations to confirm assets still own target queries.',
      ],
      actions: [
        'Add subtle, contextual CTAs, templates, or newsletter upgrades inside top evergreen performers.',
        'Repackage proven evergreen sections into social threads, welcome emails, and sales enablement.',
        'Schedule lightweight periodic refreshes of examples and stats so compounding assets stay authoritative.',
      ],
    },
    whenDown: {
      checks: [
        'Check if editorial calendars shifted heavily toward fleeting news, launches, or short-lived trend posts.',
        'Audit top timeless topics for search competition, outdated screenshots, or shifting buyer terminology.',
        'Review whether evergreen pages were buried under poor site navigation or weak internal linking.',
      ],
      actions: [
        'Carve out protected production capacity for timeless fundamentals buyers search year-round.',
        'Update stale facts, visuals, and recommendations on slipping evergreen pages before drafting net-new ones.',
        'Promote enduring guides cyclically across social, onboarding flows, and newsletter roundups.',
      ],
    },
  },
  'content-decay': {
    whenUp: {
      checks: [
        'Confirm rising decay is broad content aging—not a technical SEO drop, crawl error, or sitewide penalty.',
        'Compare losing URLs against SERP changes, fresher competitors, or emerging zero-click answer boxes.',
        'Check whether declining pages lost rankings, CTR (stale titles), or simply overall search demand.',
      ],
      actions: [
        'Triage highest-revenue and highest-intent slipping pages first for substantive content refreshes.',
        'Update outdated data, examples, screenshots, dates, and titles to match current buyer intent.',
        'Merge or redirect redundant weak posts into one authoritative URL instead of patching thin clones.',
      ],
    },
    whenDown: {
      checks: [
        'Verify traffic stabilization reflects refreshed rankings and engagement—not seasonal search rebounds.',
        'Confirm updated pages maintained or improved conversion rate, not just recovered impressions.',
        'Check whether pruning/redirecting dead URLs helped overall crawl efficiency and topic clarity.',
      ],
      actions: [
        'Systematize a rolling content-refresh queue so decay is caught early before steep drops.',
        'Document which update levers—depth, structure, visuals, or internal links—drove recovery.',
        'Balance refresh work with new pillar assets to compound organic momentum.',
      ],
    },
  },
  'peso-media-model': {
    whenUp: {
      checks: [
        'As you expand across all four PESO pillars, check whether silos cause conflicting messages or double spend.',
        'Verify each channel plays its proper role—Paid amplifies, Earned builds trust, Shared spreads, Owned converts.',
        'Check if stretched resources leave every pillar mediocre instead of strong on core strengths.',
      ],
      actions: [
        'Run integrated campaigns where one flagship Earned/Owned asset fuels Paid boosts and Shared formats.',
        'Track cross-channel handoffs (e.g., Earned press lifting branded search and Owned email sign-ups).',
        'Adjust investment mix dynamically based on product stage, margin, and bottleneck.',
      ],
    },
    whenDown: {
      checks: [
        'Spot dangerous over-reliance on a single pillar—especially rented Paid or Shared algorithmic reach.',
        'Check whether weak Owned capture wastes traffic earned through press, creators, or paid ads.',
        'Audit Earned credibility gaps if audiences tune out purely brand-controlled Paid claims.',
      ],
      actions: [
        'Build Owned foundations (email list, site hubs, community) alongside Paid so reach becomes durable.',
        'Turn high-converting Owned proof and customer stories into Earned pitches and Paid social creative.',
        'Rebalance budget gradually away from single-channel fragility toward complementary PESO coverage.',
      ],
    },
  },
  'employee-generated-content-egc': {
    whenUp: {
      checks: [
        'Confirm participation feels authentic and voluntary—forced copy-paste posts read flat and erode trust.',
        'Check whether posts attract target buyers/talent, not solely internal employee likes and comments.',
        'Verify sensitive IP, customer data, and regulatory rules aren’t accidentally exposed in casual shares.',
      ],
      actions: [
        'Feature practical templates, raw stories, and light guardrails—never stiff pre-approved scripts.',
        'Spotlight strong employee voices internally and amplify standout posts via the brand handle.',
        'Tie employee insights naturally to product launches, hiring, and earned customer conversations.',
      ],
    },
    whenDown: {
      checks: [
        'Ask employees what slowed them down—fear of legal/PR backlash, lack of time, or awkward topics.',
        'Audit whether leaders stopped posting openly; employee habits usually mirror executive visibility.',
        'Check if rigid approval bottlenecks kill timeliness before posts go live.',
      ],
      actions: [
        'Publish concise, reassuring social guidelines defining what is safe so staff post with confidence.',
        'Interview subject-matter experts briefly and ghost-draft light starting points in their own voice.',
        'Celebrate qualitative wins—inbound leads, customer replies, great candidates—not just raw impressions.',
      ],
    },
  },
  'creator-whitelisting-spark-ads': {
    whenUp: {
      checks: [
        'Verify increased spend stays profitable on incremental CAC/ROAS—not just cheaper CPM or CTR.',
        'Confirm usage rights, whitelisting expiration dates, and FTC/disclosure compliance are active and logged.',
        'Check creative fatigue closely; even creator-handle ads burn out if frequency climbs too high.',
      ],
      actions: [
        'Scale top creator handles across distinct hooks, intros, and landing pages matched to the creator’s angle.',
        'Maintain a rolling roster of fresh creators so top performers can rotate before fatigue spikes.',
        'Compare whitelisted ads against matched brand-handle controls to quantify true handle-lift value.',
      ],
    },
    whenDown: {
      checks: [
        'Check whether permissions expired, creator handles disconnected, or disclosure tags hurt delivery.',
        'Audit whether heavier brand scripting stripped the authentic creator voice that won attention.',
        'Inspect landing-page mismatch—cold creator viewers expect continuity from the creator’s claim.',
      ],
      actions: [
        'Loosen scripts to brief key truths and constraints while letting creators deliver in native style.',
        'Renew licensing proactively on proven assets and test fresh organic posts before boosting big.',
        'Route creator traffic to tailored co-branded landing pages or featured collections.',
      ],
    },
  },
  'product-seeding': {
    whenUp: {
      checks: [
        'As gifting volume scales, verify recipient fit (real audience alignment) rather than chasing vanity counts.',
        'Track organic post rate, content quality, sentiment, and inbound traffic—not just boxes shipped.',
        'Confirm product cost, shipping, and fulfillment overhead stay sustainable relative to earned exposure.',
      ],
      actions: [
        'Double down on mid-size and niche voices who authentically use the product and answer buyer questions.',
        'Include memorable unboxing context and usage tips—without mandating scripted posts.',
        'Request paid-usage permissions quickly when a gifted recipient publishes standout organic content.',
      ],
    },
    whenDown: {
      checks: [
        'Check if slower outreach, stock constraints, or poor follow-up throttled active gifting velocity.',
        'Audit recipient reply/post rates to see if packaging, personalization, or product fit fell flat.',
        'Confirm recipients aren’t silently unhappy with defects or mismatched sizing/variants.',
      ],
      actions: [
        'Tighten recipient vetting around genuine category interest and active comment communities.',
        'Personalize outreach and simplify variant/address collection to reduce friction before shipping.',
        'Follow up softly for honest product feedback—even unposted replies yield sharp positioning insights.',
      ],
    },
  },
  'community-led-growth-clg': {
    whenUp: {
      checks: [
        'Check whether active participation spreads across diverse peers, not just staff and a few superfans.',
        'Verify community growth ties to measurable business value: faster activation, retention, or referrals.',
        'Inspect moderation load and signal-to-noise ratio so rapid growth doesn’t invite spam or clutter.',
      ],
      actions: [
        'Empower trusted members as moderators, hosts, or template contributors to scale peer-to-peer value.',
        'Feed recurring community questions directly into product roadmaps, docs, and acquisition content.',
        'Recognize helpful contributors publicly and tie community touchpoints gently into onboarding flows.',
      ],
    },
    whenDown: {
      checks: [
        'Audit whether staff turned the space into a one-way promo bulletin board or support overflow dump.',
        'Check onboarding friction, dead channels, slow peer responses, or rising spam driving lurkers away.',
        'Interview churned members to learn whether value faded after initial sign-up curiosity.',
      ],
      actions: [
        'Consolidate quiet channels into fewer lively spaces anchored around clear recurring rituals.',
        'Seed high-value peer prompts, office hours, and member-led teardowns instead of brand pitches.',
        'Respond personally to new intros and unanswered threads so early members experience fast momentum.',
      ],
    },
  },
  'social-listening': {
    whenUp: {
      checks: [
        'As monitoring scope expands, check query precision—broad keywords drown real signals in irrelevant noise.',
        'Verify volume spikes reflect real sentiment shifts rather than bot bursts, sweepstakes, or ticker collisions.',
        'Check whether teams act on surfaced insights instead of hoarding passive dashboards.',
      ],
      actions: [
        'Route urgent service, safety, or PR alerts directly to owning teams with crisp escalation playbooks.',
        'Synthesize monthly themes—exact buyer phrasing, objections, rival flaws—for creative and product briefs.',
        'Separate owned mentions, dark-forum chatter (Reddit/communities), and competitor complaints clearly.',
      ],
    },
    whenDown: {
      checks: [
        'Audit keyword lists for missing product nicknames, misspellings, executive names, or emerging platforms.',
        'Check whether API/access limits silently cut off forums, comments, or review sources.',
        'Verify teams haven’t stopped reviewing qualitative feedback beyond raw star ratings or ticket tags.',
      ],
      actions: [
        'Rebuild listening queries to capture brand, category, and competitor language across active platforms.',
        'Pair automated tools with scheduled manual reading of niche threads, reviews, and sales transcripts.',
        'Set a brief recurring digest forcing marketing, product, and support to align on top shifts.',
      ],
    },
  },
  'algorithmic-feed-distribution': {
    whenUp: {
      checks: [
        'Verify rising algorithmic push brings target buyers, not mismatched viral crowds with zero purchase fit.',
        'Inspect which retention or satisfaction signals (completion, saves, shares, dwell) fueled discovery.',
        'Watch comment sentiment—debate bait earns distribution fast while quietly damaging brand trust.',
      ],
      actions: [
        'Capture outsized algorithmic bursts by routing viewers into owned touchpoints (email, hub, community).',
        'Document winning structure, pacing, and topic-clarity patterns that consistently earn cold reach.',
        'Stay true to core audience relevance so recommendation engines keep modeling the right buyer lookalikes.',
      ],
    },
    whenDown: {
      checks: [
        'Audit early drop-off (weak opening hook), low completion, or rising "not interested"/hide feedback.',
        'Check for platform policy strikes, third-party watermarks, aggressive outbound links, or off-niche posts.',
        'Verify if a platform format shift moved algorithmic preference away from your dominant creative style.',
      ],
      actions: [
        'Test tighter hooks, cleaner pacing, and native platform formats while pruning filler posts.',
        'Refocus content sharply on your core topic so ranking systems re-learn who cares about your posts.',
        'Reduce dependency on single-feed moods by cross-pollinating audiences into search and email.',
      ],
    },
  },
  'link-in-bio-funnel': {
    whenUp: {
      checks: [
        'Verify higher bio clicks carry through to qualified landing actions—not curiosity bounces from vague teasers.',
        'Check attribution tags (UTMs) accurately track bio conversions separately from organic search or paid.',
        'Inspect mobile page speed and link clarity so sudden social bursts don’t stall on slow redirects.',
      ],
      actions: [
        'Keep the top link prominent and matched strictly to your current hero campaign or pinned post.',
        'Trim cluttered link walls down to a few scannable, high-intent destinations.',
        'Test dedicated offer pages tailored to social visitors instead of dumping clicks on a generic homepage.',
      ],
    },
    whenDown: {
      checks: [
        'Audit broken redirects, expired promo links, slow mobile loads, or cookie banners blocking content.',
        'Check whether posts stopped earning profile visits—or whether profile visitors bounced without clicking.',
        'Verify message match between post promises and the bio label/headline buyers actually see.',
      ],
      actions: [
        'Refresh your bio copy around one concrete value proposition and clean call to action.',
        'Remove stale seasonal items and fix any dead or slow link-in-bio intermediate hops.',
        'Pair organic posts with native frictionless pathways (DMs, comment triggers, or direct story links).',
      ],
    },
  },
  'zero-click-content': {
    whenUp: {
      checks: [
        'As more posts stay fully in-feed, verify brand cues stay clear so value actually credits back to you.',
        'Check indirect lift—saves, shares, follows, branded search, and self-reported attribution—not just clicks.',
        'Watch for declining site traffic on bottom-funnel topics that truly need deeper product context.',
      ],
      actions: [
        'Deliver complete insight in-feed while keeping deep tools, pricing, and demos one clean click away.',
        'Brand frameworks, charts, and stories tastefully so screenshots shared privately still carry your name.',
        'Pair zero-click authority posts with periodic, unapologetic conversion offers and email captures.',
      ],
    },
    whenDown: {
      checks: [
        'When pushing harder for outbound clicks, check if reach cratered from platform link suppression.',
        'Inspect whether click-bait teasers feel withholding and spark fewer saves, shares, or trust.',
        'Verify landing pages justify the click rather than rehashing thin advice that belonged in the feed.',
      ],
      actions: [
        'Put the core answer, lesson, or data point inside the post first so readers feel rewarded immediately.',
        'Save hard outbound clicks for high-value assets—calculators, full studies, templates, or product flows.',
        'Track holistic assisted demand alongside referral clicks so platform-native wins aren’t undervalued.',
      ],
    },
  },

  // ── Track 9: Email, CRM & Lifecycle (21 terms) ───────────────────────
  'email-deliverability': {
    whenUp: {
      checks: [
        'Confirm gains appear in true inbox placement (not Promotions/Spam), not just gateway "accepted" rates.',
        'Check mailbox-provider splits (Gmail, Microsoft, Yahoo) separately so one weak host isn’t masked.',
        'Verify higher delivery volume isn’t masking quiet slippage in clicks or rising complaints.',
      ],
      actions: [
        'Maintain disciplined authentication, list hygiene, and engaged-first sending to protect hard-won placement.',
        'Scale volume gradually into colder segments while monitoring postmaster reputation and complaints daily.',
        'Document baseline DNS, IP, and suppression settings so migrations or new tools never regress setup.',
      ],
    },
    whenDown: {
      checks: [
        'Check spam-complaint spikes, hard-bounce surges, blocklist hits, and Google/Microsoft postmaster signals.',
        'Verify SPF, DKIM, DMARC alignment, return-path settings, and recent domain/IP or ESP changes.',
        'Inspect recent blasts to unengaged contacts, purchased lists, or sudden volume jumps.',
      ],
      actions: [
        'Immediately tighten targeting to recently click/reply-engaged subscribers until reputation stabilizes.',
        'Fix authentication errors, pause suspect acquisition sources, and suppress hard bounces and complainers.',
        'Review content triggers, misleading headers, and one-click unsubscribe visibility before resuming scale.',
      ],
    },
  },
  'email-open-rate': {
    whenUp: {
      checks: [
        'Flag Apple Mail Privacy Protection (MPP): proxy pre-fetches inflate pixel opens regardless of real reading.',
        'Verify lift against reliable signals—unique clicks (CTR), replies, site sessions, and conversions.',
        'Check whether shrinking the list to super-active cohorts raised the percentage without adding revenue.',
      ],
      actions: [
        'Segment out or label MPP/machine opens in your ESP so engagement scoring relies on clicks and purchases.',
        'Keep testing subject lines and sender names, but pick winners using click rate and downstream revenue.',
        'Track inbox placement alongside open trends so proxy noise never conceals real filtering issues.',
      ],
    },
    whenDown: {
      checks: [
        'Rule out spam-folder drops first—sharp dips across non-Apple domains point to deliverability trouble.',
        'Check subject-line fatigue, preheader mismatch, send-time shifts, or altered From-name trust.',
        'Verify changes in MPP share or tracking-pixel blocking aren’t skewing period-over-period comparisons.',
      ],
      actions: [
        'Cross-check CTR, replies, and orders before rewriting everything based on noisy open figures.',
        'Pause broadcasts to chronically inactive contacts and check postmaster tools for domain placement dips.',
        'Run clean A/B tests on subject clarity and recognizable From-names, judged by clicks and conversions.',
      ],
    },
  },
  'ctor-click-to-open-rate': {
    whenUp: {
      checks: [
        'Remember MPP inflates the denominator (opens), so a changing Apple Mail mix can swing CTOR artificially.',
        'Verify lift against total Email Click Rate (CTR) and conversions per delivered email—not CTOR alone.',
        'Check whether automated bot/security-scanner link clicks inflated numerator clicks artificially.',
      ],
      actions: [
        'Replicate the winning layout, copy clarity, and single-focus CTA across similar lifecycle sends.',
        'Filter suspected machine clicks and cross-validate CTOR wins with real landing-page sessions/orders.',
        'Use CTOR strictly as a directional creative clue alongside click rate and revenue per recipient.',
      ],
    },
    whenDown: {
      checks: [
        'Check Apple MPP inflation first: rising proxy opens inflate the denominator and depress CTOR even on steady clicks.',
        'Inspect body-to-subject alignment—misleading or overly vague subjects earn opens without clicks.',
        'Audit mobile rendering, broken links, buried CTAs, or competing offers cluttering the email body.',
      ],
      actions: [
        'Evaluate message performance primarily on CTR (clicks ÷ delivered) and conversion rate, not raw CTOR.',
        'Clarify value hierarchy—match opening headline to the subject line and spotlight one primary CTA.',
        'Test plain-text vs. designed layouts and check click maps to ensure links stay easy to tap on mobile.',
      ],
    },
  },
  'email-click-rate-ctr': {
    whenUp: {
      checks: [
        'Filter out email security-scanner/bot clicks hitting links instantly before trusting raw spikes.',
        'Verify rising clicks translate to qualified landing-page engagement, orders, or bookings—not accidental taps.',
        'Check if narrowing sends to VIPs boosted CTR while shrinking total reach and absolute revenue.',
      ],
      actions: [
        'Scale the winning offer angle, placement, and segment match into evergreen lifecycle flows.',
        'Align destination landing pages tightly with the email’s exact promise to capture post-click intent.',
        'Compare revenue per recipient alongside CTR to protect list monetization without click-bait fatigue.',
      ],
    },
    whenDown: {
      checks: [
        'Audit spam placement first—low CTR across a whole mailbox provider often reflects inbox filtering.',
        'Check link breakage, image-only emails with blocked images, clipped Gmail messages, or muddy CTAs.',
        'Inspect audience fatigue, weak offer relevance, or overly broad blasts ignoring segment intent.',
      ],
      actions: [
        'Replace generic blasts with behavioral and preference-based segments paired with one clear CTA.',
        'Add crisp HTML button CTAs, descriptive alt text, and concise copy that fits cleanly above clipping limits.',
        'Suppress unengaged non-clickers gradually and run fresh copy/offer tests tied to real buying triggers.',
      ],
    },
  },
  'hard-bounce-vs-soft-bounce': {
    whenUp: {
      checks: [
        'Separate hard bounces (invalid/dead addresses) from soft bounces (full inbox, temporary throttle, block).',
        'Check if rising soft bounces come from one mailbox provider flagging volume, content, or reputation.',
        'Trace hard-bounce spikes back to signup sources—typos, bots, old imported lists, or stale win-back pulls.',
      ],
      actions: [
        'Suppress hard bounces immediately and stop retrying them—repeated hits damage sender reputation.',
        'Retry soft bounces gently with backoff, then suppress addresses that soft-bounce persistently.',
        'Add real-time email validation, typo prompts, or double opt-in on forms generating invalid sign-ups.',
      ],
    },
    whenDown: {
      checks: [
        'Confirm lower bounces reflect cleaner list intake and suppression—not broken bounce-webhook tracking.',
        'Check whether shrinking send volume or excluding stale cohorts simply reduced exposure temporarily.',
        'Monitor hard vs. soft ratio separately so lingering soft-bounce blocks aren’t hidden inside a low total.',
      ],
      actions: [
        'Keep automated suppression rules and signup validation active permanently as forms and channels scale.',
        'Audit ESP bounce-event logs periodically to verify both synchronous and asynchronous bounces record cleanly.',
        'Use sustained low-bounce periods to re-verify data-capture quality across all lead-gen partners.',
      ],
    },
  },
  'spam-complaint-rate': {
    whenUp: {
      checks: [
        'Isolate which specific campaign, flow, signup source, or domain drove the complaints immediately.',
        'Check Google/Microsoft postmaster complaint reports—complaints sit among the sharpest deliverability threats.',
        'Audit whether the unsubscribe link is hidden, broken, or missing required one-click header support.',
      ],
      actions: [
        'Pause sends to the offending segment/source immediately and never mail complainers again.',
        'Make one-click unsubscribe prominent and honored promptly—unsubscribes hurt far less than spam clicks.',
        'Reset expectations at signup (frequency, sender name, content) and tighten targeting to engaged contacts.',
      ],
    },
    whenDown: {
      checks: [
        'Confirm complaints truly fell in mailbox-provider feedback loops—not just dropped visibility or unmonitored domains.',
        'Check whether lower complaints came from healthier frequency/relevance or simply pausing problem segments.',
        'Cross-check CTR and unsubscribes to confirm subscribers stay actively happy rather than silently ignoring you.',
      ],
      actions: [
        'Preserve clear sender identity, one-click opt-outs, and strict consent rules across every new signup source.',
        'Keep sunsetting chronically silent recipients before frustration turns into spam reports.',
        'Document complaint monitoring on a rolling basis so even minor creep triggers fast intervention.',
      ],
    },
  },
  'unsubscribe-rate': {
    whenUp: {
      checks: [
        'Separate spikes from a specific promo blast, frequency jump, or off-topic content vs. steady list drift.',
        'Trace unsubscribes back to acquisition source—sweepstakes, misleading lead magnets, or co-reg opt-ins.',
        'Check if a sudden lift followed making the unsubscribe link easier to see (often healthy vs. spam clicks).',
      ],
      actions: [
        'Offer frequency/topic preferences (e.g., digest or pause) as an alternative to full opt-out.',
        'Trim send cadence to low-engagement segments and align email promises tightly with signup expectations.',
        'Audit lead-gen ads and pop-ups attracting bargain-hunters or low-intent subscribers.',
      ],
    },
    whenDown: {
      checks: [
        'Verify unsubscribe links and one-click headers still function—broken opt-out flows trigger spam complaints.',
        'Check whether falling unsubscribes reflect stronger relevance or just shrinking reach into Promotions/Spam.',
        'Cross-check CTR and complaint rates together to confirm quiet disengagement isn’t masking irritation.',
      ],
      actions: [
        'Keep testing content relevance and cadence without ever burying the exit door.',
        'Monitor net list health (new qualified opt-ins minus unsubscribes, bounces, and complaints).',
        'Run periodic spot-checks clicking unsubscribe in test sends across major mail clients.',
      ],
    },
  },
  'list-hygiene': {
    whenUp: {
      checks: [
        'Verify hygiene rules don’t falsely purge real buyers relying on Apple MPP/privacy tools who still purchase.',
        'Check whether aggressive pruning cut total revenue per campaign even as rates looked shinier.',
        'Confirm invalid, role-based, bot, and spam-trap-risk addresses stay blocked before first send.',
      ],
      actions: [
        'Define "engaged" using clicks, replies, site visits, and recent purchases—not raw pixel opens alone.',
        'Automate intake validation, bounce suppression, and sunset flows so hygiene runs continuously.',
        'Track revenue per active contact and inbox placement alongside raw list size.',
      ],
    },
    whenDown: {
      checks: [
        'Audit backlog of dead addresses, silent legacy cohorts, and unverified form imports piling up.',
        'Check rising soft bounces, falling click rates, or slipping sender reputation signaling dirty data.',
        'Verify automated suppression and sunset triggers didn’t break after an ESP or CRM migration.',
      ],
      actions: [
        'Quarantine chronically inactive contacts from regular promos and run a targeted sunset/re-permission flow.',
        'Clean historic unengaged segments gradually rather than dumping massive lists at once.',
        'Enable CAPTCHA/honeypots or double opt-in on forms flooding the CRM with bogus addresses.',
      ],
    },
  },
  'sunset-policy-flow': {
    whenUp: {
      checks: [
        'As sunsetting tightens, check whether real repeat buyers (long purchase cycles) get swept out too early.',
        'Remember MPP masks real opens—verify exit criteria also check clicks, site visits, replies, and orders.',
        'Review re-engagement replies/clicks to ensure recipients clearly know what opting to stay entails.',
      ],
      actions: [
        'Tailor inactivity windows to your real buying cycle (consumables vs. annual/B2B purchases differ sharply).',
        'Send a concise, honest last-chance sequence with a clear "Keep me subscribed" click trigger.',
        'Suppress silent contacts automatically from promo sends—retain legally allowed win-back ads/transactional mail.',
      ],
    },
    whenDown: {
      checks: [
        'If sunset rules relax or stall, watch for bloated inactive segments dragging down clicks and reputation.',
        'Audit flow enrollment filters to confirm contacts actually enter and exit the sunset branch as designed.',
        'Check whether teams paused sunsetting to chase vanity list-size targets ahead of big promos.',
      ],
      actions: [
        'Re-enable automated sunsetting before peak-season volume pushes inbox filters over the edge.',
        'Run a gentle phased sunset on overdue inactive cohorts to avoid sudden engagement shocks.',
        'Report "active reachable list" prominently beside total contacts so teams stop hoarding dead weight.',
      ],
    },
  },
  'double-opt-in': {
    whenUp: {
      checks: [
        'As you roll out double opt-in more widely, check confirmation-email drop-off (pending unconfirmed sign-ups).',
        'Verify confirmation emails arrive fast in the primary inbox with zero confusing clutter or delayed triggers.',
        'Compare downstream click rate, complaint rate, and purchase rate of confirmed leads vs. single opt-in.',
      ],
      actions: [
        'Sharpen the thank-you page ("Check your inbox to unlock…") and confirmation CTA for fast completion.',
        'Prioritize double opt-in on high-bot, paid-lead, giveaway, or strict-compliance regional forms.',
        'Send one polite reminder if unconfirmed, then suppress non-confirmers rather than mailing them anyway.',
      ],
    },
    whenDown: {
      checks: [
        'When relaxing to single opt-in, watch hard bounces, fake typos, bot floods, and spam complaints closely.',
        'Audit whether new promo forms trade quality for raw list count that hurts deliverability later.',
        'Confirm legal consent requirements (e.g., regional privacy expectations) are still clearly met.',
      ],
      actions: [
        'Pair any single-opt-in flow with real-time email validation, bot defenses, and fast sunsetting.',
        'Check lead-to-customer conversion rate—not raw sign-up volume—to judge whether friction removal paid off.',
        'Revert suspect traffic sources or lead magnets promptly to double opt-in if bounce/complaint quality dips.',
      ],
    },
  },
  'rfm-segmentation': {
    whenUp: {
      checks: [
        'As segmentation gets finer, verify each cell holds enough volume to test cleanly and avoid operational sprawl.',
        'Check Recency/Frequency/Monetary cutoffs match actual buying cycles and margin profiles, not arbitrary buckets.',
        'Audit whether discount-hungry cohorts sit inside "high-frequency" tiers masking low profit.',
      ],
      actions: [
        'Differentiate playbooks clearly: protect VIPs with access/recognition, nudge at-risk buyers, educate new buyers.',
        'Refresh RFM scoring dynamically so upgrading or slipping customers move into timely flows automatically.',
        'Track incremental margin and retention lift per segment vs. uniform broadcast messaging.',
      ],
    },
    whenDown: {
      checks: [
        'If reverting to coarse/batch blasts, check rising unsubscribes and falling CTR on loyal or dormant extremes.',
        'Audit CRM data pipelines for missing order values, duplicate IDs, or delayed purchase-event syncs.',
        'Verify teams aren’t sending aggressive win-back discounts to brand-new or VIP full-price buyers.',
      ],
      actions: [
        'Restore at least a clean core split: VIPs, loyal actives, recent first-timers, and lapsing customers.',
        'Fix order-history stitching across web, app, and POS so RFM tiers reflect true customer behavior.',
        'Rebalance incentives—stop over-discounting high-recency champions and reserve offers for true lapse risk.',
      ],
    },
  },
  'welcome-flow': {
    whenUp: {
      checks: [
        'Verify performance gains reflect clicks, first-purchase conversion, and repeat quality—not MPP-inflated opens.',
        'Check whether aggressive first-order discounts lift conversions now while lowering margin or repeat full-price rates.',
        'Audit sign-up source splits: paid-quiz leads behave very differently from checkout or blog subscribers.',
      ],
      actions: [
        'Deliver promised lead magnets/codes immediately in email 1 while peak sign-up attention is fresh.',
        'Branch welcome paths by intent/source and suppress recent buyers from "first-order" pitches.',
        'Layer social proof, product education, and quick wins across early touches before hard selling.',
      ],
    },
    whenDown: {
      checks: [
        'Check trigger latency—delayed welcome emails miss peak curiosity and trigger higher spam/unsub rates.',
        'Audit broken code blocks, expired promo codes, stale copy, or misfiring signup-form integrations.',
        'Check whether new acquisition channels shifted traffic toward lower-intent or bot-heavy sign-ups.',
      ],
      actions: [
        'Test live sign-ups end-to-end across every form to verify instant firing and accurate personalization.',
        'Re-evaluate acquisition message match so email 1 continues the exact promise shown on the signup form.',
        'Run controlled tests on email 1 format, value framing, and timing to rebuild click-to-purchase momentum.',
      ],
    },
  },
  'browse-abandonment-flow': {
    whenUp: {
      checks: [
        'Check whether high click/revenue figures come from incremental lifts or buyers who would purchase anyway.',
        'Monitor spam complaints and unsubscribes—overly fast or frequent browse nudges can feel creepy.',
        'Verify exclusions prevent firing right after someone adds to cart, checks out, or buys.',
      ],
      actions: [
        'Keep copy helpful and low-pressure—highlight specs, FAQs, or reviews rather than nagging.',
        'Cap browse-trigger frequency tightly per user and suppress high-intent cart/checkout flow overlaps.',
        'Tailor product recommendations dynamically to the exact category or SKU actually viewed.',
      ],
    },
    whenDown: {
      checks: [
        'Audit tracking pixels, cookie consent drops, or identification rate falling on site visits.',
        'Check whether catalog feeds, dynamic image tags, pricing tokens, or stock filters broke.',
        'Verify timing isn’t too late (intent gone) or suppressed accidentally by global promo filters.',
      ],
      actions: [
        'Validate "Viewed Product" event firing and dynamic block rendering across desktop and mobile previews.',
        'Test concise reminders surfacing social proof or comparison help rather than jumping straight to discounts.',
        'Compare holdout groups periodically to confirm the flow drives true incremental conversion.',
      ],
    },
  },
  'win-back-flow': {
    whenUp: {
      checks: [
        'Check post-reactivation retention and margin—deep discounts can pull bargain-hunters who churn again.',
        'Verify timing aligns with true lapse thresholds, not just buyers naturally between longer repeat cycles.',
        'Confirm win-back sends don’t inflate complaints among subscribers who mentally moved on long ago.',
      ],
      actions: [
        'Test non-discount reactivation angles (new releases, product improvements, loyalty reminders) before coupons.',
        'Branch flows by prior RFM value—high-LTV lapsers warrant richer personal outreach than one-time deal buyers.',
        'Route silent non-responders cleanly into sunset suppression so list health stays sharp.',
      ],
    },
    whenDown: {
      checks: [
        'Audit whether lapse trigger timing is far too late—once habits break completely, emails rarely land.',
        'Check for spam placement, stale branding, or unsegmented offers missing why the customer bought.',
        'Review churn reasons in support logs or surveys—product disappointment cannot be fixed by a coupon.',
      ],
      actions: [
        'Move initial check-in nudges slightly earlier around the bend of your median repeat-purchase interval.',
        'Reference the original product or outcome and ask plainly what changed to gather exit insight.',
        'Coordinate email win-back windows with paid/retargeting suppression or low-frequency refresh tests.',
      ],
    },
  },
  'post-purchase-flow': {
    whenUp: {
      checks: [
        'Verify rising engagement leads to stronger retention, reviews, and referrals—not just early click spikes.',
        'Check return rates, support tickets, and refund trends to make sure education cuts friction.',
        'Inspect whether cross-sell pitches fire before delivery confirmation, frustrating anxious buyers.',
      ],
      actions: [
        'Sequence order reassurance and setup tips first, then ask for reviews once customers experience value.',
        'Tailor replenishment or cross-sell timing strictly to real product consumption/usage windows.',
        'Route dissatisfied buyers (low NPS/rating) to support care instead of automatic referral asks.',
      ],
    },
    whenDown: {
      checks: [
        'Audit fulfillment/shipping integration syncs so post-purchase emails reflect accurate tracking and timing.',
        'Check if overly salesy cross-sells drowned out practical onboarding, care tips, and troubleshooting.',
        'Verify transactional receipts aren’t confusingly overlapping with marketing post-purchase emails.',
      ],
      actions: [
        'Upgrade "how to get the best result" content—short guides, videos, or FAQs—to drive habit formation.',
        'Delay review and referral requests until buyers have actually received and tried the product.',
        'Refresh product-specific recommendations so cross-sells fit the exact SKU purchased.',
      ],
    },
  },
  'ip-warming': {
    whenUp: {
      checks: [
        'As daily ramp volume climbs, watch bounce rates, deferrals, and complaint spikes by mailbox provider daily.',
        'Verify volume stays locked on genuinely engaged segments (recent clicks/replies), never cold imports.',
        'Check dedicated-IP eligibility: very low inconsistent volume can hurt more than a healthy shared pool.',
      ],
      actions: [
        'Pause or step back ramp speed immediately at the first sign of sustained throttling or spam-foldering.',
        'Balance steady day-over-day sending cadence across core ISPs instead of erratic giant blasts.',
        'Keep SPF, DKIM, DMARC, reverse DNS (rDNS), and feedback loops verified throughout the ramp.',
      ],
    },
    whenDown: {
      checks: [
        'When scaling down or halting warm-up, inspect bounce/deferral logs to distinguish content vs. IP trust issues.',
        'Check whether huge cold gaps reset provider trust, forcing volume back down to re-establish baseline.',
        'Verify another stream or team isn’t sending unapproved blasts on the same warming IP or domain.',
      ],
      actions: [
        'Drop back to your tightest click-engaged core until deferral logs and postmaster health clear.',
        'Avoid mixing cold transactional tests or bulk legacy sweeps into the warming schedule.',
        'Re-assess whether a reputable shared IP suits your sending volume better than maintaining dedicated IP warm-up.',
      ],
    },
  },
  'sender-reputation': {
    whenUp: {
      checks: [
        'Verify strength across both domain reputation and IP reputation separately in postmaster tools.',
        'Check major mailbox providers individually—strong Gmail scores do not guarantee Microsoft/Yahoo health.',
        'Confirm steady engagement comes from clicks/replies/inbox rescues, not just MPP-driven open noise.',
      ],
      actions: [
        'Protect hard-won reputation with consistent volume pacing, tight hygiene, and fast complaint suppression.',
        'Isolate distinct traffic streams (transactional, promotional, cold outreach) on separate subdomains.',
        'Audit sender authentication and DNS records periodically so accidental edits never break alignment.',
      ],
    },
    whenDown: {
      checks: [
        'Pinpoint what changed right before the drop: new list source, volume spike, lapsed hygiene, or complaint burst.',
        'Inspect blocklists, authentication alignment failures, and sudden spikes in unknown-user hard bounces.',
        'Check whether a spoofed sender or compromised subdomain/account polluted shared domain reputation.',
      ],
      actions: [
        'Restrict promotional sends strictly to recently clicking/purchasing subscribers until scores recover.',
        'Halt risky imports, fix broken DNS/auth records, and purge invalid or unengaged contacts steadily.',
        'Review content/subject honesty and visible one-click opt-out compliance across every active flow.',
      ],
    },
  },
  'spf-dkim-dmarc': {
    whenUp: {
      checks: [
        'As DMARC policy moves stricter (none → quarantine → reject), verify every legitimate sender passes alignment.',
        'Audit shadow IT, billing tools, CRMs, helpdesks, and agency ESPs sending mail under your domain.',
        'Monitor aggregate (RUA) DMARC reports closely to catch misaligned legitimate streams before blocking.',
      ],
      actions: [
        'Advance DMARC enforcement gradually once authorized streams show consistent SPF/DKIM alignment.',
        'Keep DNS SPF lookup counts trimmed under protocol limits and rotate DKIM keys carefully.',
        'Document every authorized sending vendor in an owner registry before allowing new domain access.',
      ],
    },
    whenDown: {
      checks: [
        'Watch for failing checks, broken DKIM selectors, duplicate SPF records, or relaxed/missing DMARC tags.',
        'Check recent DNS migrations, subdomain changes, or newly connected ESPs triggering silent auth fails.',
        'Look out for rising spoof/phishing risk targeting customers under your unprotected domain.',
      ],
      actions: [
        'Repair malformed SPF/DKIM/DMARC records immediately and verify live message headers show PASS.',
        'Move off missing/unmonitored setups to at least DMARC monitoring (p=none with active reports) right away.',
        'Test live emails across major mailbox providers after every DNS edit or new platform launch.',
      ],
    },
  },
  'transactional-vs-promotional-email': {
    whenUp: {
      checks: [
        'When shifting more copy/upsells inside transactional mail, check if marketing blurs legal/ISP classifications.',
        'Verify promotional volume increases aren’t sharing sending IPs/subdomains with critical receipts or OTPs.',
        'Check complaint rates on transactional streams—users expecting pure utility react sharply to heavy promos.',
      ],
      actions: [
        'Keep transactional utility (resets, receipts, alerts) on dedicated subdomains/IPs separate from promos.',
        'Limit promotional nudges inside receipts strictly to subtle, helpful context so core utility stays primary.',
        'Honor marketing opt-outs rigorously—never sneak promotional blasts through transactional overrides.',
      ],
    },
    whenDown: {
      checks: [
        'When pulling back strict separation or promotional clarity, check if urgent receipts land in Promotions/Spam.',
        'Audit whether suppressed/unsubscribed users stopped getting vital order, security, or billing updates.',
        'Review unsubscribe headers—transactional alerts shouldn’t expose global marketing kill-switches carelessly.',
      ],
      actions: [
        'Audit every automated template explicitly as either transactional or promotional with matching headers.',
        'Keep receipts clean, plain, fast-rendering, and unmistakably tied to the user’s triggering action.',
        'Test both stream types independently during migrations so authentication and routing stay clean.',
      ],
    },
  },
  'lifecycle-marketing': {
    whenUp: {
      checks: [
        'Verify higher lifecycle revenue reflects net incremental retention/expansion, not double-counting promo overlap.',
        'Check total touch frequency across email, SMS, push, and in-app so coordinated flows don’t overwhelm users.',
        'Inspect margin quality—confirm automated flows retain profitable customers rather than chaining discounts.',
      ],
      actions: [
        'Add cross-channel frequency caps and stage-based exit goals (e.g., purchase halts cart and browse flows).',
        'Map attribution carefully using holdouts on key automated flows to measure genuine lift.',
        'Expand orchestration into under-covered stages like onboarding activation, renewal, or advocacy.',
      ],
    },
    whenDown: {
      checks: [
        'Audit which stage—activation, repeat, expansion, or win-back—dropped off or lacks live automation.',
        'Check for broken event tracking, stale segments, siloed teams sending conflicting messages, or poor data sync.',
        'Verify whether heavy acquisition mix shifts brought lower-fit cohorts hurting overall lifecycle yield.',
      ],
      actions: [
        'Rebuild customer journey maps end-to-end with one owner orchestrating email, SMS, push, and CRM.',
        'Fix missing event triggers and deduplicate overlapping campaigns targeting the same stage simultaneously.',
        'Prioritize high-leverage stage gaps first—typically onboarding/welcome, post-purchase, and churn saves.',
      ],
    },
  },
  'suppression-list': {
    whenUp: {
      checks: [
        'Verify growth reflects expected opt-outs, hard bounces, and complainers—not a misconfigured import rule.',
        'Check whether active loyal customers or valid domains accidentally landed in global suppression.',
        'Audit promo exclusions (recent buyers, VIPs) separately from permanent compliance/deliverability suppressions.',
      ],
      actions: [
        'Separate permanent master suppressions (unsub, hard bounce, spam) from temporary campaign exclusions.',
        'Sync master suppression lists consistently across every ESP, agency tool, and regional subdomain.',
        'Investigate abrupt suppression spikes back to the specific signup form, blast, or data migration.',
      ],
    },
    whenDown: {
      checks: [
        'Watch closely—shrinking a permanent suppression list risks illegally or destructively re-mailing opt-outs.',
        'Check if CRM/ESP migrations dropped unsubscribes, hard bounces, or complaint flags during export.',
        'Verify deletion/sync scripts aren’t overwriting suppression status with stale warehouse backups.',
      ],
      actions: [
        'Audit export/import logs immediately and restore any dropped permanent suppression entries.',
        'Lock suppression lists with strict permissions and automated backups before migrations or list merges.',
        'Never re-activate unsubscribed or complaining addresses without fresh, auditable, explicit re-opt-in.',
      ],
    },
  },
};
