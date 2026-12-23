export type PageRoute = 'home' | 'about' | 'faq' | 'privacy' | 'terms' | 'delete-account';

export type ModalType = 'contact' | 'get-app' | 'demo' | null;

export type Timeframe = '15m' | '1H' | '4H' | '1D';

export interface Candle {
  time: string;
  open: number;
  high: number;
  low: number;
  close: number;
  volume: number;
}

export interface TimeframeDataset {
  label: string;
  price: number;
  changePct: number;
  changeUsd: number;
  signal: 'BUY SETUP' | 'HOLD / WATCH' | 'SELL SETUP';
  entry: number;
  stopLoss: number;
  takeProfit: number;
  riskReward: string;
  rsi: string;
  volume24h: string;
  trendLabel: string;
  candles: Candle[];
}

export const HERO_ECLIPSE_IMG = '/src/assets/images/hero_blackhole_earth_combo_1797833945277.jpg';
export const HORIZON_FOOTER_IMG = '/src/assets/images/visible_earth_cta_1797833418496.jpg';
export const YOUTUBE_STUDIO_IMG = '/src/assets/images/creator_studio_color_1797833944808.jpg';
export const BUSINESS_RADAR_GLOBE_IMG = '/src/assets/images/colored_earth_globe_1797833419999.jpg';

