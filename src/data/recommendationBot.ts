import { RECOMMENDATION_BOT_PROJECT } from './projects';

export const LIVE_URL = 'https://recommendation-chatbot-5q9f.onrender.com';

export const HERO = {
  title: 'Product Recommendation Bot',
  tagline: RECOMMENDATION_BOT_PROJECT.tagline!,
  category: RECOMMENDATION_BOT_PROJECT.category,
  roles: ['Product Strategy', 'Conversational UX', 'LLM Guardrails'],
  images: {
    col1img1: RECOMMENDATION_BOT_PROJECT.col1img1,
    col1img2: RECOMMENDATION_BOT_PROJECT.col1img2,
    col2img: RECOMMENDATION_BOT_PROJECT.col2img,
  },
};

export const NAV_SECTIONS = [
  { id: 'overview', label: 'Overview' },
  { id: 'problem', label: 'Problem' },
  { id: 'journey', label: 'Journey' },
  { id: 'screens', label: 'Screens' },
  { id: 'features', label: 'Features' },
  { id: 'platform-design', label: 'AI Design' },
  { id: 'trust-security', label: 'Guardrails' },
  { id: 'tech-stack', label: 'Tech Stack' },
  { id: 'architecture', label: 'Architecture' },
  { id: 'impact', label: 'Impact' },
];

export const OVERVIEW = {
  summary:
    'A catalogue-grounded fashion shopping assistant that takes a shopper from occasion, budget, and size to a shortlist and checkout. An LLM handles natural language, but every product, price, and size shown comes strictly from a 48-item catalogue—never from the model. The same engine powers a web chat and a Telegram bot.',
  highlights: [
    'Catalogue-only answers: 48 products, 32 FAQs, built around 6 shopper personas',
    'Guided flow with tappable chips for budget, size, style, and occasion',
    'Output guardrails block invented prices, delivery promises, and false material claims',
    'Compare, refine (cheaper, another colour, different size), and checkout in-chat',
  ],
};

export const PROBLEM = {
  lead: 'Generic LLM shopping bots hallucinate products, prices, and promises. Shoppers lose trust the moment a recommended item does not exist or costs something different at checkout.',
  points: [
    'Free-text LLM output ("office wear", "Kurta / Kurti", "₹10,000") does not map cleanly to catalogue filters, causing false “no product found” results.',
    'Mid-conversation changes ("actually make it 1700", "change size to L") often wipe context and force shoppers to start over.',
    'Styling questions (e.g., outfit colour, skin tone) get misused as hard product filters.',
    'Unchecked replies can promise delivery dates, claim real gold, or quote prices not in the catalogue.',
  ],
};

export const JOURNEY_STEPS = [
  {
    step: '01',
    title: 'Discover',
    desc: 'Shopper picks a path—occasions, accessories, or footwear—or simply types what they need in plain language.',
  },
  {
    step: '02',
    title: 'Qualify',
    desc: 'Bot fills missing slots (budget, size, style, occasion) one question at a time with quick-reply chips.',
  },
  {
    step: '03',
    title: 'Recommend',
    desc: 'Catalogue is filtered and ranked; each pick comes with an explanation of why it matches and any low-stock notes.',
  },
  {
    step: '04',
    title: 'Refine & Compare',
    desc: 'Cheaper, another colour, different size, or side-by-side comparison—only the changed preference moves.',
  },
  {
    step: '05',
    title: 'Checkout',
    desc: 'In-chat confirmation leads to a checkout page with address capture and an order summary card.',
  },
];

export const FEATURE_GROUPS = [
  {
    num: '01',
    name: 'Guided Discovery',
    items: [
      'Main menu: occasions, accessories, footwear',
      'Slot-filling for budget, size (apparel, UK shoe, bangle), style, colour',
      'Quick-reply chips with a Back option at every step',
      'Multi-value answers like “M or L” and “office and daily wear”',
    ],
  },
  {
    num: '02',
    name: 'Grounded Recommendations',
    items: [
      'Filter + rank over the product catalogue',
      'Match explanations and no-match diagnosis with suggestions',
      'One-time accessory upsell after an outfit shortlist',
      'Product images and comparison cards',
    ],
  },
  {
    num: '03',
    name: 'Styling Help',
    items: [
      'Outfit colour and neckline captured as context, never as filters',
      'Three styling directions instead of fixed “rules” for skin tones',
      'Gift flow: traditional, minimal, or statement',
    ],
  },
  {
    num: '04',
    name: 'Support & Handoff',
    items: [
      'FAQ matcher covering all 32 catalogue FAQs (care, sizing, returns)',
      'Sentiment-aware: apologise and simplify on frustration',
      'Human handoff on explicit request or repeated frustration',
    ],
  },
  {
    num: '05',
    name: 'Multi-channel',
    items: [
      'Web chat with checkout page and order card',
      'Telegram bot sharing the same engine',
      'CLI for local testing',
    ],
  },
];

