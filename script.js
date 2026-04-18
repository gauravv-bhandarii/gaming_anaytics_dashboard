/* =========================================================
   PulseGrid – Interactive Gaming Analytics Dashboard
   ========================================================= */

const dashboardData = {
  "Nova Clash": {
    "7D": {
      stats: [
        { label: "DAU", value: "1.84M", numericValue: 1.84, unit: "M", delta: "+6.4%", note: "vs previous 7 days", tone: "positive", sparkline: [1.52, 1.58, 1.63, 1.70, 1.74, 1.79, 1.84] },
        { label: "ARPDAU", value: "$1.92", numericValue: 1.92, unit: "$", delta: "+4.1%", note: "stronger store conversion", tone: "positive", sparkline: [1.68, 1.72, 1.78, 1.81, 1.85, 1.89, 1.92] },
        { label: "D1 Retention", value: "42.8%", numericValue: 42.8, unit: "%", delta: "-1.3%", note: "new-user softness on Android", tone: "negative", sparkline: [44.2, 43.9, 43.6, 44.1, 43.5, 43.0, 42.8] },
        { label: "Avg Match Time", value: "18.4m", numericValue: 18.4, unit: "m", delta: "+2.0%", note: "healthy engagement depth", tone: "neutral", sparkline: [17.1, 17.4, 17.8, 17.9, 18.1, 18.3, 18.4] },
      ],
      trend: [112, 118, 124, 121, 129, 136, 141],
      trendLabels: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
      trendChange: "+8.9%",
      modeRevenue: [
        { mode: "Ranked Arena", revenue: 3.4 },
        { mode: "Battle Pass", revenue: 2.8 },
        { mode: "Weekend Event", revenue: 2.2 },
        { mode: "Skin Drops", revenue: 1.6 },
      ],
      regions: [
        { name: "North America", matches: "14.2M", latency: "41 ms", hot: false },
        { name: "Europe West", matches: "11.7M", latency: "48 ms", hot: false },
        { name: "India", matches: "9.1M", latency: "64 ms", hot: true },
        { name: "Brazil", matches: "7.8M", latency: "82 ms", hot: true },
      ],
      cohorts: [
        { name: "Day 1", value: 42.8 },
        { name: "Day 3", value: 28.6 },
        { name: "Day 7", value: 18.4 },
        { name: "Day 30", value: 8.9 },
      ],
      sessions: [
        { segment: "Ranked Squads", session: "24m", sessionMin: 24, winRate: "51%", winRateNum: 51, spend: "$3.20", spendNum: 3.20 },
        { segment: "Solo Casual", session: "13m", sessionMin: 13, winRate: "49%", winRateNum: 49, spend: "$0.84", spendNum: 0.84 },
        { segment: "Guild Raids", session: "32m", sessionMin: 32, winRate: "57%", winRateNum: 57, spend: "$4.10", spendNum: 4.10 },
        { segment: "New Players", session: "11m", sessionMin: 11, winRate: "46%", winRateNum: 46, spend: "$0.39", spendNum: 0.39 },
      ],
      alerts: [
        { severity: "warning", title: "India latency trending upward", meta: "Server CPU saturation hit 78% during the last event window." },
        { severity: "positive", title: "Battle Pass conversion improved", meta: "Checkout completion rose 5.6% after bundle refresh." },
        { severity: "negative", title: "Android onboarding drop on step 3", meta: "Tutorial exit rate increased for first-session users." },
      ],
    },
    "30D": {
      stats: [
        { label: "MAU", value: "8.6M", numericValue: 8.6, unit: "M", delta: "+11.2%", note: "player base expanding", tone: "positive", sparkline: [6.8, 7.1, 7.4, 7.7, 8.0, 8.3, 8.6] },
        { label: "Revenue", value: "$14.8M", numericValue: 14.8, unit: "$M", delta: "+7.8%", note: "battle pass led growth", tone: "positive", sparkline: [12.1, 12.6, 13.0, 13.4, 13.9, 14.3, 14.8] },
        { label: "D30 Retention", value: "8.9%", numericValue: 8.9, unit: "%", delta: "-0.7%", note: "cohort aging normally", tone: "warning", sparkline: [9.4, 9.3, 9.2, 9.1, 9.0, 9.0, 8.9] },
        { label: "Avg Match Time", value: "17.9m", numericValue: 17.9, unit: "m", delta: "+1.1%", note: "stable session depth", tone: "neutral", sparkline: [17.1, 17.3, 17.5, 17.6, 17.7, 17.8, 17.9] },
      ],
      trend: [98, 104, 109, 113, 117, 121, 128],
      trendLabels: ["W1", "W2", "W3", "W4", "W5", "W6", "W7"],
      trendChange: "+12.5%",
      modeRevenue: [
        { mode: "Battle Pass", revenue: 12.4 },
        { mode: "Ranked Arena", revenue: 10.8 },
        { mode: "Skin Drops", revenue: 8.7 },
        { mode: "Guild Events", revenue: 6.1 },
      ],
      regions: [
        { name: "North America", matches: "56.1M", latency: "40 ms", hot: false },
        { name: "Europe West", matches: "47.4M", latency: "46 ms", hot: false },
        { name: "India", matches: "39.2M", latency: "61 ms", hot: true },
        { name: "Southeast Asia", matches: "31.9M", latency: "70 ms", hot: true },
      ],
      cohorts: [
        { name: "Day 1", value: 44.1 },
        { name: "Day 3", value: 29.4 },
        { name: "Day 7", value: 19.8 },
        { name: "Day 30", value: 8.9 },
      ],
      sessions: [
        { segment: "Guild Raids", session: "35m", sessionMin: 35, winRate: "58%", winRateNum: 58, spend: "$4.54", spendNum: 4.54 },
        { segment: "Ranked Squads", session: "25m", sessionMin: 25, winRate: "52%", winRateNum: 52, spend: "$3.11", spendNum: 3.11 },
        { segment: "Solo Casual", session: "14m", sessionMin: 14, winRate: "49%", winRateNum: 49, spend: "$0.90", spendNum: 0.90 },
        { segment: "Returning Users", session: "19m", sessionMin: 19, winRate: "53%", winRateNum: 53, spend: "$1.74", spendNum: 1.74 },
      ],
      alerts: [
        { severity: "positive", title: "Monthly payer growth sustained", meta: "Payer count increased 9.4% month over month." },
        { severity: "warning", title: "Southeast Asia concurrency strain", meta: "Peak windows crossed autoscale threshold twice this week." },
        { severity: "negative", title: "Skin drop fatigue visible", meta: "Repeat buyers per cosmetic set slipped 3.1%." },
      ],
    },
  },
  "Drift Legends": {
    "7D": {
      stats: [
        { label: "DAU", value: "932K", numericValue: 932, unit: "K", delta: "+3.2%", note: "strong weekend tournaments", tone: "positive", sparkline: [820, 845, 870, 888, 900, 918, 932] },
        { label: "ARPDAU", value: "$1.36", numericValue: 1.36, unit: "$", delta: "+1.5%", note: "garage upgrades converting", tone: "positive", sparkline: [1.24, 1.27, 1.30, 1.31, 1.33, 1.34, 1.36] },
        { label: "D1 Retention", value: "38.2%", numericValue: 38.2, unit: "%", delta: "+0.9%", note: "new racer onboarding improved", tone: "positive", sparkline: [36.8, 37.1, 37.3, 37.6, 37.8, 38.0, 38.2] },
        { label: "Avg Race Time", value: "12.7m", numericValue: 12.7, unit: "m", delta: "-0.6%", note: "quicker repeat loops", tone: "neutral", sparkline: [13.1, 13.0, 12.9, 12.9, 12.8, 12.8, 12.7] },
      ],
      trend: [82, 84, 89, 91, 92, 96, 99],
      trendLabels: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
      trendChange: "+6.7%",
      modeRevenue: [
        { mode: "Season Garage", revenue: 2.4 },
        { mode: "PvP Sprints", revenue: 1.9 },
        { mode: "Car Bundles", revenue: 1.5 },
        { mode: "Night Circuit", revenue: 1.1 },
      ],
      regions: [
        { name: "North America", matches: "8.3M", latency: "37 ms", hot: false },
        { name: "Europe", matches: "6.9M", latency: "44 ms", hot: false },
        { name: "Japan", matches: "4.1M", latency: "39 ms", hot: false },
        { name: "Brazil", matches: "3.6M", latency: "75 ms", hot: true },
      ],
      cohorts: [
        { name: "Day 1", value: 38.2 },
        { name: "Day 3", value: 26.1 },
        { name: "Day 7", value: 16.5 },
        { name: "Day 30", value: 7.4 },
      ],
      sessions: [
        { segment: "PvP Sprints", session: "14m", sessionMin: 14, winRate: "50%", winRateNum: 50, spend: "$1.42", spendNum: 1.42 },
        { segment: "Career Mode", session: "19m", sessionMin: 19, winRate: "55%", winRateNum: 55, spend: "$1.88", spendNum: 1.88 },
        { segment: "Night Circuit", session: "17m", sessionMin: 17, winRate: "48%", winRateNum: 48, spend: "$1.26", spendNum: 1.26 },
        { segment: "New Racers", session: "10m", sessionMin: 10, winRate: "46%", winRateNum: 46, spend: "$0.52", spendNum: 0.52 },
      ],
      alerts: [
        { severity: "positive", title: "Tutorial completion is up", meta: "New racer completion climbed after track simplification." },
        { severity: "warning", title: "Brazil race queue length high", meta: "Queue times are 18% above target during late evenings." },
        { severity: "neutral", title: "Season Garage stable", meta: "Upgrade purchases holding steady after art refresh." },
      ],
    },
    "30D": {
      stats: [
        { label: "MAU", value: "4.2M", numericValue: 4.2, unit: "M", delta: "+8.3%", note: "steady racer growth", tone: "positive", sparkline: [3.6, 3.7, 3.8, 3.9, 4.0, 4.1, 4.2] },
        { label: "Revenue", value: "$8.3M", numericValue: 8.3, unit: "$M", delta: "+5.4%", note: "car bundles leading", tone: "positive", sparkline: [7.1, 7.4, 7.6, 7.8, 8.0, 8.1, 8.3] },
        { label: "D30 Retention", value: "7.4%", numericValue: 7.4, unit: "%", delta: "+0.4%", note: "cohorts stabilizing", tone: "positive", sparkline: [6.8, 6.9, 7.0, 7.1, 7.2, 7.3, 7.4] },
        { label: "Avg Race Time", value: "12.3m", numericValue: 12.3, unit: "m", delta: "-0.9%", note: "repeat play remains healthy", tone: "neutral", sparkline: [13.0, 12.8, 12.7, 12.6, 12.5, 12.4, 12.3] },
      ],
      trend: [76, 79, 83, 85, 89, 93, 96],
      trendLabels: ["W1", "W2", "W3", "W4", "W5", "W6", "W7"],
      trendChange: "+10.9%",
      modeRevenue: [
        { mode: "Season Garage", revenue: 9.8 },
        { mode: "Car Bundles", revenue: 8.1 },
        { mode: "PvP Sprints", revenue: 7.2 },
        { mode: "Night Circuit", revenue: 4.6 },
      ],
      regions: [
        { name: "North America", matches: "31.4M", latency: "36 ms", hot: false },
        { name: "Europe", matches: "27.3M", latency: "42 ms", hot: false },
        { name: "Japan", matches: "16.2M", latency: "38 ms", hot: false },
        { name: "Brazil", matches: "14.8M", latency: "72 ms", hot: true },
      ],
      cohorts: [
        { name: "Day 1", value: 39.1 },
        { name: "Day 3", value: 27.4 },
        { name: "Day 7", value: 17.2 },
        { name: "Day 30", value: 7.4 },
      ],
      sessions: [
        { segment: "Career Mode", session: "21m", sessionMin: 21, winRate: "56%", winRateNum: 56, spend: "$1.94", spendNum: 1.94 },
        { segment: "PvP Sprints", session: "15m", sessionMin: 15, winRate: "50%", winRateNum: 50, spend: "$1.48", spendNum: 1.48 },
        { segment: "Elite Racers", session: "25m", sessionMin: 25, winRate: "61%", winRateNum: 61, spend: "$2.80", spendNum: 2.80 },
        { segment: "Returning Users", session: "16m", sessionMin: 16, winRate: "54%", winRateNum: 54, spend: "$1.21", spendNum: 1.21 },
      ],
      alerts: [
        { severity: "positive", title: "Elite racer spend up", meta: "High-MMR garage upgrades improved average order value." },
        { severity: "warning", title: "Brazil queue inflation persists", meta: "Peak session starts are hitting concurrency caps." },
        { severity: "neutral", title: "Night Circuit engagement flat", meta: "Mode is stable but no uplift from weekly modifiers." },
      ],
    },
  },
  "Realm Forge": {
    "7D": {
      stats: [
        { label: "DAU", value: "2.11M", numericValue: 2.11, unit: "M", delta: "+9.7%", note: "raid event driving returns", tone: "positive", sparkline: [1.82, 1.88, 1.93, 1.98, 2.03, 2.07, 2.11] },
        { label: "ARPDAU", value: "$2.34", numericValue: 2.34, unit: "$", delta: "+6.8%", note: "guild bundles converting well", tone: "positive", sparkline: [1.96, 2.04, 2.10, 2.16, 2.22, 2.28, 2.34] },
        { label: "D1 Retention", value: "46.5%", numericValue: 46.5, unit: "%", delta: "+1.1%", note: "first-hour questing stronger", tone: "positive", sparkline: [44.8, 45.1, 45.4, 45.7, 46.0, 46.2, 46.5] },
        { label: "Avg Session", value: "29.6m", numericValue: 29.6, unit: "m", delta: "+3.4%", note: "deep cooperative loops", tone: "neutral", sparkline: [27.2, 27.6, 28.1, 28.5, 29.0, 29.3, 29.6] },
      ],
      trend: [128, 133, 139, 145, 152, 159, 166],
      trendLabels: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
      trendChange: "+11.4%",
      modeRevenue: [
        { mode: "Guild Raids", revenue: 4.7 },
        { mode: "Mythic Pass", revenue: 3.8 },
        { mode: "Crafting Shop", revenue: 3.2 },
        { mode: "Arena PvP", revenue: 2.6 },
      ],
      regions: [
        { name: "North America", matches: "16.8M", latency: "43 ms", hot: false },
        { name: "Europe", matches: "15.2M", latency: "47 ms", hot: false },
        { name: "India", matches: "10.9M", latency: "62 ms", hot: true },
        { name: "South Korea", matches: "8.6M", latency: "36 ms", hot: false },
      ],
      cohorts: [
        { name: "Day 1", value: 46.5 },
        { name: "Day 3", value: 31.8 },
        { name: "Day 7", value: 22.6 },
        { name: "Day 30", value: 11.2 },
      ],
      sessions: [
        { segment: "Guild Raids", session: "39m", sessionMin: 39, winRate: "59%", winRateNum: 59, spend: "$4.84", spendNum: 4.84 },
        { segment: "Arena PvP", session: "18m", sessionMin: 18, winRate: "50%", winRateNum: 50, spend: "$2.08", spendNum: 2.08 },
        { segment: "Crafting Loop", session: "26m", sessionMin: 26, winRate: "54%", winRateNum: 54, spend: "$3.22", spendNum: 3.22 },
        { segment: "New Adventurers", session: "14m", sessionMin: 14, winRate: "47%", winRateNum: 47, spend: "$0.77", spendNum: 0.77 },
      ],
      alerts: [
        { severity: "positive", title: "Raid event reactivated lapsed players", meta: "7-day returning user cohort is up 12.2%." },
        { severity: "warning", title: "India server load rising", meta: "Raid window overlap pushed CPU into caution territory." },
        { severity: "positive", title: "Mythic Pass upsell improved", meta: "Offer sequencing lifted completion by 4.9%." },
      ],
    },
    "30D": {
      stats: [
        { label: "MAU", value: "9.7M", numericValue: 9.7, unit: "M", delta: "+14.6%", note: "expansion launch still carrying", tone: "positive", sparkline: [7.9, 8.2, 8.5, 8.8, 9.1, 9.4, 9.7] },
        { label: "Revenue", value: "$19.6M", numericValue: 19.6, unit: "$M", delta: "+10.2%", note: "raid and pass purchases both strong", tone: "positive", sparkline: [16.4, 17.0, 17.6, 18.1, 18.6, 19.1, 19.6] },
        { label: "D30 Retention", value: "11.2%", numericValue: 11.2, unit: "%", delta: "+1.6%", note: "best in portfolio", tone: "positive", sparkline: [9.4, 9.7, 10.0, 10.3, 10.7, 11.0, 11.2] },
        { label: "Avg Session", value: "28.7m", numericValue: 28.7, unit: "m", delta: "+2.7%", note: "healthy cooperative depth", tone: "neutral", sparkline: [26.8, 27.2, 27.5, 27.8, 28.1, 28.4, 28.7] },
      ],
      trend: [118, 123, 129, 137, 143, 151, 158],
      trendLabels: ["W1", "W2", "W3", "W4", "W5", "W6", "W7"],
      trendChange: "+15.8%",
      modeRevenue: [
        { mode: "Guild Raids", revenue: 15.9 },
        { mode: "Mythic Pass", revenue: 13.6 },
        { mode: "Crafting Shop", revenue: 11.1 },
        { mode: "Arena PvP", revenue: 8.4 },
      ],
      regions: [
        { name: "North America", matches: "61.1M", latency: "42 ms", hot: false },
        { name: "Europe", matches: "58.4M", latency: "46 ms", hot: false },
        { name: "India", matches: "42.6M", latency: "60 ms", hot: true },
        { name: "South Korea", matches: "33.9M", latency: "35 ms", hot: false },
      ],
      cohorts: [
        { name: "Day 1", value: 47.2 },
        { name: "Day 3", value: 32.4 },
        { name: "Day 7", value: 23.1 },
        { name: "Day 30", value: 11.2 },
      ],
      sessions: [
        { segment: "Guild Raids", session: "41m", sessionMin: 41, winRate: "60%", winRateNum: 60, spend: "$5.01", spendNum: 5.01 },
        { segment: "Crafting Loop", session: "27m", sessionMin: 27, winRate: "55%", winRateNum: 55, spend: "$3.38", spendNum: 3.38 },
        { segment: "Arena PvP", session: "19m", sessionMin: 19, winRate: "51%", winRateNum: 51, spend: "$2.14", spendNum: 2.14 },
        { segment: "Returning Users", session: "24m", sessionMin: 24, winRate: "56%", winRateNum: 56, spend: "$2.76", spendNum: 2.76 },
      ],
      alerts: [
        { severity: "positive", title: "Expansion cohorts remain strong", meta: "Late-month retention is outperforming forecast by 1.6 points." },
        { severity: "warning", title: "India concurrency nearing threshold", meta: "Autoscaling is holding, but headroom is narrowing." },
        { severity: "positive", title: "Crafting shop bundle mix improved", meta: "Higher-tier bundles drove more premium purchases." },
      ],
    },
  },

  /* ══════════════════════════════════════════════════════════
     Shadow Protocol  —  tactical stealth shooter
  ══════════════════════════════════════════════════════════ */
  "Shadow Protocol": {
    "7D": {
      stats: [
        { label: "DAU", value: "1.22M", numericValue: 1.22, unit: "M", delta: "+5.1%", note: "ops-season boost", tone: "positive", sparkline: [0.98, 1.02, 1.07, 1.10, 1.15, 1.19, 1.22] },
        { label: "ARPDAU", value: "$2.08", numericValue: 2.08, unit: "$", delta: "+3.6%", note: "weapon skin conversions up", tone: "positive", sparkline: [1.82, 1.88, 1.93, 1.97, 2.01, 2.05, 2.08] },
        { label: "D1 Retention", value: "44.2%", numericValue: 44.2, unit: "%", delta: "+2.3%", note: "faster matchmaking improving", tone: "positive", sparkline: [41.0, 41.6, 42.2, 42.8, 43.3, 43.8, 44.2] },
        { label: "Avg Mission", value: "22.1m", numericValue: 22.1, unit: "m", delta: "+1.4%", note: "longer ops loops", tone: "neutral", sparkline: [20.6, 20.9, 21.2, 21.4, 21.7, 21.9, 22.1] },
      ],
      trend: [88, 94, 99, 104, 108, 114, 120],
      trendLabels: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
      trendChange: "+10.2%",
      modeRevenue: [
        { mode: "Ops Pass", revenue: 3.1 },
        { mode: "Weapon Skins", revenue: 2.6 },
        { mode: "Elite Contracts", revenue: 2.0 },
        { mode: "Shadow Market", revenue: 1.4 },
      ],
      regions: [
        { name: "North America", matches: "10.4M", latency: "39 ms", hot: false },
        { name: "Europe", matches: "9.1M", latency: "44 ms", hot: false },
        { name: "Russia & CIS", matches: "5.6M", latency: "57 ms", hot: false },
        { name: "Latin America", matches: "4.2M", latency: "88 ms", hot: true },
      ],
      cohorts: [
        { name: "Day 1", value: 44.2 },
        { name: "Day 3", value: 30.1 },
        { name: "Day 7", value: 19.8 },
        { name: "Day 30", value: 9.4 },
      ],
      sessions: [
        { segment: "Ranked Ops", session: "26m", sessionMin: 26, winRate: "53%", winRateNum: 53, spend: "$3.44", spendNum: 3.44 },
        { segment: "Shadow Market", session: "18m", sessionMin: 18, winRate: "50%", winRateNum: 50, spend: "$1.88", spendNum: 1.88 },
        { segment: "Elite Contracts", session: "34m", sessionMin: 34, winRate: "58%", winRateNum: 58, spend: "$4.22", spendNum: 4.22 },
        { segment: "New Agents", session: "12m", sessionMin: 12, winRate: "44%", winRateNum: 44, spend: "$0.55", spendNum: 0.55 },
      ],
      alerts: [
        { severity: "positive", title: "Ops Pass sales ahead of forecast", meta: "Week-1 Ops Pass adoption exceeded target by 14.3%." },
        { severity: "warning", title: "Latin America queue times elevated", meta: "Average wait hit 2m 40s on weekends — capacity review needed." },
        { severity: "neutral", title: "Anti-cheat update deployed", meta: "New detection layer reduced flagged accounts by 8.2%." },
      ],
    },
    "30D": {
      stats: [
        { label: "MAU", value: "5.4M", numericValue: 5.4, unit: "M", delta: "+9.8%", note: "ops-season new signups", tone: "positive", sparkline: [4.4, 4.6, 4.8, 5.0, 5.1, 5.3, 5.4] },
        { label: "Revenue", value: "$11.6M", numericValue: 11.6, unit: "$M", delta: "+8.2%", note: "weapon skins driving growth", tone: "positive", sparkline: [9.8, 10.1, 10.5, 10.8, 11.1, 11.4, 11.6] },
        { label: "D30 Retention", value: "9.4%", numericValue: 9.4, unit: "%", delta: "+0.8%", note: "improving cohort stickiness", tone: "positive", sparkline: [8.2, 8.4, 8.7, 8.9, 9.0, 9.2, 9.4] },
        { label: "Avg Mission", value: "21.8m", numericValue: 21.8, unit: "m", delta: "+0.9%", note: "consistent session depth", tone: "neutral", sparkline: [20.8, 21.0, 21.2, 21.4, 21.6, 21.7, 21.8] },
      ],
      trend: [81, 86, 91, 96, 101, 107, 113],
      trendLabels: ["W1", "W2", "W3", "W4", "W5", "W6", "W7"],
      trendChange: "+11.9%",
      modeRevenue: [
        { mode: "Weapon Skins", revenue: 9.4 },
        { mode: "Ops Pass", revenue: 8.8 },
        { mode: "Elite Contracts", revenue: 7.2 },
        { mode: "Shadow Market", revenue: 5.1 },
      ],
      regions: [
        { name: "North America", matches: "41.3M", latency: "38 ms", hot: false },
        { name: "Europe", matches: "36.6M", latency: "43 ms", hot: false },
        { name: "Russia & CIS", matches: "22.8M", latency: "55 ms", hot: false },
        { name: "Latin America", matches: "16.9M", latency: "84 ms", hot: true },
      ],
      cohorts: [
        { name: "Day 1", value: 45.1 },
        { name: "Day 3", value: 30.8 },
        { name: "Day 7", value: 20.6 },
        { name: "Day 30", value: 9.4 },
      ],
      sessions: [
        { segment: "Elite Contracts", session: "36m", sessionMin: 36, winRate: "59%", winRateNum: 59, spend: "$4.38", spendNum: 4.38 },
        { segment: "Ranked Ops", session: "27m", sessionMin: 27, winRate: "53%", winRateNum: 53, spend: "$3.51", spendNum: 3.51 },
        { segment: "Shadow Market", session: "20m", sessionMin: 20, winRate: "51%", winRateNum: 51, spend: "$2.04", spendNum: 2.04 },
        { segment: "Returning Agents", session: "22m", sessionMin: 22, winRate: "55%", winRateNum: 55, spend: "$2.88", spendNum: 2.88 },
      ],
      alerts: [
        { severity: "positive", title: "Ops season boosted 30-day LTV", meta: "Season buyers show 22% higher LTV than non-buyers." },
        { severity: "warning", title: "LATAM server costs rising", meta: "Autoscale triggers averaging 3× per weekend peak." },
        { severity: "positive", title: "Weapon skin refresh driven strong revenue", meta: "New camo set cleared $1.4M in first 48 hours." },
      ],
    },
  },

  /* ══════════════════════════════════════════════════════════
     Stellar Conquest  —  4X space strategy
  ══════════════════════════════════════════════════════════ */
  "Stellar Conquest": {
    "7D": {
      stats: [
        { label: "DAU", value: "680K", numericValue: 680, unit: "K", delta: "+4.4%", note: "alliance event running", tone: "positive", sparkline: [592, 612, 628, 641, 653, 667, 680] },
        { label: "ARPDAU", value: "$2.71", numericValue: 2.71, unit: "$", delta: "+5.8%", note: "fleet packs converting", tone: "positive", sparkline: [2.38, 2.46, 2.52, 2.57, 2.62, 2.67, 2.71] },
        { label: "D1 Retention", value: "36.8%", numericValue: 36.8, unit: "%", delta: "-0.6%", note: "tutorial complexity flagged", tone: "negative", sparkline: [37.9, 37.6, 37.4, 37.2, 37.1, 36.9, 36.8] },
        { label: "Avg Session", value: "38.4m", numericValue: 38.4, unit: "m", delta: "+4.1%", note: "deep strategy loops", tone: "neutral", sparkline: [35.2, 35.8, 36.4, 37.0, 37.5, 38.0, 38.4] },
      ],
      trend: [62, 65, 67, 70, 73, 76, 80],
      trendLabels: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
      trendChange: "+7.6%",
      modeRevenue: [
        { mode: "Alliance Wars", revenue: 2.8 },
        { mode: "Fleet Packs", revenue: 2.2 },
        { mode: "Star Pass", revenue: 1.8 },
        { mode: "Terra Expansion", revenue: 1.3 },
      ],
      regions: [
        { name: "North America", matches: "6.2M", latency: "41 ms", hot: false },
        { name: "Europe", matches: "5.8M", latency: "46 ms", hot: false },
        { name: "East Asia", matches: "3.9M", latency: "44 ms", hot: false },
        { name: "Southeast Asia", matches: "2.6M", latency: "72 ms", hot: true },
      ],
      cohorts: [
        { name: "Day 1", value: 36.8 },
        { name: "Day 3", value: 24.4 },
        { name: "Day 7", value: 16.2 },
        { name: "Day 30", value: 8.1 },
      ],
      sessions: [
        { segment: "Alliance Wars", session: "48m", sessionMin: 48, winRate: "55%", winRateNum: 55, spend: "$5.12", spendNum: 5.12 },
        { segment: "Solo Campaign", session: "32m", sessionMin: 32, winRate: "61%", winRateNum: 61, spend: "$2.44", spendNum: 2.44 },
        { segment: "Fleet Battles", session: "26m", sessionMin: 26, winRate: "49%", winRateNum: 49, spend: "$2.88", spendNum: 2.88 },
        { segment: "New Commanders", session: "18m", sessionMin: 18, winRate: "43%", winRateNum: 43, spend: "$0.72", spendNum: 0.72 },
      ],
      alerts: [
        { severity: "warning", title: "D1 retention slipping on tutorial", meta: "Step 4 galaxy navigation exits up 6.8% week on week." },
        { severity: "positive", title: "Alliance Wars event pacing well", meta: "Engagement on day 3 of the event is 18% above last cycle." },
        { severity: "neutral", title: "Fleet Pack bundle mix shift", meta: "Mid-tier pack outselling premium — pricing review suggested." },
      ],
    },
    "30D": {
      stats: [
        { label: "MAU", value: "3.1M", numericValue: 3.1, unit: "M", delta: "+6.9%", note: "steady strategy audience", tone: "positive", sparkline: [2.6, 2.7, 2.8, 2.9, 2.9, 3.0, 3.1] },
        { label: "Revenue", value: "$9.2M", numericValue: 9.2, unit: "$M", delta: "+7.4%", note: "fleet and alliance synergies", tone: "positive", sparkline: [7.8, 8.0, 8.3, 8.5, 8.7, 9.0, 9.2] },
        { label: "D30 Retention", value: "8.1%", numericValue: 8.1, unit: "%", delta: "-0.2%", note: "typical strategy decay", tone: "warning", sparkline: [8.5, 8.4, 8.3, 8.3, 8.2, 8.2, 8.1] },
        { label: "Avg Session", value: "37.6m", numericValue: 37.6, unit: "m", delta: "+3.2%", note: "core base deeply engaged", tone: "neutral", sparkline: [34.6, 35.2, 35.8, 36.3, 36.7, 37.2, 37.6] },
      ],
      trend: [58, 61, 65, 68, 71, 75, 79],
      trendLabels: ["W1", "W2", "W3", "W4", "W5", "W6", "W7"],
      trendChange: "+9.4%",
      modeRevenue: [
        { mode: "Fleet Packs", revenue: 8.6 },
        { mode: "Alliance Wars", revenue: 7.8 },
        { mode: "Star Pass", revenue: 6.4 },
        { mode: "Terra Expansion", revenue: 4.9 },
      ],
      regions: [
        { name: "North America", matches: "24.6M", latency: "40 ms", hot: false },
        { name: "Europe", matches: "23.1M", latency: "45 ms", hot: false },
        { name: "East Asia", matches: "15.4M", latency: "43 ms", hot: false },
        { name: "Southeast Asia", matches: "10.2M", latency: "70 ms", hot: true },
      ],
      cohorts: [
        { name: "Day 1", value: 37.4 },
        { name: "Day 3", value: 25.1 },
        { name: "Day 7", value: 16.9 },
        { name: "Day 30", value: 8.1 },
      ],
      sessions: [
        { segment: "Alliance Wars", session: "51m", sessionMin: 51, winRate: "56%", winRateNum: 56, spend: "$5.44", spendNum: 5.44 },
        { segment: "Fleet Battles", session: "28m", sessionMin: 28, winRate: "50%", winRateNum: 50, spend: "$3.02", spendNum: 3.02 },
        { segment: "Solo Campaign", session: "33m", sessionMin: 33, winRate: "62%", winRateNum: 62, spend: "$2.58", spendNum: 2.58 },
        { segment: "Returning Commanders", session: "25m", sessionMin: 25, winRate: "57%", winRateNum: 57, spend: "$3.74", spendNum: 3.74 },
      ],
      alerts: [
        { severity: "positive", title: "Monthly fleet pack revenue record", meta: "Best-ever month for Fleet Pack purchases — up 19.4% MoM." },
        { severity: "warning", title: "Tutorial exit rate still elevated", meta: "D1 has not recovered — A/B test on simplified flow recommended." },
        { severity: "neutral", title: "SEA concurrency growing steadily", meta: "Region is 3rd largest and climbing — server review in Q3." },
      ],
    },
  },

  /* ══════════════════════════════════════════════════════════
     Iron Throne  —  medieval battle royale
  ══════════════════════════════════════════════════════════ */
  "Iron Throne": {
    "7D": {
      stats: [
        { label: "DAU", value: "1.56M", numericValue: 1.56, unit: "M", delta: "+7.8%", note: "castle siege event active", tone: "positive", sparkline: [1.28, 1.33, 1.38, 1.43, 1.48, 1.52, 1.56] },
        { label: "ARPDAU", value: "$1.74", numericValue: 1.74, unit: "$", delta: "+6.1%", note: "armour cosmetics popular", tone: "positive", sparkline: [1.52, 1.57, 1.61, 1.65, 1.68, 1.71, 1.74] },
        { label: "D1 Retention", value: "41.1%", numericValue: 41.1, unit: "%", delta: "+1.8%", note: "siege tutorial improved", tone: "positive", sparkline: [38.6, 39.1, 39.6, 40.0, 40.4, 40.8, 41.1] },
        { label: "Avg Match", value: "16.8m", numericValue: 16.8, unit: "m", delta: "+0.7%", note: "stable battleground pacing", tone: "neutral", sparkline: [16.1, 16.2, 16.4, 16.5, 16.6, 16.7, 16.8] },
      ],
      trend: [104, 109, 114, 118, 124, 130, 136],
      trendLabels: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
      trendChange: "+9.3%",
      modeRevenue: [
        { mode: "Siege Wars", revenue: 3.8 },
        { mode: "Crown Pass", revenue: 3.1 },
        { mode: "Armour Forge", revenue: 2.5 },
        { mode: "Kingdom Draft", revenue: 1.7 },
      ],
      regions: [
        { name: "Europe", matches: "13.8M", latency: "42 ms", hot: false },
        { name: "North America", matches: "12.1M", latency: "38 ms", hot: false },
        { name: "Middle East", matches: "7.4M", latency: "68 ms", hot: true },
        { name: "India", matches: "6.9M", latency: "63 ms", hot: true },
      ],
      cohorts: [
        { name: "Day 1", value: 41.1 },
        { name: "Day 3", value: 27.4 },
        { name: "Day 7", value: 18.1 },
        { name: "Day 30", value: 8.6 },
      ],
      sessions: [
        { segment: "Siege Wars", session: "22m", sessionMin: 22, winRate: "52%", winRateNum: 52, spend: "$3.84", spendNum: 3.84 },
        { segment: "Kingdom Draft", session: "14m", sessionMin: 14, winRate: "48%", winRateNum: 48, spend: "$1.62", spendNum: 1.62 },
        { segment: "Armour Forge", session: "19m", sessionMin: 19, winRate: "56%", winRateNum: 56, spend: "$2.44", spendNum: 2.44 },
        { segment: "New Knights", session: "10m", sessionMin: 10, winRate: "44%", winRateNum: 44, spend: "$0.48", spendNum: 0.48 },
      ],
      alerts: [
        { severity: "positive", title: "Castle Siege event exceeding targets", meta: "Concurrent players during siege windows up 21% vs last event." },
        { severity: "warning", title: "Middle East latency above SLA", meta: "Avg 68ms — dedicated regional server being evaluated." },
        { severity: "warning", title: "India player growth outpacing infra", meta: "Two autoscale overruns in the past 72 hours." },
      ],
    },
    "30D": {
      stats: [
        { label: "MAU", value: "7.2M", numericValue: 7.2, unit: "M", delta: "+12.4%", note: "fastest growing new title", tone: "positive", sparkline: [5.9, 6.2, 6.4, 6.6, 6.8, 7.0, 7.2] },
        { label: "Revenue", value: "$13.4M", numericValue: 13.4, unit: "$M", delta: "+11.6%", note: "crown pass + siege synergy", tone: "positive", sparkline: [11.0, 11.4, 11.8, 12.2, 12.6, 13.0, 13.4] },
        { label: "D30 Retention", value: "8.6%", numericValue: 8.6, unit: "%", delta: "+1.1%", note: "best first-month cohort", tone: "positive", sparkline: [7.1, 7.4, 7.6, 7.9, 8.1, 8.4, 8.6] },
        { label: "Avg Match", value: "16.5m", numericValue: 16.5, unit: "m", delta: "+0.5%", note: "consistent action loops", tone: "neutral", sparkline: [15.8, 15.9, 16.1, 16.2, 16.3, 16.4, 16.5] },
      ],
      trend: [96, 102, 108, 114, 121, 128, 135],
      trendLabels: ["W1", "W2", "W3", "W4", "W5", "W6", "W7"],
      trendChange: "+13.8%",
      modeRevenue: [
        { mode: "Crown Pass", revenue: 12.2 },
        { mode: "Siege Wars", revenue: 10.6 },
        { mode: "Armour Forge", revenue: 8.9 },
        { mode: "Kingdom Draft", revenue: 6.4 },
      ],
      regions: [
        { name: "Europe", matches: "54.8M", latency: "41 ms", hot: false },
        { name: "North America", matches: "48.2M", latency: "37 ms", hot: false },
        { name: "Middle East", matches: "29.6M", latency: "66 ms", hot: true },
        { name: "India", matches: "27.4M", latency: "61 ms", hot: true },
      ],
      cohorts: [
        { name: "Day 1", value: 42.2 },
        { name: "Day 3", value: 28.4 },
        { name: "Day 7", value: 18.9 },
        { name: "Day 30", value: 8.6 },
      ],
      sessions: [
        { segment: "Siege Wars", session: "24m", sessionMin: 24, winRate: "53%", winRateNum: 53, spend: "$3.98", spendNum: 3.98 },
        { segment: "Armour Forge", session: "20m", sessionMin: 20, winRate: "57%", winRateNum: 57, spend: "$2.56", spendNum: 2.56 },
        { segment: "Kingdom Draft", session: "15m", sessionMin: 15, winRate: "49%", winRateNum: 49, spend: "$1.74", spendNum: 1.74 },
        { segment: "Returning Knights", session: "18m", sessionMin: 18, winRate: "54%", winRateNum: 54, spend: "$2.12", spendNum: 2.12 },
      ],
      alerts: [
        { severity: "positive", title: "Iron Throne is portfolio's fastest grower", meta: "MAU growth rate leads all titles for the second month running." },
        { severity: "warning", title: "MENA infrastructure plan needed", meta: "Region showing 40%+ MoM growth with no dedicated infra yet." },
        { severity: "positive", title: "Crown Pass 30-day completion strong", meta: "67% of pass buyers completed tier 40+ — healthy engagement signal." },
      ],
    },
  },

  /* ══════════════════════════════════════════════════════════
     PUBG  —  battle royale, PC & console
  ══════════════════════════════════════════════════════════ */
  "PUBG": {
    "7D": {
      stats: [
        { label: "DAU", value: "2.94M", numericValue: 2.94, unit: "M", delta: "+4.8%", note: "Ranked Season S29 active", tone: "positive", sparkline: [2.52, 2.61, 2.69, 2.76, 2.82, 2.88, 2.94] },
        { label: "ARPDAU", value: "$1.46", numericValue: 1.46, unit: "$", delta: "+3.2%", note: "Battlegrounds Plus subs up", tone: "positive", sparkline: [1.28, 1.32, 1.36, 1.39, 1.42, 1.44, 1.46] },
        { label: "D1 Retention", value: "39.6%", numericValue: 39.6, unit: "%", delta: "-0.8%", note: "new-player onboarding friction", tone: "negative", sparkline: [40.8, 40.6, 40.2, 40.1, 39.9, 39.7, 39.6] },
        { label: "Avg Match", value: "28.4m", numericValue: 28.4, unit: "m", delta: "+1.1%", note: "BR loop depth healthy", tone: "neutral", sparkline: [27.1, 27.4, 27.7, 27.9, 28.1, 28.3, 28.4] },
      ],
      trend: [182, 192, 204, 216, 228, 238, 246],
      trendLabels: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
      trendChange: "+7.2%",
      modeRevenue: [
        { mode: "Royale Pass", revenue: 6.8 },
        { mode: "G-Coin Packs", revenue: 5.4 },
        { mode: "Battlegrounds+", revenue: 4.1 },
        { mode: "Weapon Finishes", revenue: 3.2 },
      ],
      regions: [
        { name: "East Asia", matches: "28.4M", latency: "38 ms", hot: false },
        { name: "Europe", matches: "21.6M", latency: "44 ms", hot: false },
        { name: "North America", matches: "18.2M", latency: "40 ms", hot: false },
        { name: "South Asia", matches: "14.8M", latency: "66 ms", hot: true },
      ],
      cohorts: [
        { name: "Day 1", value: 39.6 },
        { name: "Day 3", value: 26.8 },
        { name: "Day 7", value: 17.4 },
        { name: "Day 30", value: 8.2 },
      ],
      sessions: [
        { segment: "Ranked Erangel", session: "32m", sessionMin: 32, winRate: "4%", winRateNum: 4, spend: "$3.88", spendNum: 3.88 },
        { segment: "TDM Modes", session: "14m", sessionMin: 14, winRate: "51%", winRateNum: 51, spend: "$1.22", spendNum: 1.22 },
        { segment: "Miramar Ranked", session: "30m", sessionMin: 30, winRate: "3%", winRateNum: 3, spend: "$2.94", spendNum: 2.94 },
        { segment: "New Players", session: "10m", sessionMin: 10, winRate: "1%", winRateNum: 1, spend: "$0.38", spendNum: 0.38 },
      ],
      alerts: [
        { severity: "positive", title: "S29 Royale Pass week-1 adoption strong", meta: "Pass sales up 11.4% vs S28 same-period benchmark." },
        { severity: "warning", title: "South Asia server load during peak", meta: "Weekend peak matchmaking queues averaging 90s — near capacity." },
        { severity: "negative", title: "D1 retention softening for new accounts", meta: "Tutorial skip rate at 62% — tutorial redesign in backlog." },
      ],
    },
    "30D": {
      stats: [
        { label: "MAU", value: "13.2M", numericValue: 13.2, unit: "M", delta: "+6.4%", note: "Season launch effect", tone: "positive", sparkline: [11.2, 11.6, 12.0, 12.4, 12.7, 13.0, 13.2] },
        { label: "Revenue", value: "$22.8M", numericValue: 22.8, unit: "$M", delta: "+8.1%", note: "Royale Pass + G-Coin uplift", tone: "positive", sparkline: [19.2, 19.8, 20.4, 21.0, 21.6, 22.2, 22.8] },
        { label: "D30 Retention", value: "8.2%", numericValue: 8.2, unit: "%", delta: "-0.4%", note: "cohort aging trend", tone: "warning", sparkline: [8.8, 8.7, 8.6, 8.5, 8.4, 8.3, 8.2] },
        { label: "Avg Match", value: "27.9m", numericValue: 27.9, unit: "m", delta: "+0.6%", note: "stable battle royale depth", tone: "neutral", sparkline: [27.1, 27.2, 27.4, 27.5, 27.7, 27.8, 27.9] },
      ],
      trend: [168, 178, 190, 202, 214, 226, 238],
      trendLabels: ["W1", "W2", "W3", "W4", "W5", "W6", "W7"],
      trendChange: "+9.8%",
      modeRevenue: [
        { mode: "Royale Pass", revenue: 24.4 },
        { mode: "G-Coin Packs", revenue: 19.8 },
        { mode: "Battlegrounds+", revenue: 14.6 },
        { mode: "Weapon Finishes", revenue: 11.2 },
      ],
      regions: [
        { name: "East Asia", matches: "112.6M", latency: "37 ms", hot: false },
        { name: "Europe", matches: "86.2M", latency: "43 ms", hot: false },
        { name: "North America", matches: "72.8M", latency: "39 ms", hot: false },
        { name: "South Asia", matches: "59.4M", latency: "64 ms", hot: true },
      ],
      cohorts: [
        { name: "Day 1", value: 40.2 },
        { name: "Day 3", value: 27.4 },
        { name: "Day 7", value: 18.1 },
        { name: "Day 30", value: 8.2 },
      ],
      sessions: [
        { segment: "Ranked Erangel", session: "33m", sessionMin: 33, winRate: "4%", winRateNum: 4, spend: "$4.01", spendNum: 4.01 },
        { segment: "Miramar Ranked", session: "31m", sessionMin: 31, winRate: "3%", winRateNum: 3, spend: "$3.12", spendNum: 3.12 },
        { segment: "TDM Modes", session: "15m", sessionMin: 15, winRate: "51%", winRateNum: 51, spend: "$1.34", spendNum: 1.34 },
        { segment: "Returning Players", session: "24m", sessionMin: 24, winRate: "3%", winRateNum: 3, spend: "$2.64", spendNum: 2.64 },
      ],
      alerts: [
        { severity: "positive", title: "Best S29 Month-1 revenue on record", meta: "Surpassed S28 by 8.1% — driven by G-Coin promotional bundle." },
        { severity: "warning", title: "South Asia infra headroom tightening", meta: "Weekend concurrency consistently at 94% of provisioned capacity." },
        { severity: "neutral", title: "Cheating reports stable", meta: "AI ban wave cleared 140K accounts — community sentiment improving." },
      ],
    },
  },

  /* ══════════════════════════════════════════════════════════
     BGMI  —  Battlegrounds Mobile India
  ══════════════════════════════════════════════════════════ */
  "BGMI": {
    "7D": {
      stats: [
        { label: "DAU", value: "4.62M", numericValue: 4.62, unit: "M", delta: "+8.6%", note: "C6S17 Royal Pass week-1", tone: "positive", sparkline: [3.88, 4.04, 4.18, 4.31, 4.44, 4.54, 4.62] },
        { label: "ARPDAU", value: "$0.68", numericValue: 0.68, unit: "$", delta: "+4.4%", note: "UC packs strong on weekends", tone: "positive", sparkline: [0.58, 0.60, 0.62, 0.64, 0.66, 0.67, 0.68] },
        { label: "D1 Retention", value: "48.2%", numericValue: 48.2, unit: "%", delta: "+3.1%", note: "best-in-class mobile onboarding", tone: "positive", sparkline: [44.8, 45.6, 46.2, 46.8, 47.3, 47.8, 48.2] },
        { label: "Avg Session", value: "34.2m", numericValue: 34.2, unit: "m", delta: "+2.4%", note: "deep mobile BR engagement", tone: "neutral", sparkline: [31.8, 32.3, 32.8, 33.3, 33.6, 33.9, 34.2] },
      ],
      trend: [312, 328, 344, 362, 378, 396, 412],
      trendLabels: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
      trendChange: "+11.4%",
      modeRevenue: [
        { mode: "Royal Pass M", revenue: 4.2 },
        { mode: "UC Packs", revenue: 3.8 },
        { mode: "Outfit Draws", revenue: 3.1 },
        { mode: "Premium Crates", revenue: 2.4 },
      ],
      regions: [
        { name: "India Tier-1", matches: "48.6M", latency: "42 ms", hot: false },
        { name: "India Tier-2", matches: "62.4M", latency: "58 ms", hot: true },
        { name: "India Tier-3", matches: "38.8M", latency: "74 ms", hot: true },
        { name: "Indian Diaspora", matches: "8.2M", latency: "86 ms", hot: false },
      ],
      cohorts: [
        { name: "Day 1", value: 48.2 },
        { name: "Day 3", value: 34.6 },
        { name: "Day 7", value: 24.1 },
        { name: "Day 30", value: 12.8 },
      ],
      sessions: [
        { segment: "Classic Ranked", session: "38m", sessionMin: 38, winRate: "3%", winRateNum: 3, spend: "$1.84", spendNum: 1.84 },
        { segment: "Arcade Modes", session: "14m", sessionMin: 14, winRate: "49%", winRateNum: 49, spend: "$0.42", spendNum: 0.42 },
        { segment: "Conqueror Push", session: "42m", sessionMin: 42, winRate: "2%", winRateNum: 2, spend: "$3.22", spendNum: 3.22 },
        { segment: "New Players", session: "18m", sessionMin: 18, winRate: "2%", winRateNum: 2, spend: "$0.28", spendNum: 0.28 },
      ],
      alerts: [
        { severity: "positive", title: "BGMI highest DAU since relaunch", meta: "4.62M DAU marks an all-time high for the post-ban era." },
        { severity: "warning", title: "Tier-2 & 3 city server saturation", meta: "Jio and BSNL corridor latency hitting 74ms+ during peak hours." },
        { severity: "positive", title: "Conqueror season competition spiking engagement", meta: "Top 500 leaderboard views up 34% vs previous cycle." },
      ],
    },
    "30D": {
      stats: [
        { label: "MAU", value: "24.6M", numericValue: 24.6, unit: "M", delta: "+14.2%", note: "fastest growth in South Asia", tone: "positive", sparkline: [19.8, 20.6, 21.4, 22.2, 23.0, 23.8, 24.6] },
        { label: "Revenue", value: "$18.4M", numericValue: 18.4, unit: "$M", delta: "+11.8%", note: "UC and Royal Pass uplift", tone: "positive", sparkline: [15.2, 15.8, 16.4, 17.0, 17.6, 18.0, 18.4] },
        { label: "D30 Retention", value: "12.8%", numericValue: 12.8, unit: "%", delta: "+2.2%", note: "best retention in mobile BR", tone: "positive", sparkline: [10.2, 10.8, 11.2, 11.6, 12.0, 12.4, 12.8] },
        { label: "Avg Session", value: "33.4m", numericValue: 33.4, unit: "m", delta: "+1.8%", note: "increasing session commitment", tone: "neutral", sparkline: [31.2, 31.6, 32.0, 32.4, 32.8, 33.1, 33.4] },
      ],
      trend: [288, 306, 324, 344, 362, 382, 402],
      trendLabels: ["W1", "W2", "W3", "W4", "W5", "W6", "W7"],
      trendChange: "+13.6%",
      modeRevenue: [
        { mode: "UC Packs", revenue: 14.8 },
        { mode: "Royal Pass M", revenue: 12.6 },
        { mode: "Outfit Draws", revenue: 9.8 },
        { mode: "Premium Crates", revenue: 7.4 },
      ],
      regions: [
        { name: "India Tier-1", matches: "194.2M", latency: "41 ms", hot: false },
        { name: "India Tier-2", matches: "248.8M", latency: "56 ms", hot: true },
        { name: "India Tier-3", matches: "154.4M", latency: "72 ms", hot: true },
        { name: "Indian Diaspora", matches: "32.6M", latency: "84 ms", hot: false },
      ],
      cohorts: [
        { name: "Day 1", value: 48.8 },
        { name: "Day 3", value: 35.2 },
        { name: "Day 7", value: 24.8 },
        { name: "Day 30", value: 12.8 },
      ],
      sessions: [
        { segment: "Conqueror Push", session: "44m", sessionMin: 44, winRate: "2%", winRateNum: 2, spend: "$3.44", spendNum: 3.44 },
        { segment: "Classic Ranked", session: "39m", sessionMin: 39, winRate: "3%", winRateNum: 3, spend: "$1.96", spendNum: 1.96 },
        { segment: "Arcade Modes", session: "15m", sessionMin: 15, winRate: "50%", winRateNum: 50, spend: "$0.48", spendNum: 0.48 },
        { segment: "Returning Vets", session: "32m", sessionMin: 32, winRate: "4%", winRateNum: 4, spend: "$2.18", spendNum: 2.18 },
      ],
      alerts: [
        { severity: "positive", title: "BGMI tops India mobile revenue chart", meta: "Crossed #1 grossing on Play Store for 3rd consecutive week." },
        { severity: "warning", title: "Tier-2/3 infrastructure investment needed", meta: "62%+ of matches originate outside metros — server plan overdue." },
        { severity: "positive", title: "Royal Pass completion rates at record", meta: "74% of RP buyers hit tier 50 — highest ever for the title." },
      ],
    },
  },

  /* ══════════════════════════════════════════════════════════
     Free Fire  —  battle royale, mobile-first
  ══════════════════════════════════════════════════════════ */
  "Free Fire": {
    "7D": {
      stats: [
        { label: "DAU", value: "8.14M", numericValue: 8.14, unit: "M", delta: "+5.6%", note: "OB44 patch live boost", tone: "positive", sparkline: [6.98, 7.22, 7.44, 7.62, 7.80, 7.98, 8.14] },
        { label: "ARPDAU", value: "$0.42", numericValue: 0.42, unit: "$", delta: "+2.8%", note: "Diamond packs converting", tone: "positive", sparkline: [0.36, 0.37, 0.38, 0.39, 0.40, 0.41, 0.42] },
        { label: "D1 Retention", value: "52.4%", numericValue: 52.4, unit: "%", delta: "+4.2%", note: "10-min match loop winning new users", tone: "positive", sparkline: [48.2, 49.1, 49.8, 50.6, 51.2, 51.8, 52.4] },
        { label: "Avg Match", value: "10.8m", numericValue: 10.8, unit: "m", delta: "-0.4%", note: "tight mobile-first loop", tone: "neutral", sparkline: [11.2, 11.1, 11.0, 10.9, 10.9, 10.8, 10.8] },
      ],
      trend: [622, 648, 672, 698, 724, 752, 776],
      trendLabels: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
      trendChange: "+10.6%",
      modeRevenue: [
        { mode: "Elite Pass", revenue: 5.8 },
        { mode: "Diamond Packs", revenue: 5.2 },
        { mode: "Character Bundles", revenue: 4.4 },
        { mode: "Pet System", revenue: 2.8 },
      ],
      regions: [
        { name: "Southeast Asia", matches: "82.4M", latency: "48 ms", hot: false },
        { name: "Latin America", matches: "64.8M", latency: "76 ms", hot: true },
        { name: "South Asia", matches: "58.2M", latency: "62 ms", hot: true },
        { name: "Middle East & Africa", matches: "44.6M", latency: "82 ms", hot: true },
      ],
      cohorts: [
        { name: "Day 1", value: 52.4 },
        { name: "Day 3", value: 36.8 },
        { name: "Day 7", value: 26.2 },
        { name: "Day 30", value: 13.6 },
      ],
      sessions: [
        { segment: "Battle Royale", session: "12m", sessionMin: 12, winRate: "2%", winRateNum: 2, spend: "$0.88", spendNum: 0.88 },
        { segment: "Clash Squad", session: "8m", sessionMin: 8, winRate: "50%", winRateNum: 50, spend: "$0.52", spendNum: 0.52 },
        { segment: "Ranked Mode", session: "14m", sessionMin: 14, winRate: "2%", winRateNum: 2, spend: "$1.24", spendNum: 1.24 },
        { segment: "New Players", session: "7m", sessionMin: 7, winRate: "1%", winRateNum: 1, spend: "$0.18", spendNum: 0.18 },
      ],
      alerts: [
        { severity: "positive", title: "OB44 patch drove record week", meta: "New character Sonia hit top-5 in spend within 48h of release." },
        { severity: "warning", title: "LATAM CDN latency spikes on weekends", meta: "Brazil and Mexico corridors hitting 82ms+ during peak hours." },
        { severity: "warning", title: "MEA server capacity needs expansion", meta: "Growing player base in Nigeria and Egypt straining current infra." },
      ],
    },
    "30D": {
      stats: [
        { label: "MAU", value: "48.2M", numericValue: 48.2, unit: "M", delta: "+8.4%", note: "largest mobile BR player base", tone: "positive", sparkline: [41.8, 43.2, 44.4, 45.6, 46.6, 47.4, 48.2] },
        { label: "Revenue", value: "$32.4M", numericValue: 32.4, unit: "$M", delta: "+9.6%", note: "Elite Pass + Diamond uplift", tone: "positive", sparkline: [27.6, 28.4, 29.4, 30.2, 31.0, 31.8, 32.4] },
        { label: "D30 Retention", value: "13.6%", numericValue: 13.6, unit: "%", delta: "+1.8%", note: "best in portfolio", tone: "positive", sparkline: [11.4, 11.8, 12.2, 12.6, 13.0, 13.3, 13.6] },
        { label: "Avg Match", value: "10.6m", numericValue: 10.6, unit: "m", delta: "-0.6%", note: "intentional short-loop design", tone: "neutral", sparkline: [11.2, 11.0, 10.9, 10.8, 10.7, 10.7, 10.6] },
      ],
      trend: [578, 604, 632, 660, 692, 724, 754],
      trendLabels: ["W1", "W2", "W3", "W4", "W5", "W6", "W7"],
      trendChange: "+12.2%",
      modeRevenue: [
        { mode: "Diamond Packs", revenue: 19.4 },
        { mode: "Elite Pass", revenue: 18.2 },
        { mode: "Character Bundles", revenue: 14.8 },
        { mode: "Pet System", revenue: 9.6 },
      ],
      regions: [
        { name: "Southeast Asia", matches: "328.6M", latency: "47 ms", hot: false },
        { name: "Latin America", matches: "258.4M", latency: "74 ms", hot: true },
        { name: "South Asia", matches: "232.8M", latency: "60 ms", hot: true },
        { name: "Middle East & Africa", matches: "178.4M", latency: "80 ms", hot: true },
      ],
      cohorts: [
        { name: "Day 1", value: 53.1 },
        { name: "Day 3", value: 37.4 },
        { name: "Day 7", value: 26.8 },
        { name: "Day 30", value: 13.6 },
      ],
      sessions: [
        { segment: "Ranked Mode", session: "15m", sessionMin: 15, winRate: "2%", winRateNum: 2, spend: "$1.32", spendNum: 1.32 },
        { segment: "Clash Squad", session: "9m", sessionMin: 9, winRate: "51%", winRateNum: 51, spend: "$0.56", spendNum: 0.56 },
        { segment: "Battle Royale", session: "12m", sessionMin: 12, winRate: "2%", winRateNum: 2, spend: "$0.92", spendNum: 0.92 },
        { segment: "High Spenders", session: "18m", sessionMin: 18, winRate: "3%", winRateNum: 3, spend: "$4.84", spendNum: 4.84 },
      ],
      alerts: [
        { severity: "positive", title: "Free Fire MAU at all-time high", meta: "48.2M MAU is the highest recorded monthly active count." },
        { severity: "warning", title: "MEA region needs dedicated infra", meta: "Sub-Saharan Africa growing 28% MoM with no regional server node." },
        { severity: "positive", title: "Elite Pass completion driving spend", meta: "Pass buyers spend 4.8× more than non-buyers during the month." },
      ],
    },
  },

  /* ══════════════════════════════════════════════════════════
     Clash of Clans  —  strategy, mobile
  ══════════════════════════════════════════════════════════ */
  "Clash of Clans": {
    "7D": {
      stats: [
        { label: "DAU", value: "6.82M", numericValue: 6.82, unit: "M", delta: "+3.8%", note: "Clan Capital raid weekend", tone: "positive", sparkline: [5.98, 6.18, 6.32, 6.46, 6.58, 6.70, 6.82] },
        { label: "ARPDAU", value: "$1.88", numericValue: 1.88, unit: "$", delta: "+2.6%", note: "Builder Base upgrade packs", tone: "positive", sparkline: [1.68, 1.72, 1.76, 1.80, 1.83, 1.86, 1.88] },
        { label: "D1 Retention", value: "44.8%", numericValue: 44.8, unit: "%", delta: "+1.2%", note: "revamped tutorial village", tone: "positive", sparkline: [42.8, 43.2, 43.6, 44.0, 44.3, 44.6, 44.8] },
        { label: "Avg Session", value: "16.4m", numericValue: 16.4, unit: "m", delta: "+0.4%", note: "builder timer drives returns", tone: "neutral", sparkline: [15.8, 15.9, 16.0, 16.1, 16.2, 16.3, 16.4] },
      ],
      trend: [488, 508, 524, 542, 556, 572, 588],
      trendLabels: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
      trendChange: "+6.4%",
      modeRevenue: [
        { mode: "Gold Pass", revenue: 8.4 },
        { mode: "Resource Packs", revenue: 7.2 },
        { mode: "Builder Packs", revenue: 6.1 },
        { mode: "Magic Items", revenue: 4.8 },
      ],
      regions: [
        { name: "North America", matches: "62.4M", latency: "36 ms", hot: false },
        { name: "Europe", matches: "58.8M", latency: "42 ms", hot: false },
        { name: "East Asia", matches: "38.6M", latency: "40 ms", hot: false },
        { name: "South Asia", matches: "24.2M", latency: "58 ms", hot: false },
      ],
      cohorts: [
        { name: "Day 1", value: 44.8 },
        { name: "Day 3", value: 32.4 },
        { name: "Day 7", value: 24.6 },
        { name: "Day 30", value: 16.2 },
      ],
      sessions: [
        { segment: "Clan War League", session: "22m", sessionMin: 22, winRate: "52%", winRateNum: 52, spend: "$3.44", spendNum: 3.44 },
        { segment: "Clan Capital", session: "18m", sessionMin: 18, winRate: "55%", winRateNum: 55, spend: "$2.88", spendNum: 2.88 },
        { segment: "Builder Base", session: "12m", sessionMin: 12, winRate: "50%", winRateNum: 50, spend: "$1.64", spendNum: 1.64 },
        { segment: "New Chiefs", session: "14m", sessionMin: 14, winRate: "60%", winRateNum: 60, spend: "$0.44", spendNum: 0.44 },
      ],
      alerts: [
        { severity: "positive", title: "Clan Capital raid weekend peaked DAU", meta: "Sunday Raid Weekend DAU hit 9.1M — highest since 2022." },
        { severity: "positive", title: "Builder Base 2.0 retaining new players", meta: "New chief 7-day retention improved from 21% to 24.6%." },
        { severity: "neutral", title: "Gold Pass renewal rate stable", meta: "Month-over-month Gold Pass renewal holding at 68%." },
      ],
    },
    "30D": {
      stats: [
        { label: "MAU", value: "36.4M", numericValue: 36.4, unit: "M", delta: "+5.2%", note: "steady evergreen growth", tone: "positive", sparkline: [32.2, 33.0, 33.8, 34.4, 35.0, 35.8, 36.4] },
        { label: "Revenue", value: "$44.6M", numericValue: 44.6, unit: "$M", delta: "+6.8%", note: "Gold Pass + resource bundles", tone: "positive", sparkline: [38.8, 40.0, 41.2, 42.2, 43.2, 44.0, 44.6] },
        { label: "D30 Retention", value: "16.2%", numericValue: 16.2, unit: "%", delta: "+0.8%", note: "best-in-class for casual strategy", tone: "positive", sparkline: [14.8, 15.2, 15.4, 15.6, 15.8, 16.0, 16.2] },
        { label: "Avg Session", value: "16.1m", numericValue: 16.1, unit: "m", delta: "+0.2%", note: "habitual short-session model", tone: "neutral", sparkline: [15.7, 15.8, 15.9, 15.9, 16.0, 16.0, 16.1] },
      ],
      trend: [452, 468, 486, 502, 518, 534, 552],
      trendLabels: ["W1", "W2", "W3", "W4", "W5", "W6", "W7"],
      trendChange: "+8.2%",
      modeRevenue: [
        { mode: "Gold Pass", revenue: 32.4 },
        { mode: "Resource Packs", revenue: 28.8 },
        { mode: "Builder Packs", revenue: 22.4 },
        { mode: "Magic Items", revenue: 18.6 },
      ],
      regions: [
        { name: "North America", matches: "248.4M", latency: "35 ms", hot: false },
        { name: "Europe", matches: "234.6M", latency: "41 ms", hot: false },
        { name: "East Asia", matches: "154.2M", latency: "39 ms", hot: false },
        { name: "South Asia", matches: "96.8M", latency: "56 ms", hot: false },
      ],
      cohorts: [
        { name: "Day 1", value: 45.4 },
        { name: "Day 3", value: 33.0 },
        { name: "Day 7", value: 25.2 },
        { name: "Day 30", value: 16.2 },
      ],
      sessions: [
        { segment: "Clan War League", session: "24m", sessionMin: 24, winRate: "53%", winRateNum: 53, spend: "$3.64", spendNum: 3.64 },
        { segment: "Clan Capital", session: "19m", sessionMin: 19, winRate: "56%", winRateNum: 56, spend: "$3.02", spendNum: 3.02 },
        { segment: "Builder Base", session: "13m", sessionMin: 13, winRate: "51%", winRateNum: 51, spend: "$1.78", spendNum: 1.78 },
        { segment: "Veteran Chiefs", session: "20m", sessionMin: 20, winRate: "57%", winRateNum: 57, spend: "$4.22", spendNum: 4.22 },
      ],
      alerts: [
        { severity: "positive", title: "CoC is top 3 grossing mobile game globally", meta: "$44.6M in 30 days puts CoC at #2 on iOS strategy chart." },
        { severity: "positive", title: "Gold Pass renewal at 13-month high", meta: "68.4% of lapsed subscribers returned — seasonal offer effective." },
        { severity: "neutral", title: "TH17 progression pacing reviewed", meta: "Median time-to-TH17 data being reviewed to tune resource drip." },
      ],
    },
  },

  /* ══════════════════════════════════════════════════════════
     Valorant  —  tactical FPS, PC
  ══════════════════════════════════════════════════════════ */
  "Valorant": {
    "7D": {
      stats: [
        { label: "DAU", value: "3.48M", numericValue: 3.48, unit: "M", delta: "+6.2%", note: "Episode 9 Act 2 launch", tone: "positive", sparkline: [2.92, 3.04, 3.16, 3.26, 3.34, 3.42, 3.48] },
        { label: "ARPDAU", value: "$2.24", numericValue: 2.24, unit: "$", delta: "+5.4%", note: "Premier + skin bundles", tone: "positive", sparkline: [1.94, 2.02, 2.08, 2.13, 2.18, 2.21, 2.24] },
        { label: "D1 Retention", value: "46.8%", numericValue: 46.8, unit: "%", delta: "+2.6%", note: "new agent tutorial smoother", tone: "positive", sparkline: [43.4, 44.0, 44.6, 45.2, 45.8, 46.4, 46.8] },
        { label: "Avg Match", value: "38.2m", numericValue: 38.2, unit: "m", delta: "+1.8%", note: "tactical depth holding", tone: "neutral", sparkline: [36.2, 36.8, 37.2, 37.6, 37.8, 38.0, 38.2] },
      ],
      trend: [242, 256, 272, 288, 302, 318, 332],
      trendLabels: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
      trendChange: "+9.6%",
      modeRevenue: [
        { mode: "Battle Pass", revenue: 7.8 },
        { mode: "Weapon Bundles", revenue: 7.2 },
        { mode: "Agent Contracts", revenue: 4.4 },
        { mode: "Radianite Points", revenue: 3.6 },
      ],
      regions: [
        { name: "North America", matches: "32.4M", latency: "38 ms", hot: false },
        { name: "Europe", matches: "28.8M", latency: "42 ms", hot: false },
        { name: "East Asia", matches: "22.6M", latency: "41 ms", hot: false },
        { name: "South Asia", matches: "12.4M", latency: "62 ms", hot: true },
      ],
      cohorts: [
        { name: "Day 1", value: 46.8 },
        { name: "Day 3", value: 32.4 },
        { name: "Day 7", value: 22.8 },
        { name: "Day 30", value: 11.4 },
      ],
      sessions: [
        { segment: "Competitive", session: "42m", sessionMin: 42, winRate: "50%", winRateNum: 50, spend: "$4.88", spendNum: 4.88 },
        { segment: "Unrated", session: "36m", sessionMin: 36, winRate: "50%", winRateNum: 50, spend: "$1.84", spendNum: 1.84 },
        { segment: "Spike Rush", session: "18m", sessionMin: 18, winRate: "50%", winRateNum: 50, spend: "$0.88", spendNum: 0.88 },
        { segment: "New Players", session: "24m", sessionMin: 24, winRate: "48%", winRateNum: 48, spend: "$0.42", spendNum: 0.42 },
      ],
      alerts: [
        { severity: "positive", title: "Ep9 Act2 agent Vyse driving sales", meta: "Vyse contract cleared $2.1M in week 1 — top 3 agent launch ever." },
        { severity: "warning", title: "South Asia ranked queue times", meta: "Immortal+ tier queues averaging 4m 20s — population imbalance." },
        { severity: "positive", title: "Premier mode Season 1 finals boosted viewership", meta: "In-game spectator count hit 820K during Premier Grand Finals." },
      ],
    },
    "30D": {
      stats: [
        { label: "MAU", value: "16.8M", numericValue: 16.8, unit: "M", delta: "+9.4%", note: "Act launch momentum continuing", tone: "positive", sparkline: [14.2, 14.8, 15.2, 15.6, 16.0, 16.4, 16.8] },
        { label: "Revenue", value: "$38.2M", numericValue: 38.2, unit: "$M", delta: "+10.8%", note: "Valorant Points + bundle sales", tone: "positive", sparkline: [32.4, 33.6, 34.6, 35.6, 36.4, 37.4, 38.2] },
        { label: "D30 Retention", value: "11.4%", numericValue: 11.4, unit: "%", delta: "+1.4%", note: "ranked system deepening play", tone: "positive", sparkline: [9.6, 10.0, 10.4, 10.7, 11.0, 11.2, 11.4] },
        { label: "Avg Match", value: "37.8m", numericValue: 37.8, unit: "m", delta: "+0.9%", note: "consistent competitive depth", tone: "neutral", sparkline: [36.4, 36.8, 37.0, 37.2, 37.4, 37.6, 37.8] },
      ],
      trend: [228, 242, 258, 274, 290, 308, 324],
      trendLabels: ["W1", "W2", "W3", "W4", "W5", "W6", "W7"],
      trendChange: "+11.6%",
      modeRevenue: [
        { mode: "Weapon Bundles", revenue: 28.4 },
        { mode: "Battle Pass", revenue: 24.8 },
        { mode: "Radianite Points", revenue: 14.2 },
        { mode: "Agent Contracts", revenue: 12.6 },
      ],
      regions: [
        { name: "North America", matches: "128.4M", latency: "37 ms", hot: false },
        { name: "Europe", matches: "114.6M", latency: "41 ms", hot: false },
        { name: "East Asia", matches: "89.8M", latency: "40 ms", hot: false },
        { name: "South Asia", matches: "49.4M", latency: "60 ms", hot: true },
      ],
      cohorts: [
        { name: "Day 1", value: 47.4 },
        { name: "Day 3", value: 33.2 },
        { name: "Day 7", value: 23.4 },
        { name: "Day 30", value: 11.4 },
      ],
      sessions: [
        { segment: "Competitive", session: "44m", sessionMin: 44, winRate: "50%", winRateNum: 50, spend: "$5.12", spendNum: 5.12 },
        { segment: "Unrated", session: "38m", sessionMin: 38, winRate: "50%", winRateNum: 50, spend: "$2.04", spendNum: 2.04 },
        { segment: "Premier Mode", session: "46m", sessionMin: 46, winRate: "50%", winRateNum: 50, spend: "$6.44", spendNum: 6.44 },
        { segment: "Spike Rush", session: "19m", sessionMin: 19, winRate: "50%", winRateNum: 50, spend: "$0.94", spendNum: 0.94 },
      ],
      alerts: [
        { severity: "positive", title: "Valorant #1 PC tactical shooter revenue", meta: "$38.2M tops CS2 and Rainbow Six Siege for the month." },
        { severity: "positive", title: "Premier Mode driving high-spender LTV", meta: "Premier players spend 3.2× the platform average per month." },
        { severity: "warning", title: "South Asia Radiant/Immortal queue imbalance", meta: "Top rank population too small for healthy matchmaking — MMR tuning needed." },
      ],
    },
  },
};

