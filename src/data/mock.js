export const MOCK_MANAGER = {
  name: 'James Thornton',
  teamName: 'Thornton FC',
  gameweek: 36,
  livePoints: 74,
  projectedPoints: 81,
  avgPoints: 47,
  lastGWPoints: 89,
  overallRank: 42847,
  previousRank: 156234,
  gameweekRank: 18432,
  totalPoints: 1986,
  bank: 0.4,
  freeTransfers: 1,
  wildcardAvailable: false,
  benchBoostAvailable: true,
  tripleCaptainAvailable: false,
}

export const MOCK_SQUAD = [
  // GK
  { id: 1, name: 'Flekken',            club: 'BRE', pos: 1, price: 4.6, livePoints: 2,  projPoints: 3,  selected: 5.2,  form: 6.0,  ownPct: 7.2,  injured: false, yellowFlag: false },
  // DEF
  { id: 2, name: 'Alexander-Arnold',   club: 'LIV', pos: 2, price: 7.2, livePoints: 9,  projPoints: 10, selected: 41.2, form: 7.5,  ownPct: 41.2, injured: false, yellowFlag: false },
  { id: 3, name: 'Pedro Porro',        club: 'TOT', pos: 2, price: 5.8, livePoints: 6,  projPoints: 6,  selected: 18.4, form: 6.2,  ownPct: 18.4, injured: false, yellowFlag: false },
  { id: 4, name: 'Mykolenko',          club: 'EVE', pos: 2, price: 4.4, livePoints: 2,  projPoints: 3,  selected: 4.1,  form: 4.5,  ownPct: 4.1,  injured: false, yellowFlag: true },
  { id: 5, name: 'Ben White',          club: 'ARS', pos: 2, price: 6.2, livePoints: 2,  projPoints: 5,  selected: 19.3, form: 5.8,  ownPct: 19.3, injured: false, yellowFlag: false },
  // MID
  { id: 6, name: 'Salah',             club: 'LIV', pos: 3, price: 13.2, livePoints: 18, projPoints: 14, selected: 82.4, form: 12.0, ownPct: 82.4, injured: false, yellowFlag: false, isCaptain: true },
  { id: 7, name: 'Palmer',            club: 'CHE', pos: 3, price: 10.8, livePoints: 12, projPoints: 10, selected: 54.1, form: 9.5,  ownPct: 54.1, injured: false, yellowFlag: false, isViceCaptain: true },
  { id: 8, name: 'Mbeumo',            club: 'BRE', pos: 3, price: 7.6,  livePoints: 9,  projPoints: 7,  selected: 24.6, form: 8.2,  ownPct: 24.6, injured: false, yellowFlag: false },
  { id: 9, name: 'Saka',              club: 'ARS', pos: 3, price: 10.0, livePoints: 6,  projPoints: 8,  selected: 48.2, form: 7.8,  ownPct: 48.2, injured: false, yellowFlag: false },
  // FWD
  { id: 10, name: 'Haaland',          club: 'MCI', pos: 4, price: 14.6, livePoints: 2,  projPoints: 9,  selected: 60.4, form: 8.4,  ownPct: 60.4, injured: false, yellowFlag: false },
  { id: 11, name: 'Watkins',          club: 'AVL', pos: 4, price: 8.8,  livePoints: 2,  projPoints: 6,  selected: 26.8, form: 7.2,  ownPct: 26.8, injured: false, yellowFlag: false },
  // Bench
  { id: 12, name: 'Wissa',            club: 'BRE', pos: 4, price: 6.4,  livePoints: 6,  projPoints: 5,  selected: 11.2, form: 6.8,  ownPct: 11.2, injured: false, yellowFlag: false, isBench: true },
  { id: 13, name: 'Raya',             club: 'ARS', pos: 1, price: 5.2,  livePoints: 6,  projPoints: 4,  selected: 26.1, form: 5.5,  ownPct: 26.1, injured: false, yellowFlag: false, isBench: true },
  { id: 14, name: 'Dunk',             club: 'BHA', pos: 2, price: 4.5,  livePoints: 2,  projPoints: 3,  selected: 5.8,  form: 4.2,  ownPct: 5.8,  injured: false, yellowFlag: false, isBench: true },
  { id: 15, name: 'Andreas',          club: 'FUL', pos: 3, price: 5.0,  livePoints: 0,  projPoints: 3,  selected: 6.4,  form: 5.1,  ownPct: 6.4,  injured: false, yellowFlag: false, isBench: true },
]

