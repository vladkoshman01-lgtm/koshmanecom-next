import type { ServicePage } from './types';

/**
 * ChatGPT Ads, English — e-commerce brands in the US, UK and EU.
 * Main query: “chatgpt ads” = “chatgpt advertising” (US 22,200/mo, UK 5,400); “chat gpt ads” US 5,400; “openai ads” US 5,400 / UK 880;
 * “ads in chatgpt” 880; “how to advertise on chatgpt” 480; “chatgpt ads agency” 90 (DataForSEO, 12/2026).
 * No prices (Vlad's decision 10.12.2026), offers: false. No calculator: OpenAI says there are no benchmarks yet.
 * Джерела фактів про платформу (лише офіційні OpenAI, перевірено 11.12.2026):
 * 1.2B weekly users, 89 countries, 100,000+ advertisers, ads only on Free and Go https://openai.com/index/chatgpt-ads-expands-26-new-countries/ ;
 * US pilot from February 2026; OpenAI Pixel, Conversions API; ads labeled and don't influence answers https://openai.com/index/chatgpt-ads-expands-across-europe/ ;
 * country list (US, UK, EU available) https://help.openai.com/en/articles/20001245-ads-manager-availability-by-country ;
 * format, contextual matching, who doesn't see ads, billing https://help.openai.com/en/articles/20001207-chatgpt-ads-overview-for-advertisers ;
 * objectives Views / Clicks / Conversions; new accounts may start home-country only https://help.openai.com/en/articles/20001210-creating-campaigns-for-chatgpt-ads ;
 * product feed campaigns https://help.openai.com/en/articles/20001268-creating-campaigns-from-product-feeds-in-ads-manager ;
 * beta, no benchmarks https://help.openai.com/en/articles/20001220-chatgpt-ads-faq-for-advertisers .
 * We don't name clients on service pages (Vlad's decision 11.12.2026). Ad mockups are illustrations with made-up brands.
 */
