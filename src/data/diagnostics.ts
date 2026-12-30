import type { DiagnosticScenario } from '../types';

/**
 * Exact 7 campaign diagnostic scenarios & node topologies from marketing_visual_engine.html.
 * Benchmark strings inside nodes are illustrative rules of thumb that vary by industry,
 * price point, and channel — surfaced with a clear UI note.
 */
export const DIAGNOSTIC_SCENARIOS: DiagnosticScenario[] = [
  {
    "id": "lowRoas",
    "symptom": "My ROAS is Low / CPA is Too High",
    "nodes": [
      {
        "stage": "1. Auction / Targeting",
        "status": "secondary",
        "metric": "CPM & Frequency",
        "benchmark": "CPM stable, Freq < 3.5x",
        "playbook": "Check if CPM spiked >40% above baseline. If targeting is too narrow, switch to Broad Targeting so the algorithm can find cheaper conversions."
      },
      {
        "stage": "2. Creative / Hook",
        "status": "primary",
        "metric": "Hook Rate & CTR",
        "benchmark": "Hook > 30% | CTR > 1.5%",
        "playbook": "Low CTR inflates CPC and starves your funnel. Launch 3 new creative angles (Problem/Solution, UGC Testimonial, Us vs Them) with stronger 3-second hooks."
      },
      {
        "stage": "3. Click-to-Site",
        "status": "normal",
        "metric": "LPV Rate",
        "benchmark": "LPV / Clicks > 80%",
        "playbook": "If LPV Rate is below 75%, your mobile page is too slow. Compress hero images, remove bloated apps, and verify your Pixel/CAPI setup."
      },
      {
        "stage": "4. Landing Page / Offer",
        "status": "primary",
        "metric": "CVR & Bounce Rate",
        "benchmark": "CVR > 2.5% | Bounce < 55%",
        "playbook": "Ensure exact message-match between the ad and landing page headline. Add social proof above the fold, clear pricing, and a risk-reversal guarantee."
      },
      {
        "stage": "5. Checkout / AOV",
        "status": "secondary",
        "metric": "AOV & Abandonment",
        "benchmark": "Abandonment < 65%",
        "playbook": "Even with good CVR, low AOV caps ROAS. Add quantity-break bundles, free shipping thresholds, and 1-click post-purchase upsells to lift AOV by 20%+."
      }
    ]
  },
  {
    "id": "noClicks",
    "symptom": "My Ads Get Views, No Clicks",
    "nodes": [
      {
        "stage": "1. Auction / Targeting",
        "status": "secondary",
        "metric": "Audience Fit",
        "benchmark": "Relevant ICP",
        "playbook": "Your ad may be reaching the wrong demographic. Check age/gender/placement breakdowns and optimize for Purchases (not Traffic or Reach)."
      },
      {
        "stage": "2. Creative / Hook",
        "status": "primary",
        "metric": "Hook Rate & CTR",
        "benchmark": "CTR < 0.8% = Red Alert",
        "playbook": "PRIMARY CAUSE: Your creative is blending into the feed. Test a bold pattern-interrupt in the first 3 seconds, call out the target audience explicitly, and add a clear CTA."
      },
      {
        "stage": "3. Click-to-Site",
        "status": "normal",
        "metric": "LPV Rate",
        "benchmark": "Monitor once CTR rises",
        "playbook": "Not the root cause yet, since users aren’t clicking. Keep page speed fast so you’re ready when new creatives drive clicks."
      },
      {
        "stage": "4. Landing Page / Offer",
        "status": "normal",
        "metric": "Offer Clarity",
        "benchmark": "Compelling Promise",
        "playbook": "Sometimes low CTR means the offer itself isn’t exciting enough. Test a stronger lead magnet, bundle, or limited-time incentive in the ad copy."
      },
      {
        "stage": "5. Checkout / AOV",
        "status": "normal",
        "metric": "N/A",
        "benchmark": "Downstream",
        "playbook": "Focus 90% of your energy on Creative Testing (Node 2) before optimizing checkout."
      }
    ]
  },
  {
    "id": "clickNoBuy",
    "symptom": "People Click, Nobody Buys",
    "nodes": [
      {
        "stage": "1. Auction / Targeting",
        "status": "normal",
        "metric": "Campaign Objective",
        "benchmark": "Must be Sales/Conversions",
        "playbook": "Verify you are NOT running a \"Traffic\" or \"Link Clicks\" objective—those optimize for cheap clickers who never buy."
      },
      {
        "stage": "2. Creative / Hook",
        "status": "secondary",
        "metric": "Clickbait Check",
        "benchmark": "Honest Expectation",
        "playbook": "High CTR + 0% CVR often means your ad over-promised or confused users about what the product actually is or costs."
      },
      {
        "stage": "3. Click-to-Site",
        "status": "primary",
        "metric": "LPV Rate",
        "benchmark": "Target > 80%",
        "playbook": "Check if visitors are dropping off before the page even loads. Run PageSpeed Insights on mobile and fix broken links."
      },
      {
        "stage": "4. Landing Page / Offer",
        "status": "primary",
        "metric": "ATC Rate & CVR",
        "benchmark": "ATC > 8% | CVR > 2.5%",
        "playbook": "PRIMARY CAUSE: Install a heatmap (Clarity/Hotjar). Fix weak product imagery, missing reviews, unclear sizing/benefits, or poor mobile layout."
      },
      {
        "stage": "5. Checkout / AOV",
        "status": "primary",
        "metric": "Checkout Abandonment",
        "benchmark": "Checkout → Purchase > 45%",
        "playbook": "Check for surprise shipping costs, broken coupon codes, or missing local payment methods (UPI, COD, Shop Pay, Apple Pay)."
      }
    ]
  },
  {
    "id": "adDied",
    "symptom": "My Winning Ad Suddenly Died",
    "nodes": [
      {
        "stage": "1. Auction / Targeting",
        "status": "primary",
        "metric": "Frequency & Saturation",
        "benchmark": "Freq > 3.5x = Fatigue",
        "playbook": "PRIMARY CAUSE: Your audience has seen this ad too many times. Expand to broader audiences or exclude past 30-day purchasers."
      },
      {
        "stage": "2. Creative / Hook",
        "status": "primary",
        "metric": "CTR Trend (7d vs 30d)",
        "benchmark": "CTR dropping > 25%",
        "playbook": "Ad Fatigue hit. Keep the winning body/script, but swap the first 3-second visual hook, background music, or opening headline to reset novelty."
      },
      {
        "stage": "3. Click-to-Site",
        "status": "normal",
        "metric": "Tracking / Pixel",
        "benchmark": "Events firing cleanly",
        "playbook": "Double-check Events Manager to ensure your Pixel/CAPI didn’t disconnect after a website theme update."
      },
      {
        "stage": "4. Landing Page / Offer",
        "status": "secondary",
        "metric": "Stock / Pricing",
        "benchmark": "Hero SKU in stock",
        "playbook": "Check if your best-selling size/variant went out of stock, or if a competitor just undercut your offer."
      },
      {
        "stage": "5. Checkout / AOV",
        "status": "normal",
        "metric": "Payment Gateway",
        "benchmark": "Zero errors",
        "playbook": "Run a quick test checkout to verify payment gateways and discount codes are working properly."
      }
    ]
  },
  {
    "id": "highCpm",
    "symptom": "My CPM is Way Too Expensive",
    "nodes": [
      {
        "stage": "1. Auction / Targeting",
        "status": "primary",
        "metric": "Audience Size & Season",
        "benchmark": "Broad > 2M+ pool",
        "playbook": "PRIMARY CAUSE: Hyper-narrow interest stacking forces you into expensive micro-auctions. Switch to Broad Targeting and consolidate ad sets to exit Learning Phase."
      },
      {
        "stage": "2. Creative / Hook",
        "status": "primary",
        "metric": "Engagement & Negative Feedback",
        "benchmark": "High watch time & saves",
        "playbook": "Platforms charge a \"boring ad tax\" (high CPM) when users scroll past or hide your ad. Create native, entertaining UGC-style ads to earn lower CPMs."
      },
      {
        "stage": "3. Click-to-Site",
        "status": "secondary",
        "metric": "Domain Reputation",
        "benchmark": "Fast, compliant LP",
        "playbook": "Slow landing pages or policy-borderline claims trigger algorithmic throttling and inflated CPMs."
      },
      {
        "stage": "4. Landing Page / Offer",
        "status": "normal",
        "metric": "CVR Offset",
        "benchmark": "High CVR beats high CPM",
        "playbook": "Note: High CPM is fine if traffic quality is high! Only panic about CPM if your final CPA/ROAS is unprofitable."
      },
      {
        "stage": "5. Checkout / AOV",
        "status": "normal",
        "metric": "AOV Cushion",
        "benchmark": "Higher AOV absorbs CPM",
        "playbook": "During expensive seasons (Q4/Diwali/BFCM), raise AOV with gift bundles so high CPMs stay profitable."
      }
    ]
  },
  {
    "id": "cheapLeads",
    "symptom": "Cheap Leads That Never Close",
    "nodes": [
      {
        "stage": "1. Auction / Targeting",
        "status": "secondary",
        "metric": "Optimization Event",
        "benchmark": "Optimize for Qualified Lead",
        "playbook": "Optimizing for raw \"Leads\" finds the cheapest form-fillers, not buyers. Feed offline CRM conversion events (SQLs) back via CAPI."
      },
      {
        "stage": "2. Creative / Hook",
        "status": "primary",
        "metric": "Price / ICP Callout",
        "benchmark": "Pre-qualify in ad copy",
        "playbook": "PRIMARY CAUSE: Vague ad copy attracts curiosity seekers. Explicitly name your ICP and starting price/eligibility in the ad to repel non-buyers."
      },
      {
        "stage": "3. Click-to-Site",
        "status": "primary",
        "metric": "Instant Form vs LP",
        "benchmark": "Add 2–3 Friction Questions",
        "playbook": "1-click Instant Forms with autofill generate junk leads. Switch to \"Higher Intent\" review screen, add budget/timeline questions, or use a landing page."
      },
      {
        "stage": "4. Landing Page / Offer",
        "status": "secondary",
        "metric": "Proof & Expectations",
        "benchmark": "Clear next step",
        "playbook": "Set clear expectations on the thank-you page (e.g., \"Expect a call within 15 mins\") and let high-intent prospects book a calendar slot immediately."
      },
      {
        "stage": "5. Checkout / AOV",
        "status": "normal",
        "metric": "Speed-to-Lead",
        "benchmark": "Call within 5–15 mins",
        "playbook": "Lead close rates drop sharply after 30 minutes. Trigger instant WhatsApp/SMS confirmation and rapid sales follow-up."
      }
    ]
  },
  {
    "id": "fakeRoas",
    "symptom": "High Platform ROAS, Low Profit / MER",
    "nodes": [
      {
        "stage": "1. Auction / Targeting",
        "status": "primary",
        "metric": "Retargeting / Brand Split",
        "benchmark": "70%+ Cold Prospecting",
        "playbook": "PRIMARY CAUSE: Over-spending on retargeting and branded search inflates platform ROAS by claiming credit for organic/existing customers."
      },
      {
        "stage": "2. Creative / Hook",
        "status": "secondary",
        "metric": "New-Customer Angles",
        "benchmark": "TOFU Demand Creation",
        "playbook": "Shift creative focus to cold problem-aware storytelling that brings genuinely net-new customers into the business."
      },
      {
        "stage": "3. Click-to-Site",
        "status": "normal",
        "metric": "Attribution Window",
        "benchmark": "Compare 7d Click vs 1d View",
        "playbook": "View-through conversions can double-count organic sales. Audit click-only ROAS alongside blended MER and POAS."
      },
      {
        "stage": "4. Landing Page / Offer",
        "status": "normal",
        "metric": "Discounting Check",
        "benchmark": "Protect Gross Margin",
        "playbook": "Heavy promo codes boost reported ROAS volume while quietly destroying Contribution Margin and Net Profit."
      },
      {
        "stage": "5. Checkout / AOV",
        "status": "primary",
        "metric": "POAS & Break-Even ROAS",
        "benchmark": "POAS > 1.0x",
        "playbook": "Track POAS (Gross Profit ÷ Ad Spend) and New-Customer CAC instead of blended platform ROAS."
      }
    ]
  }
];
