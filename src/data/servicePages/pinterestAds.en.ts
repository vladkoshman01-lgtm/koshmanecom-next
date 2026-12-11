import type { ServicePage } from './types';

/**
 * Pinterest Ads, English — international page (EU, US, UK).
 * Main queries (DataForSEO, US, 12/2026): "pinterest ads" 5,400/mo, "pinterest ads cost" 140,
 * "how much do pinterest ads cost" 90, "pinterest ads agency" 70. Cost questions get their own block.
 * No prices (Vlad's decision, 10 Dec 2026), offers: false. Numbers only from published case studies.
 * Джерела фактів про платформу: цілі кампаній https://help.pinterest.com/en/business/article/campaign-objectives ;
 * країни з доступною рекламою (UA немає, SK/CZ є) https://help.pinterest.com/en/business/availability/ads-availability ;
 * розміщення https://help.pinterest.com/en/business/article/placement ; ключові слова https://help.pinterest.com/en/business/article/keyword-targeting ;
 * бізнес-акаунт https://help.pinterest.com/en/business/article/get-a-business-account ;
 * 661 млн MAU, 80+ млрд пошуків, >50% комерційні https://newsroom.pinterest.com/news/pinterest-microsoft-advertising-integration-2026/ ; 96% без бренду — Pinterest Q2 2026 earnings call.
 * Наші цифри (17 000 візитів, ROAS 1,6→4,1x, 1 050 замовлень, каруселі/відео, CTR≠продажі) — лише з опублікованих кейсів.
 */
