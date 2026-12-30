import type { PresetConfig, RippleRulesMap, SimState, SliderConfig } from '../types';

export const BASELINE: SimState = {
  "spend": 50000,
  "cpm": 250,
  "ctr": 2,
  "lpv": 85,
  "cvr": 3,
  "aov": 2500,
  "margin": 60,
  "freq": 1.8,
  "repeat": 1.8
};

export const PRESETS: PresetConfig[] = [
  {
    "id": "baseline",
    "label": "Healthy Baseline",
    "emoji": "✅",
    "desc": "Balanced acquisition metrics: solid 2.0% CTR, 3.0% CVR, healthy 60% margin, and profitable ROAS well above break-even.",
    "values": {
      "spend": 50000,
      "cpm": 250,
      "ctr": 2,
      "lpv": 85,
      "cvr": 3,
      "aov": 2500,
      "margin": 60,
      "freq": 1.8,
      "repeat": 1.8
    }
  },
  {
    "id": "fatigue",
    "label": "Ad Fatigue Spiral",
    "emoji": "🔥",
    "desc": "Frequency spiked to 6.2x. With realistic fatigue enabled, CPM climbs and CTR decays—watch CPA explode and Net Profit flip negative.",
    "values": {
      "spend": 50000,
      "cpm": 320,
      "ctr": 1.5,
      "lpv": 80,
      "cvr": 2.2,
      "aov": 2500,
      "margin": 60,
      "freq": 6.2,
      "repeat": 1.8
    }
  },
  {
    "id": "brokenLP",
    "label": "Viral Ad, Broken Landing Page",
    "emoji": "🚧",
    "desc": "Amazing 5.2% CTR brings ultra-cheap clicks, but slow page load (52% LPV) and poor offer/checkout (0.6% CVR) burn the budget.",
    "values": {
      "spend": 50000,
      "cpm": 190,
      "ctr": 5.2,
      "lpv": 52,
      "cvr": 0.6,
      "aov": 2500,
      "margin": 60,
      "freq": 1.6,
      "repeat": 1.8
    }
  },
  {
    "id": "aovBoost",
    "label": "High AOV / Upsell Boost",
    "emoji": "💎",
    "desc": "Identical ad performance, but bundles and post-purchase upsells lifted AOV by +80%. Watch ROAS, POAS, and Net Profit surge without touching ads!",
    "values": {
      "spend": 50000,
      "cpm": 250,
      "ctr": 2,
      "lpv": 85,
      "cvr": 3,
      "aov": 4500,
      "margin": 62,
      "freq": 1.8,
      "repeat": 2.2
    }
  },
  {
    "id": "scalingWall",
    "label": "Scaling Wall",
    "emoji": "🧱",
    "desc": "Budget scaled 6x. Reaching colder audiences pushes CPM up and CTR/CVR down. Top-line revenue grows, while marginal efficiency tightens.",
    "values": {
      "spend": 300000,
      "cpm": 420,
      "ctr": 1.4,
      "lpv": 82,
      "cvr": 2.1,
      "aov": 2500,
      "margin": 60,
      "freq": 3.4,
      "repeat": 1.8
    }
  }
];