export const MOCK_FIXTURES = [
  { club: 'LIV', next6: [
    { opp: 'TOT', fdr: 3, home: true },
    { opp: 'CHE', fdr: 3, home: false },
    { opp: 'WOL', fdr: 1, home: true },
    { opp: 'BHA', fdr: 2, home: false },
    { opp: 'NEW', fdr: 4, home: true },
    { opp: 'BUR', fdr: 1, home: false },
  ]},
  { club: 'ARS', next6: [
    { opp: 'CRY', fdr: 1, home: true },
    { opp: 'MCI', fdr: 5, home: false },
    { opp: 'NEW', fdr: 3, home: true },
    { opp: 'EVE', fdr: 1, home: false },
    { opp: 'TOT', fdr: 3, home: true },
    { opp: 'LIV', fdr: 4, home: false },
  ]},
  { club: 'MCI', next6: [
    { opp: 'WOL', fdr: 1, home: true },
    { opp: 'ARS', fdr: 4, home: true },
    { opp: 'TOT', fdr: 3, home: false },
    { opp: 'FUL', fdr: 2, home: true },
    { opp: 'CHE', fdr: 3, home: false },
    { opp: 'BUR', fdr: 1, home: true },
  ]},
  { club: 'CHE', next6: [
    { opp: 'NOT', fdr: 2, home: true },
    { opp: 'LIV', fdr: 4, home: true },
    { opp: 'BUR', fdr: 1, home: false },
    { opp: 'ARS', fdr: 4, home: true },
    { opp: 'MCI', fdr: 4, home: true },
    { opp: 'WOL', fdr: 1, home: false },
  ]},
]

export const MOCK_AI_INSIGHTS = [
  {
    id: 1,
    type: 'transfer',
    priority: 'high',
    title: 'Consider Mbeumo → Diogo Jota',
    body: 'Jota has 3 of his next 4 fixtures rated FDR 1–2 and is averaging 8.7 pts over his last 5 appearances. Mbeumo faces a run of 4 FDR 3–4 fixtures.',
    confidence: 84,
    tag: 'Transfer Intel',
  },
  {
    id: 2,
    type: 'captain',
    priority: 'high',
    title: 'Salah optimal for GW37',
    body: 'Expected points model gives Salah 13.2 pts. Liverpool host Wolves (FDR 1). His ownership of 82.4% makes him a near-essential captain choice.',
    confidence: 91,
    tag: 'Captain Pick',
  },
  {
    id: 3,
    type: 'differential',
    priority: 'medium',
    title: 'Isak differential — 4.2% owned',
    body: 'Newcastle vs Brentford (H) in GW37. Isak has blanked just once in 7 gameweeks and is the league\'s 6th-highest xG scorer. Low ownership = rank boost potential.',
    confidence: 72,
    tag: 'Differential',
  },
  {
    id: 4,
    type: 'chip',
    priority: 'medium',
    title: 'Bench Boost window: GW37',
    body: 'Your bench projects 18 pts in GW37 — 82nd percentile across all teams. Fixtures align well: Wissa (BRE vs BUR), Raya (ARS vs CRY).',
    confidence: 76,
    tag: 'Chip Strategy',
  },
]

export const MOCK_MINI_LEAGUES = [
  {
    name: 'Office League 2024',
    totalManagers: 12,
    myRank: 3,
    prevRank: 4,
    topManager: { name: 'Sarah K.', pts: 2041, rank: 1 },
    managers: [
      { name: 'Dan P.',        pts: 2041, rank: 1, gwPts: 72, delta: 0 },
      { name: 'Marcus T.',     pts: 2018, rank: 2, gwPts: 61, delta: -1 },
      { name: 'James T.',      pts: 2014, rank: 3, gwPts: 74, delta: 1,  isMe: true },
      { name: 'Alice B.',      pts: 1998, rank: 4, gwPts: 55, delta: -1 },
      { name: 'Chris M.',      pts: 1987, rank: 5, gwPts: 48, delta: 0 },
    ],
  },
  {
    name: 'Irish FPL Community',
    totalManagers: 2847,
    myRank: 142,
    prevRank: 188,
    topManager: { name: 'FPL_Edge_IE', pts: 2189, rank: 1 },
    managers: [
      { name: 'Me',            pts: 2014, rank: 142, gwPts: 74, delta: 46, isMe: true },
    ],
  },
]

export const MOCK_PRICE_CHANGES = {
  rising: [
    { name: 'Isak',    club: 'NEW', pos: 4, price: 8.3, change: 0.1, probability: 87, form: 9.2  },
    { name: 'Diogo Jota', club: 'LIV', pos: 4, price: 7.8, change: 0.1, probability: 71, form: 8.1 },
    { name: 'Salah',   club: 'LIV', pos: 3, price: 13.2, change: 0.1, probability: 65, form: 12.0 },
  ],
  falling: [
    { name: 'Vardy',   club: 'LEI', pos: 4, price: 4.6, change: -0.1, probability: 82, form: 2.1 },
    { name: 'Trossard', club: 'ARS', pos: 3, price: 7.4, change: -0.1, probability: 68, form: 3.5 },
  ],
}