const pinterestAds: ServicePage = {
  slug: 'pinterest-ads',
  category: 'Advertising',
  categoryKey: 'ads',
  short: 'Pinterest Ads',
  metaTitle: 'Pinterest Ads Agency for E-commerce Brands | Koshman Ecom',
  metaDescription:
    'Pinterest advertising for e-commerce and B2B brands in Europe and the US: setup, shopping ads, tracking and optimization for sales. Case study: 4.1x ROAS.',
  h1: 'Pinterest Ads agency for e-commerce brands',
  lead: 'We set up and run Pinterest Ads so your products reach people who are already planning a purchase: a wedding dress, a new living room, a Christmas gift.',
  leadExtra:
    'We work with e-commerce and B2B brands with a visual product across Europe and the US. We build campaigns around orders and leads, not cheap clicks, and connect Pinterest with your store, tracking and the rest of your advertising.',
  sectionLabels: false,
  stepsAccent: true,
  stepsCta: 'Discuss Pinterest Ads',
  leadPosition: 'after-price',
  expertPosition: 'after-faq',
  leadTheme: 'dark',
  heroCta: { primary: 'Discuss your project', secondary: 'Free consultation' },
  facts: [
    ['Format', 'Setup and management'],
    ['Campaigns', 'Awareness, traffic, sales, leads'],
    ['Tracking', 'Pinterest Tag, GA4'],
    ['Reporting', 'Client dashboard'],
    ['Markets', 'EU, US, UK, Canada'],
  ],
  areaServed: ['EU', 'US', 'GB', 'CA'],
  updated: '10 December 2026',
  tldr: [
    'Pinterest Ads are promoted pins in Pinterest search and feeds, where people plan purchases: home, fashion, weddings, beauty, gifts.',
    'They work best for brands with a visual product, and for B2B brands that sell through salons, stores and distributors.',
    'You pay your ad budget directly to Pinterest; our management fee is separate. Before launch we prepare a forecast and recommend a budget.',
    'Our results: 17,000 monthly website visits for a wedding dress manufacturer in France and 4.1x ROAS for a home decor store in Germany and Poland.',
  ],
  forTitle: 'Who Pinterest Ads are for',
  forWhom: [
    ['Brands with a visual product', 'Fashion, jewelry, home decor, furniture, beauty, gifts, handmade — anything people love to save to a board.'],
    ['Brands already running Meta and Google', 'Pinterest doesn’t take budget from your current campaigns. It adds people your ads haven’t reached yet.'],
    ['B2B brands and manufacturers', 'When the end customer chooses online but buys in a salon or store, the ad leads them to your retail partner.'],
    ['Seasonal and planned purchases', 'Weddings, home makeovers, Christmas, garden — on Pinterest these purchases are planned weeks and months ahead.'],
    ['Stores selling internationally', 'We run campaigns in the language of each market: Germany, France, Poland, the US, the UK.'],
    ['Businesses with an existing account', 'We audit your campaigns, fix tracking and show what to change so the ads start selling.'],
  ],
  forWhomNote:
    'Pinterest won’t fix a weak product or a clunky store, and it isn’t a fit for technical products without visuals, like software or spare parts. If that’s you, we’ll honestly recommend another channel.',
  includedTitle: 'What Pinterest Ads setup includes',
  includedIntro:
    'Launching Pinterest Ads isn’t pressing “Promote pin”. A good start begins with your product, your markets and how we’ll measure results.',
  included: [
    ['Product audit and forecast', 'We review your product, store, markets and analytics, and estimate how many visits and orders are realistic.'],
    ['Markets and audiences', 'We pick countries and languages and collect the interests and keywords your customers search on Pinterest.'],
    ['Pinterest Tag and GA4', 'We track visits, add-to-cart, purchases or “Where to buy” clicks, so you can see what actually sells.'],
    ['Product catalog', 'We connect your Shopify or WooCommerce feed for shopping ads with prices.'],
    ['Creatives', 'Vertical photos, videos and carousels that feel like inspiration, not like a banner.'],
    ['Campaign structure', 'New audiences, retargeting and lookalikes with separate budgets, so money goes where it works.'],
    ['Pre-launch check', 'Links, tracking, feed, ad approval and the first signals in the first days.'],
    ['Report and plan', 'Every month we explain in plain words what happened, why, and what we do next.'],
  ],
  stepsTitle: 'How to start working with Koshman Ecom',
  steps: [
    ['Step 1', 'Send a request', 'Tell us about your product, markets, store and what you already do in advertising.'],
    ['Step 2', 'Free consultation', 'We tell you honestly whether Pinterest fits your product and which countries to start with.'],
    ['Step 3', 'Forecast and plan', 'Expected results, recommended budget, creatives and tracking.'],
    ['Step 4', 'Launch and optimization', 'We launch, switch off weak ads every week and move budget to the ones that sell.'],
  ],
  compareTitle: 'How Pinterest Ads differ from Meta Ads',
  compareColumns: ['Meta Ads (Instagram, Facebook)', 'Pinterest Ads'],
  compare: [
    ['Why people are there', 'To relax and chat with friends; ads get in the way', 'To find things to buy: 80+ billion searches a month, more than half of them commercial'],
    ['Brand choice', 'People mostly buy from brands they already know and follow', '96% of searches have no brand name: people haven’t chosen who to buy from yet, so they can choose you'],
    ['How you find customers', 'No keywords: only interests, behavior and your own audiences', 'Keywords, like Google: your ad reaches people searching for your product right now'],
    ['Coming back to the ad', 'The post disappears from the feed and is hard to find again', 'People save the pin to a board and come back when they’re ready to buy'],
    ['How people buy', 'On impulse: see, click, forget', 'They plan ahead: weddings, renovations, holidays. You get into the shopping plan'],
    ['Competition', 'Almost all your competitors advertise here, so you fight for attention', 'Your competitors often aren’t here yet, so it’s easier to stand out'],
    ['Audience', 'Huge, but the feed is crowded with ads', '661 million people a month, growing about 10% a year'],
  ],
  calculator: {
    title: 'What Pinterest Ads could bring your store',
    intro: 'Enter your budget and average order value. The calculator shows rough reach, visits and orders in the first month, and how results usually grow as we optimize the campaigns.',
    budgetLabel: 'Monthly ad budget',
    aovLabel: 'Average order value',
    crLabel: 'Site conversion rate',
    crHint: 'Not sure? Leave 1%.',
    defaults: { budget: 1000, aov: 100, cr: 1 },
    // $0,70–$1,50 і $2,60–$5,10 з Benchmarketing, переведено в євро й округлено
    cpcRange: [0.6, 1.3],
    cpmRange: [2.3, 4.4],
    // ROAS кейсу декору 1,6 → 2,3 → 3,2 → 4,1x, поділено на перший місяць
    growth: [['Month 1', 1], ['Month 2', 1.44], ['Month 3', 2], ['Months 4–6', 2.56]],
    resultsTitle: 'First month',
    results: { impressions: 'Ad impressions', clicks: 'Website visits', orders: 'Orders', perEuro: 'Revenue per €1 of ads' },
    stagesTitle: 'Orders per month as campaigns are optimized',
    stagesUnit: 'orders a month on the same budget',
    paybackFrom: 'Expected to pay off from: {stage}',
    paybackNo: 'With these numbers, we’d recommend getting your store ready or raising the average order first. Write to us and we’ll suggest where to start.',
    note: 'This is an estimate, not a promise. The numbers are approximate: real results depend on your product, store, price and market. We’ll calculate an exact forecast for your store.',
    cta: 'Get an exact forecast for my store',
    // Джерела орієнтирів (на сторінці не показуємо, рішення Влада 10.12.2026):
    // ['cost per click $0.70–$1.50, cost per 1,000 impressions $2.60–$5.10 (lower quartile and median), median conversion rate 0.8%: Benchmarketing, Pinterest Ads Benchmarks 2026, converted to euros', 'https://www.benchmarketing.org/benchmarks/pinterest-ads'],
    // ['there is no reliable Europe-only benchmark (AdBacklog), so treat this as a guide', 'https://adbacklog.com/blog/pinterest-ads-benchmarks-2026'],
    // ['≈1.3% conversion and month-by-month growth: our home decor case study (1,050 orders, ROAS 1.6x → 4.1x)', '/cases/pinterest-ads-home-decor'],
  },
  priceTitle: 'How much do Pinterest Ads cost?',
  priceText:
    'There’s no one price for every project. It depends on the number of markets and languages, the volume of creatives, your catalog and the state of tracking on your site. Send us a request and we’ll prepare a forecast, recommendations and a proposal.',
  priceFactorsTitle: 'What the cost is made of',
  priceFactors: [
    'Ad budget — paid directly to Pinterest for impressions and clicks in your ad account',
    'Setup: tracking, catalog, first creatives and campaigns',
    'Monthly management and optimization',
    'Extra creatives, markets and languages — if you need them',
  ],
  expert: {
    name: 'Vlad Koshman',
    role: 'Founder, Koshman Ecom',
    bio: 'Runs Pinterest Ads for brands in France, Germany and Poland. Explains how Pinterest should work together with your store, tracking and other ads, and measures results in sales, not clicks.',
    image: '/team/Vlad.png',
  },
  faqTitle: 'Pinterest Ads FAQ',
  faq: [
    [
      'How much do Pinterest Ads cost?',
      'The cost has two parts: the ad budget you pay directly to Pinterest, and the fee for our work. Cost per click depends on the country, niche and quality of creatives. Before launch we prepare a forecast and recommend a budget for your product.',
    ],
    [
      'Are Pinterest Ads worth it for e-commerce?',
      'Yes, especially for visual products and planned purchases. In one of our projects a home decor store reached 4.1x ROAS and 1,050 orders from Pinterest Ads.',
    ],
    [
      'Do I need a Pinterest business account?',
      'Yes. Only business accounts can run ads on Pinterest. The account is free, and we’ll help you set it up together with your ad account and tracking.',
    ],
    [
      'How soon will I see results?',
      'First data comes in the first month; stable results usually after 2–3 months of optimization. In one of our projects ROAS grew from 1.6x in month one to 4.1x in months 4–6.',
    ],
    [
      'Do I need an online store?',
      'No. Ads can lead to a “Where to buy” page or a lead form. That’s how it works for our client who sells wedding dresses through bridal salons: we optimize for salon searches, not clicks.',
    ],
    [
      'What’s the difference between Pinterest Ads and Meta Ads?',
      'On Instagram and Facebook people relax, and ads interrupt the feed. People come to Pinterest specifically to find purchase ideas, so an ad looks like one more tip. The channels work best together.',
    ],
    [
      'Which ad formats work best?',
      'In our fashion campaigns, carousels and videos performed best at the start. We always confirm the final format with tests on your product.',
    ],
    [
      'Do you guarantee results?',
      'No. Results depend on the product, price, store, seasonality and budget. We guarantee transparent tracking, regular reports and optimization based on real data.',
    ],
  ],
  relatedTitle: 'Results and related services',
  related: [
    ['Case study', '17,000 monthly visits from Pinterest Ads', 'Wedding dress manufacturer, France: traffic ×2.2 in 5 months, all from Pinterest.', '/cases/pinterest-ads-wedding-dresses'],
    ['Case study', '4.1x ROAS and 1,050 orders', 'Home decor store in Germany and Poland: how Pinterest Ads became profitable within a few months.', '/cases/pinterest-ads-home-decor'],
    ['Marketplaces', 'Etsy shop setup', 'Pinterest is one of the strongest external traffic sources for Etsy shops.', '/services/etsy'],
    ['Advertising', 'Google Ads', 'Search and Shopping for people who already know what they want. A good partner for Pinterest.', '/services/google-ads'],
    ['Tool', 'Pinterest image sizes', 'Resize pins to the right 2:3 ratio right in your browser.', '/tools/image-resizer'],
    ['Advertising', 'ChatGPT Ads', 'The next channel after Pinterest: your products below the ChatGPT answer while people choose.', '/services/reklama-chatgpt'],
  ],
  leadTitle: 'Let’s talk about Pinterest Ads for your brand',
  leadText: 'Tell us about your product and markets, and we’ll prepare a forecast and launch plan.',
  extraSections: [
    {
      id: 'what-is-pinterest-ads',
      tone: 'light',
      placement: 'after-tldr',
      title: 'What are Pinterest Ads?',
      intro:
        'Pinterest Ads is Pinterest’s advertising platform. Promoted pins appear in search, in the home feed and next to similar pins, and look like regular ideas.\n\nPeople don’t come to Pinterest to kill time. They come to look for something: what to wear to a wedding, how to style a living room, what to get mom. They’re already thinking about buying — you just need to show them your product at the right moment.\n\nIt’s a big channel: 661 million people a month and over 80 billion searches a month, more than half of them commercial, meaning people are looking for something to buy. And 96% of searches have no brand name: shoppers haven’t chosen who to buy from yet, so they can choose you.',
      variant: 'cards',
      items: [
        ['Search', 'Someone types “boho wedding dress” or “living room decor” and sees your pin among the results.'],
        ['Home feed', 'Pinterest shows your pins to people interested in your topic, even before they search.'],
        ['Shopping pins', 'Catalog products with a photo, price and a link straight to the product page in your store.'],
      ],
    },
    {
      id: 'management',
      marker: 'check',
      outroTitle: 'Client reporting dashboard',
      outro: 'You get access to a dashboard where you can see at any time how your ads perform: spend, impressions, visits, orders or leads, revenue and cost per result. All in plain terms, without complex ad accounts: you see straight away what drives sales and what doesn’t.',
      placement: 'after-included',
      title: 'What Pinterest Ads management includes',
      intro:
        'Setup lays the foundation.\n\nOngoing management works with real data and steadily improves creatives, audiences, budgets and results.',
      variant: 'list',
      items: [
        ['Budget control', 'Money goes to the campaigns and ads that bring customers.'],
        ['Creative testing', 'New pins, videos and carousels every month. Weak ones go, strong ones scale.'],
        ['Keyword and interest analysis', 'We add what sells and remove what only collects clicks.'],
        ['Retargeting', 'We bring back people who viewed a product or saved a pin but haven’t bought yet.'],
        ['Tracking checks', 'We make sure Pinterest counts real purchases and leads.'],
        ['Seasonal planning', 'Seasonal campaigns start early, because Pinterest users plan for holidays sooner.'],
        ['Report and next steps', 'What changed, what we decided and what we do next.'],
      ],
    },
    {
      id: 'campaign-types',
      tone: 'grey',
      placement: 'after-included',
      title: 'Campaigns we run',
      intro: 'We pick the campaign objective to fit your business. Each one gets three audience types: new people by interests and keywords, retargeting and lookalikes.',
      variant: 'cards',
      items: [
        ['Awareness and video', 'Introduce your brand to people who haven’t heard of you. Works well before a season and in new markets.'],
        ['Website traffic', 'Bring interested people to your site, a “Where to buy” page or your Etsy shop.'],
        ['Shopping ads from your catalog', 'Products from your feed with a photo and price. Pinterest shows people what they’re most likely to love and leads them to buy.'],
        ['Leads', 'For B2B and services: people leave their contact or look for a store, and that’s what we measure.'],
      ],
      cta: 'Get a forecast for my brand',
    },
    {
      id: 'lessons',
      marker: 'numbered',
      tone: 'dark',
      placement: 'after-included',
      title: 'What our Pinterest campaigns taught us',
      intro: 'Three lessons from our campaigns that we now apply in every project.',
      variant: 'list',
      items: [
        ['High CTR doesn’t mean sales', 'The most clicked ads often brought the fewest buyers. So we judge ads by conversions, not clicks.'],
        ['Carousels and video beat a single image', 'Especially when campaigns start. We confirm the final format with tests.'],
        ['Decisions only on data', 'Every ad gets enough impressions before we judge it. That way we don’t kill a model that was just slow to warm up.'],
      ],
      note: 'More in the [wedding dress case study](/cases/pinterest-ads-wedding-dresses).',
    },
  ],
  schema: {
    name: 'Pinterest Ads management',
    serviceType: 'Pinterest Ads management',
    offers: false,
  },
};

export default pinterestAds;