export const BTC_SAMPLE_DATA: Record<Timeframe, TimeframeDataset> = {
  '15m': {
    label: '15 Min',
    price: 96420,
    changePct: 2.38,
    changeUsd: 2240,
    signal: 'BUY SETUP',
    entry: 95850,
    stopLoss: 94900,
    takeProfit: 98400,
    riskReward: '1 : 2.68',
    rsi: '58.4',
    volume24h: '28.4B',
    trendLabel: 'Ascending intraday structure',
    candles: [
      { time: '14:00', open: 94680, high: 95020, low: 94490, close: 94920, volume: 42 },
      { time: '14:15', open: 94920, high: 95180, low: 94750, close: 94810, volume: 36 },
      { time: '14:30', open: 94810, high: 95290, low: 94720, close: 95210, volume: 58 },
      { time: '14:45', open: 95210, high: 95480, low: 95080, close: 95390, volume: 61 },
      { time: '15:00', open: 95390, high: 95520, low: 95020, close: 95140, volume: 49 },
      { time: '15:15', open: 95140, high: 95380, low: 94960, close: 95260, volume: 44 },
      { time: '15:30', open: 95260, high: 95720, low: 95200, close: 95640, volume: 78 },
      { time: '15:45', open: 95640, high: 95890, low: 95460, close: 95510, volume: 53 },
      { time: '16:00', open: 95510, high: 95940, low: 95440, close: 95860, volume: 69 },
      { time: '16:15', open: 95860, high: 96120, low: 95710, close: 96040, volume: 73 },
      { time: '16:30', open: 96040, high: 96190, low: 95780, close: 95890, volume: 48 },
      { time: '16:45', open: 95890, high: 96340, low: 95840, close: 96220, volume: 82 },
      { time: '17:00', open: 96220, high: 96510, low: 96040, close: 96120, volume: 62 },
      { time: '17:15', open: 96120, high: 96490, low: 96010, close: 96380, volume: 71 },
      { time: '17:30', open: 96380, high: 96680, low: 96210, close: 96280, volume: 55 },
      { time: '17:45', open: 96280, high: 96590, low: 96180, close: 96420, volume: 67 },
    ],
  },
  '1H': {
    label: '1 Hour',
    price: 96420,
    changePct: 3.14,
    changeUsd: 2935,
    signal: 'BUY SETUP',
    entry: 95400,
    stopLoss: 93800,
    takeProfit: 99600,
    riskReward: '1 : 2.63',
    rsi: '61.2',
    volume24h: '28.4B',
    trendLabel: 'Higher-low breakout confirmation',
    candles: [
      { time: '03:00', open: 93620, high: 94150, low: 93210, close: 93940, volume: 52 },
      { time: '04:00', open: 93940, high: 94480, low: 93700, close: 94310, volume: 60 },
      { time: '05:00', open: 94310, high: 94590, low: 93880, close: 94020, volume: 47 },
      { time: '06:00', open: 94020, high: 94610, low: 93910, close: 94490, volume: 64 },
      { time: '07:00', open: 94490, high: 95180, low: 94380, close: 95020, volume: 81 },
      { time: '08:00', open: 95020, high: 95420, low: 94650, close: 94780, volume: 58 },
      { time: '09:00', open: 94780, high: 95210, low: 94420, close: 94990, volume: 54 },
      { time: '10:00', open: 94990, high: 95680, low: 94890, close: 95560, volume: 85 },
      { time: '11:00', open: 95560, high: 95910, low: 95120, close: 95280, volume: 63 },
      { time: '12:00', open: 95280, high: 95840, low: 95190, close: 95710, volume: 72 },
      { time: '13:00', open: 95710, high: 96320, low: 95580, close: 96190, volume: 90 },
      { time: '14:00', open: 96190, high: 96440, low: 95690, close: 95840, volume: 66 },
      { time: '15:00', open: 95840, high: 96290, low: 95720, close: 96140, volume: 69 },
      { time: '16:00', open: 96140, high: 96710, low: 96020, close: 96580, volume: 88 },
      { time: '17:00', open: 96580, high: 96820, low: 96180, close: 96260, volume: 59 },
      { time: '18:00', open: 96260, high: 96650, low: 96120, close: 96420, volume: 74 },
    ],
  },
  '4H': {
    label: '4 Hour',
    price: 96420,
    changePct: 5.42,
    changeUsd: 4958,
    signal: 'BUY SETUP',
    entry: 94200,
    stopLoss: 91200,
    takeProfit: 102000,
    riskReward: '1 : 2.60',
    rsi: '64.7',
    volume24h: '28.4B',
    trendLabel: 'Bullish continuation above 94k support',
    candles: [
      { time: 'D-3 00', open: 91420, high: 92310, low: 90980, close: 92040, volume: 62 },
      { time: 'D-3 04', open: 92040, high: 92890, low: 91710, close: 92560, volume: 58 },
      { time: 'D-3 08', open: 92560, high: 92740, low: 91480, close: 91820, volume: 71 },
      { time: 'D-3 12', open: 91820, high: 92950, low: 91640, close: 92790, volume: 76 },
      { time: 'D-3 16', open: 92790, high: 93620, low: 92510, close: 93340, volume: 82 },
      { time: 'D-3 20', open: 93340, high: 93890, low: 92820, close: 93010, volume: 54 },
      { time: 'D-2 00', open: 93010, high: 94120, low: 92880, close: 93920, volume: 79 },
      { time: 'D-2 04', open: 93920, high: 94480, low: 93410, close: 93690, volume: 61 },
      { time: 'D-2 08', open: 93690, high: 94610, low: 93500, close: 94440, volume: 84 },
      { time: 'D-2 12', open: 94440, high: 95280, low: 94120, close: 95060, volume: 91 },
      { time: 'D-2 16', open: 95060, high: 95490, low: 94390, close: 94680, volume: 67 },
      { time: 'D-2 20', open: 94680, high: 95320, low: 94410, close: 95180, volume: 72 },
      { time: 'D-1 00', open: 95180, high: 96040, low: 94980, close: 95820, volume: 88 },
      { time: 'D-1 04', open: 95820, high: 96380, low: 95340, close: 95510, volume: 65 },
      { time: 'D-1 08', open: 95510, high: 96590, low: 95380, close: 96280, volume: 86 },
      { time: 'Now', open: 96280, high: 96840, low: 95980, close: 96420, volume: 77 },
    ],
  },
  '1D': {
    label: '1 Day',
    price: 96420,
    changePct: 1.84,
    changeUsd: 1742,
    signal: 'HOLD / WATCH',
    entry: 93500,
    stopLoss: 89200,
    takeProfit: 104500,
    riskReward: '1 : 2.56',
    rsi: '67.1',
    volume24h: '28.4B',
    trendLabel: 'Approaching psychological 98k–100k zone',
    candles: [
      { time: 'Dec 05', open: 89200, high: 91100, low: 88450, close: 90620, volume: 70 },
      { time: 'Dec 06', open: 90620, high: 91850, low: 89900, close: 90180, volume: 58 },
      { time: 'Dec 07', open: 90180, high: 92400, low: 89800, close: 92120, volume: 82 },
      { time: 'Dec 08', open: 92120, high: 93100, low: 91200, close: 91640, volume: 64 },
      { time: 'Dec 09', open: 91640, high: 92800, low: 90600, close: 92380, volume: 66 },
      { time: 'Dec 10', open: 92380, high: 93950, low: 92010, close: 93620, volume: 89 },
      { time: 'Dec 11', open: 93620, high: 94400, low: 92500, close: 92890, volume: 73 },
      { time: 'Dec 12', open: 92890, high: 93820, low: 91900, close: 93410, volume: 69 },
      { time: 'Dec 13', open: 93410, high: 94900, low: 93100, close: 94680, volume: 85 },
      { time: 'Dec 14', open: 94680, high: 95450, low: 93850, close: 94190, volume: 61 },
      { time: 'Dec 15', open: 94190, high: 95820, low: 93920, close: 95440, volume: 88 },
      { time: 'Dec 16', open: 95440, high: 96300, low: 94600, close: 94980, volume: 72 },
      { time: 'Dec 17', open: 94980, high: 96150, low: 94420, close: 95760, volume: 79 },
      { time: 'Dec 18', open: 95760, high: 96950, low: 95180, close: 96520, volume: 94 },
      { time: 'Dec 19', open: 96520, high: 97120, low: 95480, close: 95910, volume: 76 },
      { time: 'Dec 20', open: 95910, high: 96840, low: 95520, close: 96420, volume: 81 },
    ],
  },
};

