import type { ServicePage } from './types';

/**
 * Reklama v ChatGPT (ChatGPT Ads), slovenčina — Slovensko, Česko a EÚ.
 * Hlavný dopyt: „chatgpt ads“ (SK 210/mes., CZ 590/mes.); „chatgpt reklama“ SK 30 / CZ 110, „reklama v chatgpt“ SK 20 / CZ 50,
 * „openai ads“ SK 50 / CZ 170 (DataForSEO, 12/2026). Preto „ChatGPT Ads“ aj „reklama v ChatGPT“ v H1.
 * Bez cien (rozhodnutie Vlada 10. 12. 2026), offers: false. Bez kalkulačky: OpenAI zatiaľ nemá benchmarky.
 * Джерела фактів про платформу (лише офіційні OpenAI, перевірено 11.12.2026):
 * 1,2 млрд щотижня, 89 країн, 100 000+ рекламодавців, лише Free і Go https://openai.com/index/chatgpt-ads-expands-26-new-countries/ ;
 * 31 європейська країна з 24.08.2026, самообслуговування з 31.08.2026, Pixel і Conversions API, реклама позначена й не впливає на відповіді
 *   https://openai.com/index/chatgpt-ads-expands-across-europe/ ;
 * Словаччина й Чехія — Available https://help.openai.com/en/articles/20001245-ads-manager-availability-by-country ;
 * формат, підбір за контекстом, хто не бачить рекламу, оплата https://help.openai.com/en/articles/20001207-chatgpt-ads-overview-for-advertisers ;
 * цілі Views / Clicks / Conversions; у ЄЕЗ і Швейцарії персоналізація недоступна → без custom audiences
 *   https://help.openai.com/en/articles/20001210-creating-campaigns-for-chatgpt-ads ;
 * товарні кампанії з фіду https://help.openai.com/en/articles/20001268-creating-campaigns-from-product-feeds-in-ads-manager ;
 * бета, бенчмарків нема https://help.openai.com/en/articles/20001220-chatgpt-ads-faq-for-advertisers .
 * Klientov na stránkach služieb nemenujeme (rozhodnutie Vlada 11.12.2026). Makety reklám — ilustrácie s vymyslenými značkami.
 */