export const SLIDERS: SliderConfig[] = [
  {
    "key": "spend",
    "label": "Monthly Ad Spend",
    "shortLabel": "Ad Spend",
    "unit": "money",
    "min": 5000,
    "max": 500000,
    "step": 5000,
    "baseline": 50000,
    "termId": "roas",
    "hint": "Total paid media budget invested"
  },
  {
    "key": "cpm",
    "label": "CPM (Cost / 1,000 Impr.)",
    "shortLabel": "CPM",
    "unit": "money",
    "min": 50,
    "max": 1500,
    "step": 10,
    "baseline": 250,
    "termId": "cpm",
    "hint": "Auction price to serve 1,000 impressions"
  },
  {
    "key": "ctr",
    "label": "CTR (Click-Through Rate)",
    "shortLabel": "CTR",
    "unit": "pct",
    "min": 0.2,
    "max": 8,
    "step": 0.1,
    "baseline": 2,
    "termId": "ctr",
    "hint": "Share of impressions that earn a click"
  },
  {
    "key": "lpv",
    "label": "LPV Rate (Load Efficiency)",
    "shortLabel": "LPV Rate",
    "unit": "pct",
    "min": 30,
    "max": 100,
    "step": 1,
    "baseline": 85,
    "termId": "landing-page-view-rate-lpv-rate",
    "hint": "Clicks that actually finish loading the page"
  },
  {
    "key": "cvr",
    "label": "CVR (Conversion Rate)",
    "shortLabel": "CVR",
    "unit": "pct",
    "min": 0.2,
    "max": 12,
    "step": 0.1,
    "baseline": 3,
    "termId": "cvr-conversion-rate",
    "hint": "Landing page visitors who buy"
  },
  {
    "key": "aov",
    "label": "AOV (Average Order Value)",
    "shortLabel": "AOV",
    "unit": "money",
    "min": 500,
    "max": 15000,
    "step": 100,
    "baseline": 2500,
    "termId": "aov-average-order-value",
    "hint": "Average revenue per purchase"
  },
  {
    "key": "margin",
    "label": "Gross Margin (%)",
    "shortLabel": "Gross Margin",
    "unit": "pct",
    "min": 15,
    "max": 90,
    "step": 1,
    "baseline": 60,
    "termId": "gross-margin",
    "hint": "Revenue kept after COGS & fulfillment"
  },
  {
    "key": "freq",
    "label": "Frequency (Ad Fatigue)",
    "shortLabel": "Frequency",
    "unit": "ratio",
    "min": 1,
    "max": 9,
    "step": 0.1,
    "baseline": 1.8,
    "termId": "frequency",
    "hint": "Avg times each person sees the ad"
  },
  {
    "key": "repeat",
    "label": "Repeat Multiplier (Orders)",
    "shortLabel": "Repeat",
    "unit": "ratio",
    "min": 1,
    "max": 4,
    "step": 0.1,
    "baseline": 1.8,
    "termId": "retention-rate",
    "hint": "Total avg orders over customer lifetime"
  }
];