export const STOCK_SIGNAL_FEATURES = [
  'Real-Time BTC Market Monitoring',
  'Bullish and Bearish Signal Detection',
  'BUY / SELL Signal Indicators',
  'Entry Price and Exit Levels',
  'Stop Loss and Take Profit',
  'Risk-to-Reward Analysis',
  'Technical Indicators',
  'Market Trend Analysis',
  'Trading Volume Analysis',
  'Market News and Alerts',
  'Watchlists and Price Alerts',
  'Historical Signal Performance',
];

export interface AgentNode {
  id: string;
  step: string;
  role: string;
  shortDesc: string;
  detail: string;
  deliverable: string;
  statusLabel: string;
}

export const AGENT_WORKFLOW: AgentNode[] = [
  {
    id: 'user-task',
    step: '01',
    role: 'User Task',
    shortDesc: 'Submit a goal via text or voice.',
    detail: 'Define your objective naturally — whether a competitor brief, product launch plan, market digest, or executive report.',
    deliverable: 'Structured task brief with scope & deadline',
    statusLabel: 'Input received',
  },
  {
    id: 'ai-ceo',
    step: '02',
    role: 'AI CEO',
    shortDesc: 'Decomposes and routes execution.',
    detail: 'Interprets intent, breaks the objective into ordered subtasks, assigns specialist agents, and tracks dependencies.',
    deliverable: 'Multi-agent execution blueprint',
    statusLabel: 'Orchestrating',
  },
  {
    id: 'research',
    step: '03',
    role: 'Research Agent',
    shortDesc: 'Gathers verified web intelligence.',
    detail: 'Performs deep internet research across news, public filings, company sites, and industry sources with citations.',
    deliverable: 'Sourced research notes & key findings',
    statusLabel: 'Research complete',
  },
  {
    id: 'analysis',
    step: '04',
    role: 'Analysis Agent',
    shortDesc: 'Synthesizes patterns and metrics.',
    detail: 'Cross-references gathered data, flags risks and growth opportunities, compares benchmarks, and produces structured takeaways.',
    deliverable: 'Insight matrix & recommendation summary',
    statusLabel: 'Analysis complete',
  },
  {
    id: 'document',
    step: '05',
    role: 'Document Agent',
    shortDesc: 'Drafts polished reports & PDFs.',
    detail: 'Transforms analysis into executive briefs, formatted PDF reports, structured emails, or presentation-ready outlines.',
    deliverable: 'Formatted PDF & executive summary',
    statusLabel: 'Draft compiled',
  },
  {
    id: 'quality',
    step: '06',
    role: 'Quality Agent',
    shortDesc: 'Audits accuracy and clarity.',
    detail: 'Verifies source alignment, checks formatting consistency, removes ambiguity, and validates deliverables against your prompt.',
    deliverable: 'Reviewed final output checklist',
    statusLabel: 'Verified',
  },
];