/* ─── State ─────────────────────────────────────────── */
const state = {
  game: "Nova Clash",
  range: "7D",
  sortCol: null,
  sortDir: 1,   // 1 = asc, -1 = desc
  dismissedAlerts: new Set(),
  autoRefreshInterval: null,
  lastUpdated: new Date(),
};

/* ─── DOM refs ──────────────────────────────────────── */
const elements = {
  gameFilters: document.querySelector("#gameFilters"),
  rangeFilters: document.querySelector("#rangeFilters"),
  statsGrid: document.querySelector("#statsGrid"),
  trendChart: document.querySelector("#trendChart"),
  trendBadge: document.querySelector("#trendBadge"),
  trendLegend: document.querySelector("#trendLegend"),
  modeRevenue: document.querySelector("#modeRevenue"),
  regionGrid: document.querySelector("#regionGrid"),
  cohortList: document.querySelector("#cohortList"),
  sessionTable: document.querySelector("#sessionTable"),
  alertsList: document.querySelector("#alertsList"),
};

/* ─── Tooltip ───────────────────────────────────────── */
let tooltip = null;
function getTooltip() {
  if (!tooltip) {
    tooltip = document.createElement("div");
    tooltip.id = "chart-tooltip";
    document.body.appendChild(tooltip);
  }
  return tooltip;
}