const reklamaChatgpt: ServicePage = {
  slug: 'reklama-chatgpt',
  category: 'Reklama',
  categoryKey: 'ads',
  short: 'ChatGPT Ads',
  metaTitle: 'ChatGPT Ads – reklama v ChatGPT pre e-shopy | Koshman Ecom',
  metaDescription:
    'Reklama v ChatGPT pre e-shopy na Slovensku, v Česku a EÚ: účet v OpenAI Ads Manager, pixel, produktový feed, reklamy a správa kampaní.',
  h1: 'ChatGPT Ads: reklama v ChatGPT pre e-shopy a značky',
  lead: 'Nastavíme a vedieme ChatGPT Ads pre e-shopy a značky: váš produkt sa objaví práve vtedy, keď človek prosí ChatGPT o radu s výberom. Výsledok počítame v objednávkach, nie v klikoch.',
  sectionLabels: false,
  stepsAccent: true,
  stepsCta: 'Prebrať reklamu v ChatGPT',
  leadPosition: 'after-price',
  expertPosition: 'after-faq',
  leadTheme: 'dark',
  heroCta: { primary: 'Prebrať projekt', secondary: 'Konzultácia zadarmo' },
  facts: [
    ['Formát', 'Nastavenie a správa'],
    ['Kampane', 'Zobrazenia, kliky, konverzie, produkty z feedu'],
    ['Meranie', 'OpenAI Pixel, Conversions API, GA4'],
    ['Reporting', 'Klientsky dashboard'],
    ['Trhy', 'Slovensko, Česko, EÚ'],
  ],
  areaServed: ['SK', 'CZ', 'EU'],
  updated: '11. decembra 2026',
  tldr: [
    'ChatGPT Ads je reklama od OpenAI, ktorá sa zobrazuje pod odpoveďou ChatGPT, keď sa rozhovor týka vášho produktu alebo služby.',
    'ChatGPT každý týždeň používa 1,2 miliardy ľudí. Na Slovensku a v Česku je reklama dostupná od augusta 2026 a slovenská firma si účet v Ads Manageri založí sama.',
    'Najlepšie funguje pre e-shopy s katalógom a pre produkty, ktoré si ľudia dlho vyberajú a porovnávajú. Kampane z produktového feedu OpenAI označuje za jedny z najsilnejších vo svojom programe.',
    'S reklamou v ChatGPT už máme úspešné projekty a všetky výsledky vidíte v prehľadnom reportingovom dashboarde spolu s ostatnou reklamou.',
  ],
  forTitle: 'Pre koho je reklama v ChatGPT',
  forWhom: [
    ['E-shopom s katalógom', 'Pripojíme produktový feed a ChatGPT ukáže vaše produkty s fotkou a cenou, keď si človek vyberá niečo podobné.'],
    ['Produktom, ktoré sa dlho vyberajú', 'Nábytok, elektronika, kozmetika, oblečenie, darčeky. Tam, kde človek porovnáva a dopĺňa otázky, sa výber deje práve v ChatGPT.'],
    ['Firmám, ktoré už inzerujú v Google a Meta', 'ChatGPT neberie rozpočet existujúcim kampaniam, ale pridáva nový kanál, kde môžete byť vo svojom segmente prví.'],
    ['B2B a službám s dopytmi', 'Keď sa zákazník najprv pýta ChatGPT, koho si vybrať, reklama ho privedie na formulár alebo stránku „Kde kúpiť“.'],
    ['Značkám, ktoré idú do zahraničia', 'Okrem Slovenska a Česka je reklama dostupná v ďalších krajinách EÚ, takže kampane vieme viesť v jazyku každého trhu.'],
    ['E-shopom, ktoré už začali samy', 'Skontrolujeme nastavenie, pixel a feed a ukážeme, čo zmeniť, aby reklama začala predávať.'],
  ],
  includedTitle: 'Čo zahŕňa nastavenie reklamy v ChatGPT',
  includedIntro:
    'Spustenie v ChatGPT nie je „napísať reklamu a nastaviť rozpočet“. Systém vyberá zobrazenie podľa obsahu rozhovoru, preto mu treba jasne povedať, komu a kedy váš produkt ukázať, a správne merať výsledok.',
  included: [
    ['Audit a plán', 'Pozrieme sa na produkt, web, trhy a meranie. Určíme, s ktorými produktmi a krajinami začať a čo bude výsledok.'],
    ['Reklamný účet', 'Založíme účet v OpenAI Ads Manager, prejdeme overením a nastavíme fakturáciu a prístupy.'],
    ['OpenAI Pixel a GA4', 'Nasadíme pixel alebo Conversions API a UTM parametre, aby ste objednávky z ChatGPT videli vo svojej analytike.'],
    ['Produktový feed', 'Pripravíme feed zo Shoptetu, WooCommerce či Shopify podľa špecifikácie OpenAI, aby reklama ukazovala aktuálne ceny a dostupnosť.'],
    ['Reklamy', 'Nadpisy do 50 znakov, popisy do 100, štvorcové a široké obrázky a karusely. Píšeme po slovensky alebo česky, ako odpoveď na otázku zákazníka.'],
    ['Kontextové pokyny', 'Opíšeme témy a situácie, v ktorých je váš produkt užitočný, a rozdelíme ich do skupín, aby bolo vidieť, čo predáva.'],
    ['Kontrola pred spustením', 'Schválenie reklám, odkazy, meranie, feed a prvé signály v prvých dňoch.'],
    ['Report a plán', 'Každý mesiac jednoducho vysvetlíme, čo sa stalo, prečo a čo robíme ďalej.'],
  ],
  stepsTitle: 'Ako začať s Koshman Ecom',
  steps: [
    ['Krok 1', 'Dopyt', 'Napíšete nám o produkte, trhoch, webe a reklame, ktorú už robíte.'],
    ['Krok 2', 'Konzultácia', 'Úprimne povieme, či sa vám oplatí ChatGPT testovať teraz a s ktorými produktmi začať.'],
    ['Krok 3', 'Plán spustenia', 'Štruktúra kampaní, odporúčaný testovací rozpočet, meranie a reklamy.'],
    ['Krok 4', 'Spustenie a optimalizácia', 'Spustíme kampane, každý týždeň vypíname slabé reklamy a témy a presúvame rozpočet na tie, ktoré predávajú.'],
  ],
  compareTitle: 'Čím sa reklama v ChatGPT líši od Google Ads',
  compareColumns: ['Google Ads (vyhľadávanie)', 'Reklama v ChatGPT'],
  compare: [
    ['Ako človek hľadá', 'Zadá 2–3 slová a sám si prejde desiatku webov', 'Opíše celú situáciu: rozpočet, veľkosť, pre koho, čo je dôležité. A dopĺňa otázky, kým si nevyberie'],
    ['Kedy vidí reklamu', 'Keď už vie, čo hľadá', 'Keď ešte porovnáva možnosti a nevie, u koho kúpi'],
    ['Ako sa vyberá zobrazenie', 'Podľa kľúčových slov, na každé treba nastaviť cenu', 'Podľa obsahu celého rozhovoru a vašich kontextových pokynov'],
    ['Kde je reklama', 'Vo výsledkoch spolu s reklamami konkurencie', 'Pod odpoveďou ChatGPT, oddelená od nej a označená ako reklama'],
    ['Produkty z katalógu', 'Nákupná reklama medzi desiatkami iných e-shopov', 'Produktové karty a karusely z feedu, ktoré OpenAI označuje za jedny z najsilnejších formátov'],
    ['Konkurencia', 'Inzeruje tu takmer celá vaša konkurencia a o každé slovo sa bojuje', 'Na Slovensku je kanál od augusta 2026 a vo vašom segmente tam konkurencia ešte takmer nie je'],
    ['Publikum', 'Tí, ktorí hľadajú v Google', '1,2 miliardy ľudí týždenne v 89 krajinách'],
  ],
  priceTitle: 'Koľko stojí reklama v ChatGPT',
  priceText:
    'Pevnú cenu pre všetky projekty nemáme. Cena závisí od počtu trhov a jazykov, veľkosti katalógu, počtu reklám a stavu merania na webe. Napíšte nám — pripravíme plán spustenia, odporúčaný testovací rozpočet a cenovú ponuku.',
  priceFactorsTitle: 'Z čoho sa skladá cena',
  priceFactors: [
    'Reklamný rozpočet — platíte priamo OpenAI za zobrazenia alebo kliky v reklamnom účte',
    'Nastavenie: účet, pixel, produktový feed a prvé kampane',
    'Mesačná správa a optimalizácia',
    'Ďalšie trhy, jazyky a reklamy — ak ich potrebujete',
  ],
  expert: {
    name: 'Vlad Koshman',
    role: 'Zakladateľ Koshman Ecom',
    bio: 'Vedie ChatGPT Ads, Pinterest Ads a Google Ads pre e-shopy a B2B značky. Vysvetľuje, ako má nový kanál fungovať spolu s webom, meraním a ostatnou reklamou, a výsledok počíta v predajoch, nie v klikoch.',
    image: '/team/Vlad.png',
  },
  faqTitle: 'Časté otázky o reklame v ChatGPT',
  faq: [
    [
      'Koľko stojí reklama v ChatGPT?',
      'Cena sa skladá z reklamného rozpočtu, ktorý platíte priamo OpenAI, a z poplatku za našu prácu. Platíte za zobrazenia alebo za kliky podľa cieľa kampane. Pred spustením odporučíme testovací rozpočet pre váš produkt a trh.',
    ],
    [
      'Je ChatGPT Ads dostupné na Slovensku?',
      'Áno. Od augusta 2026 je Slovensko aj Česko v oficiálnom zozname krajín OpenAI. Slovenská firma si účet v Ads Manageri založí sama a reklamy sa zobrazujú aj používateľom ChatGPT na Slovensku.',
    ],
    [
      'Kto vidí reklamu v ChatGPT?',
      'Používatelia bezplatného plánu a plánu Go. V platených plánoch Plus, Pro a Business reklama nie je a nezobrazuje sa ani ľuďom mladším ako 18 rokov.',
    ],
    [
      'Ovplyvňuje reklama odpovede ChatGPT?',
      'Nie. Reklama je vždy označená a stojí oddelene pod odpoveďou. OpenAI neposiela inzerentom obsah rozhovorov. Miesto v odpovedi ChatGPT si kúpiť nedá, ale objaviť sa vedľa nej vo chvíli, keď si človek vyberá, áno.',
    ],
    [
      'Ako funguje reklama v ChatGPT v EÚ bez personalizácie?',
      'V EÚ (presnejšie v celom EHP) a vo Švajčiarsku personalizácia reklám v ChatGPT zatiaľ nie je dostupná. Reklama sa preto vyberá hlavne podľa obsahu rozhovoru: čo človek práve rieši. Pre e-shop je to výhoda, lebo nepotrebujete veľké vlastné publiká, stačí dobre opísať, kedy je váš produkt užitočný.',
    ],
    [
      'Čím sa reklama v ChatGPT líši od Google Ads?',
      'V Google človek zadá pár slov, v ChatGPT opíše celú situáciu a dopĺňa otázky. Reklama sa vyberá podľa obsahu rozhovoru, nie podľa jedného kľúčového slova, a objaví sa, keď človek ešte nevie, u koho kúpi. Najlepšie fungujú oba kanály spolu.',
    ],
    [
      'Kedy uvidím výsledky a garantujete ich?',
      'Prvé zobrazenia a kliky vidno už v prvých dňoch, závery robíme po niekoľkých týždňoch, keď je dosť dát. Výsledok garantovať nevieme: ovplyvňuje ho produkt, cena, web aj konkurencia. Garantujeme prehľadné meranie, dashboard a pravidelné reporty.',
    ],
  ],
  relatedTitle: 'Výsledky a súvisiace služby',
  related: [
    ['Prípadová štúdia', 'ROAS 4,1x a 1 050 objednávok', 'E-shop s dekoráciami v Nemecku a Poľsku: ako sme nový reklamný kanál dostali do zisku.', '/cases/pinterest-ads-home-decor'],
    ['Reklama', 'Google Ads', 'Vyhľadávacia a nákupná reklama, ktorá dobre funguje spolu s ChatGPT.', '/services/google-ads'],
    ['Reklama', 'Pinterest Ads', 'Ďalší kanál, kde ľudia plánujú nákupy a hľadajú inšpiráciu.', '/services/pinterest-ads'],
    ['Vývoj na Shopify', 'E-shop na Shopify', 'Shopify sa do OpenAI Ads Manager pripája priamo: katalóg aj konverzie.', '/services/shopify'],
    ['SEO', 'AI vyhľadávanie', 'Aby vás ChatGPT, Perplexity a Gemini odporúčali aj bez reklamy.', '/services#seo'],
  ],
  leadTitle: 'Prebereme reklamu v ChatGPT pre váš e-shop',
  leadText: 'Napíšte nám o produkte a trhoch — pripravíme plán spustenia a testovací rozpočet.',
  extraSections: [
    {
      id: 'what-is-chatgpt-ads',
      tone: 'light',
      placement: 'after-tldr',
      title: 'Čo je reklama v ChatGPT',
      intro:
        'ChatGPT Ads je reklamná platforma OpenAI. Reklama sa objaví pod odpoveďou ChatGPT, keď sa rozhovor týka toho, čo predávate. Je vždy označená a samotnú odpoveď nemení.\n\nV ChatGPT ľudia nezadávajú pár slov, ale opisujú, čo potrebujú: „hľadám pohodlné bežecké topánky na asfalt do 120 eur“ alebo „čo darovať mame, ktorá rada záhradkári“. Človek si už vyberá a váš produkt môže byť jednou z možností.\n\nJe to veľký kanál: ChatGPT každý týždeň používa 1,2 miliardy ľudí a za prvých osem mesiacov tu reklamu spustilo vyše 100 000 inzerentov. Od októbra 2026 je reklama dostupná v 89 krajinách vrátane Slovenska, Česka, Nemecka, Rakúska a Poľska.',
      variant: 'cards',
      items: [
        ['Reklama pod odpoveďou', 'Názov a logo značky, nadpis, krátky popis, obrázok a odkaz na váš web.'],
        ['Karusely a produkty z feedu', 'Viac fotiek v jednej reklame alebo produktové karty s cenou priamo z vášho katalógu.'],
        ['Zobrazenie podľa rozhovoru', 'Systém zohľadňuje, o čom je rozhovor, a vaše pokyny, v ktorých situáciách je produkt užitočný.'],
      ],
    },
    {
      id: 'ad-examples',
      tone: 'grey',
      placement: 'after-tldr',
      title: 'Ako vyzerá reklama v ChatGPT',
      intro: 'Reklama sa objaví pod odpoveďou, keď sa človek pýta na to, čo predávate. Tu sú tri hlavné formáty.',
      adExamples: [
        {
          format: 'Reklama s obrázkom',
          caption: 'Štvorcový obrázok vedľa nadpisu a krátkeho popisu. Nadpis do 50 znakov, popis do 100.',
          prompt: 'Poraď mi pohovku do malej obývačky, do 800 €',
          answer: 'Do malej izby sa oplatí pozrieť dvojmiestne pohovky s hĺbkou do 90 cm, na nožičkách a vo svetlej látke — priestor tak pôsobí väčší.',
          adLabel: 'Sponzorované',
          brand: 'Sofaro',
          domain: 'sofaro.sk',
          headline: 'Kompaktné pohovky do malých izieb',
          text: 'Doprava po celom Slovensku a 30 dní na vrátenie',
          cta: 'Zistiť viac',
          kind: 'compact',
          colors: ['#E9D8C4', '#B58B67'],
        },
        {
          format: 'Karusel',
          caption: '4 až 6 štvorcových obrázkov, ktoré sa dajú listovať. Všetky vedú na jednu stránku vášho e-shopu.',
          prompt: 'Aké tenisky si vybrať na beh po asfalte?',
          answer: 'Na asfalt hľadajte model s dobrým tlmením päty a ľahkým priedušným zvrškom. Ak začínate, vyberte neutrálnu obuv.',
          adLabel: 'Sponzorované',
          brand: 'Trailo',
          domain: 'trailo.sk',
          headline: 'Bežecké tenisky do mesta',
          text: 'Veľkosť poradíme online, výmena zadarmo',
          cta: 'Zistiť viac',
          kind: 'carousel',
          colors: ['#FFB199', '#FF5B2B'],
        },
        {
          format: 'Produkty z feedu',
          caption: 'Produktové karty z vášho katalógu: fotka, názov, cena. ChatGPT sám vyberie produkty, ktoré sa do rozhovoru hodia.',
          prompt: 'Čo darovať mame, ktorá rada záhradkári?',
          answer: 'Dobre poslúži niečo praktické do záhrady: kvalitné náradie, mini skleník na priesady alebo sada semien vzácnych odrôd.',
          adLabel: 'Sponzorované',
          brand: 'Verde',
          domain: 'verde.sk',
          headline: '',
          text: '',
          cta: 'Pozrieť produkty',
          kind: 'product',
          products: [['Sada záhradného náradia', '34,90 €'], ['Mini skleník na priesady', '24,90 €']],
          colors: ['#CFE8C9', '#5E9C57'],
        },
      ],
      note: 'Sú to ilustrácie formátu: značky sú vymyslené a vzhľad v ChatGPT sa môže mierne líšiť.',
    },
    {
      id: 'management',
      marker: 'check',
      outroTitle: 'Reportingový dashboard pre klienta',
      outro: 'Máme vlastný reportingový dashboard, kde je reklama v ChatGPT vedľa vašich ostatných reklamných kanálov. Kedykoľvek vidíte výdavky, zobrazenia, kliky, objednávky či dopyty, tržby a cenu výsledku. Všetko zrozumiteľne, bez zložitých reklamných účtov: hneď vidno, čo prináša predaje a čo nie.',
      placement: 'after-included',
      title: 'Čo zahŕňa správa reklamy v ChatGPT',
      intro:
        'Nastavenie vytvorí základ.\n\nPravidelná správa pracuje so skutočnými dátami a postupne zlepšuje reklamy, témy zobrazenia, ceny za klik a výsledok.',
      variant: 'list',
      items: [
        ['Kontrola rozpočtov', 'Peniaze idú do kampaní a reklám, ktoré privádzajú zákazníkov, nie len kliky.'],
        ['Testovanie reklám', 'Každý mesiac nové nadpisy, popisy a obrázky. Slabé vypíname, silné škálujeme.'],
        ['Práca s kontextovými pokynmi', 'Pridávame témy, v ktorých produkt predáva, a odoberáme tie, ktoré prinášajú len zobrazenia.'],
        ['Ceny za klik', 'Keď je dosť dát, prechádzame z klikov na optimalizáciu na objednávky alebo dopyty.'],
        ['Aktuálny feed', 'Strážime, aby ceny a dostupnosť v reklame sedeli s e-shopom.'],
        ['Kontrola merania', 'Porovnávame dáta z reklamného účtu s GA4, aby sme počítali skutočné predaje.'],
        ['Report a ďalšie kroky', 'Čo sa zmenilo, čo sme rozhodli a čo robíme ďalej.'],
      ],
    },
    {
      id: 'campaign-types',
      tone: 'grey',
      placement: 'after-included',
      title: 'Aké kampane spúšťame',
      intro: 'Cieľ kampane vyberáme podľa vášho biznisu. Od neho závisí, za čo platíte a na čo systém optimalizuje.',
      variant: 'cards',
      items: [
        ['Zobrazenia', 'Aby vás videlo čo najviac ľudí v správnych rozhovoroch. Platíte za 1 000 zobrazení. Vhodné pri spustení značky a na nových trhoch.'],
        ['Kliky', 'Privedieme zaujatých ľudí na web, produkt alebo stránku „Kde kúpiť“. Platíte za prekliky.'],
        ['Konverzie', 'Systém optimalizuje na objednávky alebo dopyty, ktoré meria váš pixel. Platíte za kliky alebo zobrazenia, nie za konverzie.'],
        ['Produkty z feedu', 'Produktové karty a karusely z vášho katalógu s fotkou a cenou. ChatGPT sám vyberie produkty, ktoré sa do rozhovoru hodia.'],
      ],
      cta: 'Chcem plán spustenia pre môj e-shop',
    },
    {
      id: 'lessons',
      marker: 'numbered',
      tone: 'dark',
      placement: 'after-included',
      title: 'Ako správne spustiť reklamu v ChatGPT',
      intro: 'Štyri pravidlá, ktorými sa oplatí začať každú kampaň v tomto kanáli.',
      variant: 'list',
      items: [
        ['Najprv meranie, potom rozpočet', 'Bez OpenAI Pixel alebo Conversions API nevidno, ktoré reklamy prinášajú objednávky. Preto ide analytika ako prvá.'],
        ['Produktový feed, ak máte katalóg', 'OpenAI označuje kampane z produktového feedu za jedny z najsilnejších vo svojom programe, preto nimi e-shop s katalógom začína.'],
        ['Viac skupín s rôznymi témami', 'Samostatná skupina reklám pre každú tému či výhodu ukáže, čo zákazníkov naozaj zaujíma. Tak to odporúča aj samotná OpenAI.'],
        ['Čas na dáta a vlastný rozpočet', 'Kampaň potrebuje čas, aby nazbierala štatistiku. Testujte s vlastným rozpočtom a neberte peniaze kampaniam, ktoré sa už vracajú.'],
      ],
    },
  ],
  schema: {
    name: 'Reklama v ChatGPT (ChatGPT Ads)',
    serviceType: 'ChatGPT Ads management',
    offers: false,
  },
};

export default reklamaChatgpt;
