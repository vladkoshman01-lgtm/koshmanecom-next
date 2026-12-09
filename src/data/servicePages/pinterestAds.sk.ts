import type { ServicePage } from './types';

/**
 * Pinterest Ads, slovenčina — Slovensko, Česko a EÚ.
 * Hlavný dopyt: „pinterest ads“ (SK 50/mes., CZ 90/mes., DataForSEO 12/2026) — slovenské
 * „pinterest reklama“ má len ~10/mes. Preto „Pinterest Ads“ v title, H1 a URL.
 * Cena „od 550 €“ čaká na schválenie Vladom; kým nie je schválená, offers: false.
 * Čísla iba z publikovaných prípadových štúdií.
 */
const pinterestAds: ServicePage = {
  slug: 'pinterest-ads',
  category: 'Reklama',
  categoryKey: 'ads',
  short: 'Pinterest Ads',
  metaTitle: 'Pinterest Ads pre e-shopy a značky | Koshman Ecom',
  metaDescription:
    'Nastavenie a správa Pinterest Ads pre e-shopy a B2B značky na Slovensku, v Česku a EÚ. Kreatívy, katalóg, meranie. Od 550 € mesačne. Prípadové štúdie s číslami.',
  h1: 'Pinterest Ads pre e-shopy a značky',
  lead: 'Reklama na Pintereste privádza ľudí, ktorí ešte nevedia, čo si kúpia, ale už hľadajú inšpiráciu. Nastavíme a vedieme Pinterest Ads pre e-shopy a značky s vizuálnym produktom.',
  leadExtra:
    'Správa kampaní stojí od 550 € mesačne, rozpočet na reklamu platíte priamo Pinterestu. Prvé stabilné dáta máte v prvom mesiaci.',
  sectionLabels: false,
  stepsAccent: true,
  stepsCta: 'Prebrať Pinterest Ads',
  leadPosition: 'after-price',
  heroCta: { primary: 'Prebrať Pinterest Ads', secondary: 'Konzultácia zadarmo' },
  facts: [
    ['Formát', 'Nastavenie a správa'],
    ['Správa', 'od 550 € / mesiac'],
    ['Kampane', 'Návštevnosť, katalóg, remarketing'],
    ['Meranie', 'Pinterest Tag, GA4'],
    ['Trhy', 'Slovensko, Česko, EÚ'],
  ],
  areaServed: ['SK', 'CZ', 'EU'],
  updated: '10. decembra 2026',
  tldr: [
    'Pinterest Ads je reklama vo vyhľadávaní a feede Pinterestu, kde ľudia plánujú nákupy: bývanie, móda, svadby, kozmetika, darčeky.',
    'Hodí sa pre e-shopy a značky s vizuálnym produktom, aj pre B2B značky, ktoré predávajú cez partnerov.',
    'Správa kampaní u nás stojí od 550 € mesačne, rozpočet na reklamu platíte priamo Pinterestu.',
    'V našich projektoch: 17 000 návštev webu mesačne pre B2B výrobcu svadobných šiat a ROAS 4,1x pre e-shop s dekoráciami.',
  ],
  forTitle: 'Pre koho je Pinterest Ads vhodný?',
  forWhom: [
    ['E-shopy s vizuálnym produktom', 'Móda, šperky, bývanie, dekorácie, kozmetika, darčeky a handmade.'],
    ['Značky, ktoré už robia Meta a Google', 'Nový kanál, ktorý neprebíja súčasné kampane, ale privádza nových ľudí.'],
    ['B2B značky a výrobcovia', 'Dopyt u koncových zákazníkov, ktorý sa mení na objednávky od salónov, obchodov a distribútorov.'],
    ['Sezónne a plánované nákupy', 'Svadby, zariadenie bytu, Vianoce, záhrada — ľudia na Pintereste plánujú týždne dopredu.'],
    ['E-shopy smerujúce do zahraničia', 'Pinterest je silnejší v Nemecku, Francúzsku či Poľsku než na Slovensku. Kampane spúšťame v jazyku každého trhu.'],
    ['Firmy s existujúcim účtom', 'Audit kampaní, oprava merania a plán, čo zmeniť.'],
  ],
  forWhomNote:
    'Pinterest sa nehodí pre technické produkty bez vizuálu, napríklad softvér alebo náhradné diely. Vtedy vám úprimne odporučíme iný kanál.',
  includedTitle: 'Čo zahŕňa nastavenie Pinterest Ads?',
  includedIntro: 'Začíname produktom a meraním, nie tlačidlom „Propagovať“.',
  included: [
    ['Audit a prognóza', 'Produkt, web, trhy a analytika. Odhad návštev a objednávok pri vašom rozpočte.'],
    ['Výber trhov a publík', 'Krajiny, jazyky, záujmy a kľúčové slová, podľa ktorých ľudia hľadajú na Pintereste.'],
    ['Pinterest Tag a GA4', 'Meranie návštev, košíka, nákupov alebo prechodov na „Kde kúpiť“.'],
    ['Produktový katalóg', 'Napojenie feedu zo Shopify, WooCommerce alebo Shoptetu pre nákupné reklamy.'],
    ['Kreatívy', 'Vertikálne fotky, videá a karusely, ktoré vyzerajú ako tip, nie ako reklama.'],
    ['Štruktúra kampaní', 'Oslovenie nových ľudí, remarketing a podobné publiká s oddelenými rozpočtami.'],
    ['Kontrola pred spustením', 'Odkazy, tracking, feed, schválenie reklám a prvé signály.'],
    ['Report a plán', 'Mesačný report v jednoduchom jazyku: čísla, závery, ďalšie kroky.'],
  ],
  stepsTitle: 'Ako začať',
  steps: [
    ['Krok 1', 'Pošlete dopyt', 'Produkt, trh, web a čo už v reklame robíte.'],
    ['Krok 2', 'Konzultácia zadarmo', 'Povieme, či sa Pinterest pre váš produkt hodí a na akých trhoch.'],
    ['Krok 3', 'Prognóza a plán', 'Odhad výsledkov, rozpočet, kreatívy a meranie.'],
    ['Krok 4', 'Spustenie a optimalizácia', 'Každý týždeň vypíname slabé reklamy a presúvame rozpočet na tie, ktoré predávajú.'],
  ],
  compareTitle: 'Pinterest Ads alebo Meta Ads?',
  compareColumns: ['Pinterest Ads', 'Meta Ads (Instagram, Facebook)'],
  compare: [
    ['Čo človek robí', 'Hľadá nápady a plánuje nákup', 'Scrolluje a pozerá obsah známych'],
    ['Ako pôsobí reklama', 'Ako ďalší tip vo vyhľadávaní', 'Ako prerušenie feedu'],
    ['Životnosť pinu', 'Mesiace — piny sa ukladajú a vracajú', 'Dni'],
    ['Kľúčové slová', 'Áno, ako vo vyhľadávaní', 'Nie, len záujmy a publiká'],
    ['Najlepšie pre', 'Vizuálny produkt, plánované nákupy', 'Široký dosah, rýchle testy ponuky'],
  ],
  priceTitle: 'Koľko stojí Pinterest Ads?',
  priceText:
    'Správa kampaní stojí od 550 € mesačne. Rozpočet na reklamu platíte priamo Pinterestu — jeho výšku odporučíme po prognóze podľa trhu, ceny produktu a cieľa. Prvá konzultácia a prognóza sú zadarmo.',
  priceFactorsTitle: 'Od čoho závisí cena',
  priceFactors: [
    'Rozpočet na reklamu platený priamo Pinterestu',
    'Počet trhov a jazykov',
    'Objem kreatív: fotky, videá, karusely',
    'Produktový katalóg a stav merania na webe',
  ],
  expert: {
    name: 'Vlad Koshman',
    role: 'Zakladateľ Koshman Ecom',
    bio: 'Vedie Pinterest Ads pre klientov vo Francúzsku, Nemecku a Poľsku. Rozhoduje podľa predajov a dopytov, nie podľa lacných klikov.',
    image: '/team/Vlad.png',
  },
  faqTitle: 'Časté otázky o Pinterest Ads',
  faq: [
    [
      'Koľko stojí reklama na Pintereste?',
      'Správa kampaní u nás stojí od 550 € mesačne. K tomu rozpočet na reklamu, ktorý platíte priamo Pinterestu. Cena za klik závisí od krajiny, segmentu a kvality kreatív; pred spustením pripravíme prognózu pre váš biznis.',
    ],
    [
      'Používajú Slováci Pinterest?',
      'Áno, ale menej ako Nemci alebo Francúzi. Slovenským e-shopom preto často odporúčame spustiť Pinterest aj pre Česko a ďalšie krajiny EÚ, kam už posielate tovar.',
    ],
    [
      'Za aký čas uvidím výsledky?',
      'Prvé dáta sú v prvom mesiaci, stabilný výsledok zvyčajne po 2–3 mesiacoch optimalizácie. V jednom z našich projektov rástol ROAS z 1,6x v prvom mesiaci na 4,1x v 4.–6. mesiaci.',
    ],
    [
      'Potrebujem e-shop?',
      'Nie. Reklama môže viesť aj na stránku „Kde kúpiť“ alebo na formulár dopytu. Tak to funguje pre nášho klienta, ktorý predáva svadobné šaty cez salóny.',
    ],
    [
      'Aký je rozdiel medzi Pinterest Ads a Meta Ads?',
      'Na Instagrame a Facebooku reklama prerušuje scrollovanie. Na Pinterest ľudia prichádzajú hľadať nápady na nákup, takže reklama vyzerá ako ďalší tip. Kanály sa navzájom dopĺňajú.',
    ],
    [
      'Ktoré formáty fungujú najlepšie?',
      'V našich kampaniach v móde fungovali na začiatku najlepšie karusely a videá. Konečný formát vždy potvrdzujeme testami.',
    ],
    [
      'Garantujete výsledky?',
      'Nie. Výsledok ovplyvňuje produkt, cena, web, sezónnosť aj rozpočet. Garantujeme transparentné meranie a pravidelnú optimalizáciu podľa dát.',
    ],
  ],
  relatedTitle: 'Výsledky a súvisiace služby',
  related: [
    ['Prípadová štúdia', '17 000 návštev mesačne z Pinterest Ads', 'B2B výrobca svadobných šiat vo Francúzsku: návštevnosť ×2,2 za 5 mesiacov.', '/cases/pinterest-ads-wedding-dresses'],
    ['Prípadová štúdia', 'ROAS 4,1x a 1 050 objednávok', 'E-shop s dekoráciami v Nemecku a Poľsku: Pinterest Ads za 6 mesiacov.', '/cases/pinterest-ads-home-decor'],
    ['Vývoj na Shopify', 'E-shop na Shopify', 'Kam viesť návštevnosť z Pinterestu: rýchly katalóg, platby a doprava.', '/services/shopify'],
    ['Reklama', 'Google Ads', 'Vyhľadávanie a Shopping pre ľudí, ktorí už vedia, čo chcú kúpiť.', '/services/google-ads'],
    ['Nástroj', 'Rozmery obrázkov pre Pinterest', 'Pripravte piny v správnom pomere 2:3 priamo v prehliadači.', '/tools/image-resizer'],
  ],
  leadTitle: 'Prebereme Pinterest Ads pre váš e-shop',
  leadText: 'Napíšte nám o produkte a trhoch — pripravíme prognózu zadarmo.',
  extraSections: [
    {
      id: 'what-is-pinterest-ads',
      tone: 'light',
      placement: 'after-tldr',
      title: 'Čo je Pinterest Ads?',
      intro:
        'Pinterest Ads je reklamná platforma Pinterestu. Propagované piny sa zobrazujú vo vyhľadávaní, v domovskom feede a pri podobných pinoch.\n\nĽudia na Pintereste nehľadajú zábavu, ale nápady: čo si obliecť na svadbu, ako zariadiť obývačku, čo darovať. Preto sú bližšie k nákupu, než sa zdá.',
      variant: 'cards',
      items: [
        ['Rozpočet platený Pinterestu', 'Peniaze za kliky a zobrazenia v reklamnom účte. Ich výšku určujete vy, my ju odporučíme podľa prognózy.'],
        ['Odmena za správu', 'Samostatná platba za prácu: stratégia, kreatívy, kampane, meranie a týždenná optimalizácia.'],
        ['Obchodný výsledok', 'Objednávky, dopyty alebo návštevy salónov. Na to optimalizujeme, nie na kliky.'],
      ],
    },
    {
      id: 'campaign-types',
      tone: 'grey',
      placement: 'after-included',
      title: 'Aké kampane spúšťame',
      intro: 'Kombinácia závisí od cieľa, no tieto tri typy používame takmer vždy.',
      variant: 'cards',
      items: [
        ['Oslovenie nových ľudí', 'Cielenie na záujmy a kľúčové slová v jazyku trhu. Prináša ľudí, ktorí o značke ešte nepočuli.'],
        ['Remarketing', 'Návrat tých, ktorí si už prezerali produkt na webe alebo uložili pin.'],
        ['Podobné publiká', 'Ľudia podobní tým, ktorí už nakúpili alebo hľadali predajňu.'],
      ],
      cta: 'Chcem prognózu pre môj e-shop',
    },
  ],
  schema: {
    name: 'Pinterest Ads pre e-shopy a značky',
    serviceType: 'Pinterest Ads management',
    offers: false,
  },
};

export default pinterestAds;