function showTooltip(evt, label, value) {
  const t = getTooltip();
  t.innerHTML = `<span class="tooltip-label">${label}</span><span class="tooltip-value">${value}</span>`;
  t.classList.add("visible");
  moveTooltip(evt);
}

function moveTooltip(evt) {
  const t = getTooltip();
  t.style.left = `${evt.clientX + 14}px`;
  t.style.top  = `${evt.clientY - 38}px`;
}

function hideTooltip() {
  getTooltip().classList.remove("visible");
}

/* ─── Filters ───────────────────────────────────────── */
function renderFilters() {
  const games = Object.keys(dashboardData);
  const ranges = ["7D", "30D"];

  elements.gameFilters.innerHTML = games
    .map(
      (game) =>
        `<button class="pill ${game === state.game ? "active" : ""}" data-game="${game}" id="pill-game-${game.replace(/\s+/g, "-")}">${game}</button>`
    )
    .join("");

  elements.rangeFilters.innerHTML = ranges
    .map(
      (range) =>
        `<button class="pill ${range === state.range ? "active" : ""}" data-range="${range}" id="pill-range-${range}">${range}</button>`
    )
    .join("");

  elements.gameFilters.querySelectorAll("[data-game]").forEach((button) => {
    button.addEventListener("click", () => {
      if (button.dataset.game === state.game) return;
      state.game = button.dataset.game;
      state.dismissedAlerts.clear();
      renderDashboard();
    });
  });

  elements.rangeFilters.querySelectorAll("[data-range]").forEach((button) => {
    button.addEventListener("click", () => {
      if (button.dataset.range === state.range) return;
      state.range = button.dataset.range;
      state.dismissedAlerts.clear();
      renderDashboard();
    });
  });
}

