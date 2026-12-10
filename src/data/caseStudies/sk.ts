import type { CaseStudy } from './types';
import { ukCaseStudies } from './uk';

/**
 * Slovenské prípadové štúdie. Publikum: značky a e-shopy zo Slovenska,
 * Česka a EÚ. Ukrajinu nespomíname. Obrázky, čísla a rozloženie pinov
 * sú z ukrajinského originálu, mení sa len text. Čísla v slovenskom
 * formáte (17 000 · 1,1 mil. · 4,1x).
 */

const wed = ukCaseStudies['pinterest-ads-wedding-dresses'];
const decor = ukCaseStudies['pinterest-ads-home-decor'];
const etsy = ukCaseStudies['etsy-jewelry-shop-seo'];
const bbp = ukCaseStudies['shopify-b2b-beauty-supplies'];

/** Rovnaké piny v rovnakom poradí, s alt textom po slovensky. */
function withAlts(pins: CaseStudy['solution']['pins'], alts: string[]) {
  return pins?.map((pin, i) => ({ ...pin, alt: alts[i] ?? pin.alt }));
}

export const skCaseStudies: Record<string, CaseStudy> = {
  'pinterest-ads-wedding-dresses': {
    ...wed,
    metaTitle: 'Pinterest Ads prípadová štúdia: 17 000 návštev | Koshman Ecom',
    metaDescription:
      'Ako Pinterest Ads priniesli B2B výrobcovi svadobných šiat 17 000 návštev webu a 1,1 mil. zobrazení mesačne vo Francúzsku. Stratégia, výsledky, závery.',
    keywords:
      'reklama na Pintereste, Pinterest Ads prípadová štúdia, nastavenie Pinterest Ads, Pinterest reklama pre B2B, reklama svadobných šiat, Pinterest reklama Francúzsko, agentúra Pinterest Ads',
    breadcrumb: 'Pinterest Ads pre svadobné šaty',
    h1: 'Prípadová štúdia Pinterest Ads: 17 000 neviest mesačne pre B2B výrobcu svadobných šiat',
    lead: 'Ako reklama na Pintereste vytvorila dopyt medzi francúzskymi nevestami a priviedla ich do partnerských salónov značky.',
    tags: ['B2B', 'Svadobné šaty', 'Francúzsko'],
    summary:
      'Za 5 mesiacov sa reklama na Pintereste stala pre európskeho výrobcu svadobných šiat samostatným zdrojom dopytu vo Francúzsku. Kanál mesačne prináša 17 000 návštev webu a 1,1 mil. zobrazení — a všetky tieto výsledky pochádzajú výhradne z Pinterest Ads.',
    facts: [
      ['Klient', 'B2B výrobca svadobných šiat'],
      ['Trh', 'Francúzsko'],
      ['Kanál', 'Pinterest Ads'],
      ['Obdobie', 'jún – október 2026, spolupráca pokračuje'],
    ],
    cover: { ...wed.cover, alt: 'Reklamný pin svadobných šiat v Pinterest Ads, Francúzsko' },
    og: {
      ...wed.og,
      title: '17 000 návštev mesačne',
      subtitle: 'B2B značka svadobných šiat · Francúzsko · 1,1 mil. zobrazení mesačne',
    },
    metrics: [
      ['17 000', 'návštev webu mesačne'],
      ['1,1 mil.', 'zobrazení medzi francúzskymi nevestami'],
      ['×2,2', 'rast návštevnosti za 5 mesiacov'],
    ],
    task: {
      title: 'Ako propagovať B2B značku, ktorá predáva cez salóny',
      paragraphs: [
        'Klient predáva svadobné šaty cez sieť partnerských salónov. Nevesta si šaty vyberá na internete, no skúša a kupuje ich v salóne, takže online predaj neexistuje.',
        'Pred spustením Pinterest nebol reklamným kanálom značky vo Francúzsku. Bolo treba vytvoriť dopyt medzi francúzskymi nevestami a priviesť ich do partnerských salónov. Čím viac neviest príde do salónu kvôli šatám značky, tým viac modelov si salóny od výrobcu objednajú.',
      ],
    },
    solution: {
      ...wed.solution,
      title: 'Stratégia Pinterest Ads pre offline predaj',
      steps: {
        title: 'Lievik pre predaj cez salóny',
        text: 'Nevesta uvidí pin so šatami, otvorí stránku modelu, potom prejde na „Kde kúpiť“ a nájde salón vo svojom meste. Reklamu optimalizujeme podľa toho, koľko ľudí sa dostane k vyhľadávaniu salónu, nie podľa klikov.',
        items: [
          ['Pin', 'nevesta vidí šaty vo feede alebo vo vyhľadávaní', 'pin'],
          ['Stránka šiat', 'fotky a detaily modelu', 'dress'],
          ['„Kde kúpiť“', 'vyhľadanie salónu podľa mesta', 'search'],
          ['Partnerský salón', 'skúška a nákup', 'store'],
        ],
        badge: 'cieľ optimalizácie',
      },
      cards: [
        [
          'Komplexná analytika',
          'Nastavili sme sledovanie akcií na webe a prepojili dáta z Pinterestu s Google Analytics. Vidíme, ktoré konkrétne šaty privádzajú nevesty na skúšku, a rozpočet sa rozdeľuje podľa skutočných výsledkov.',
        ],
        [
          'Priebežné testovanie kreatív',
          'Za 5 mesiacov sme otestovali viac ako 50 modelov šiat v rôznych formátoch: fotky, videá aj karusely. Slabé reklamy nahrádzame a rozpočet presúvame na tie, ktoré privádzajú nevesty do salónov.',
        ],
      ],
      pins: withAlts(wed.solution.pins, [
        'Reklamný pin svadobných šiat v Pinterest Ads, Francúzsko: nadýchané čipkované šaty',
        'Saténové svadobné šaty s čipkovými rukávmi — kreatíva pre Pinterest Ads',
        'Svadobné šaty s dlhou pelerínou — kreatíva pre Pinterest Ads',
        'Nevesta v šatách s odhaleným chrbtom so ženíchom — kreatíva pre Pinterest Ads',
        'Puzdrové svadobné šaty s korzetom a výšivkou — kreatíva pre Pinterest Ads',
      ]),
      pinsCaption: 'Kreatívy pre Pinterest Ads: modely šiat značky',
      pinsNote: '5 z viac ako 50 otestovaných modelov',
    },
    campaigns: {
      title: 'Tri typy kampaní v Pinterest Ads',
      items: [
        ['Traffic', 'Oslovenie nových neviest podľa záujmov a vyhľadávaní vo francúzštine.'],
        ['Remarketing', 'Návrat tých, ktorí si už prezerali šaty na webe.'],
        ['Actalike', 'Podobné publiká vytvorené z ľudí, ktorí už hľadali salón.'],
      ],
    },
    results: {
      title: 'Výsledky reklamy na Pintereste',
      items: [
        ['17 000 návštev webu', 'mesačne.'],
        ['1,1 mil. zobrazení mesačne', 'medzi cieľovým publikom vo Francúzsku.'],
        ['Cena za klik', 'výrazne nižšia, ako bola prognóza.'],
        ['CTR 1,6 %', 'pri priemere Pinterestu 0,5 – 2 %.'],
        ['Stabilný denný prílev', 'neviest na stránku vyhľadávania partnerských salónov.'],
      ],
      chart: {
        ...wed.results.chart,
        label: 'Návštevy webu z Pinterestu po mesiacoch',
        alt: 'Výsledky kampane Pinterest Ads: 17 000 návštev webu mesačne',
        months: [
          ['Jún', 7600, 'Jún'],
          ['Júl', 12400, 'Júl'],
          ['August', 12800, 'Aug'],
          ['September', 16500, 'Sep'],
          ['Október', 17000, 'Okt'],
        ],
        table: ['Mesiac', 'Návštevy webu'],
      },
    },
    insights: {
      title: 'Čo sme zistili',
      intro: 'Tri postrehy z 5 mesiacov kampaní, ktoré teraz uplatňujeme v každom projekte Pinterest Ads.',
      items: [
        [
          'Vysoké CTR neznamená predaj',
          'Najklikateľnejšie reklamy často najmenej privádzali nevesty do salónu. Reklamy s priemerným CTR konvertovali niekoľkonásobne lepšie ako lídri v klikoch. Preto reklamu hodnotíme podľa konverzií, nie klikov.',
          'click',
        ],
        ['Karusely a videá fungujú lepšie ako jedna fotka', 'Najviac je to vidieť na začiatku kampaní.', 'video'],
        [
          'Rozhodnutia robíme na základe dát',
          'Každá reklama dostane dostatok klikov, kým urobíme záver. Tak nevyradíme model, ktorý sa len pomaly rozbiehal.',
          'data',
        ],
      ],
    },
    conclusion: {
      title: 'Záver',
      text: 'Reklama na Pintereste nefunguje len pre e-shopy. Pre B2B značku, ktorá predáva cez salóny alebo distribútorov, vytvára dopyt u koncových zákazníkov. Tento dopyt sa mení na objednávky od partnerov.',
      ctaLabel: 'Prebrať Pinterest Ads',
    },
    serviceLink: {
      text: 'Chcete taký dopyt z Pinterestu aj pre svoju značku?',
      label: 'Pinterest Ads pre e-shopy a značky',
      href: '/services/pinterest-ads',
    },
    faqTitle: 'Časté otázky o reklame na Pintereste',
    faq: [
      [
        'Hodí sa Pinterest Ads pre B2B firmy?',
        'Áno, ak je produkt vizuálny a jeho koncový zákazník hľadá inšpiráciu na Pintereste. Reklama vytvára dopyt u koncových zákazníkov a ten sa mení na objednávky od partnerov: salónov, obchodov a distribútorov.',
      ],
      [
        'Dá sa robiť reklama na Pintereste bez e-shopu?',
        'Áno. V tomto prípade web nemá online platbu. Konverziou je prechod na stránku vyhľadávania salónu a práve na ňu sa reklama optimalizuje.',
      ],
      [
        'Koľko stojí reklama na Pintereste?',
        'Cena za klik závisí od segmentu, krajiny, publika a kvality kreatív. V tomto projekte bola výrazne nižšia ako pôvodná prognóza. Výpočet pre váš biznis pripravíme pred spustením.',
      ],
      [
        'Za aký čas prinesie Pinterest Ads výsledky?',
        'Prvé stabilné dáta sú k dispozícii už v prvom mesiaci. Za 5 mesiacov optimalizácie vzrástla návštevnosť 2,2-násobne.',
      ],
      [
        'Ktoré formáty reklamy na Pintereste fungujú najlepšie?',
        'V móde fungovali na začiatku najlepšie karusely a videá. Konečnú voľbu formátu vždy potvrdzujeme testami.',
      ],
      [
        'Pre ktoré trhy sa reklama na Pintereste hodí?',
        'Pinterest aktívne používajú vo Francúzsku, Nemecku, Taliansku, Poľsku a v ďalších krajinách Európy. Kampane spúšťame v jazyku každého trhu — aj pre Slovensko a Česko.',
      ],
    ],
    leadTitle: 'Chcete získať dopyt z Pinterestu pre svoju značku?',
    leadText: 'Nastavíme Pinterest Ads podľa vášho modelu predaja: e-shop, B2B alebo predaj cez partnerov.',
  },

  'pinterest-ads-home-decor': {
    ...decor,
    metaTitle: 'Pinterest Ads pre bytové doplnky: ROAS 4,1x | Koshman Ecom',
    metaDescription:
      'Ako reklama na Pintereste priniesla e-shopu s bytovými doplnkami za 6 mesiacov 1 050 objednávok a ROAS až 4,1x v Nemecku a Poľsku.',
    keywords:
      'reklama na Pintereste pre e-shop, Pinterest Ads prípadová štúdia, reklama bytových doplnkov, Pinterest reklama Nemecko, Pinterest reklama Poľsko, ROAS Pinterest',
    breadcrumb: 'Pinterest Ads pre e-shop s dekoráciami',
    h1: 'Prípadová štúdia Pinterest Ads: 1 050 objednávok a ROAS 4,1x pre e-shop s dekoráciami',
    lead: 'Ako sa reklama na Pintereste stala samostatným predajným kanálom pre značku škandinávskych dekorácií v Nemecku a Poľsku.',
    tags: ['E-commerce', 'Bytové doplnky', 'Nemecko', 'Poľsko'],
    summary:
      'Za 6 mesiacov sa reklama na Pintereste stala pre značku moderných bytových doplnkov samostatným predajným kanálom v Nemecku a Poľsku. Priniesla 1 050 objednávok a návratnosť vzrástla z 1,6x na začiatku na 4,1x.',
    facts: [
      ['Klient', 'Moderné bytové doplnky v škandinávskom minimalistickom štýle'],
      ['Trhy', 'Nemecko, Poľsko'],
      ['Kanál', 'Pinterest Ads'],
      ['Obdobie', '6 mesiacov'],
    ],
    cover: { ...decor.cover, alt: 'Reklamné piny e-shopu s dekoráciami v Pinterest Ads pre Nemecko a Poľsko' },
    og: {
      ...decor.og,
      title: '1 050 objednávok a ROAS 4,1x',
      subtitle: 'E-shop s dekoráciami · Nemecko a Poľsko · 6 mesiacov',
    },
    metrics: [
      ['1 050', 'objednávok z Pinterestu'],
      ['4,1x', 'ROAS v 4. – 6. mesiaci'],
      ['78 000', 'návštev webu'],
    ],
    task: {
      title: 'Ako urobiť z Pinterestu ziskový kanál na dvoch trhoch naraz',
      paragraphs: [
        'Značka predáva textil, organizéry a estetické osvetlenie v škandinávskom štýle. Zákazníci presne takéhoto tovaru hľadajú inšpiráciu na zariadenie interiéru na Pintereste ešte predtým, ako sú pripravení nakupovať.',
        'Bolo treba spustiť Pinterest ako ziskový predajný kanál naraz na dvoch trhoch s veľmi rozdielnou kúpnou silou aj cenou reklamy.',
      ],
    },
    solution: {
      ...decor.solution,
      title: 'Stratégia Pinterest Ads pre dva trhy',
      cards: [
        [
          'Dva trhy, dve úlohy',
          'Nemecko sa stalo trhom s vyššou priemernou objednávkou a Poľsko trhom objemu objednávok pri nižšej cene reklamy. Rozpočet sme rozdelili tak, aby sa oba trhy vracali rovnako.',
        ],
        [
          'Kreatívy, ktoré vyzerajú ako inšpirácia',
          'Produkty sme ukazovali v interiéri, nie na bielom pozadí. Používali sme vertikálne piny a kompozície viacerých produktov v jednej miestnosti.',
        ],
      ],
      steps: {
        title: 'Postupné škálovanie',
        items: [
          ['1. mesiac — testy', 'Kreatívy, kombinácie a publiká.', 'test'],
          ['2. mesiac — optimalizácia', 'Vypli sme slabé piny a spustili retargeting na tých, ktorí si piny uložili.', 'tune'],
          ['3. mesiac — stabilizácia', 'Pridali sme dynamický retargeting na opustené košíky.', 'stable'],
          ['4. – 6. mesiac — škálovanie', 'Škálovali sme kampane, ktoré sa vracajú.', 'scale'],
        ],
        badge: 'ROAS 4,1x',
      },
      pins: withAlts(decor.solution.pins, [
        'Reklamný pin pre Nemecko: „Wohnkultur zum Verlieben“, zľava 15 % na sety dekorácií',
        'Reklamný pin pre Poľsko: zľava 15 % na sety bytových dekorácií',
        'Reklamný pin v štýle japandi „Shop the look“: dekorácie do obývačky',
        'Reklamný pin pre Nemecko: „Japandi Deko-Set“, nová sezóna v obývačke',
        'Reklamný pin pre Poľsko: „Stwórz ten klimat w swoim domu“, set dekorácií do spálne',
      ]),
      pinsCaption: 'Reklamné piny pre Nemecko a Poľsko: produkty v interiéri namiesto bieleho pozadia',
    },
    results: {
      title: 'Výsledky za 6 mesiacov',
      items: [
        ['1 050 objednávok z Pinterestu:', '480 v Nemecku a 570 v Poľsku.'],
        ['ROAS ≈3,3x za celé obdobie,', 'rovnaký na oboch trhoch.'],
        ['Viac ako 2,8 mil. zobrazení', 'a 78 000 návštev webu.'],
        ['22 500 uložení pinov:', 'budúci zákazníci, ktorí sa k produktom vrátia neskôr.'],
        ['CTR 2,6 %', 'pri priemere Pinterestu 0,5 – 2 %.'],
      ],
      chart: {
        ...decor.results.chart,
        label: 'ROAS podľa etáp kampane',
        alt: 'Rast ROAS v Pinterest Ads: z 1,6x v prvom mesiaci na 4,1x v 4. – 6. mesiaci',
        months: [
          ['1. mesiac — testy', 1.6, 'M1'],
          ['2. mesiac — optimalizácia', 2.3, 'M2'],
          ['3. mesiac — stabilizácia', 3.2, 'M3'],
          ['4. – 6. mesiac — škálovanie', 4.1, 'M4–6'],
        ],
        table: ['Mesiac', 'ROAS'],
      },
    },
    insights: {
      title: 'Čo sme zistili',
      intro: 'Tri postrehy zo 6 mesiacov kampaní, ktoré teraz uplatňujeme v každom projekte Pinterest Ads.',
      items: [
        [
          'Pinterest predáva s oneskorením',
          'Časť zákazníkov objednávala podľa pinov, ktoré si uložili pred 2 – 3 mesiacmi. Preto ROAS rástol každý mesiac, nielen na začiatku.',
          'clock',
        ],
        [
          'Uloženia sú samostatné publikum pre predaj',
          'Retargeting na tých, ktorí si uložili piny, sa stal jedným z hlavných ťahúňov návratnosti.',
          'bookmark',
        ],
        [
          'Rôzne trhy, rôzna ekonomika',
          'Nemecko prináša vyššiu objednávku, Poľsko objem a lacnejšie objednávky. Spolu sa vracajú stabilnejšie ako každý trh zvlášť.',
          'globe',
        ],
      ],
    },
    conclusion: {
      title: 'Záver',
      text: 'Pre značku dekorácií nie je Pinterest len inšpirácia, ale plnohodnotný predajný kanál. Kľúčom k výsledku je trpezlivosť v prvých 2 – 3 mesiacoch a retargeting na uloženia, pretože práve vtedy začne fungovať odložený dopyt.',
      ctaLabel: 'Získať audit e-shopu',
    },
    serviceLink: {
      text: 'Predávate vizuálny produkt? Pinterest môže byť samostatným zdrojom objednávok.',
      label: 'Pinterest Ads pre e-shopy a značky',
      href: '/services/pinterest-ads',
    },
    faqTitle: 'Časté otázky o Pinterest Ads pre e-shopy',
    faq: [
      [
        'Oplatí sa reklama na Pintereste pre e-shop s dekoráciami?',
        'Áno. V tomto prípade vzrástol ROAS z 1,6x v prvom mesiaci na 4,1x v 4. – 6. mesiaci.',
      ],
      [
        'Ako dlho trvá, kým Pinterest Ads začne prinášať zisk?',
        'Zvyčajne 2 – 3 mesiace. Prvý mesiac ide na testy a časť zákazníkov nakúpi až niekoľko týždňov po uložení pinu.',
      ],
      [
        'Čo je lepšie pre Pinterest Ads: Nemecko alebo Poľsko?',
        'V Nemecku je vyššia priemerná objednávka, v Poľsku lacnejšia reklama a viac objednávok. Kombinácia oboch trhov priniesla rovnakú návratnosť na oboch.',
      ],
      [
        'Čo je retargeting na uloženia na Pintereste?',
        'Je to zobrazovanie reklamy ľuďom, ktorí si už váš pin uložili na svoju nástenku. Už majú záujem, preto nakupujú častejšie ako nové publikum.',
      ],
      [
        'Aké kreatívy fungujú pre dekorácie?',
        'Produkt v interiéri, vertikálne piny 2:3 a kompozície viacerých produktov v jednej miestnosti.',
      ],
      [
        'Spustíte Pinterest Ads aj pre slovenský alebo český e-shop?',
        'Áno. Kampane pripravujeme v jazyku každého trhu vrátane slovenčiny a češtiny. Pri expanzii do Nemecka či Poľska rozdelíme rozpočet podľa ekonomiky každého trhu, ako v tomto prípade.',
      ],
    ],
    leadTitle: 'Získajte audit Pinterest Ads pre váš e-shop',
    leadText: 'Pozrieme sa na váš sortiment a trhy a ukážeme, ako sa Pinterest môže stať samostatným predajným kanálom.',
  },

  'etsy-jewelry-shop-seo': {
    ...etsy,
    serviceLink: {
      text: 'Ešte nemáte obchod na Etsy alebo ho chcete od prvého dňa spustiť správne?',
      label: 'Vytvorenie Etsy obchodu na kľúč',
      href: '/services/etsy',
    },
    metaTitle: 'Prípadová štúdia Etsy: 14 300 $ predajov šperkov za 7 mesiacov | Koshman Ecom',
    metaDescription:
      'Ako sme zdvojnásobili návštevnosť existujúceho Etsy obchodu so šperkami: +103 % návštev, 161 objednávok a 14 300 $ tržieb za 7 mesiacov. SEO, listingy, automatizácia.',
    keywords:
      'propagácia na Etsy, Etsy SEO, prípadová štúdia Etsy, optimalizácia listingov Etsy, obchod so šperkami na Etsy, správa Etsy obchodu, automatizácia listingov Etsy',
    client: 'Značka šperkov',
    breadcrumb: 'Propagácia obchodu so šperkami na Etsy',
    h1: 'Prípadová štúdia Etsy: ako sme zdvojnásobili návštevnosť existujúceho obchodu so šperkami a dostali ho na 14 300 $ predajov za 7 mesiacov',
    lead: 'Ako systematické Etsy SEO a automatizované pridávanie listingov dostali stagnujúci obchod so šperkami do stabilného rastu.',
    tags: ['Etsy', 'Šperky', 'USA a Európa'],
    summary:
      'Obchod so šperkami na Etsy už fungoval, ale predaje stáli na mieste. Nezačínali sme od nuly, ale prestavali to, čo už existovalo: nastavenia, listingy, kľúčové slová a vizuál. Potom sme zautomatizovali pridávanie produktov, pridali 102 nových listingov a odovzdali obchod tímu klienta s hotovým plánom rozvoja. Po 7 mesiacoch sa návštevnosť zdvojnásobila a obchod získal 161 objednávok.',
    facts: [
      ['Klient', 'Značka šperkov (pozlátené, striebro)'],
      ['Platforma', 'Etsy'],
      ['Čo sme robili', 'SEO, listingy, vizuál, nastavenie obchodu, automatizácia pridávania'],
      ['Obdobie', 'január – júl 2025'],
    ],
    cover: {
      ...etsy.cover,
      alt: 'Obchod so šperkami na Etsy: 14 300 $ tržieb, návštevnosť vzrástla z ≈2 600 na ≈5 500 návštev mesačne, január – júl 2025',
    },
    // Перший екран — картка-дашборд: виручка, крива візитів з Etsy Stats і ключові показники
    heroVisual: {
      type: 'stats',
      total: '14 300 $',
      label: 'tržby obchodu za 7 mesiacov',
      badge: '×2',
      seriesLabel: 'Návštevy za mesiac',
      series: [['Jan', 2600], ['Feb', 2900], ['Mar', 3300], ['Apr', 3800], ['Máj', 4400], ['Jún', 5000], ['Júl', 5500]],
      approx: true,
      rows: [['objednávok', '161'], ['priem. objednávka', '≈ 89 $'], ['konverzia', '2,1 %']],
    },
    og: { title: '14 300 $ predajov za 7 mesiacov', subtitle: 'Obchod so šperkami na Etsy · +103 % návštev · 161 objednávok' },
    metrics: [
      ['14 300 $', 'tržby za január – júl 2025'],
      ['+103 %', 'návštev oproti minulému roku'],
      ['80', 'prepracovaných listingov'],
      ['102', 'nových SEO listingov'],
    ],
    task: {
      title: 'Ako rozbehnúť existujúci obchod na Etsy',
      paragraphs: [
        'Obchod mal produkty, recenzie aj históriu predajov, no strácal sa medzi stovkami podobných šperkov vo vyhľadávaní Etsy. Listingy boli spracované rôzne, tagy nezodpovedali tomu, ako zákazníci hľadajú, a vizuál nevysvetľoval, čím sa značka líši od ostatných.',
        'Sortiment rástol pomaly, pretože tím pripravoval každý nový listing ručne. Bolo treba premeniť roztrieštený obchod na systém, ktorý Etsy rád zobrazuje a ktorý tím klienta dokáže rozvíjať sám.',
      ],
    },
    solution: {
      ...etsy.solution,
      title: 'Čo sme urobili',
      steps: {
        ...etsy.solution.steps,
        title: '8 krokov od auditu po odovzdanie obchodu',
        items: [
          ['Audit a nastavenie obchodu', 'Skontrolovali sme dopravu, podmienky, sekcie, platby a spracovanie objednávok. Opravili sme všetko, čo ovplyvňuje poradie a dôveru: termíny odoslania, vrátenie tovaru, štruktúru sekcií.', 'settings'],
          ['Sémantické jadro', 'Namiesto drahých frekventovaných dopytov sme stavili na long-tail a darčekové scenáre: „darček pre priateľku“, „šperk k výročiu“, „šperky pre nevestu“. Kľúčové slová sme rozdelili podľa produktov a sezón.', 'key'],
          ['Prepracovali sme 80 listingov', 'Pri každom produkte sme aktualizovali názov, 13 tagov, atribúty a popis. Do popisov sme pridali odpovede na časté otázky: veľkosť, materiál, starostlivosť, balenie.', 'edit'],
          ['Automatizácia a 102 nových listingov', 'Nastavili sme pridávanie, pri ktorom sa listingy hneď vytvárajú s názvami, tagmi a popismi zo sémantického jadra. Každý nový produkt sa tak hneď dostane do vyhľadávania so správnymi kľúčovými slovami.', 'bolt'],
          ['Fotky a CTR vo vyhľadávaní', 'Nové hlavné fotky: makrodetaily, fotky na modelke, slajdy s veľkosťami a materiálmi. Fotka musí odpovedať na otázku zákazníka ešte pred kliknutím.', 'photo'],
          ['Vizuál obchodu', 'Prerobili sme banner, logo, sekciu About, uvítaciu správu a FAQ. Obchod začal vyzerať ako značka, nie ako súbor samostatných produktov.', 'brush'],
          ['Servis a hodnotenie', 'Rýchle odpovede, šablóny správ a práca s recenziami udržali hodnotenie aj pri raste objednávok.', 'star'],
          ['Odovzdanie obchodu tímu', 'S plánom rozvoja: sémantikou, sezónnym kalendárom aktualizácií, návodmi a nastavenou automatizáciou pridávania.', 'handoff'],
        ],
        badge: 'tím ho vedie sám',
      },
    },
    results: {
      title: 'Výsledky za 7 mesiacov',
      items: [
        ['27 500 návštev obchodu', 'za 7 mesiacov.'],
        ['+103 % návštev', 'medziročne.'],
        ['161 objednávok a 14 300 $ tržieb,', 'priemerná objednávka ≈ 89 $, konverzia 2,1 %.'],
        ['80 prepracovaných a 102 nových listingov', 'vo vyhľadávaní Etsy.'],
        ['Mesačná návštevnosť sa zdvojnásobila:', 'z ~2 600 návštev v januári na ~5 500 v júli, bez poklesov.'],
        ['Tím klienta', 'samostatne vedie obchod podľa hotového plánu.'],
      ],
      screenshot: {
        ...etsy.results.screenshot!,
        alt: 'Snímka Etsy Stats obchodu so šperkami: 27 500 návštev, 161 objednávok, konverzia 2,1 %, tržby 14 300 $ za január – júl 2025',
        caption: 'Etsy Stats, január – júl 2025: návštevy vzrástli o 103 % medziročne',
      },
      chart: {
        ...etsy.results.chart,
        label: 'Návštevy obchodu na Etsy po mesiacoch, 2025',
        alt: 'Návštevnosť obchodu so šperkami na Etsy vzrástla z ≈2 600 návštev v januári na ≈5 500 v júli 2025',
        months: [
          ['Január', 2600, 'Jan'],
          ['Február', 2900, 'Feb'],
          ['Marec', 3300, 'Mar'],
          ['Apríl', 3800, 'Apr'],
          ['Máj', 4400, 'Máj'],
          ['Jún', 5000, 'Jún'],
          ['Júl', 5500, 'Júl'],
        ],
        table: ['Mesiac', 'Návštevy'],
      },
    },
    insights: {
      title: 'Čo sme zistili',
      intro: 'Štyri postrehy, ktoré teraz uplatňujeme v každom projekte na Etsy.',
      items: [
        ['Existujúci obchod sa škáluje rýchlejšie ako nový', 'História predajov a recenzie už pomáhajú poradiu, takže stačí odstrániť to, čo Etsy bráni zobrazovať produkty.', 'store'],
        ['Long-tail prináša zákazníkov, nielen zobrazenia', 'Úzke darčekové dopyty majú menej zobrazení, no ľudia za nimi prichádzajú s jasným úmyslom kúpiť.', 'search'],
        ['Rozsah sortimentu je tiež SEO', 'Čím viac kvalitných listingov, tým viac dopytov obchod pokrýva. Automatizácia umožnila pridávať produkty rýchlo bez straty kvality optimalizácie.', 'scale'],
        ['Sezónnosť treba plánovať vopred', 'Listingy na Valentína a svadobnú sezónu sme aktualizovali 4–6 týždňov pred vrcholom, aby ich Etsy stihol zaindexovať.', 'clock'],
      ],
    },
    faqTitle: 'Časté otázky o propagácii na Etsy',
    faq: [
      ['Dá sa rozbehnúť obchod, ktorý funguje už dlho?', 'Áno, a často je to dokonca rýchlejšie. Recenzie a história predajov už existujú, takže zvyčajne treba prerobiť listingy, sémantiku a vizuál.'],
      ['Za aký čas uvidíme prvé výsledky?', 'Prvé zmeny v návštevnosti sú viditeľné 3–6 týždňov po aktualizácii listingov. Stabilný rast zvyčajne prichádza za 2–3 mesiace.'],
      ['Je nutné spustiť Etsy Ads?', 'Nie. V tomto prípade hlavný rast priniesla organika. Reklamu pridávame, keď listingy už konvertujú.'],
      ['Dá sa pridávanie listingov zautomatizovať?', 'Áno. Nastavíme pridávanie, pri ktorom sa listingy vytvárajú s SEO názvami, tagmi a popismi. Šetrí to hodiny práce pri každej várke produktov.'],
      ['Môžeme po spolupráci viesť obchod sami?', 'Áno. Odovzdáme obchod s plánom rozvoja, sémantikou, návodmi a nastavenými nástrojmi, aby váš tím mohol pokračovať bez nás.'],
      ['Hodí sa to aj pre iné niky okrem šperkov?', 'Áno. Prístup funguje pre akýkoľvek vizuálny ručne vyrábaný produkt: dekorácie, oblečenie, doplnky, darčeky.'],
      ['Čo od nás potrebujete na začiatok?', 'Prístup k obchodu a 30-minútový hovor o produkte, publiku a cieľoch. Audit urobíme sami.'],
    ],
    leadTitle: 'Chcete takto rozbehnúť aj svoj Etsy obchod?',
    leadText: 'Pozrieme sa na váš obchod, listingy a niku a ukážeme, čo bráni Etsy zobrazovať vaše produkty.',
  },

  // Slovenská verzia: domovský trh klientky. Kľúčové slová: B2B e-shop (50/mes.), B2B portál (90), Shopify Slovensko (90), shopify b2b (10).
  'shopify-b2b-beauty-supplies': {
    ...bbp,
    metaTitle: 'B2B e-shop na Shopify bez Plus: prípadová štúdia | Koshman Ecom',
    metaDescription:
      'Ako sme spravili B2B e-shop na Shopify bez tarifu Plus pre predajcu materiálov na nechty: veľkoobchodné ceny podľa úrovní, nový dizajn a +58 % tržieb mesačne.',
    keywords:
      'B2B e-shop, B2B eshop Shopify, B2B portál pre e-shop, Shopify Slovensko, veľkoobchod na Shopify, Shopify B2B bez Plus, tvorba e-shopu na Shopify',
    breadcrumb: 'B2B e-shop na Shopify pre materiály na nechty',
    h1: 'Prípadová štúdia: B2B e-shop na Shopify pre maloobchod aj veľkoobchod, bez tarifu Shopify Plus',
    lead: 'Ako sme prerobili slovenský e-shop s profesionálnymi materiálmi na nechty a spustili B2B portál pre nechtové dizajnérky a salóny bez tarifu za 2 300 $ mesačne.',
    tags: ['Shopify', 'B2B', 'Beauty', 'Slovensko'],
    summary:
      'Slovenský e-shop s profesionálnymi materiálmi na nechty predáva bežným zákazníčkam aj nechtovým dizajnérkam a salónom. Profesionálky potrebujú vlastné ceny, no zabudované B2B v Shopify bolo vtedy len v Plus. Našli sme obchádzku: veľkoobchodný portál na samostatnom B2B riešení, nový dizajn a kategórie, landing page pre profesionálky. Za štyri mesiace po spustení vzrástli mesačné tržby o 58 % a B2B tvorí štvrtinu obratu.',
    facts: [
      ['Klient', 'E-shop s profesionálnymi materiálmi na nechty'],
      ['Trh', 'Slovensko'],
      ['Čo sme robili', 'dizajn, kategórie, B2B portál, landing page pre profesionálky, integrácie'],
      ['Obdobie', 'marec – júl 2026, potom mesačná správa e-shopu'],
    ],
    cover: { ...bbp.cover, alt: 'E-shop s materiálmi na nechty na Shopify: mesačné tržby +58 % po prerobení a spustení B2B' },
    heroVisual: {
      type: 'stats',
      total: '+58 %',
      label: 'tržieb mesačne po prerobení e-shopu a spustení B2B',
      badge: '×1,9',
      seriesLabel: 'Tržby za mesiac, január – február = 100',
      series: [['Jan–feb', 100], ['Mar', 46], ['Apr', 64], ['Máj', 59], ['Jún', 68], ['Júl', 143], ['Aug', 155], ['Sep', 145], ['Okt', 144], ['Nov', 188]],
      rows: [['konverzný pomer', '1,6 % → 1,9 %'], ['podiel B2B', '9 % → 25 %'], ['priemerná objednávka', '+15 %']],
    },
    og: {
      title: 'B2B e-shop na Shopify bez Plus',
      subtitle: 'Materiály na nechty · Slovensko · +58 % tržieb mesačne · štvrtina obratu z B2B',
    },
    metrics: [
      ['+58 %', 'tržieb mesačne (august – november oproti januáru – februáru)'],
      ['25 %', 'obratu dnes tvorí B2B portál'],
      ['1,9 %', 'konverzný pomer webu, v novembri 2,4 %'],
      ['20 000 $+', 'ročne ušetrených za tarif Shopify Plus'],
    ],
    task: {
      title: 'Maloobchod aj veľkoobchod v jednom e-shope',
      paragraphs: [
        'Klientka predáva gél laky, bázy, UV lampy a nástroje značiek DNKa, Staleks a ďalších. Zákazníčky sú dvoch typov: ženy, ktoré si robia nechty doma, a nechtové dizajnérky a salóny, ktoré nakupujú pravidelne a vo väčších objemoch. Profesionálky potrebujú vlastné ceny, rýchlu objednávku a pocit, že e-shop myslí aj na ne.',
        'E-shop už bežal na Shopify, ale vyzeral ako obyčajná výkladná skriňa: neprehľadné kategórie, jednoduchá aplikácia na veľkoobchodné ceny a žiadna samostatná stránka pre profesionálky. Plnohodnotné zabudované B2B v Shopify bolo vtedy dostupné len v tarife Shopify Plus, od 2 300 $ mesačne. Pre menší e-shop by to bolo drahšie než celý ostatný marketing.',
      ],
    },
    solution: {
      ...bbp.solution,
      title: 'Čo sme urobili',
      steps: {
        ...bbp.solution.steps,
        title: '6 krokov od auditu po spustenie',
        badge: 'mesačná správa e-shopu',
        items: [
          ['Audit e-shopu', 'Pozreli sme sa, ako hľadajú tovar bežné zákazníčky a profesionálky, kde sa na webe strácajú a čo im chýba k objednávke.', 'search'],
          ['Nové kategórie', 'Katalóg sme prestavali tak, ako rozmýšľa zákazníčka: podľa typu produktu, značky a účelu. Nájsť správnu bázu či frézku je jednoduchšie.', 'settings'],
          ['Nový dizajn', 'Obnovili sme vizuál e-shopu: čistejšie produktové karty, prehľadnejšia navigácia a viac dôvery už na prvej obrazovke.', 'brush'],
          ['B2B portál bez Plus', 'Nastavili sme veľkoobchodný portál na samostatnom B2B riešení: profesionálka sa zaregistruje, dostane svoju úroveň a vidí svoje ceny priamo na webe.', 'key'],
          ['Landing page pre profesionálky', 'Vytvorili sme samostatnú stránku pre nechtové dizajnérky a salóny: čo získajú, ako sa stať B2B zákazníkom a za akých podmienok. Konečne je kam posielať profesionálky z akéhokoľvek kanála.', 'edit'],
          ['Integrácie a správa', 'Prepojili sme potrebné služby a po spustení e-shop ďalej spravujeme mesačne: úpravy, nové funkcie na vyššiu objednávku a rady k marketingu.', 'handoff'],
        ],
      },
      cards: [
        [
          'Obchádzka namiesto Shopify Plus',
          'Namiesto prechodu na Plus sme B2B postavili na aplikácii SparkLayer. Profesionálky majú úrovne s rôznymi cenami a e-shop zostal na bežnom tarife. Rozdiel medzi tarifmi presahuje 20 000 $ ročne. Dnes Shopify sprístupnil základné B2B aj v bežných tarifoch, no ceny pre konkrétnych zákazníkov sú stále len v Plus.',
        ],
        [
          'Jeden web pre dve skupiny zákazníkov',
          'Bežná zákazníčka vidí bežný e-shop. Profesionálka po prihlásení vidí svoje ceny a úroveň. Netreba dva weby, dva katalógy ani dvojité sklady.',
        ],
      ],
    },
    results: {
      ...bbp.results,
      title: 'Výsledky za štyri mesiace po spustení',
      items: [
        ['+58 % tržieb mesačne', 'v auguste – novembri oproti januáru – februáru 2026.'],
        ['+41 % objednávok mesačne', 'a priemerná objednávka vyššia o 15 %.'],
        ['Konverzný pomer z 1,6 % na 1,9 %,', 'v novembri 2,4 %.'],
        ['Podiel B2B z 9 % na 25 %:', 'štvrtinu obratu dnes tvoria dizajnérky a salóny.'],
        ['Priemerná B2B objednávka', 'je asi 2,4-krát vyššia ako maloobchodná.'],
        ['Viac ako 20 000 $ ročne', 'ušetrených za tarif Shopify Plus.'],
      ],
      chart: {
        ...bbp.results.chart,
        label: 'Mesačné tržby oproti januáru – februáru 2026',
        alt: 'Tržby e-shopu s materiálmi na nechty na Shopify: pokles počas prerábky v marci – júni a rast na 1,9x v novembri 2026',
        months: [
          ['Marec', 0.5, 'Mar'],
          ['Apríl', 0.6, 'Apr'],
          ['Máj', 0.6, 'Máj'],
          ['Jún', 0.7, 'Jún'],
          ['Júl', 1.4, 'Júl'],
          ['August', 1.6, 'Aug'],
          ['September', 1.5, 'Sep'],
          ['Október', 1.4, 'Okt'],
          ['November', 1.9, 'Nov'],
        ],
        table: ['Mesiac', 'Tržby oproti januáru – februáru'],
      },
    },
    insights: {
      title: 'Čo sme zistili',
      intro: 'Tri poznatky z projektu, s ktorými dnes ideme do každého B2B na Shopify.',
      items: [
        ['Drahý tarif nie je vždy nutný', 'Skôr než odporučíme Shopify Plus, prepočítame, čo firma naozaj potrebuje. Na cenové úrovne, veľkoobchodný portál a rýchlu objednávku často stačí bežný tarif a dobre nastavená aplikácia.', 'key'],
        ['Profesionálky potrebujú vlastnú stránku', 'Veľkoobchodné ceny predávajú, len keď profesionálka vidí podmienky a vie, ako sa stať B2B zákazníkom. Po spustení landing page s podmienkami a registráciou vzrástol podiel B2B z 9 % na 25 %.', 'store'],
        ['Počas prerábky môžu tržby klesnúť', 'V marci – júni, keď sme e-shop prerábali, boli tržby nižšie. Hovoríme to vopred a spustenie plánujeme mimo sezóny.', 'clock'],
      ],
    },
    conclusion: {
      title: 'Záver',
      text: 'B2B na Shopify nemusí znamenať drahý tarif. Menší e-shop môže predávať maloobchodným zákazníkom aj profesionálom na jednom webe, ak riešenie poskladáte podľa svojich potrieb. Tu to prinieslo rast tržieb a nový stabilný kanál a peniaze, ktoré by išli na Plus, zostali vo firme.',
      ctaLabel: 'Prebrať Shopify projekt',
    },
    serviceLink: {
      text: 'Plánujete maloobchod aj veľkoobchod na jednom webe?',
      label: 'Tvorba a správa e-shopov na Shopify',
      href: '/services/shopify',
    },
    faqTitle: 'Časté otázky o B2B na Shopify',
    faq: [
      ['Dá sa spraviť B2B e-shop na Shopify bez tarifu Plus?', 'Áno. Základné B2B je dnes v tarifoch Basic, Grow aj Advanced a na flexibilnejšie scenáre, napríklad cenové úrovne pre rôzne skupiny zákazníkov, sa hodia B2B aplikácie. V tejto štúdii sme spustili veľkoobchodný portál na bežnom tarife.'],
      ['Čo získa B2B zákazník na takom webe?', 'Po registrácii a schválení vidí nechtová dizajnérka svoje ceny a úroveň zľavy a objednáva v tom istom e-shope ako maloobchodné zákazníčky.'],
      ['Ako dlho trvá prerábka e-shopu a spustenie B2B?', 'V tomto projekte to od auditu po spustenie trvalo zhruba štyri mesiace, marec – júl 2026. Termín závisí od veľkosti katalógu, dizajnu a počtu integrácií.'],
      ['Zastaví sa e-shop počas prerábky?', 'Nie, e-shop beží celý čas. Počas veľkých zmien však môžu tržby klesnúť, preto spustenie plánujeme mimo vrcholu sezóny.'],
      ['Kedy sa oplatí prejsť na Shopify Plus?', 'Keď firma potrebuje ceny a katalógy pre konkrétne spoločnosti, zložité platby alebo veľké objemy. Vtedy sa Plus vráti. Dovtedy prepočítame, či nestačí bežný tarif s aplikáciami.'],
      ['Čo sa deje po spustení?', 'E-shop ďalej mesačne spravujeme: úpravy, nové funkcie na vyššiu objednávku a doplnkový predaj, rady k marketingu. E-shop sa vyvíja ďalej a po odovzdaní nezamrzne.'],
    ],
    leadTitle: 'Chcete maloobchod aj veľkoobchod na jednom Shopify webe?',
    leadText: 'Napíšte nám o e-shope a svojich B2B zákazníkoch a ukážeme vám, ako to spraviť bez zbytočných výdavkov na tarif.',
  },
};