export const MOCK_TRANSFERS = [
  {
    id: 1,
    out: { name: 'Mykolenko', club: 'EVE', price: 4.4, form: 4.5, pos: 2, pts5: 11 },
    in:  { name: 'Digne',     club: 'AVL', price: 4.5, form: 6.8, pos: 2, pts5: 28 },
    confidence: 88,
    costHits: 0,
    reasoning: 'Digne has started 6/6 and has 3 FDR 1–2 fixtures. Mykolenko faces top-6 opposition in 3 of 5.',
  },
  {
    id: 2,
    out: { name: 'Ben White',  club: 'ARS', price: 6.2, form: 5.8, pos: 2, pts5: 20 },
    in:  { name: 'Pedro Neto', club: 'CHE', price: 6.5, form: 7.2, pos: 3, pts5: 31 },
    confidence: 74,
    costHits: 4,
    reasoning: 'Budget upgrade. Neto is in form (3G 2A L5) with Chelsea at home to Nottm Forest.',
  },
]

export const TESTIMONIALS = [
  {
    name: 'Ciarán Walsh',
    handle: '@cwalshfpl',
    rank: 'OR: 14,882',
    avatar: 'CW',
    quote: 'Moved from 320K to under 15K this season. The fixture planner and AI transfers changed how I approach every gameweek.',
    stars: 5,
  },
  {
    name: 'Laura Donnelly',
    handle: '@ldonnellyfpl',
    rank: 'OR: 42,101',
    avatar: 'LD',
    quote: 'The captain confidence score alone is worth the subscription. I\'ve hit the differential captain twice this season thanks to it.',
    stars: 5,
  },
  {
    name: 'Ronan McCarthy',
    handle: '@rmc_fpl',
    rank: 'OR: 8,449',
    avatar: 'RM',
    quote: 'IP FPL Edge feels like having a data analyst in your pocket. It\'s not a gimmick — it genuinely improves your decision-making.',
    stars: 5,
  },
  {
    name: 'Sophie Clarke',
    handle: '@sophiefpl',
    rank: 'OR: 67,300',
    avatar: 'SC',
    quote: 'The mini-league tracker with live updates keeps me hooked all gameweek. The UI is honestly better than the official FPL site.',
    stars: 5,
  },
]

export const PRICING_PLANS = [
  {
    id: 'basic',
    name: 'Basic',
    price: 1.99,
    period: 'month',
    description: 'Essential tracking for every manager.',
    features: [
      'Live rank & points tracker',
      'Gameweek history',
      'Fixture difficulty overview',
      'Price change alerts',
      'Basic squad analysis',
      '1 mini-league',
    ],
    cta: 'Start Basic',
    highlighted: false,
  },
  {
    id: 'pro',
    name: 'Pro',
    price: 6.99,
    period: 'month',
    description: 'Full intelligence suite for competitive managers.',
    features: [
      'Everything in Basic',
      'AI Transfer Engine',
      'Captain Optimizer (5 models)',
      'Differential Radar',
      'Transfer confidence scores',
      'Chip strategy planner',
      'Unlimited mini-leagues',
      'Push notifications',
      'xG / xA analytics',
    ],
    cta: 'Start Pro Trial',
    highlighted: true,
    badge: 'Most Popular',
  },
  {
    id: 'elite',
    name: 'Elite',
    price: 14.99,
    period: 'month',
    description: 'Maximum edge for top-tier FPL managers.',
    features: [
      'Everything in Pro',
      'Priority AI insights',
      'Pre-deadline alert system',
      'Mini-league rivalry tracker',
      'Custom transfer templates',
      'Historical pattern analysis',
      'Early price change intel',
      'API access (beta)',
      'Priority support',
    ],
    cta: 'Go Elite',
    highlighted: false,
    badge: 'Best Value',
  },
]

export const FAQ_ITEMS = [
  {
    q: 'Is this official FPL data?',
    a: 'Yes. IP FPL Edge pulls data directly from the official Fantasy Premier League API, updated in real-time during gameweeks.',
  },
  {
    q: 'How accurate is the AI transfer engine?',
    a: 'Our models have achieved a 74% accuracy rate on recommended transfers producing a positive points return over the 2023/24 season, versus a 51% base rate.',
  },
  {
    q: 'Can I cancel at any time?',
    a: 'Absolutely. No contracts, no lock-in. Cancel in two clicks from your account settings and you retain access until the billing period ends.',
  },
  {
    q: 'Does it work with multiple FPL teams?',
    a: 'Pro and Elite plans support multiple team IDs. Switch between teams seamlessly from the dashboard header.',
  },
  {
    q: 'What is the Chip Strategy Planner?',
    a: 'It models optimal chip windows (Wildcard, Triple Captain, Bench Boost, Free Hit) based on your squad composition and fixture projections for the remaining gameweeks.',
  },
  {
    q: 'Is there a free trial?',
    a: 'Yes. Pro plan comes with a 7-day free trial, no credit card required. Basic plan is free to start at €1.99/month with a 14-day money-back guarantee.',
  },
]