export const AGENT_CAPABILITIES = [
  'Deep Internet Research',
  'Professional PDF Generation',
  'Document Creation',
  'Data Analysis',
  'Content Writing',
  'Report Generation',
  'Information Extraction',
  'Email Drafting',
  'Task Management',
  'Multi-Agent Collaboration',
  'Voice-Based Communication',
  'Automated Task Execution',
];

export const AUTOMATION_CARDS = [
  {
    id: 'youtube',
    title: 'YouTube Automation',
    summary: 'Streamline publishing from raw upload to metadata optimization, scheduling, and channel analytics.',
    items: [
      'Channel connection',
      'Video SEO',
      'Title and description optimization',
      'Tags and metadata',
      'Upload scheduling',
      'Publishing workflow',
      'Performance monitoring',
    ],
  },
  {
    id: 'linkedin',
    title: 'LinkedIn Automation',
    summary: 'Plan authoritative posts, coordinate scheduling, track engagement, and keep business leads organized.',
    items: [
      'Content planning',
      'Post scheduling',
      'Professional content creation',
      'Engagement tracking',
      'Lead organization',
      'Analytics',
    ],
  },
  {
    id: 'workflow',
    title: 'Smart Workflow Automation',
    summary: 'Connect triggers, conditional logic, APIs, and multi-step routines so work progresses reliably.',
    items: [
      'Task triggers',
      'Conditional workflows',
      'API connections',
      'Data synchronization',
      'Notifications',
      'Multi-step automation',
      'Execution monitoring',
    ],
  },
];

export interface RadarBusiness {
  id: string;
  name: string;
  industry: string;
  country: string;
  city: string;
  website: string;
  focus: string;
  mapX: number; // %
  mapY: number; // %
}

export const RADAR_SAMPLE_BUSINESSES: RadarBusiness[] = [
  {
    id: 'b1',
    name: 'Nordic Grid Systems',
    industry: 'Clean Energy',
    country: 'Germany',
    city: 'Berlin',
    website: 'nordicgrid.example',
    focus: 'Commercial battery orchestration and microgrid software for industrial campuses.',
    mapX: 52,
    mapY: 31,
  },
  {
    id: 'b2',
    name: 'Pacific Freight Intelligence',
    industry: 'Logistics',
    country: 'United States',
    city: 'San Francisco',
    website: 'pacificfreight.example',
    focus: 'Autonomous maritime routing and port congestion forecasting platform.',
    mapX: 19,
    mapY: 37,
  },
  {
    id: 'b3',
    name: 'Emirates FinTech Lab',
    industry: 'FinTech',
    country: 'UAE',
    city: 'Dubai',
    website: 'emiratesfintech.example',
    focus: 'Cross-border treasury rails and automated compliance workflows for SMEs.',
    mapX: 61,
    mapY: 46,
  },
  {
    id: 'b4',
    name: 'Kansai Precision Robotics',
    industry: 'Robotics',
    country: 'Japan',
    city: 'Tokyo',
    website: 'kansaiprecision.example',
    focus: 'Compact vision-guided robotic actuators for electronics inspection lines.',
    mapX: 81,
    mapY: 38,
  },
  {
    id: 'b5',
    name: 'Thames MedAnalytics',
    industry: 'Healthcare',
    country: 'United Kingdom',
    city: 'London',
    website: 'thamesmed.example',
    focus: 'Diagnostic imaging triage tools and hospital operations forecasting.',
    mapX: 47,
    mapY: 29,
  },
  {
    id: 'b6',
    name: 'Meridian Cloud Commerce',
    industry: 'SaaS',
    country: 'Singapore',
    city: 'Singapore',
    website: 'meridiancommerce.example',
    focus: 'Multi-currency billing and B2B procurement software across Southeast Asia.',
    mapX: 74,
    mapY: 57,
  },
];

export const BUSINESS_RADAR_FEATURES = [
  'Global Business Discovery',
  'Business Search',
  'Industry Research',
  'Competitor Analysis',
  'Market Trend Discovery',
  'Brand Intelligence',
  'Business Website Analysis',
  'Contact Information Discovery',
  'Growth Opportunity Analysis',
  'Market Research Reports',
  'Business Comparison',
  'Data Export and Reporting',
];

