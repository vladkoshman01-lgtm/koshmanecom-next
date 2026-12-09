import type { ServicePage } from './types';

/**
 * Pinterest Ads, English — international page (EU, US, UK).
 * Main queries (DataForSEO, US, 12/2026): "pinterest ads" 5,400/mo, "pinterest ads cost" 140,
 * "how much do pinterest ads cost" 90, "pinterest ads agency" 70. Cost questions get their own block.
 * "From €550" awaits Vlad's approval; until then offers: false.
 * Numbers only from published case studies.
 */
const pinterestAds: ServicePage = {
  slug: 'pinterest-ads',
  category: 'Advertising',
  categoryKey: 'ads',
  short: 'Pinterest Ads',
  metaTitle: 'Pinterest Ads Agency for E-commerce Brands | Koshman Ecom',
  metaDescription:
    'Pinterest Ads setup and management for e-commerce and B2B brands in Europe and the US. Creatives, catalog, tracking. From €550/month. Case studies: ROAS 4.1x.',
  h1: 'Pinterest Ads management for e-commerce brands',
  lead: 'Pinterest Ads reach people who don’t know what they’ll buy yet, but are already looking for ideas. We set up and run Pinterest Ads for e-commerce and B2B brands with a visual product.',
  leadExtra:
    'Management starts at €550 per month; you pay your ad budget directly to Pinterest. You get stable first data within the first month.',
  sectionLabels: false,
  stepsAccent: true,
  stepsCta: 'Discuss Pinterest Ads',
  leadPosition: 'after-price',
  heroCta: { primary: 'Discuss Pinterest Ads', secondary: 'Free consultation' },
  facts: [
    ['Format', 'Setup and management'],
    ['Management', 'from €550 / month'],
    ['Campaigns', 'Traffic, catalog, retargeting'],
    ['Tracking', 'Pinterest Tag, GA4'],
    ['Markets', 'EU, UK, US'],
  ],
  areaServed: ['EU', 'GB', 'US'],
  updated: 'December 10, 2026',
  tldr: [
    'Pinterest Ads show promoted pins in Pinterest search and feeds, where people plan purchases: home, fashion, weddings, beauty, gifts.',
    'They work best for brands with a visual product, including B2B brands that sell through retailers or salons.',
    'Our management fee starts at €550 per month; the ad budget is paid directly to Pinterest.',
    'Our results: 17,000 monthly site visits for a B2B wedding dress brand in France and 4.1x ROAS for a home decor store in Germany and Poland.',
  ],
  forTitle: 'Who are Pinterest Ads for?',
  forWhom: [
    ['Brands with a visual product', 'Fashion, jewelry, home decor, furniture, beauty, gifts and handmade.'],
    ['Brands already running Meta and Google', 'A new channel that adds new people instead of competing with your current campaigns.'],
    ['B2B brands and manufacturers', 'End-customer demand that turns into orders from salons, retailers and distributors.'],
    ['Seasonal and planned purchases', 'Weddings, home projects, holidays — Pinterest users plan weeks ahead.'],
    ['Stores expanding abroad', 'Campaigns in the language of each market: Germany, France, Poland, the UK, the US.'],
    ['Accounts that underperform', 'Campaign audit, tracking fixes and a clear plan of what to change.'],
  ],
  forWhomNote:
    'Pinterest is a poor fit for technical products with no visual appeal, such as software or spare parts. In that case we’ll honestly recommend another channel.',
  includedTitle: 'What does Pinterest Ads setup include?',
  includedIntro: 'We start with your product and tracking, not with the “Promote” button.',
  included: [
    ['Audit and forecast', 'Product, website, markets and analytics. A forecast of visits and orders for your budget.'],
    ['Markets and audiences', 'Countries, languages, interests and the keywords people search on Pinterest.'],
    ['Pinterest Tag and GA4', 'Tracking visits, add-to-cart, purchases or store-locator visits.'],
    ['Product catalog', 'Feed connection from Shopify or WooCommerce for shopping ads.'],
    ['Creatives', 'Vertical photos, videos and carousels that look like ideas, not ads.'],
    ['Campaign structure', 'Prospecting, retargeting and lookalike audiences with separate budgets.'],
    ['Pre-launch check', 'Links, tracking, feed, ad approval and first signals.'],
    ['Report and plan', 'A monthly report in plain language: numbers, conclusions, next steps.'],
  ],
  stepsTitle: 'How to get started',
  steps: [
    ['Step 1', 'Send a request', 'Your product, markets, website and current advertising.'],
    ['Step 2', 'Free consultation', 'We’ll tell you whether Pinterest fits your product and which markets to start with.'],
    ['Step 3', 'Forecast and plan', 'Expected results, budget, creatives and tracking.'],
    ['Step 4', 'Launch and optimization', 'Every week we pause weak ads and move budget to the ones that sell.'],
  ],
  compareTitle: 'Pinterest Ads vs Meta Ads',
  compareColumns: ['Pinterest Ads', 'Meta Ads (Instagram, Facebook)'],
  compare: [
    ['What people do', 'Search for ideas and plan purchases', 'Scroll content from friends and creators'],
    ['How the ad feels', 'Like another idea in search results', 'Like an interruption of the feed'],
    ['Content lifespan', 'Months — pins get saved and resurface', 'Days'],
    ['Keyword targeting', 'Yes, like search', 'No, interests and audiences only'],
    ['Best for', 'Visual products, planned purchases', 'Broad reach, fast offer tests'],
  ],
  priceTitle: 'How much do Pinterest Ads cost?',
  priceText:
    'Our management starts at €550 per month. You pay the ad budget directly to Pinterest — we recommend the amount after a forecast based on your market, product price and goal. The first consultation and forecast are free.',
  priceFactorsTitle: 'What the cost depends on',
  priceFactors: [
    'Ad budget paid directly to Pinterest',
    'Number of markets and languages',
    'Creative volume: photos, videos, carousels',
    'Product catalog and tracking setup on your site',
  ],
  expert: {
    name: 'Vlad Koshman',
    role: 'Founder, Koshman Ecom',
    bio: 'Runs Pinterest Ads for clients in France, Germany and Poland. Makes decisions based on sales and leads, not cheap clicks.',
    image: '/team/Vlad.png',
  },
  faqTitle: 'Pinterest Ads FAQ',
  faq: [
    [
      'How much do Pinterest Ads cost?',
      'Our management starts at €550 per month, plus the ad budget you pay directly to Pinterest. Cost per click depends on the country, niche and creative quality; we prepare a forecast for your business before launch.',
    ],
    [
      'Are Pinterest Ads worth it for e-commerce?',
      'For visual products, often yes. In one of our projects, a home decor store got 1,050 orders from Pinterest Ads in 6 months, with ROAS growing from 1.6x to 4.1x.',
    ],
    [
      'How long until I see results?',
      'First data comes in the first month; stable results usually take 2–3 months of optimization.',
    ],
    [
      'Do I need an online store?',
      'No. Ads can lead to a store locator or a lead form. That’s how it works for our client who sells wedding dresses through bridal salons.',
    ],
    [
      'Pinterest Ads vs Facebook ads: what’s the difference?',
      'On Instagram and Facebook, ads interrupt scrolling. On Pinterest, people come to find purchase ideas, so an ad looks like one more idea. The channels complement each other.',
    ],
    [
      'Which ad formats work best?',
      'In our fashion campaigns, carousels and videos performed best at the start. We always confirm the final format with tests.',
    ],
    [
      'Do you guarantee results?',
      'No. Results depend on your product, price, website, seasonality and budget. We guarantee transparent tracking and regular data-driven optimization.',
    ],
  ],
  relatedTitle: 'Results and related services',
  related: [
    ['Case study', '17,000 monthly visits from Pinterest Ads', 'B2B wedding dress brand, France: traffic ×2.2 in 5 months.', '/cases/pinterest-ads-wedding-dresses'],
    ['Case study', '4.1x ROAS and 1,050 orders', 'Home decor store in Germany and Poland: 6 months of Pinterest Ads.', '/cases/pinterest-ads-home-decor'],
    ['Marketplaces', 'Etsy shop setup', 'Pinterest is one of the strongest external traffic sources for Etsy shops.', '/services/etsy'],
    ['Advertising', 'Google Ads', 'Search and Shopping for people who already know what they want.', '/services/google-ads'],
    ['Tool', 'Pinterest image sizes', 'Resize pins to the right 2:3 ratio right in your browser.', '/tools/image-resizer'],
  ],
  leadTitle: 'Let’s discuss Pinterest Ads for your brand',
  leadText: 'Tell us about your product and markets — we’ll prepare a free forecast.',
  extraSections: [
    {
      id: 'what-is-pinterest-ads',
      tone: 'light',
      placement: 'after-tldr',
      title: 'What are Pinterest Ads?',
      intro:
        'Pinterest Ads is Pinterest’s advertising platform. Promoted pins appear in search, in the home feed and next to similar pins.\n\nPeople don’t come to Pinterest for entertainment, they come for ideas: what to wear to a wedding, how to style a living room, what to gift. That puts them closer to buying than it seems.',
      variant: 'cards',
      items: [
        ['Ad budget paid to Pinterest', 'Money for clicks and impressions in your ad account. You set it; we recommend it based on the forecast.'],
        ['Management fee', 'A separate fee for the work: strategy, creatives, campaigns, tracking and weekly optimization.'],
        ['Business result', 'Orders, leads or salon visits. That’s what we optimize for, not clicks.'],
      ],
    },
    {
      id: 'campaign-types',
      tone: 'grey',
      placement: 'after-included',
      title: 'Campaigns we run',
      intro: 'The mix depends on your goal, but we use these three types in almost every account.',
      variant: 'cards',
      items: [
        ['Prospecting', 'Interest and keyword targeting in each market’s language. Brings people who haven’t heard of your brand.'],
        ['Retargeting', 'Re-engages people who viewed a product on your site or saved a pin.'],
        ['Lookalike audiences', 'People similar to those who already bought or looked for a store.'],
      ],
      cta: 'Get a forecast for my store',
    },
  ],
  schema: {
    name: 'Pinterest Ads management for e-commerce brands',
    serviceType: 'Pinterest Ads management',
    offers: false,
  },
};

export default pinterestAds;
