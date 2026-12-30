import type { DepEdge, DepNode, ExplorerMetric } from '../types';

export const EXPLORER_METRICS: ExplorerMetric[] = [
  {
    "id": "cpm",
    "name": "CPM",
    "full": "Cost Per Mille (1,000 Impressions)",
    "simLever": "cpm",
    "direction": "lower",
    "dirLabel": "↓ Lower is Better",
    "formula": "CPM = (Ad Spend ÷ Impressions) × 1,000",
    "numLabel": "Ad Spend",
    "denLabel": "Impressions",
    "mathBase": "₹50,000 ÷ 200k × 1k = ₹250",
    "mathNumUp": "₹75,000 ÷ 200k × 1k = ₹375 ↑",
    "mathDenUp": "₹50,000 ÷ 300k × 1k = ₹167 ↓",
    "up": {
      "ripples": [
        [
          "CPC ↑",
          "bad"
        ],
        [
          "CPA ↑",
          "bad"
        ],
        [
          "Reach ↓",
          "bad"
        ],
        [
          "ROAS ↓",
          "bad"
        ]
      ],
      "reality": [
        "Auction competition heated up (e.g., Q4/festive season).",
        "Your targeting is too narrow or audience is saturated.",
        "Ad quality/engagement is low, so the platform penalizes your delivery."
      ],
      "action": "Broaden targeting, refresh ad creatives to boost engagement, or test new placements."
    },
    "down": {
      "ripples": [
        [
          "CPC ↓",
          "good"
        ],
        [
          "CPA ↓",
          "good"
        ],
        [
          "Reach ↑",
          "good"
        ],
        [
          "ROAS ↑",
          "good"
        ]
      ],
      "reality": [
        "Your ad has high relevance & engagement, earning auction discounts.",
        "You are reaching a broader, less competitive audience pool."
      ],
      "action": "Verify traffic quality (check CVR). If CVR holds steady, scale budget aggressively!"
    }
  },
  {
    "id": "ctr",
    "name": "CTR",
    "full": "Click-Through Rate",
    "simLever": "ctr",
    "direction": "higher",
    "dirLabel": "↑ Higher is Better",
    "formula": "CTR = (Clicks ÷ Impressions) × 100",
    "numLabel": "Link Clicks",
    "denLabel": "Impressions",
    "mathBase": "200 ÷ 10,000 = 2.00%",
    "mathNumUp": "350 ÷ 10,000 = 3.50% ↑",
    "mathDenUp": "200 ÷ 20,000 = 1.00% ↓",
    "up": {
      "ripples": [
        [
          "CPC ↓",
          "good"
        ],
        [
          "Traffic ↑",
          "good"
        ],
        [
          "CPA ↓",
          "good"
        ],
        [
          "ROAS ↑",
          "good"
        ]
      ],
      "reality": [
        "Your hook, visual, and offer resonate strongly with the target audience.",
        "Algorithm rewards high engagement with cheaper CPMs over time."
      ],
      "action": "Double down on this creative angle and produce 3–5 variations of the winning hook."
    },
    "down": {
      "ripples": [
        [
          "CPC ↑",
          "bad"
        ],
        [
          "Traffic ↓",
          "bad"
        ],
        [
          "CPA ↑",
          "bad"
        ],
        [
          "ROAS ↓",
          "bad"
        ]
      ],
      "reality": [
        "Ad fatigue has set in, or the hook fails to stop the scroll.",
        "Message doesn’t match the audience’s pain point."
      ],
      "action": "Pause fatigued ads and launch fresh creative concepts with stronger first-3-second hooks."
    }
  },
  {
    "id": "cpc",
    "name": "CPC",
    "full": "Cost Per Click",
    "simLever": "ctr",
    "direction": "lower",
    "dirLabel": "↓ Lower is Better",
    "formula": "CPC = Ad Spend ÷ Link Clicks",
    "numLabel": "Ad Spend",
    "denLabel": "Clicks",
    "mathBase": "₹50,000 ÷ 4,000 = ₹12.50",
    "mathNumUp": "₹75,000 ÷ 4,000 = ₹18.75 ↑",
    "mathDenUp": "₹50,000 ÷ 6,000 = ₹8.33 ↓",
    "up": {
      "ripples": [
        [
          "Traffic ↓",
          "bad"
        ],
        [
          "CPA ↑",
          "bad"
        ],
        [
          "ROAS ↓",
          "bad"
        ]
      ],
      "reality": [
        "Either CPM spiked (expensive auction) or CTR dropped (weak creative).",
        "You are paying more for every visitor entering your funnel."
      ],
      "action": "Diagnose whether CPM or CTR caused the spike. Fix creative if CTR < 1.5%, broaden audience if CPM is high."
    },
    "down": {
      "ripples": [
        [
          "Traffic ↑",
          "good"
        ],
        [
          "CPA ↓",
          "good"
        ],
        [
          "ROAS ↑",
          "good"
        ]
      ],
      "reality": [
        "High CTR and/or efficient CPM are generating cheap, abundant traffic."
      ],
      "action": "Ensure clicks aren’t clickbait—check LPV Rate and CVR to confirm buyer intent."
    }
  },
  {
    "id": "hook",
    "name": "Hook Rate",
    "full": "3-Second Video Play Rate (Thumbstop)",
    "simLever": "ctr",
    "direction": "higher",
    "dirLabel": "↑ Higher is Better",
    "formula": "Hook Rate = (3-Sec Views ÷ Impressions) × 100",
    "numLabel": "3-Sec Views",
    "denLabel": "Impressions",
    "mathBase": "3,000 ÷ 10,000 = 30%",
    "mathNumUp": "4,500 ÷ 10,000 = 45% ↑",
    "mathDenUp": "3,000 ÷ 15,000 = 20% ↓",
    "up": {
      "ripples": [
        [
          "Watch Time ↑",
          "good"
        ],
        [
          "CTR ↑",
          "good"
        ],
        [
          "CPM ↓",
          "good"
        ]
      ],
      "reality": [
        "Your opening visual or headline immediately grabs attention in a crowded feed (Benchmark: >30%)."
      ],
      "action": "Keep this winning 3-second intro and test different body scripts/CTAs behind it."
    },
    "down": {
      "ripples": [
        [
          "CTR ↓",
          "bad"
        ],
        [
          "CPC ↑",
          "bad"
        ],
        [
          "Wasted Spend ↑",
          "bad"
        ]
      ],
      "reality": [
        "People scroll right past your video before hearing your pitch."
      ],
      "action": "Rewrite the first 3 seconds: add movement, bold text overlay, or a contrarian pattern-interrupt."
    }
  },
  {
    "id": "hold",
    "name": "Hold Rate",
    "full": "Video Retention / ThruPlay Rate",
    "simLever": "ctr",
    "direction": "higher",
    "dirLabel": "↑ Higher is Better",
    "formula": "Hold Rate = (15-Sec Views ÷ 3-Sec Views) × 100",
    "numLabel": "15-Sec Views",
    "denLabel": "3-Sec Views",
    "mathBase": "600 ÷ 3,000 = 20%",
    "mathNumUp": "1,050 ÷ 3,000 = 35% ↑",
    "mathDenUp": "600 ÷ 5,000 = 12% ↓",
    "up": {
      "ripples": [
        [
          "Education ↑",
          "good"
        ],
        [
          "CVR ↑",
          "good"
        ],
        [
          "ROAS ↑",
          "good"
        ]
      ],
      "reality": [
        "Viewers stay engaged through your storytelling, proof, and product demo (Benchmark: >15%)."
      ],
      "action": "Ensure your Call-To-Action (CTA) at the end is crystal clear so engaged viewers click."
    },
    "down": {
      "ripples": [
        [
          "CTR ↓",
          "bad"
        ],
        [
          "Unqualified Clicks ↑",
          "bad"
        ]
      ],
      "reality": [
        "Your hook grabbed attention, but the middle of the video is boring, slow, or feels like clickbait."
      ],
      "action": "Tighten pacing, cut fluff, show the product in action faster, and add social proof."
    }
  },
  {
    "id": "freq",
    "name": "Frequency",
    "full": "Average Impressions Per User",
    "simLever": "freq",
    "direction": "context",
    "dirLabel": "⚖️ Context-Dependent",
    "formula": "Frequency = Impressions ÷ Reach",
    "numLabel": "Impressions",
    "denLabel": "Unique Reach",
    "mathBase": "200k ÷ 100k = 2.0x",
    "mathNumUp": "400k ÷ 100k = 4.0x ↑",
    "mathDenUp": "200k ÷ 160k = 1.25x ↓",
    "up": {
      "ripples": [
        [
          "Ad Fatigue ↑",
          "bad"
        ],
        [
          "CPM ↑",
          "bad"
        ],
        [
          "CTR ↓",
          "bad"
        ]
      ],
      "reality": [
        "The same people are seeing your ad repeatedly. Above 3.5x on cold audiences, performance usually decays."
      ],
      "action": "Rotate fresh creatives, expand audience size, or lower budget on narrow retargeting pools."
    },
    "down": {
      "ripples": [
        [
          "Fresh Eyeballs ↑",
          "good"
        ],
        [
          "Brand Recall ↓",
          "neutral"
        ]
      ],
      "reality": [
        "You are reaching mostly new users. Great for cold prospecting, though complex offers may need 2–3 touches."
      ],
      "action": "Pair low-frequency prospecting with a dedicated retargeting layer."
    }
  },
  {
    "id": "lpv",
    "name": "LPV Rate",
    "full": "Landing Page View Rate",
    "simLever": "lpv",
    "direction": "higher",
    "dirLabel": "↑ Higher is Better",
    "formula": "LPV Rate = (Landing Page Views ÷ Clicks) × 100",
    "numLabel": "LP Views",
    "denLabel": "Link Clicks",
    "mathBase": "850 ÷ 1,000 = 85%",
    "mathNumUp": "950 ÷ 1,000 = 95% ↑",
    "mathDenUp": "850 ÷ 1,500 = 57% ↓",
    "up": {
      "ripples": [
        [
          "Real Sessions ↑",
          "good"
        ],
        [
          "Cost/LPV ↓",
          "good"
        ],
        [
          "CPA ↓",
          "good"
        ]
      ],
      "reality": [
        "Your website loads fast (<2.5s) and tracking pixels fire reliably (Benchmark: >80%)."
      ],
      "action": "Maintain fast mobile performance and focus optimization on on-page CVR."
    },
    "down": {
      "ripples": [
        [
          "Wasted Clicks ↑",
          "bad"
        ],
        [
          "Cost/LPV ↑",
          "bad"
        ],
        [
          "ROAS ↓",
          "bad"
        ]
      ],
      "reality": [
        "Mobile page speed is too slow, or accidental clicks from low-quality placements are bouncing immediately."
      ],
      "action": "Compress images, remove heavy scripts, check pixel firing, and exclude Audience Network if needed."
    }
  },
  {
    "id": "cvr",
    "name": "CVR",
    "full": "Conversion Rate",
    "simLever": "cvr",
    "direction": "higher",
    "dirLabel": "↑ Higher is Better",
    "formula": "CVR = (Purchases ÷ Sessions) × 100",
    "numLabel": "Purchases",
    "denLabel": "Sessions",
    "mathBase": "30 ÷ 1,000 = 3.0%",
    "mathNumUp": "50 ÷ 1,000 = 5.0% ↑",
    "mathDenUp": "30 ÷ 2,000 = 1.5% ↓",
    "up": {
      "ripples": [
        [
          "CPA ↓",
          "good"
        ],
        [
          "ROAS ↑",
          "good"
        ],
        [
          "Net Profit ↑",
          "good"
        ]
      ],
      "reality": [
        "Strong offer-to-audience fit, persuasive landing page, clear trust signals, and smooth checkout."
      ],
      "action": "You have a high-converting machine—push more traffic volume into this page."
    },
    "down": {
      "ripples": [
        [
          "CPA ↑",
          "bad"
        ],
        [
          "ROAS ↓",
          "bad"
        ],
        [
          "Net Profit ↓",
          "bad"
        ]
      ],
      "reality": [
        "Friction in checkout, weak value proposition, unexpected shipping costs, or mismatch with ad promise."
      ],
      "action": "Audit mobile UX, align headline with ad copy, add reviews/guarantees, and simplify checkout."
    }
  },
  {
    "id": "bounce",
    "name": "Bounce Rate",
    "full": "Single-Page Exit Rate",
    "simLever": "cvr",
    "direction": "lower",
    "dirLabel": "↓ Lower is Better",
    "formula": "Bounce Rate = (Single-Page Visits ÷ Sessions) × 100",
    "numLabel": "Bounced Visits",
    "denLabel": "Sessions",
    "mathBase": "450 ÷ 1,000 = 45%",
    "mathNumUp": "700 ÷ 1,000 = 70% ↑",
    "mathDenUp": "450 ÷ 1,500 = 30% ↓",
    "up": {
      "ripples": [
        [
          "Engagement ↓",
          "bad"
        ],
        [
          "CVR ↓",
          "bad"
        ],
        [
          "CPA ↑",
          "bad"
        ]
      ],
      "reality": [
        "Visitors immediately leave because the page looks untrustworthy, loads slowly, or doesn’t match the ad."
      ],
      "action": "Fix above-the-fold clarity: state what you sell, who it’s for, and the main benefit in 3 seconds."
    },
    "down": {
      "ripples": [
        [
          "Time on Site ↑",
          "good"
        ],
        [
          "Add-to-Cart ↑",
          "good"
        ],
        [
          "CVR ↑",
          "good"
        ]
      ],
      "reality": [
        "Visitors are intrigued enough to scroll, click, and explore your product offer."
      ],
      "action": "Check where they drop off next (Add-to-Cart vs Checkout) to maximize purchases."
    }
  },
  {
    "id": "cart",
    "name": "Cart Abandonment",
    "full": "Checkout Drop-Off Rate",
    "simLever": "cvr",
    "direction": "lower",
    "dirLabel": "↓ Lower is Better",
    "formula": "Abandonment = (Abandoned Carts ÷ Carts Created) × 100",
    "numLabel": "Abandoned",
    "denLabel": "Total Carts",
    "mathBase": "65 ÷ 100 = 65%",
    "mathNumUp": "82 ÷ 100 = 82% ↑",
    "mathDenUp": "65 ÷ 140 = 46% ↓",
    "up": {
      "ripples": [
        [
          "CVR ↓",
          "bad"
        ],
        [
          "CPA ↑",
          "bad"
        ],
        [
          "Lost Revenue ↑",
          "bad"
        ]
      ],
      "reality": [
        "Surprise shipping fees, forced account creation, slow checkout, or missing payment methods (UPI/Apple Pay)."
      ],
      "action": "Show shipping costs upfront, enable guest checkout, add express pay, and trigger abandoned-cart emails/SMS."
    },
    "down": {
      "ripples": [
        [
          "CVR ↑",
          "good"
        ],
        [
          "ROAS ↑",
          "good"
        ],
        [
          "Net Profit ↑",
          "good"
        ]
      ],
      "reality": [
        "Frictionless checkout experience with high buyer confidence at the final step."
      ],
      "action": "Test adding a subtle order bump or free-shipping threshold bar to lift AOV."
    }
  },
  {
    "id": "aov",
    "name": "AOV",
    "full": "Average Order Value",
    "simLever": "aov",
    "direction": "higher",
    "dirLabel": "↑ Higher is Better",
    "formula": "AOV = Total Revenue ÷ Total Orders",
    "numLabel": "Revenue",
    "denLabel": "Orders",
    "mathBase": "₹2,50,000 ÷ 100 = ₹2,500",
    "mathNumUp": "₹3,60,000 ÷ 100 = ₹3,600 ↑",
    "mathDenUp": "₹2,50,000 ÷ 140 = ₹1,786 ↓",
    "up": {
      "ripples": [
        [
          "ROAS ↑",
          "good"
        ],
        [
          "Net Profit ↑",
          "good"
        ],
        [
          "Allowable CAC ↑",
          "good"
        ]
      ],
      "reality": [
        "Customers are buying bundles, higher-tier plans, or accepting post-purchase upsells."
      ],
      "action": "Reinvest the extra margin into higher bids to capture more market share."
    },
    "down": {
      "ripples": [
        [
          "ROAS ↓",
          "bad"
        ],
        [
          "Profit Margin ↓",
          "bad"
        ],
        [
          "Payback Period ↑",
          "bad"
        ]
      ],
      "reality": [
        "Heavy discounting or customers only buying your cheapest entry-level SKU."
      ],
      "action": "Introduce tiered bundles, \"Buy 2 Save 15%\" offers, and free-shipping thresholds above current AOV."
    }
  },
  {
    "id": "cpa",
    "name": "CPA / CAC",
    "full": "Cost Per Acquisition",
    "simLever": "cvr",
    "direction": "lower",
    "dirLabel": "↓ Lower is Better",
    "formula": "CPA = Ad Spend ÷ Purchases",
    "numLabel": "Ad Spend",
    "denLabel": "Purchases",
    "mathBase": "₹50,000 ÷ 100 = ₹500",
    "mathNumUp": "₹75,000 ÷ 100 = ₹750 ↑",
    "mathDenUp": "₹50,000 ÷ 150 = ₹333 ↓",
    "up": {
      "ripples": [
        [
          "ROAS ↓",
          "bad"
        ],
        [
          "Net Profit ↓",
          "bad"
        ],
        [
          "LTV:CAC ↓",
          "bad"
        ]
      ],
      "reality": [
        "It is costing more to acquire each customer due to rising CPCs or falling CVR."
      ],
      "action": "Check if CPA > Gross Profit per order. If so, fix creative CTR and landing page CVR before scaling."
    },
    "down": {
      "ripples": [
        [
          "ROAS ↑",
          "good"
        ],
        [
          "Net Profit ↑",
          "good"
        ],
        [
          "LTV:CAC ↑",
          "good"
        ]
      ],
      "reality": [
        "Your ads and funnel are converting efficiently, acquiring customers well below your target ceiling."
      ],
      "action": "Gradually increase daily budget by 15–20% every few days to scale profitably."
    }
  },
  {
    "id": "roas",
    "name": "ROAS",
    "full": "Return on Ad Spend",
    "simLever": "aov",
    "direction": "higher",
    "dirLabel": "↑ Higher is Better",
    "formula": "ROAS = Attributed Revenue ÷ Ad Spend",
    "numLabel": "Revenue",
    "denLabel": "Ad Spend",
    "mathBase": "₹2,00,000 ÷ ₹50,000 = 4.0x",
    "mathNumUp": "₹3,00,000 ÷ ₹50,000 = 6.0x ↑",
    "mathDenUp": "₹2,00,000 ÷ ₹80,000 = 2.5x ↓",
    "up": {
      "ripples": [
        [
          "Profitability ↑",
          "good"
        ],
        [
          "Cash Flow ↑",
          "good"
        ]
      ],
      "reality": [
        "Every rupee/dollar spent on ads is generating strong top-line revenue."
      ],
      "action": "Compare against Break-Even ROAS. If comfortably above, scale spend (expecting slight ROAS dip at higher volume)."
    },
    "down": {
      "ripples": [
        [
          "Net Profit ↓",
          "bad"
        ],
        [
          "Cash Burn ↑",
          "bad"
        ]
      ],
      "reality": [
        "Ad efficiency is dropping—either CPM rose, CTR/CVR fell, or AOV shrank."
      ],
      "action": "Use the Diagnostic Map to isolate whether the leak is in the Auction, Creative, or Landing Page."
    }
  },
  {
    "id": "mer",
    "name": "MER",
    "full": "Marketing Efficiency Ratio (Blended ROAS)",
    "simLever": "spend",
    "direction": "higher",
    "dirLabel": "↑ Higher is Better",
    "formula": "MER = Total Store Revenue ÷ Total Ad Spend",
    "numLabel": "Total Revenue",
    "denLabel": "Total Ad Spend",
    "mathBase": "₹5,00,000 ÷ ₹1,00,000 = 5.0x",
    "mathNumUp": "₹7,00,000 ÷ ₹1,00,000 = 7.0x ↑",
    "mathDenUp": "₹5,00,000 ÷ ₹1,50,000 = 3.3x ↓",
    "up": {
      "ripples": [
        [
          "Business Health ↑",
          "good"
        ],
        [
          "Organic Halo ↑",
          "good"
        ]
      ],
      "reality": [
        "Your overall business is growing efficiently, supported by organic, direct, and repeat buyers."
      ],
      "action": "Use MER as your North Star for scaling when platform attribution (iOS/cookies) under-reports."
    },
    "down": {
      "ripples": [
        [
          "Net Margin ↓",
          "bad"
        ],
        [
          "Over-reliance on Ads ↑",
          "bad"
        ]
      ],
      "reality": [
        "Total ad spend is growing faster than total company revenue—scaling is becoming unprofitable."
      ],
      "action": "Trim underperforming upper-funnel campaigns and boost retention/email revenue."
    }
  },
  {
    "id": "beroas",
    "name": "Break-Even ROAS",
    "full": "Minimum ROAS to Not Lose Money",
    "simLever": "margin",
    "direction": "lower",
    "dirLabel": "↓ Lower is Better",
    "formula": "Break-Even ROAS = 1 ÷ Gross Margin %",
    "numLabel": "100% Revenue",
    "denLabel": "Gross Margin %",
    "mathBase": "1 ÷ 0.60 = 1.67x",
    "mathNumUp": "Margin drops to 40% → 2.50x ↑",
    "mathDenUp": "Margin rises to 75% → 1.33x ↓",
    "up": {
      "ripples": [
        [
          "Profit Cushion ↓",
          "bad"
        ],
        [
          "Scaling Difficulty ↑",
          "bad"
        ]
      ],
      "reality": [
        "Rising product costs (COGS), shipping, or discounts shrank your Gross Margin."
      ],
      "action": "Raise prices, negotiate supplier costs, or reduce discounting to restore margin."
    },
    "down": {
      "ripples": [
        [
          "Profit Cushion ↑",
          "good"
        ],
        [
          "Scaling Power ↑",
          "good"
        ]
      ],
      "reality": [
        "High Gross Margin (e.g. 70%–80%) means you only need a ~1.25x–1.4x ROAS to break even!"
      ],
      "action": "Use this structural advantage to outbid lower-margin competitors in ad auctions."
    }
  },
  {
    "id": "churn",
    "name": "Churn Rate",
    "full": "Customer / Subscription Cancellation Rate",
    "simLever": "repeat",
    "direction": "lower",
    "dirLabel": "↓ Lower is Better",
    "formula": "Churn = (Lost Customers ÷ Starting Customers) × 100",
    "numLabel": "Lost Cust.",
    "denLabel": "Starting Cust.",
    "mathBase": "50 ÷ 1,000 = 5.0%/mo",
    "mathNumUp": "100 ÷ 1,000 = 10.0%/mo ↑",
    "mathDenUp": "50 ÷ 2,000 = 2.5%/mo ↓",
    "up": {
      "ripples": [
        [
          "LTV ↓",
          "bad"
        ],
        [
          "MRR Growth ↓",
          "bad"
        ],
        [
          "LTV:CAC ↓",
          "bad"
        ]
      ],
      "reality": [
        "Customers aren’t experiencing ongoing value, onboarding is weak, or billing fails."
      ],
      "action": "Fix onboarding, survey cancelled users, and implement dunning for failed payments."
    },
    "down": {
      "ripples": [
        [
          "LTV ↑",
          "good"
        ],
        [
          "Compounding MRR ↑",
          "good"
        ],
        [
          "Allowable CAC ↑",
          "good"
        ]
      ],
      "reality": [
        "Sticky product with strong customer satisfaction—revenue compounds month over month."
      ],
      "action": "Leverage higher LTV to invest more aggressively in top-of-funnel acquisition."
    }
  },
  {
    "id": "ltv",
    "name": "LTV",
    "full": "Customer Lifetime Value",
    "simLever": "repeat",
    "direction": "higher",
    "dirLabel": "↑ Higher is Better",
    "formula": "LTV = AOV × Repeat Orders × Gross Margin",
    "numLabel": "AOV × Repeat",
    "denLabel": "1 Customer",
    "mathBase": "₹2,500 × 1.8 × 60% = ₹2,700",
    "mathNumUp": "₹2,500 × 3.0 × 60% = ₹4,500 ↑",
    "mathDenUp": "₹2,500 × 1.0 × 60% = ₹1,500 ↓",
    "up": {
      "ripples": [
        [
          "LTV:CAC ↑",
          "good"
        ],
        [
          "Long-Term Profit ↑",
          "good"
        ],
        [
          "Market Share ↑",
          "good"
        ]
      ],
      "reality": [
        "Customers buy repeatedly, upgrade plans, or spend more per order over time."
      ],
      "action": "You can afford a higher initial CAC than competitors—scale your acquisition channels!"
    },
    "down": {
      "ripples": [
        [
          "LTV:CAC ↓",
          "bad"
        ],
        [
          "Growth Ceiling ↓",
          "bad"
        ]
      ],
      "reality": [
        "One-and-done buyers with poor retention force you to constantly pay for new customers."
      ],
      "action": "Build post-purchase email/WhatsApp retention flows, loyalty programs, or subscription options."
    }
  },
  {
    "id": "qs",
    "name": "Quality Score",
    "full": "Ad Relevance & Landing Page Quality",
    "simLever": "cpm",
    "direction": "higher",
    "dirLabel": "↑ Higher is Better",
    "formula": "Quality Score ≈ Expected CTR + Ad Relevance + LP UX",
    "numLabel": "Relevance + UX",
    "denLabel": "Auction Bar",
    "mathBase": "Score: 7 / 10 (Normal CPC)",
    "mathNumUp": "Score: 9 / 10 (CPC Discount ↓)",
    "mathDenUp": "Score: 4 / 10 (CPC Penalty ↑)",
    "up": {
      "ripples": [
        [
          "CPC ↓",
          "good"
        ],
        [
          "Ad Rank ↑",
          "good"
        ],
        [
          "Impression Share ↑",
          "good"
        ]
      ],
      "reality": [
        "Google/Meta algorithms love your ad because users click it and have a great landing page experience."
      ],
      "action": "Enjoy the lower CPC discount and expand keywords/audiences using the same structure."
    },
    "down": {
      "ripples": [
        [
          "CPC ↑",
          "bad"
        ],
        [
          "Ad Rank ↓",
          "bad"
        ],
        [
          "Impressions ↓",
          "bad"
        ]
      ],
      "reality": [
        "Weak alignment between keyword/audience, ad copy, and landing page—platform charges a penalty tax."
      ],
      "action": "Tighten ad group themes, mirror search intent in headlines, and improve landing page speed."
    }
  }
];

