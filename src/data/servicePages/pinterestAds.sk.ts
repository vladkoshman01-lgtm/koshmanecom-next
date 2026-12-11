import type { ServicePage } from './types';

/**
 * Pinterest Ads, slovenčina — Slovensko, Česko a EÚ.
 * Hlavný dopyt: „pinterest ads“ (SK 50/mes., CZ 90/mes., DataForSEO 12/2026) — slovenské
 * „pinterest reklama“ má len ~10/mes. Preto „Pinterest Ads“ v title, H1 a URL.
 * Bez cien (rozhodnutie Vlada 10. 12. 2026), offers: false. Čísla iba z publikovaných prípadových štúdií.
 * Джерела фактів про платформу: цілі кампаній https://help.pinterest.com/en/business/article/campaign-objectives ;
 * країни з доступною рекламою (UA немає, SK/CZ є) https://help.pinterest.com/en/business/availability/ads-availability ;
 * розміщення https://help.pinterest.com/en/business/article/placement ; ключові слова https://help.pinterest.com/en/business/article/keyword-targeting ;
 * бізнес-акаунт https://help.pinterest.com/en/business/article/get-a-business-account ;
 * 661 млн MAU, 80+ млрд пошуків, >50% комерційні https://newsroom.pinterest.com/news/pinterest-microsoft-advertising-integration-2026/ ; 96% без бренду — Pinterest Q2 2026 earnings call.
 * Наші цифри (17 000 візитів, ROAS 1,6→4,1x, 1 050 замовлень, каруселі/відео, CTR≠продажі) — лише з опублікованих кейсів.
 */