const reklamaChatgpt: ServicePage = {
  slug: 'reklama-chatgpt',
  category: 'Advertising',
  categoryKey: 'ads',
  short: 'ChatGPT Ads',
  metaTitle: 'ChatGPT Ads Agency for E-commerce | Koshman Ecom',
  metaDescription:
    'ChatGPT Ads (OpenAI Ads) setup and management for online stores in the US, UK and EU: Ads Manager, OpenAI Pixel, product feed, ads and optimization.',
  h1: 'ChatGPT Ads agency for e-commerce brands',
  lead: 'We set up and run ChatGPT Ads for online stores and brands, so your product shows up right when someone asks ChatGPT to help them choose. We measure results in sales, not clicks.',
  sectionLabels: false,
  stepsAccent: true,
  stepsCta: 'Discuss ChatGPT Ads',
  leadPosition: 'after-price',
  expertPosition: 'after-faq',
  leadTheme: 'dark',
  heroCta: { primary: 'Discuss your project', secondary: 'Free consultation' },
  facts: [
    ['Format', 'Setup and management'],
    ['Campaigns', 'Views, clicks, conversions, product feed'],
    ['Tracking', 'OpenAI Pixel, Conversions API, GA4'],
    ['Reporting', 'Client dashboard'],
    ['Markets', 'US, UK, EU'],
  ],
  areaServed: ['US', 'GB', 'EU', 'CA'],
  updated: '11 December 2026',
  tldr: [
    'ChatGPT Ads are ads from OpenAI that appear below a ChatGPT answer when the conversation is about what you sell.',
    '1.2 billion people use ChatGPT every week. Ads started with a US pilot in February 2026 and are now available in 89 countries, including the UK, Canada, Australia and most of the EU.',
    'They work best for stores with a catalog and for products people research and compare before buying. OpenAI says product feed ads have been among the strongest performers in its program.',
    'We already have successful ChatGPT Ads projects, and you see every result in a clear reporting dashboard alongside your other ads.',
  ],
  forTitle: 'Who ChatGPT Ads are for',
  forWhom: [
    ['Online stores with a catalog', 'We connect your product feed, and ChatGPT can show your products with image and price when someone is choosing something similar.'],
    ['Considered purchases', 'Furniture, electronics, beauty, fashion, gifts. Where people compare and ask follow-up questions, ChatGPT is where the decision gets made.'],
    ['Brands already on Google and Meta', 'ChatGPT doesn’t take budget from what already works. It adds a new channel where you can be first in your niche.'],
    ['B2B and lead-based businesses', 'When buyers ask ChatGPT who to choose, the ad takes them to your lead form or store locator.'],
    ['Brands expanding abroad', 'Ads are available in 89 countries, and we run campaigns in the language of each market.'],
    ['Stores that launched on their own', 'We’ll review your setup, pixel and feed and show you what to change so the ads start selling.'],
  ],
  includedTitle: 'What ChatGPT Ads setup includes',
  includedIntro:
    'Launching on ChatGPT isn’t “write an ad and set a budget.” The ad system matches ads to the meaning of the conversation, so you need to tell it clearly who your product is for and when it helps, and measure results properly.',
  included: [
    ['Audit and plan', 'We review your product, site, markets and tracking, and decide which products and countries to start with and what counts as a result.'],
    ['Ads Manager account', 'We create your OpenAI Ads Manager account, complete verification and set up billing and access.'],
    ['OpenAI Pixel and GA4', 'We install the pixel or Conversions API plus UTM tags so you can see ChatGPT sales and leads in your own analytics.'],
    ['Product feed', 'We format your catalog to OpenAI’s spec or connect Shopify, so ads always show current prices and stock.'],
    ['Ads', 'Headlines up to 50 characters, descriptions up to 100, square and wide images and carousels, written like a helpful answer to the shopper’s question.'],
    ['Context hints', 'We describe the topics and situations where your product fits and split them into ad groups, so you can see what sells.'],
    ['Pre-launch check', 'Ad review status, links, tracking, feed and the first signals in the first days.'],
    ['Report and plan', 'Every month we explain in plain words what happened, why, and what we’ll do next.'],
  ],
  stepsTitle: 'How to start with Koshman Ecom',
  steps: [
    ['Step 1', 'Inquiry', 'Tell us about your product, markets, site and the ads you already run.'],
    ['Step 2', 'Consultation', 'We’ll tell you honestly whether ChatGPT Ads are worth testing now and which products to start with.'],
    ['Step 3', 'Launch plan', 'Campaign structure, recommended test budget, tracking and ads.'],
    ['Step 4', 'Launch and optimization', 'We launch, then every week cut weak ads and topics and move budget to what sells.'],
  ],
  compareTitle: 'ChatGPT Ads vs Google Ads',
  compareColumns: ['Google Ads (search)', 'ChatGPT Ads'],
  compare: [
    ['How people search', 'Type 2–3 words and click through a dozen sites themselves', 'Describe the whole situation: budget, size, who it’s for, what matters. Then ask follow-ups until they decide'],
    ['When they see your ad', 'When they already know what to look for', 'While they’re still comparing options and haven’t picked a store'],
    ['How ads are matched', 'By keywords, each with its own bid', 'By the meaning of the whole conversation and your context hints'],
    ['Where the ad sits', 'In the results, next to your competitors’ ads', 'Below the ChatGPT answer, separate from it and clearly labeled'],
    ['Catalog products', 'Shopping ads among dozens of other stores', 'Product cards and carousels from your feed, which OpenAI calls among its strongest formats'],
    ['Competition', 'Almost all your competitors are here, fighting for every keyword', 'The channel opened in 2026, and in your niche few competitors are there yet'],
    ['Audience', 'People searching on Google', '1.2 billion people every week, in 89 countries'],
  ],
  priceTitle: 'How much do ChatGPT Ads cost?',
  priceText:
    'There’s no fixed price for every project. Cost depends on the number of markets and languages, catalog size, number of ads and the state of tracking on your site. Send us a request and we’ll prepare a launch plan, a recommended test budget and a proposal.',
  priceFactorsTitle: 'What the cost is made of',
  priceFactors: [
    'Ad budget — paid directly to OpenAI for impressions or clicks in your ad account',
    'Setup: account, pixel, product feed and first campaigns',
    'Monthly management and optimization',
    'Extra markets, languages and ads — if you need them',
  ],
  expert: {
    name: 'Vlad Koshman',
    role: 'Founder, Koshman Ecom',
    bio: 'Runs ChatGPT Ads, Pinterest Ads and Google Ads for e-commerce and B2B brands. Explains how a new channel should work together with your store, tracking and other ads, and measures results in sales, not clicks.',
    image: '/team/Vlad.png',
  },
  faqTitle: 'ChatGPT Ads FAQ',
  faq: [
    [
      'How much do ChatGPT Ads cost?',
      'You pay two things: the ad budget, paid directly to OpenAI, and our management fee. Depending on the campaign goal, you pay per 1,000 impressions or per click. Before launch we recommend a test budget for your product and market.',
    ],
    [
      'How do I advertise on ChatGPT?',
      'Businesses sign up for OpenAI Ads Manager at ads.openai.com, verify the account, set up billing and create campaigns, ad groups and ads. To see sales, you also need the OpenAI Pixel or Conversions API. We do all of this for you and run the campaigns after launch.',
    ],
    [
      'Who sees ads in ChatGPT?',
      'Users on the Free and Go plans. There are no ads on Plus, Pro or Business plans, and ads aren’t shown to users under 18.',
    ],
    [
      'Do ads affect ChatGPT’s answers?',
      'No. Ads are always labeled and shown separately below the answer, and OpenAI keeps conversations private from advertisers. You can’t buy a place inside ChatGPT’s answer, but you can appear right next to it while someone is choosing.',
    ],
    [
      'Are ChatGPT Ads worth it for e-commerce?',
      'For stores with a catalog and considered purchases, they’re worth testing now while competition is low. Product feed ads are among the strongest performers in OpenAI’s program. Start with a separate test budget and proper tracking, and decide on scaling based on your own sales data.',
    ],
    [
      'Which countries are ChatGPT Ads available in?',
      'As of October 2026, 89 countries, including the US, the UK, Canada, Australia and most of the EU. Note that some new self-serve accounts can initially advertise only in their home country, with other countries opening up as the account builds history.',
    ],
    [
      'When will I see results, and do you guarantee them?',
      'Impressions and clicks show up in the first days, and we draw conclusions after a few weeks, once there’s enough data. We can’t guarantee results: your product, price, site and competition all matter. We guarantee transparent tracking, a dashboard and regular reports.',
    ],
  ],
  relatedTitle: 'Results and related services',
  related: [
    ['Case study', '4.1x ROAS and 1,050 orders', 'A home decor store in Germany and Poland: how we made a new ad channel profitable.', '/cases/pinterest-ads-home-decor'],
    ['Advertising', 'Google Ads', 'Search and Shopping ads that work well alongside ChatGPT.', '/services/google-ads'],
    ['Advertising', 'Pinterest Ads', 'Another channel where people plan purchases and look for ideas.', '/services/pinterest-ads'],
    ['Shopify development', 'Shopify store', 'Shopify connects to OpenAI Ads Manager directly: catalog and conversions.', '/services/shopify'],
    ['SEO', 'AI search', 'So ChatGPT, Perplexity and Gemini recommend you even without ads.', '/services#seo'],
  ],
  leadTitle: 'Let’s talk about ChatGPT Ads for your business',
  leadText: 'Tell us about your product and markets, and we’ll prepare a launch plan and a test budget.',
  extraSections: [
    {
      id: 'what-is-chatgpt-ads',
      tone: 'light',
      placement: 'after-tldr',
      title: 'What are ChatGPT Ads?',
      intro:
        'ChatGPT Ads is OpenAI’s advertising platform. Your ad appears below a ChatGPT answer when the conversation is about what you sell. It’s always labeled as an ad and doesn’t change the answer itself.\n\nOn ChatGPT, people don’t type a couple of keywords. They explain what they need: “comfortable running shoes for asphalt under $120” or “a gift for my mom who loves gardening”. They’re already choosing, and your product can be one of the options.\n\nIt’s a big channel: 1.2 billion people use ChatGPT every week, and more than 100,000 advertisers ran campaigns in the first eight months. Since October 2026, ads are available in 89 countries, including the US, the UK, Canada, Australia and most of Europe.',
      variant: 'cards',
      items: [
        ['Ads below the answer', 'Brand name and logo, headline, short description, image and a link to your site.'],
        ['Carousels and feed products', 'Several images in one ad, or product cards with prices straight from your catalog.'],
        ['Matched to the conversation', 'The system considers what the conversation is about and your hints on when your product helps.'],
      ],
    },
    {
      id: 'ad-examples',
      tone: 'grey',
      placement: 'after-tldr',
      title: 'What ChatGPT ads look like',
      intro: 'Your ad appears below the answer when someone asks about what you sell. Here are the three main formats.',
      adExamples: [
        {
          format: 'Image ad',
          caption: 'A square image next to the headline and a short description. Headlines up to 50 characters, descriptions up to 100.',
          prompt: 'Recommend a sofa for a small living room, under $1,000',
          answer: 'For a small room, look at two-seaters under 35 inches deep, on legs and in a light fabric — it makes the space feel bigger.',
          adLabel: 'Sponsored',
          brand: 'Sofaro',
          domain: 'sofaro.com',
          headline: 'Compact sofas for small rooms',
          text: 'Free shipping and 30-day returns',
          cta: 'Learn more',
          kind: 'compact',
          colors: ['#E9D8C4', '#B58B67'],
        },
        {
          format: 'Carousel',
          caption: '4 to 6 square images people can swipe through. All of them open the same page on your site.',
          prompt: 'Which running shoes should I get for road running?',
          answer: 'For pavement, look for good heel cushioning and a light, breathable upper. If you’re just starting out, pick a neutral shoe.',
          adLabel: 'Sponsored',
          brand: 'Trailo',
          domain: 'trailo.com',
          headline: 'Running shoes for city miles',
          text: 'Find your size online, free exchanges',
          cta: 'Learn more',
          kind: 'carousel',
          colors: ['#FFB199', '#FF5B2B'],
        },
        {
          format: 'Product feed',
          caption: 'Product cards from your catalog: image, name, price. ChatGPT picks the products that fit the conversation.',
          prompt: 'What should I get my mom who loves gardening?',
          answer: 'Something practical for the garden works well: quality tools, a mini greenhouse for seedlings, or a set of rare heirloom seeds.',
          adLabel: 'Sponsored',
          brand: 'Verde',
          domain: 'verde.com',
          headline: '',
          text: '',
          cta: 'See products',
          kind: 'product',
          products: [['Garden tool set', '$39.90'], ['Seedling mini greenhouse', '$29.90']],
          colors: ['#CFE8C9', '#5E9C57'],
        },
      ],
      note: 'These are format illustrations: the brands are made up, and the look in ChatGPT may differ slightly.',
    },
    {
      id: 'management',
      marker: 'check',
      outroTitle: 'Client reporting dashboard',
      outro: 'We have our own reporting dashboard where ChatGPT Ads sit next to your other ad channels. At any moment you see spend, impressions, clicks, orders or leads, revenue and cost per result. All in plain language, without complex ad accounts: you see right away what drives sales and what doesn’t.',
      placement: 'after-included',
      title: 'What ChatGPT Ads management includes',
      intro:
        'Setup lays the foundation.\n\nOngoing management works with real data and steadily improves your ads, topics, bids and results.',
      variant: 'list',
      items: [
        ['Budget control', 'Money goes to campaigns and ads that bring buyers, not just clicks.'],
        ['Ad testing', 'New headlines, descriptions and images every month. We pause weak ones and scale strong ones.'],
        ['Context hint work', 'We add topics where your product sells and remove ones that only bring impressions.'],
        ['Bidding', 'Once there’s enough data, we move from clicks to optimizing for purchases or leads.'],
        ['Feed upkeep', 'We make sure prices and stock in ads match your store.'],
        ['Tracking checks', 'We reconcile ad account data with GA4 so we count real sales.'],
        ['Report and next steps', 'What changed, what we decided and what we’ll do next.'],
      ],
    },
    {
      id: 'campaign-types',
      tone: 'grey',
      placement: 'after-included',
      title: 'Campaigns we run',
      intro: 'We pick the campaign goal for your business. It decides what you pay for and what the system optimizes toward.',
      variant: 'cards',
      items: [
        ['Views', 'Get seen by as many people as possible in the right conversations. You pay per 1,000 impressions. Good for brand launches and new markets.'],
        ['Clicks', 'Bring interested people to your site, product page or store locator. You pay per click.'],
        ['Conversions', 'The system optimizes for purchases or leads tracked by your pixel. You pay per click or impression, not per conversion.'],
        ['Product feed', 'Product cards and carousels from your catalog with image and price. ChatGPT picks the products that fit the conversation.'],
      ],
      cta: 'Get a launch plan for my store',
    },
    {
      id: 'lessons',
      marker: 'numbered',
      tone: 'dark',
      placement: 'after-included',
      title: 'How to launch ChatGPT Ads the right way',
      intro: 'Four rules worth starting any campaign in this channel with.',
      variant: 'list',
      items: [
        ['Tracking first, budget second', 'Without the OpenAI Pixel or Conversions API you can’t see which ads bring purchases. So analytics comes first.'],
        ['Product feed if you have a catalog', 'OpenAI says product feed campaigns are among the strongest in its program, so a store with a catalog should start there.'],
        ['Several ad groups with different themes', 'A separate ad group for each theme or benefit shows what actually resonates with shoppers. OpenAI recommends the same.'],
        ['Time for data and a separate budget', 'Campaigns need time to collect statistics. Test with a separate budget and don’t take money from campaigns that already pay off.'],
      ],
    },
  ],
  schema: {
    name: 'ChatGPT Ads management',
    serviceType: 'ChatGPT Ads management',
    offers: false,
  },
};

export default reklamaChatgpt;