export const YOUTUBE_WORKFLOW_STEPS = [
  {
    title: 'Connect Channel',
    description: 'Authorize access via official Google OAuth with granular, permission-based scopes you control.',
  },
  {
    title: 'Analyze Video',
    description: 'Inspect pacing, topic relevance, audio cues, and key chapters before packaging your upload.',
  },
  {
    title: 'Generate SEO',
    description: 'Draft search-aligned title options, structured descriptions, timestamps, and relevant tags.',
  },
  {
    title: 'Review Metadata',
    description: 'Edit every field manually before approval — nothing is published without your review.',
  },
  {
    title: 'Schedule Upload',
    description: 'Queue releases directly into your content calendar for optimal audience timing.',
  },
  {
    title: 'Publish',
    description: 'Push approved videos live through authorized YouTube Data API integrations.',
  },
  {
    title: 'Track Performance',
    description: 'Review views, click-through behavior, engagement shifts, and upload history in one view.',
  },
];

export const YOUTUBE_FEATURES = [
  'Secure Google Login',
  'YouTube Channel Connection',
  'Permission-Based Channel Access',
  'Channel Dashboard',
  'Video SEO Optimization',
  'AI Title Suggestions',
  'Description Generation',
  'Tags and Metadata',
  'Video Upload',
  'Publishing Schedule',
  'Content Calendar',
  'Video Performance Analytics',
  'Views and Engagement Tracking',
  'Upload History',
  'Channel Growth Insights',
];

export const WHY_OMNI_ITEMS = [
  {
    title: 'One Unified AI Workspace',
    description: 'Replace scattered dashboards and disconnected subscriptions with a single cohesive command surface.',
  },
  {
    title: 'Intelligent Task Execution',
    description: 'Move beyond passive chat responses to structured multi-step deliverables ready for real use.',
  },
  {
    title: 'Connected AI Capabilities',
    description: 'Research feeds directly into analysis, document generation, automation triggers, and market tracking.',
  },
  {
    title: 'Real-Time Information Access',
    description: 'Equip workflows with timely web research and configured external market data feeds.',
  },
  {
    title: 'Advanced Automation',
    description: 'Standardize repetitive publishing, reporting, and cross-platform tasks into dependable sequences.',
  },
  {
    title: 'Global Business Intelligence',
    description: 'Research companies, compare positioning, and uncover regional market opportunities faster.',
  },
  {
    title: 'Professional Reporting',
    description: 'Generate clean PDFs, structured summaries, and shareable market or competitor briefs.',
  },
  {
    title: 'Secure Account Connections',
    description: 'Connect third-party channels strictly through official permission-based OAuth authorization.',
  },
];

export const FAQ_ITEMS = [
  {
    q: 'What is Omni AGI?',
    a: 'Omni AGI is an all-in-one autonomous AI workspace combining market intelligence (Stock Signal), multi-agent research and document creation (AI Agents), task and social automation, global business discovery (Business Radar), and YouTube channel management.',
  },
  {
    q: 'Are the Stock Signal numbers on this homepage live?',
    a: 'No. The BTC/USDT candlestick chart and trading parameters on the landing page are clearly labeled sample demonstration data. Real-time market signals only activate when connected to configured market data APIs inside the workspace.',
  },
  {
    q: 'How does YouTube Automation connect to my channel?',
    a: 'Channel connection uses official Google OAuth and permission-based YouTube API authorization. Omni AGI never implies a channel is connected until you explicitly authorize access.',
  },
  {
    q: 'What can the multi-agent workforce actually produce?',
    a: 'Depending on your brief, coordinated agents can conduct deep internet research, synthesize structured data analyses, draft emails, create executive reports, compile PDFs, and verify final output quality before delivery.',
  },
  {
    q: 'Is my data private and secure?',
    a: 'Workspace connections are permission-based and scoped strictly to the integrations you enable. We do not publish or send content externally without your configured workflow approval.',
  },
  {
    q: 'Can I use Omni AGI on both desktop and mobile?',
    a: 'Yes. The entire workspace and navigation experience are engineered for responsive desktop clarity and comfortable mobile touch operation.',
  },
];