const pinterestAds: ServicePage = {
  slug: 'pinterest-ads',
  category: 'Reklama',
  categoryKey: 'ads',
  short: 'Pinterest Ads',
  metaTitle: 'Pinterest Ads pre e-shopy a značky | Koshman Ecom',
  metaDescription:
    'Pinterest Ads pre e-shopy na Slovensku, v Česku a EÚ: nastavenie, kreatívy, katalóg a meranie. Prípadové štúdie: 17 000 návštev mesačne, ROAS 4,1x.',
  h1: 'Pinterest Ads pre e-shopy a značky',
  lead: 'Nastavíme a vedieme Pinterest Ads tak, aby vaše produkty videli ľudia, ktorí už hľadajú, čo si kúpia: šaty na svadbu, dekorácie do obývačky, darček na Vianoce.',
  leadExtra:
    'Pracujeme s e-shopmi a značkami s vizuálnym produktom na Slovensku, v Česku a v ďalších krajinách EÚ. Kampane staviame okolo objednávok a dopytov, nie lacných klikov, a prepájame Pinterest s vaším webom, meraním a ostatnou reklamou.',
  sectionLabels: false,
  stepsAccent: true,
  stepsCta: 'Prebrať Pinterest Ads',
  leadPosition: 'after-price',
  expertPosition: 'after-faq',
  leadTheme: 'dark',
  heroCta: { primary: 'Prebrať projekt', secondary: 'Konzultácia zadarmo' },
  facts: [
    ['Formát', 'Nastavenie a správa'],
    ['Kampane', 'Dosah, návštevnosť, predaje, dopyty'],
    ['Meranie', 'Pinterest Tag, GA4'],
    ['Reporting', 'Klientsky dashboard'],
    ['Trhy', 'Slovensko, Česko, EÚ'],
  ],
  areaServed: ['SK', 'CZ', 'EU'],
  updated: '10. decembra 2026',
  tldr: [
    'Pinterest Ads je reklama vo vyhľadávaní a feede Pinterestu, kde ľudia plánujú nákupy: bývanie, móda, svadby, kozmetika, darčeky.',
    'Najviac prináša e-shopom a značkám s vizuálnym produktom, aj B2B značkám, ktoré predávajú cez salóny a obchody.',
    'Reklama na Pintereste je dostupná pre slovenské aj české firmy. Slovensko je však malý trh, preto kampane často spúšťame aj pre krajiny, kam už posielate tovar.',
    'Naše výsledky: 17 000 návštev webu mesačne pre výrobcu svadobných šiat vo Francúzsku a ROAS 4,1x pre e-shop s dekoráciami v Nemecku a Poľsku.',
  ],
  forTitle: 'Pre koho je Pinterest Ads vhodný?',
  forWhom: [
    ['E-shopy s vizuálnym produktom', 'Móda, šperky, bývanie, dekorácie, kozmetika, darčeky, handmade — všetko, čo si človek rád uloží na nástenku.'],
    ['Značky, ktoré už robia Meta a Google', 'Pinterest neberie rozpočet súčasným kampaniam. Pridáva ľudí, ku ktorým sa vaša reklama zatiaľ nedostala.'],
    ['B2B značky a výrobcovia', 'Keď si koncový zákazník vyberá online, ale kupuje v salóne či obchode. Reklama ho privedie k vášmu partnerovi.'],
    ['Sezónne a plánované nákupy', 'Svadby, zariadenie bytu, Vianoce, záhrada — na Pintereste sa také nákupy plánujú týždne až mesiace dopredu.'],
    ['E-shopy, ktoré rastú do zahraničia', 'Kampane spúšťame v jazyku každého trhu: Česko, Nemecko, Rakúsko, Poľsko, Francúzsko.'],
    ['Firmy s existujúcim účtom', 'Urobíme audit kampaní, opravíme meranie a ukážeme, čo zmeniť, aby reklama začala predávať.'],
  ],
  forWhomNote:
    'Pinterest nezachráni slabý produkt ani nepohodlný web a nehodí sa pre technické produkty bez vizuálu, napríklad softvér alebo náhradné diely. Vtedy vám úprimne odporučíme iný kanál.',
  includedTitle: 'Čo zahŕňa nastavenie Pinterest Ads?',
  includedIntro:
    'Spustenie reklamy na Pintereste nie je tlačidlo „Propagovať pin“. Dobrý štart začína produktom, trhmi a tým, ako budeme merať výsledok.',
  included: [
    ['Audit produktu a prognóza', 'Pozrieme sa na produkt, web, trhy a analytiku. Odhadneme, koľko návštev a objednávok je reálne získať.'],
    ['Trhy a publiká', 'Vyberieme krajiny a jazyky, zozbierame záujmy a kľúčové slová, podľa ktorých vaši zákazníci hľadajú na Pintereste.'],
    ['Pinterest Tag a GA4', 'Nastavíme meranie návštev, košíka, nákupov alebo prechodov na „Kde kúpiť“, aby bolo jasné, čo predáva.'],
    ['Produktový katalóg', 'Napojíme feed zo Shoptetu, Shopify alebo WooCommerce pre produktové reklamy s cenami.'],
    ['Kreatívy', 'Vertikálne fotky, videá a karusely, ktoré pôsobia ako inšpirácia, nie ako banner.'],
    ['Štruktúra kampaní', 'Nové publikum, remarketing a podobné publiká s oddelenými rozpočtami, aby peniaze išli tam, kde to funguje.'],
    ['Kontrola pred spustením', 'Odkazy, tracking, feed, schválenie reklám a prvé signály v prvých dňoch.'],
    ['Report a plán', 'Každý mesiac jednoducho vysvetlíme, čo sa stalo, prečo a čo robíme ďalej.'],
  ],
  stepsTitle: 'Ako začať spoluprácu s Koshman Ecom',
  steps: [
    ['Krok 1', 'Pošlete dopyt', 'Napíšete nám o produkte, trhoch, webe a o tom, čo už v reklame robíte.'],
    ['Krok 2', 'Konzultácia zadarmo', 'Úprimne povieme, či sa Pinterest pre váš produkt hodí a s ktorými krajinami začať.'],
    ['Krok 3', 'Prognóza a plán', 'Očakávané výsledky, odporúčaný rozpočet, kreatívy a meranie.'],
    ['Krok 4', 'Spustenie a optimalizácia', 'Spustíme kampane, každý týždeň vypíname slabé reklamy a presúvame rozpočet na tie, ktoré predávajú.'],
  ],
  compareTitle: 'Čím sa Pinterest Ads líši od Meta Ads',
  compareColumns: ['Meta Ads (Instagram, Facebook)', 'Pinterest Ads'],
  compare: [
    ['Prečo tam človek je', 'Oddychuje a komunikuje, reklama ho ruší', 'Hľadá nápady na nákup: viac ako 80 mld. vyhľadávaní mesačne, viac ako polovica komerčných'],
    ['Výber značky', 'Kupuje najmä od tých, ktorých už pozná a sleduje', '96 % vyhľadávaní je bez názvu značky: človek sa ešte nerozhodol, od koho kúpi, a môže si vybrať vás'],
    ['Ako nájdete zákazníka', 'Bez kľúčových slov: len záujmy, správanie a vlastné publiká', 'Kľúčové slová ako v Google: reklamu vidí ten, kto práve teraz hľadá váš produkt'],
    ['Návrat k reklame', 'Príspevok zmizne z feedu a ťažko ho nájsť znova', 'Pin si človek uloží na nástenku a vráti sa k nemu, keď je pripravený kúpiť'],
    ['Ako sa nakupuje', 'Impulzívne: videl, klikol, zabudol', 'Plánuje sa dopredu: svadba, rekonštrukcia, sviatky. Dostanete sa do plánu nákupu'],
    ['Konkurencia', 'Reklamuje sa tu takmer celá vaša konkurencia a o pozornosť treba bojovať', 'Vo vašom segmente tu konkurencia často ešte nie je, takže je ľahšie vyniknúť'],
    ['Publikum', 'Veľké, no feed je preplnený reklamou', '661 mil. ľudí mesačne a každý rok ich pribudne o 10 %'],
  ],
  calculator: {
    title: 'Čo môže Pinterest Ads priniesť vášmu e-shopu',
    intro: 'Zadajte rozpočet a priemernú objednávku. Kalkulačka ukáže orientačný dosah, návštevy a objednávky v prvom mesiaci a ako výsledok zvyčajne rastie ďalej, keď kampane optimalizujeme.',
    budgetLabel: 'Rozpočet na reklamu mesačne',
    aovLabel: 'Priemerná objednávka',
    crLabel: 'Konverzný pomer webu',
    crHint: 'Ak ho nepoznáte, nechajte 1 %.',
    defaults: { budget: 1000, aov: 100, cr: 1 },
    // $0,70–$1,50 і $2,60–$5,10 з Benchmarketing, переведено в євро й округлено
    cpcRange: [0.6, 1.3],
    cpmRange: [2.3, 4.4],
    // ROAS кейсу декору 1,6 → 2,3 → 3,2 → 4,1x, поділено на перший місяць
    growth: [['Mesiac 1', 1], ['Mesiac 2', 1.44], ['Mesiac 3', 2], ['Mesiace 4–6', 2.56]],
    resultsTitle: 'Prvý mesiac',
    results: { impressions: 'Zobrazenia reklamy', clicks: 'Návštevy webu', orders: 'Objednávky', perEuro: 'Tržby na 1 € reklamy' },
    stagesTitle: 'Objednávky po mesiacoch, keď sa kampane optimalizujú',
    stagesUnit: 'objednávok mesačne pri rovnakom rozpočte',
    paybackFrom: 'Orientačná návratnosť: {stage}',
    paybackNo: 'Pri takýchto číslach odporúčame najprv pripraviť web alebo zvýšiť priemernú objednávku. Napíšte nám, poradíme, kde začať.',
    note: 'Je to odhad, nie sľub. Čísla sú približné: skutočný výsledok závisí od produktu, webu, ceny a trhu. Presnú prognózu spočítame pre váš e-shop.',
    cta: 'Chcem presnú prognózu pre môj e-shop',
    // Джерела орієнтирів (на сторінці не показуємо, рішення Влада 10.12.2026):
    // ['cena kliku 0,70–1,50 $, cena 1 000 zobrazení 2,60–5,10 $ (dolný kvartil a medián), medián konverzie 0,8 %: Benchmarketing, Pinterest Ads Benchmarks 2026, prepočítané na eurá', 'https://www.benchmarketing.org/benchmarks/pinterest-ads'],
    // ['spoľahlivé údaje len pre Európu neexistujú (AdBacklog), preto ide o orientačné čísla', 'https://adbacklog.com/blog/pinterest-ads-benchmarks-2026'],
    // ['konverzia ≈1,3 % a rast po mesiacoch: náš projekt e-shopu s dekoráciami (1 050 objednávok, ROAS 1,6x → 4,1x)', '/cases/pinterest-ads-home-decor'],
  },
  priceTitle: 'Koľko stojí Pinterest Ads?',
  priceText:
    'Jednotnú cenu pre všetky projekty nemáme. Závisí od počtu trhov a jazykov, objemu kreatív, katalógu a stavu merania na webe. Pošlite nám dopyt — pripravíme prognózu, odporúčania a cenovú ponuku.',
  priceFactorsTitle: 'Z čoho sa skladá cena',
  priceFactors: [
    'Rozpočet na reklamu — platíte ho priamo Pinterestu za zobrazenia a kliky v reklamnom účte',
    'Nastavenie: meranie, katalóg, prvé kreatívy a kampane',
    'Mesačná správa a optimalizácia',
    'Ďalšie kreatívy, trhy a jazyky — ak ich potrebujete',
  ],
  expert: {
    name: 'Vlad Koshman',
    role: 'Zakladateľ Koshman Ecom',
    bio: 'Vedie Pinterest Ads pre značky vo Francúzsku, Nemecku a Poľsku. Vysvetľuje, ako má Pinterest fungovať spolu s webom, meraním a ostatnou reklamou, a výsledok počíta v predajoch, nie v klikoch.',
    image: '/team/Vlad.png',
  },
  faqTitle: 'Časté otázky o Pinterest Ads',
  faq: [
    [
      'Koľko stojí reklama na Pintereste?',
      'Cena sa skladá z rozpočtu na reklamu, ktorý platíte priamo Pinterestu, a z platby za našu prácu. Cena za klik závisí od krajiny, segmentu a kvality kreatív. Pred spustením pripravíme prognózu a odporučíme rozpočet pre váš produkt.',
    ],
    [
      'Používajú Slováci Pinterest?',
      'Áno, a reklama na Pintereste je pre slovenské firmy oficiálne dostupná. Slovensko je však malý trh, preto často odporúčame spustiť kampane aj pre Česko a ďalšie krajiny EÚ, kam už posielate tovar.',
    ],
    [
      'Potrebujem Pinterest Business účet?',
      'Áno. Reklamu na Pintereste môžu spúšťať len firemné (Business) účty. Účet je zadarmo a pomôžeme vám ho nastaviť spolu s reklamným účtom a meraním.',
    ],
    [
      'Za aký čas uvidím výsledky?',
      'Prvé dáta sú v prvom mesiaci, stabilný výsledok zvyčajne po 2–3 mesiacoch optimalizácie. V jednom z našich projektov rástol ROAS z 1,6x v prvom mesiaci na 4,1x v 4.–6. mesiaci.',
    ],
    [
      'Potrebujem e-shop?',
      'Nie. Reklama môže viesť aj na stránku „Kde kúpiť“ alebo na formulár dopytu. Tak to funguje pre nášho klienta, ktorý predáva svadobné šaty cez salóny: optimalizujeme na hľadanie salónu, nie na kliky.',
    ],
    [
      'Aký je rozdiel medzi Pinterest Ads a Meta Ads?',
      'Na Instagrame a Facebooku človek oddychuje a reklama prerušuje feed. Na Pinterest ľudia prichádzajú práve hľadať nápady na nákup, takže reklama vyzerá ako ďalší tip. Najlepšie fungujú oba kanály spolu.',
    ],
    [
      'Ktoré formáty fungujú najlepšie?',
      'V našich kampaniach v móde fungovali na začiatku najlepšie karusely a videá. Konečný formát vždy potvrdzujeme testami na vašom produkte.',
    ],
    [
      'Garantujete výsledky?',
      'Nie. Výsledok ovplyvňuje produkt, cena, web, sezónnosť aj rozpočet. Garantujeme transparentné meranie, pravidelné reporty a optimalizáciu podľa skutočných dát.',
    ],
  ],
  relatedTitle: 'Výsledky a súvisiace služby',
  related: [
    ['Prípadová štúdia', '17 000 návštev mesačne z Pinterest Ads', 'Výrobca svadobných šiat, Francúzsko: návštevnosť ×2,2 za 5 mesiacov, celá z Pinterestu.', '/cases/pinterest-ads-wedding-dresses'],
    ['Prípadová štúdia', 'ROAS 4,1x a 1 050 objednávok', 'E-shop s dekoráciami v Nemecku a Poľsku: ako sa Pinterest Ads za pár mesiacov dostal do zisku.', '/cases/pinterest-ads-home-decor'],
    ['Vývoj na Shopify', 'E-shop na Shopify', 'Kam viesť návštevnosť z Pinterestu: rýchly katalóg, pohodlná platba a doprava.', '/services/shopify'],
    ['Reklama', 'Google Ads', 'Vyhľadávanie a Shopping pre ľudí, ktorí už vedia, čo chcú kúpiť. Dobre dopĺňa Pinterest.', '/services/google-ads'],
    ['Nástroj', 'Rozmery obrázkov pre Pinterest', 'Pripravte piny v správnom pomere 2:3 priamo v prehliadači.', '/tools/image-resizer'],
    ['Reklama', 'Reklama v ChatGPT', 'Ďalší kanál po Pintereste: vaše produkty pod odpoveďou ChatGPT, keď si človek vyberá.', '/services/reklama-chatgpt'],
  ],
  leadTitle: 'Prebereme Pinterest Ads pre váš e-shop',
  leadText: 'Napíšte nám o produkte a trhoch — pripravíme prognózu a plán spustenia.',
  extraSections: [
    {
      id: 'what-is-pinterest-ads',
      tone: 'light',
      placement: 'after-tldr',
      title: 'Čo je Pinterest Ads?',
      intro:
        'Pinterest Ads je reklamná platforma Pinterestu. Propagované piny sa zobrazujú vo vyhľadávaní, v domovskom feede a pri podobných pinoch a vyzerajú ako bežné nápady.\n\nNa Pinterest ľudia neprichádzajú pre zábavu, ale hľadať: čo si obliecť na svadbu, ako zariadiť obývačku, čo darovať mame. Človek už rozmýšľa o nákupe — stačí mu vo vhodnej chvíli ukázať váš produkt.\n\nJe to veľký kanál: 661 mil. ľudí mesačne, viac ako 80 mld. vyhľadávaní za mesiac a viac ako polovica z nich je komerčných, teda človek hľadá, čo si kúpi. A 96 % vyhľadávaní je bez názvu značky: zákazník sa ešte nerozhodol, od koho kúpi, a môže si vybrať vás.',
      variant: 'cards',
      items: [
        ['Vyhľadávanie', 'Človek zadá „boho svadobné šaty“ alebo „dekorácie do obývačky“ a medzi výsledkami uvidí váš pin.'],
        ['Domovský feed', 'Pinterest ukazuje vaše piny ľuďom, ktorých vaša téma zaujíma, ešte skôr, než niečo hľadajú.'],
        ['Produktové piny', 'Produkty z katalógu s fotkou, cenou a odkazom priamo na stránku vo vašom e-shope.'],
      ],
    },
    {
      id: 'management',
      marker: 'check',
      outroTitle: 'Reportovací dashboard pre klienta',
      outro: 'Dostanete prístup k dashboardu, kde kedykoľvek vidíte, ako reklama funguje: výdavky, zobrazenia, návštevy, objednávky či dopyty, tržby a cenu za výsledok. Všetko zrozumiteľne, bez zložitých reklamných účtov: hneď vidíte, čo prináša predaje a čo nie.',
      placement: 'after-included',
      title: 'Čo zahŕňa správa Pinterest Ads',
      intro:
        'Nastavenie položí základ.\n\nPravidelná správa pracuje so skutočnými dátami a postupne zlepšuje kreatívy, publiká, rozpočty aj výsledok.',
      variant: 'list',
      items: [
        ['Kontrola rozpočtov', 'Peniaze idú do kampaní a reklám, ktoré privádzajú zákazníkov.'],
        ['Testovanie kreatív', 'Každý mesiac nové piny, videá a karusely. Slabé vypíname, silné škálujeme.'],
        ['Analýza kľúčových slov a záujmov', 'Pridávame to, čo predáva, a odstraňujeme to, čo len zbiera kliky.'],
        ['Remarketing', 'Vraciame tých, ktorí si produkt pozreli alebo uložili pin, ale ešte nenakúpili.'],
        ['Kontrola merania', 'Strážime, aby Pinterest počítal skutočné nákupy a dopyty.'],
        ['Sezónne plánovanie', 'Sezónne kampane spúšťame vopred, lebo na Pintereste sa na sviatky pripravujú skôr.'],
        ['Report a ďalšie kroky', 'Čo sa zmenilo, čo sme rozhodli a čo robíme ďalej.'],
      ],
    },
    {
      id: 'campaign-types',
      tone: 'grey',
      placement: 'after-included',
      title: 'Aké kampane spúšťame',
      intro: 'Cieľ kampane vyberáme podľa vášho biznisu. Do každej pridávame tri typy publík: nových ľudí podľa záujmov a kľúčových slov, remarketing a podobné publiká.',
      variant: 'cards',
      items: [
        ['Dosah a video', 'Predstavíme značku ľuďom, ktorí o vás ešte nepočuli. Funguje pred sezónou aj na nových trhoch.'],
        ['Návštevnosť webu', 'Privedieme zaujatých ľudí na web, na stránku „Kde kúpiť“ alebo do obchodu na Etsy.'],
        ['Predaje z katalógu', 'Produkty z feedu s fotkou a cenou. Pinterest sám ukáže ľuďom to, čo ich najskôr zaujme, a privedie ich k nákupu.'],
        ['Dopyty', 'Pre B2B a služby: človek nechá kontakt alebo hľadá predajňu a my meriame práve to.'],
      ],
      cta: 'Chcem prognózu pre môj e-shop',
    },
    {
      id: 'lessons',
      marker: 'numbered',
      tone: 'dark',
      placement: 'after-included',
      title: 'Čo sme sa naučili v našich kampaniach na Pintereste',
      intro: 'Tri závery z našich kampaní, ktoré dnes používame v každom projekte.',
      variant: 'list',
      items: [
        ['Vysoké CTR neznamená predaje', 'Najklikanejšie reklamy často privádzali najmenej zákazníkov. Preto reklamu hodnotíme podľa konverzií, nie podľa klikov.'],
        ['Karusely a videá sú silnejšie ako jedna fotka', 'Najmä na začiatku kampaní. Konečný formát potvrdzujeme testami.'],
        ['Rozhodujeme len podľa dát', 'Každá reklama dostane dosť zobrazení, kým urobíme záver. Tak nevypneme model, ktorý sa len pomalšie rozbiehal.'],
      ],
      note: 'Viac v [prípadovej štúdii so svadobnými šatami](/cases/pinterest-ads-wedding-dresses).',
    },
  ],
  schema: {
    name: 'Pinterest Ads pre e-shopy a značky',
    serviceType: 'Pinterest Ads management',
    offers: false,
  },
};

export default pinterestAds;