export const RIPPLE_RULES: RippleRulesMap = {
  "spend": {
    "name": "Ad Spend",
    "up": {
      "chips": [
        [
          "Impressions ↑",
          "neutral"
        ],
        [
          "Clicks ↑",
          "neutral"
        ],
        [
          "Purchases ↑",
          "good"
        ],
        [
          "Revenue ↑",
          "good"
        ]
      ],
      "text": "Increasing Ad Spend scales volume proportionally across every funnel stage (assuming constant CPM/CVR). In reality, scaling too fast often hits a \"Scaling Wall\" where CPM rises."
    },
    "down": {
      "chips": [
        [
          "Impressions ↓",
          "neutral"
        ],
        [
          "Clicks ↓",
          "neutral"
        ],
        [
          "Purchases ↓",
          "bad"
        ],
        [
          "Revenue ↓",
          "bad"
        ]
      ],
      "text": "Cutting Ad Spend reduces total traffic and revenue volume, though efficiency metrics like ROAS and CPA stay constant unless auction competition shifts."
    }
  },
  "cpm": {
    "name": "CPM",
    "up": {
      "chips": [
        [
          "Impressions ↓",
          "bad"
        ],
        [
          "CPC ↑",
          "bad"
        ],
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
      "text": "Higher CPM means you pay more to reach 1,000 people. Your same budget buys fewer impressions, inflating CPC and CPA while compressing ROAS and Net Profit."
    },
    "down": {
      "chips": [
        [
          "Impressions ↑",
          "good"
        ],
        [
          "CPC ↓",
          "good"
        ],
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
      "text": "Lower CPM means cheaper auction inventory. Your budget reaches more eyeballs, lowering CPC and CPA and directly boosting ROAS."
    }
  },
  "ctr": {
    "name": "CTR",
    "up": {
      "chips": [
        [
          "Clicks ↑",
          "good"
        ],
        [
          "CPC ↓",
          "good"
        ],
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
      "text": "Stronger creative/hook drives more clicks from the same impressions. Because CPC = CPM ÷ (1000 × CTR), higher CTR slashes your CPC and CPA immediately."
    },
    "down": {
      "chips": [
        [
          "Clicks ↓",
          "bad"
        ],
        [
          "CPC ↑",
          "bad"
        ],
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
      "text": "Fewer people are clicking your ad. You still pay for impressions (CPM), so each click becomes much more expensive, starving your funnel of buyers."
    }
  },
  "lpv": {
    "name": "LPV Rate",
    "up": {
      "chips": [
        [
          "Landing Page Views ↑",
          "good"
        ],
        [
          "Cost/LPV ↓",
          "good"
        ],
        [
          "Purchases ↑",
          "good"
        ],
        [
          "CPA ↓",
          "good"
        ]
      ],
      "text": "Faster page load speed means fewer users bounce before the page even renders. More paid clicks turn into real sessions, lowering CPA."
    },
    "down": {
      "chips": [
        [
          "Landing Page Views ↓",
          "bad"
        ],
        [
          "Cost/LPV ↑",
          "bad"
        ],
        [
          "Purchases ↓",
          "bad"
        ],
        [
          "ROAS ↓",
          "bad"
        ]
      ],
      "text": "Slow site speed or accidental clicks are leaking paid traffic before visitors even see your offer, wasting ad spend."
    }
  },
  "cvr": {
    "name": "CVR",
    "up": {
      "chips": [
        [
          "Purchases ↑",
          "good"
        ],
        [
          "CPA ↓",
          "good"
        ],
        [
          "ROAS ↑",
          "good"
        ],
        [
          "LTV:CAC ↑",
          "good"
        ],
        [
          "Net Profit ↑",
          "good"
        ]
      ],
      "text": "Higher Conversion Rate is a massive multiplier: you get more buyers from the exact same ad traffic, slashing CPA and multiplying ROAS."
    },
    "down": {
      "chips": [
        [
          "Purchases ↓",
          "bad"
        ],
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
      "text": "Visitors are landing on your site but not buying. Poor offer-message match, friction, or weak trust kills ROAS even if ads are cheap."
    }
  },
  "aov": {
    "name": "AOV",
    "up": {
      "chips": [
        [
          "Revenue ↑",
          "good"
        ],
        [
          "ROAS ↑",
          "good"
        ],
        [
          "POAS ↑",
          "good"
        ],
        [
          "LTV ↑",
          "good"
        ],
        [
          "Net Profit ↑",
          "good"
        ]
      ],
      "text": "Higher Average Order Value (via bundles, upsells, or pricing) generates more revenue per customer at zero extra ad cost—the fastest way to unlock scale."
    },
    "down": {
      "chips": [
        [
          "Revenue ↓",
          "bad"
        ],
        [
          "ROAS ↓",
          "bad"
        ],
        [
          "LTV ↓",
          "bad"
        ],
        [
          "Net Profit ↓",
          "bad"
        ]
      ],
      "text": "Heavy discounting or smaller basket sizes shrink revenue per order, making it much harder for your ROAS to clear Break-Even."
    }
  },
  "margin": {
    "name": "Gross Margin",
    "up": {
      "chips": [
        [
          "Break-Even ROAS ↓",
          "good"
        ],
        [
          "POAS ↑",
          "good"
        ],
        [
          "LTV ↑",
          "good"
        ],
        [
          "Net Profit ↑",
          "good"
        ]
      ],
      "text": "Higher Gross Margin lowers your Break-Even ROAS (1 ÷ Margin) and boosts POAS, giving you more profit cushion to bid aggressively in ad auctions."
    },
    "down": {
      "chips": [
        [
          "Break-Even ROAS ↑",
          "bad"
        ],
        [
          "POAS ↓",
          "bad"
        ],
        [
          "LTV ↓",
          "bad"
        ],
        [
          "Net Profit ↓",
          "bad"
        ]
      ],
      "text": "Thin margins force a much higher Break-Even ROAS. Even a \"good\" 2.5x ROAS can lose money if your Gross Margin is under 40%."
    }
  },
  "freq": {
    "name": "Frequency",
    "up": {
      "chips": [
        [
          "Reach ↓",
          "bad"
        ],
        [
          "Ad Fatigue Risk ↑",
          "bad"
        ],
        [
          "Effective CPM ↑",
          "bad"
        ],
        [
          "Effective CTR ↓",
          "bad"
        ]
      ],
      "text": "Showing the same ad repeatedly shrinks unique Reach. Above 3.5x with fatigue enabled, effective CPM rises and CTR decays automatically."
    },
    "down": {
      "chips": [
        [
          "Fresh Reach ↑",
          "good"
        ],
        [
          "Ad Fatigue Risk ↓",
          "good"
        ]
      ],
      "text": "Lower Frequency means your budget reaches fresh eyeballs—relieving fatigue and restoring normal CPM and CTR."
    }
  },
  "repeat": {
    "name": "Repeat Multiplier",
    "up": {
      "chips": [
        [
          "Customer LTV ↑",
          "good"
        ],
        [
          "LTV:CAC Ratio ↑",
          "good"
        ]
      ],
      "text": "Strong retention and email/WhatsApp flows turn one-time buyers into repeat customers, multiplying LTV:CAC even if first-order ROAS is tight."
    },
    "down": {
      "chips": [
        [
          "Customer LTV ↓",
          "bad"
        ],
        [
          "LTV:CAC Ratio ↓",
          "bad"
        ]
      ],
      "text": "Low repeat purchase rate forces you to make all your profit on the very first order, limiting how much you can afford to pay for CAC."
    }
  }
};