/* ─── Sparkline helper ──────────────────────────────── */
function buildSparklineSVG(points, tone) {
  const w = 64, h = 24;
  const max = Math.max(...points);
  const min = Math.min(...points);
  const span = Math.max(max - min, 0.001);
  const coords = points.map((v, i) => ({
    x: (i / (points.length - 1)) * w,
    y: h - ((v - min) / span) * h,
  }));
  const linePath = coords.map((p, i) => `${i === 0 ? "M" : "L"} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join(" ");
  const areaPath = `${linePath} L ${w} ${h} L 0 ${h} Z`;
  const colorMap = { positive: "#82ffc3", negative: "#ff6874", warning: "#ffbd59", neutral: "#52d6ff" };
  const color = colorMap[tone] || "#52d6ff";
  return `
    <svg viewBox="0 0 ${w} ${h}" class="sparkline" aria-hidden="true">
      <defs>
        <linearGradient id="sg-${tone}" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="${color}" stop-opacity="0.4"/>
          <stop offset="100%" stop-color="${color}" stop-opacity="0"/>
        </linearGradient>
      </defs>
      <path d="${areaPath}" fill="url(#sg-${tone})"/>
      <path d="${linePath}" fill="none" stroke="${color}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
    </svg>`;
}

/* ─── Stats Cards ───────────────────────────────────── */
function renderStats(data) {
  elements.statsGrid.innerHTML = data.stats
    .map(
      (stat) => `
        <article class="panel stat-card fade-in">
          <div class="stat-top">
            <div class="metric-label">${stat.label}</div>
            ${buildSparklineSVG(stat.sparkline, stat.tone)}
          </div>
          <div class="metric-value" data-target="${stat.numericValue}" data-unit="${stat.unit}">${stat.value}</div>
          <div class="metric-footnote">
            <span class="badge ${stat.tone}">${stat.delta}</span>
            <span class="metric-label">${stat.note}</span>
          </div>
        </article>
      `
    )
    .join("");
}

/* ─── Trend Chart ───────────────────────────────────── */
function renderTrend(data) {
  const points = data.trend;
  const width = 700;
  const height = 280;
  const padding = 28;
  const max = Math.max(...points);
  const min = Math.min(...points);
  const span = Math.max(max - min, 1);

  const coords = points.map((point, index) => {
    const x = padding + (index * (width - padding * 2)) / (points.length - 1);
    const y = height - padding - ((point - min) / span) * (height - padding * 2);
    return { x, y, value: point };
  });

  const linePath = coords.map((point, index) => `${index === 0 ? "M" : "L"} ${point.x} ${point.y}`).join(" ");
  const areaPath = `${linePath} L ${coords.at(-1).x} ${height - padding} L ${coords[0].x} ${height - padding} Z`;
  const totalLength = estimatePathLength(coords);
  const gridLines = 4;

  elements.trendChart.innerHTML = `
    <defs>
      <linearGradient id="strokeGradient" x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" stop-color="#52d6ff"></stop>
        <stop offset="100%" stop-color="#ff8a5b"></stop>
      </linearGradient>
      <linearGradient id="fillGradient" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stop-color="rgba(82, 214, 255, 0.35)"></stop>
        <stop offset="100%" stop-color="rgba(82, 214, 255, 0)"></stop>
      </linearGradient>
    </defs>
    ${Array.from({ length: gridLines + 1 }, (_, index) => {
      const y = padding + ((height - padding * 2) / gridLines) * index;
      const val = Math.round(max - ((max - min) / gridLines) * index);
      return `
        <line x1="${padding}" y1="${y}" x2="${width - padding}" y2="${y}" stroke="rgba(255,255,255,0.08)" stroke-dasharray="5 10" />
        <text x="${padding - 6}" y="${y + 4}" text-anchor="end" fill="rgba(147,167,194,0.6)" font-size="10">${val}</text>`;
    }).join("")}
    <path d="${areaPath}" fill="url(#fillGradient)" class="chart-area"></path>
    <path d="${linePath}" fill="none" stroke="url(#strokeGradient)" stroke-width="4" stroke-linecap="round"
          class="chart-line" style="stroke-dasharray:${totalLength};stroke-dashoffset:${totalLength}"></path>
    ${coords
      .map(
        (point, i) => `
          <circle class="chart-dot" cx="${point.x}" cy="${point.y}" r="6" fill="#07111f" stroke="#82ffc3" stroke-width="3"
            data-label="${data.trendLabels[i]}" data-value="${point.value}K">
          </circle>
          <circle class="chart-hit" cx="${point.x}" cy="${point.y}" r="18" fill="transparent" style="cursor:pointer;"
            data-label="${data.trendLabels[i]}" data-value="${point.value}K">
          </circle>
        `
      )
      .join("")}
    ${coords
      .map(
        (point, index) => `
          <text x="${point.x}" y="${height - 6}" text-anchor="middle" fill="#93a7c2" font-size="12">${data.trendLabels[index]}</text>
        `
      )
      .join("")}
  `;

  // Animate line draw
  requestAnimationFrame(() => {
    const line = elements.trendChart.querySelector(".chart-line");
    if (line) {
      line.style.transition = "stroke-dashoffset 900ms cubic-bezier(0.4, 0, 0.2, 1)";
      line.style.strokeDashoffset = "0";
    }
  });

  // Attach tooltip events to hit targets
  elements.trendChart.querySelectorAll(".chart-hit").forEach((circle) => {
    circle.addEventListener("mouseenter", (e) => showTooltip(e, circle.dataset.label, circle.dataset.value));
    circle.addEventListener("mousemove", moveTooltip);
    circle.addEventListener("mouseleave", hideTooltip);
  });

  elements.trendBadge.textContent = data.trendChange;
  elements.trendBadge.className = "badge " + (data.trendChange.startsWith("+") ? "positive" : "negative");
  elements.trendLegend.textContent = `${state.game} player activity across the selected ${state.range.toLowerCase()} window.`;
}

function estimatePathLength(coords) {
  let len = 0;
  for (let i = 1; i < coords.length; i++) {
    const dx = coords[i].x - coords[i - 1].x;
    const dy = coords[i].y - coords[i - 1].y;
    len += Math.sqrt(dx * dx + dy * dy);
  }
  return Math.ceil(len) + 10;
}

/* ─── Revenue Bars ──────────────────────────────────── */
function renderModeRevenue(data) {
  const max = Math.max(...data.modeRevenue.map((item) => item.revenue));
  elements.modeRevenue.innerHTML = data.modeRevenue
    .map(
      (item, i) => `
        <div class="bar-item fade-in" style="animation-delay:${i * 60}ms">
          <div class="bar-meta">
            <strong>${item.mode}</strong>
            <span>$${item.revenue.toFixed(1)}M</span>
          </div>
          <div class="bar-track">
            <div class="bar-fill" style="width:0%" data-target="${(item.revenue / max) * 100}"></div>
          </div>
        </div>
      `
    )
    .join("");

  // Animate bars after paint
  requestAnimationFrame(() => {
    elements.modeRevenue.querySelectorAll(".bar-fill").forEach((fill) => {
      fill.style.transition = "width 700ms cubic-bezier(0.4, 0, 0.2, 1)";
      fill.style.width = fill.dataset.target + "%";
    });
  });
}

/* ─── Regions ───────────────────────────────────────── */
function renderRegions(data) {
  elements.regionGrid.innerHTML = data.regions
    .map(
      (region, i) => `
        <div class="region-card ${region.hot ? "hot" : ""} fade-in" style="animation-delay:${i * 50}ms">
          <div class="region-top">
            <span class="region-name">${region.name}</span>
            <span class="badge ${region.hot ? "warning" : "neutral"}">${region.hot ? "⚡ Hotspot" : "✓ Stable"}</span>
          </div>
          <p class="region-value">${region.matches} matches</p>
          <p class="region-value">Avg latency: <strong class="${parseInt(region.latency) > 60 ? "latency-high" : "latency-ok"}">${region.latency}</strong></p>
        </div>
      `
    )
    .join("");
}

/* ─── Cohorts ───────────────────────────────────────── */
function renderCohorts(data) {
  elements.cohortList.innerHTML = data.cohorts
    .map(
      (cohort, i) => `
        <div class="bar-item fade-in" style="animation-delay:${i * 60}ms">
          <div class="cohort-meta">
            <strong>${cohort.name}</strong>
            <span>${cohort.value}%</span>
          </div>
          <div class="cohort-track">
            <div class="cohort-fill" style="width:0%" data-target="${cohort.value}"></div>
          </div>
        </div>
      `
    )
    .join("");

  requestAnimationFrame(() => {
    elements.cohortList.querySelectorAll(".cohort-fill").forEach((fill) => {
      fill.style.transition = "width 700ms cubic-bezier(0.4, 0, 0.2, 1)";
      fill.style.width = fill.dataset.target + "%";
    });
  });
}

/* ─── Sortable Session Table ────────────────────────── */
const colKeys = ["segment", "sessionMin", "winRateNum", "spendNum"];
const colLabels = ["Segment", "Avg session", "Win rate", "Spend / player"];

function renderSessionHeader() {
  const thead = document.querySelector("#sessionTable")?.closest("table")?.querySelector("thead tr");
  if (!thead) return;
  thead.innerHTML = colLabels
    .map((label, i) => {
      const key = colKeys[i];
      const isActive = state.sortCol === key;
      const arrow = isActive ? (state.sortDir === 1 ? " ↑" : " ↓") : "";
      return `<th class="sortable-th ${isActive ? "sort-active" : ""}" data-col="${key}" id="th-${key}" title="Sort by ${label}">${label}${arrow}</th>`;
    })
    .join("");

  thead.querySelectorAll(".sortable-th").forEach((th) => {
    th.addEventListener("click", () => {
      const col = th.dataset.col;
      if (state.sortCol === col) {
        state.sortDir *= -1;
      } else {
        state.sortCol = col;
        state.sortDir = -1; // default desc
      }
      const data = dashboardData[state.game][state.range];
      renderSessionRows(data);
      renderSessionHeader();
    });
  });
}

function renderSessionRows(data) {
  let rows = [...data.sessions];
  if (state.sortCol) {
    rows.sort((a, b) => {
      const av = a[state.sortCol];
      const bv = b[state.sortCol];
      return typeof av === "string" ? av.localeCompare(bv) * state.sortDir : (av - bv) * state.sortDir;
    });
  }
  elements.sessionTable.innerHTML = rows
    .map(
      (session, i) => `
        <tr class="fade-in" style="animation-delay:${i * 40}ms">
          <td><strong>${session.segment}</strong></td>
          <td>${session.session}</td>
          <td>
            <span class="win-rate-badge ${session.winRateNum >= 55 ? "high" : session.winRateNum >= 50 ? "mid" : "low"}">${session.winRate}</span>
          </td>
          <td>${session.spend}</td>
        </tr>
      `
    )
    .join("");
}

function renderSessions(data) {
  renderSessionHeader();
  renderSessionRows(data);
}

/* ─── Alerts with dismiss ───────────────────────────── */
function renderAlerts(data) {
  const visibleAlerts = data.alerts.filter((_, i) => !state.dismissedAlerts.has(`${state.game}|${state.range}|${i}`));

  if (visibleAlerts.length === 0) {
    elements.alertsList.innerHTML = `
      <div class="no-alerts">
        <span class="no-alerts-icon">✓</span>
        <p>All clear — no active alerts.</p>
      </div>`;
    return;
  }

  elements.alertsList.innerHTML = data.alerts
    .map((alert, i) => {
      const key = `${state.game}|${state.range}|${i}`;
      if (state.dismissedAlerts.has(key)) return "";
      return `
        <div class="alert-card fade-in" id="alert-${i}" style="animation-delay:${i * 60}ms">
          <div class="alert-row">
            <span class="badge alert-severity ${alert.severity}">${severityIcon(alert.severity)} ${alert.severity}</span>
            <button class="dismiss-btn" data-key="${key}" data-idx="${i}" aria-label="Dismiss alert" title="Dismiss">✕</button>
          </div>
          <h3>${alert.title}</h3>
          <div class="alert-meta">${alert.meta}</div>
        </div>
      `;
    })
    .join("");

  elements.alertsList.querySelectorAll(".dismiss-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const idx = parseInt(btn.dataset.idx);
      const key = btn.dataset.key;
      const card = document.querySelector(`#alert-${idx}`);
      if (card) {
        card.classList.add("alert-exit");
        setTimeout(() => {
          state.dismissedAlerts.add(key);
          renderAlerts(data);
        }, 320);
      }
    });
  });
}