export const DEP_NODES: DepNode[] = [
  {
    "id": "cpm",
    "label": "CPM",
    "x": 75,
    "y": 48
  },
  {
    "id": "freq",
    "label": "Frequency",
    "x": 75,
    "y": 125
  },
  {
    "id": "hook",
    "label": "Hook Rate",
    "x": 75,
    "y": 202
  },
  {
    "id": "qs",
    "label": "Qual. Score",
    "x": 235,
    "y": 48
  },
  {
    "id": "ctr",
    "label": "CTR",
    "x": 235,
    "y": 125
  },
  {
    "id": "hold",
    "label": "Hold Rate",
    "x": 235,
    "y": 202
  },
  {
    "id": "cpc",
    "label": "CPC",
    "x": 395,
    "y": 78
  },
  {
    "id": "lpv",
    "label": "LPV Rate",
    "x": 395,
    "y": 155
  },
  {
    "id": "bounce",
    "label": "Bounce",
    "x": 395,
    "y": 215
  },
  {
    "id": "cpa",
    "label": "CPA / CAC",
    "x": 560,
    "y": 78
  },
  {
    "id": "cvr",
    "label": "CVR",
    "x": 560,
    "y": 175
  },
  {
    "id": "roas",
    "label": "ROAS",
    "x": 715,
    "y": 78
  },
  {
    "id": "aov",
    "label": "AOV",
    "x": 715,
    "y": 175
  },
  {
    "id": "mer",
    "label": "MER",
    "x": 865,
    "y": 55
  },
  {
    "id": "ltv",
    "label": "LTV",
    "x": 865,
    "y": 135
  },
  {
    "id": "churn",
    "label": "Churn",
    "x": 865,
    "y": 210
  }
];

export const DEP_EDGES: DepEdge[] = [
  [
    "freq",
    "cpm"
  ],
  [
    "freq",
    "ctr"
  ],
  [
    "hook",
    "hold"
  ],
  [
    "hook",
    "ctr"
  ],
  [
    "hold",
    "ctr"
  ],
  [
    "cpm",
    "cpc"
  ],
  [
    "ctr",
    "cpc"
  ],
  [
    "ctr",
    "qs"
  ],
  [
    "qs",
    "cpc"
  ],
  [
    "cpc",
    "cpa"
  ],
  [
    "lpv",
    "cvr"
  ],
  [
    "bounce",
    "cvr"
  ],
  [
    "cvr",
    "cpa"
  ],
  [
    "cpa",
    "roas"
  ],
  [
    "aov",
    "roas"
  ],
  [
    "aov",
    "ltv"
  ],
  [
    "roas",
    "mer"
  ],
  [
    "ltv",
    "mer"
  ],
  [
    "churn",
    "ltv"
  ]
];