export const PLATFORM_DESIGN = [
  {
    title: 'LLM for language, catalogue for truth',
    desc: 'The model only interprets intent and phrases replies. Products, prices, and sizes always come from the catalogue, so the bot cannot recommend something that does not exist.',
  },
  {
    title: 'Validate slots against the shopper’s words',
    desc: 'LLM-extracted budget, colour, size, and type are accepted only if they appear in the shopper’s message, then normalised to canonical catalogue values.',
  },
  {
    title: 'Works without the LLM',
    desc: 'Rule-based NLU and FAQ matching keep the core flow working when the API key is missing or invalid—graceful degradation by design.',
  },
  {
    title: 'Change one thing, keep the rest',
    desc: 'Update intents replace only the changed preference, so refining a search never resets the conversation.',
  },
];

export const TRUST_SECURITY = [
  'Any price in a reply must match a catalogue price or the shopper’s budget—otherwise the reply is blocked',
  'No delivery-date promises, injury/medical claims, or precious-metal claims',
  'Size ranges must exist on the listed products; no markdown tables or overly long replies',
  'Low-stock items are always flagged, even if the LLM forgets',
  'Product names are masked before slot extraction so “Peach Anarkali” isn’t read as a colour request',
];

export const TECH_STACK = [
  {
    category: 'Conversation Engine',
    items: ['Python', 'Groq-hosted LLM (Grok client)', 'Rule-based NLU + fuzzy matching', 'Slot normalisation layer'],
  },
  {
    category: 'Channels',
    items: ['Web chat (HTML/JS) with checkout', 'Telegram bot', 'CLI'],
  },
  {
    category: 'Data',
    items: ['Excel catalogue: products, FAQs, personas', 'Session store for chat state', 'Product image library'],
  },
  {
    category: 'Quality & Deploy',
    items: ['96 automated tests (unit + regression)', 'QA report from persona-led testing', 'Render (free tier)'],
  },
];

export const ARCHITECTURE_LAYERS = [
  { label: 'Web / Telegram', sub: 'Chat UI · Chips · Checkout' },
  { label: 'Engine', sub: 'Intent · Slots · Flow state' },
  { label: 'NLU + LLM', sub: 'Rules · Groq · Normalisation' },
  { label: 'Catalogue + Filters', sub: 'Filter · Rank · FAQ match' },
  { label: 'Guardrails', sub: 'Validate every reply before display' },
];

export const IMPACT = {
  outcomes: [
    'Fixed false “no product found” results for 4 of 6 personas by normalising LLM output',
    'All 32 FAQs answered correctly, up from 6 before the matcher rewrite',
    'Grew the test suite from 36 to 96 passing tests with persona-led regression cases',
    'Shipped a working web + Telegram assistant with in-chat checkout',
  ],
  metrics: [
    { label: 'Products', value: '48' },
    { label: 'FAQs covered', value: '32/32' },
    { label: 'Personas', value: '6' },
    { label: 'Tests passing', value: '96' },
  ],
};

export interface ScreenshotShot {
  src: string;
  alt: string;
  caption: string;
}

export interface ScreenshotGroup {
  title: string;
  subtitle: string;
  shots: ScreenshotShot[];
}

export const SCREENSHOT_GROUPS: ScreenshotGroup[] = [
  {
    title: 'Shopping Conversation',
    subtitle: 'From an open-ended request to a grounded, explained shortlist',
    shots: [
      {
        src: '/fashion-bot-01.png',
        alt: 'Product Recommendation Bot chat screen',
        caption: 'Guided discovery with quick-reply chips for occasion, budget, and size.',
      },
      {
        src: '/fashion-bot-02.png',
        alt: 'Product Recommendation Bot recommendations',
        caption: 'Catalogue-only recommendations with prices, sizes, and match reasons.',
      },
      {
        src: '/fashion-bot-03.png',
        alt: 'Product Recommendation Bot overview',
        caption: 'Refine, compare, and move to checkout without leaving the chat.',
      },
    ],
  },
];