function severityIcon(severity) {
  return { warning: "⚠", positive: "✓", negative: "✕", neutral: "ℹ" }[severity] || "•";
}

/* ─── Live Clock & Status Bar ───────────────────────── */
function initStatusBar() {
  let bar = document.getElementById("status-bar");
  if (!bar) {
    bar = document.createElement("div");
    bar.id = "status-bar";
    bar.innerHTML = `
      <div class="status-left">
        <span class="live-dot"></span>
        <span id="status-clock"></span>
      </div>
      <div class="status-right">
        <span id="refresh-label">Last updated: <strong id="refresh-time">just now</strong></span>
        <button id="export-btn" class="pill" title="Export session data as CSV">⬇ Export CSV</button>
        <button id="autorefresh-btn" class="pill" id="ar-btn">⟳ Auto-refresh: OFF</button>
      </div>
    `;
    const shell = document.querySelector(".shell");
    shell.insertBefore(bar, shell.firstChild);
  }

  document.getElementById("export-btn").addEventListener("click", exportCSV);
  document.getElementById("autorefresh-btn").addEventListener("click", toggleAutoRefresh);

  updateClock();
  setInterval(updateClock, 1000);
  setInterval(updateRefreshLabel, 30000);
}

function updateClock() {
  const el = document.getElementById("status-clock");
  if (el) el.textContent = new Date().toLocaleTimeString();
}

function updateRefreshLabel() {
  const el = document.getElementById("refresh-time");
  if (!el) return;
  const diff = Math.round((Date.now() - state.lastUpdated) / 1000);
  el.textContent = diff < 60 ? `${diff}s ago` : `${Math.round(diff / 60)}m ago`;
}

/* ─── Auto-refresh ──────────────────────────────────── */
function toggleAutoRefresh() {
  const btn = document.getElementById("autorefresh-btn");
  if (state.autoRefreshInterval) {
    clearInterval(state.autoRefreshInterval);
    state.autoRefreshInterval = null;
    btn.textContent = "⟳ Auto-refresh: OFF";
    btn.classList.remove("active");
  } else {
    state.autoRefreshInterval = setInterval(() => {
      jitterData();
      renderDashboard(false); // soft re-render
      state.lastUpdated = new Date();
      document.getElementById("refresh-time").textContent = "just now";
    }, 5000);
    btn.textContent = "⟳ Auto-refresh: ON";
    btn.classList.add("active");
  }
}

function jitterData() {
  // Slightly randomise trend points to simulate live data
  const d = dashboardData[state.game][state.range];
  d.trend = d.trend.map((v) => Math.max(1, v + (Math.random() > 0.5 ? 1 : -1) * Math.floor(Math.random() * 4)));
}

/* ─── CSV Export ────────────────────────────────────── */
function exportCSV() {
  const data = dashboardData[state.game][state.range];
  const headers = ["Segment", "Avg Session (min)", "Win Rate (%)", "Spend per Player ($)"];
  const rows = data.sessions.map((s) => [s.segment, s.sessionMin, s.winRateNum, s.spendNum]);
  const csv = [headers, ...rows].map((r) => r.join(",")).join("\n");
  const blob = new Blob([csv], { type: "text/csv" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `pulsegrid-${state.game.replace(/\s+/g, "-").toLowerCase()}-${state.range}.csv`;
  a.click();
  URL.revokeObjectURL(url);
}

/* ─── Main Render ───────────────────────────────────── */
function renderDashboard(fullRender = true) {
  renderFilters();
  const selected = dashboardData[state.game][state.range];
  renderStats(selected);
  renderTrend(selected);
  renderModeRevenue(selected);
  renderRegions(selected);
  renderCohorts(selected);
  renderSessions(selected);
  renderAlerts(selected);
  if (fullRender) state.lastUpdated = new Date();
}

initStatusBar();
renderDashboard();
