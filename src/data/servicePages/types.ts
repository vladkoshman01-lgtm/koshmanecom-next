/**
 * Сторінка окремої послуги за прототипом ServicePage.dc.html.
 *
 * Один тип на всі мови: українська — еталон, EN і SK типізуються від неї.
 * Кожна мова тримає свій повний текст, бо тут не короткі підписи, а контент,
 * який пишеться й вичитується окремо.
 */
/**
 * Додаткова секція сторінки — блок, який не вкладається в базову схему
 * (визначення послуги, типи кампаній, аналітика, діагностика).
 *
 * Усі поля опціональні: сторінка сама вирішує, чи їй такий блок потрібен.
 */
/** Простий калькулятор-оцінка на сторінці послуги. Цифри — діапазоном, з джерелами. */
export type ServicePageCalculator = {
  title: string;
  intro: string;
  budgetLabel: string;
  aovLabel: string;
  crLabel: string;
  crHint?: string;
  /** Значення за замовчуванням: бюджет €, середній чек €, конверсія сайту %. */
  defaults: { budget: number; aov: number; cr: number };
  /** Діапазон ціни кліку в € [нижня, верхня] — з публічних бенчмарків (див. sources). */
  cpcRange: [number, number];
  /** Діапазон ціни 1 000 показів у € — для охоплення. */
  cpmRange: [number, number];
  /** Етапи прогнозу: [підпис, множник ефективності відносно місяця 1] — за кривою нашого кейсу. */
  growth: [string, number][];
  resultsTitle: string;
  results: { impressions: string; clicks: string; orders: string; perEuro: string };
  stagesTitle: string;
  /** Підпис під етапами (одиниця виміру). */
  stagesUnit: string;
  /** Текст окупності; {stage} — підпис етапу. */
  paybackFrom: string;
  /** Коли за прогнозом не окупається навіть на останньому етапі. */
  paybackNo: string;
  /** Чесна примітка: це оцінка, а не прогноз. */
  note: string;
  cta: string;
  sourcesLabel?: string;
  /** Джерела орієнтирів: [текст, посилання]; без посилання — наш кейс чи пояснення. */
  sources?: [string, string?][];
};

export type ServicePageExtraSection = {
  /** Якор секції — на неї можна посилатися зсередини сторінки. */
  id?: string;
  /** Коротка мітка над заголовком. */
  eyebrow?: string;
  /** Заголовок секції (H2). */
  title: string;
  /** Перший абзац після заголовка — відповідає на питання прямо. */
  intro?: string;
  /** Підзаголовок (H3) над картками — коли в пунктів своя тема. */
  itemsTitle?: string;
  /** Пункти секції: [назва, опис]. Порожній опис — пункт-рядок без пояснення. */
  items?: [string, string][];
  /** Як показувати пункти: картками чи списком. */
  variant?: 'cards' | 'list';
  /**
   * Маркер пунктів списку: галочка (що робимо), пронумеровані рядки
   * з терміном (пояснення понять) чи хрестик (типові проблеми).
   */
  marker?: 'check' | 'numbered' | 'problem' | 'dot' | 'tiles';
  /** Тон секції; без поля — чергуються світлий і сірий. */
  tone?: 'light' | 'grey' | 'dark';
  /** Заголовок акцентного блоку (H3), якщо в нього своя тема. */
  outroTitle?: string;
  /** Акцентний блок після пунктів (напр. про клієнтський дашборд). */
  outro?: string;
  /** Нумеровані кроки в акцентному блоці (напр. порядок діагностики). */
  outroSteps?: string[];
  /**
   * Завершальне речення секції — після пунктів, перед кнопкою.
   * Підтримує посилання у форматі `[текст](/адреса)`; адреса — без мовного префікса.
   */
  note?: string;
  /** Кнопка в секції — відкриває форму заявки. */
  cta?: string;
  /**
   * Додаткові кнопки секції. З `href` — посилання на іншу сторінку;
   * без нього — попап заявки, де `service` підставляється назвою послуги.
   */
  actions?: { label: string; href?: string; service?: string }[];
  /** Де стояти секції на сторінці. */
  placement?: 'after-tldr' | 'after-included';
  /**
   * Приклади, як виглядає реклама: макети розмови з оголошенням під відповіддю
   * (HTML, без картинок — текст перекладається разом зі сторінкою). Бренди вигадані.
   */
  adExamples?: ServicePageAdExample[];
};

/** Один макет оголошення під відповіддю AI-асистента. */
export type ServicePageAdExample = {
  /** Підпис над макетом: назва формату. */
  format: string;
  /** Пояснення формату під макетом. */
  caption: string;
  /** Питання людини в чаті. */
  prompt: string;
  /** Початок відповіді асистента (1–2 речення). */
  answer: string;
  /** Позначка реклами («Реклама», «Sponzorované», «Sponsored»). */
  adLabel: string;
  brand: string;
  domain: string;
  headline: string;
  text: string;
  cta: string;
  /** compact — квадратне фото поруч; carousel — 4 фото; product — товарні картки з ціною. */
  kind: 'compact' | 'carousel' | 'product';
  /** Для product: [назва, ціна]. */
  products?: [string, string][];
  /** Кольори «фото» (градієнт) — замість справжніх зображень. */
  colors: [string, string];
};

export type ServicePage = {
  /** Адреса: /services/<slug>, однакова в усіх мовах. */
  slug: string;
  /** Категорія послуг і її ключ — для крихт і посилання на /services#key. */
  category: string;
  categoryKey: string;
  /** Коротка назва — у крихтах, картках і Schema.org. */
  short: string;
  metaTitle: string;
  metaDescription: string;
  /** Окремі OG-заголовок і опис для соцмереж; без полів — metaTitle і metaDescription. */
  ogTitle?: string;
  ogDescription?: string;
  h1: string;
  lead: string;
  /** Другий абзац героя — коротке доповнення до основного тексту. */
  leadExtra?: string;
  /**
   * Власні підписи кнопок героя. Основна відкриває попап заявки,
   * другорядна прокручує до форми внизу. Без поля — загальні підписи шаблону.
   */
  /** false — без коротких міток над заголовками секцій («Для кого», «Ведення»…). */
  sectionLabels?: false;
  /** true — етапи на помаранчевому фоні, щоб блок «як почати» було видно. */
  stepsAccent?: true;
  /** Кнопка під етапами — відкриває попап заявки. */
  stepsCta?: string;
  /** Де стоїть лід-форма: після вартості чи в кінці сторінки (за замовчуванням). */
  leadPosition?: 'after-price' | 'after-faq' | 'end';
  /** Тема лід-форми сторінки: світла (за замовчуванням) чи темна — щоб не зливалася з сусідніми блоками. */
  leadTheme?: 'dark' | 'light';
  /** Де стоїть блок експерта: перед FAQ (за замовчуванням) чи після нього. */
  expertPosition?: 'before-faq' | 'after-faq';
  heroCta?: { primary: string; secondary: string };
  /** Факти в темній картці героя: [підпис, значення]. */
  facts: [string, string][];
  /** Країни, на які орієнтована ця мовна версія — для Schema.org areaServed. */
  areaServed: string[];
  /** Дата останнього оновлення тексту — показуємо в блоці «Коротко». */
  updated: string;
  /** TL;DR: головне для читача і для AI-пошуку. */
  tldr?: string[];
  forTitle: string;
  forWhom: [string, string][];
  /** Чесне уточнення під картками «Для кого». */
  forWhomNote?: string;
  includedTitle: string;
  /** Вступ до блоку «Що входить» — перший абзац після H2. */
  includedIntro?: string;
  included: [string, string][];
  stepsTitle: string;
  /** Етапи: [строк, назва, опис]. */
  steps: [string, string, string][];
  compareTitle?: string;
  /** Порівняння: [критерій, самостійно, з агенцією]. */
  compare?: [string, string, string][];
  compareColumns?: [string, string];
  /** Калькулятор-оцінка після блоку вартості. */
  calculator?: ServicePageCalculator;
  priceTitle: string;
  priceText: string;
  /** Підпис кнопки в блоці вартості; без поля — загальний зі словника. */
  priceCta?: string;
  priceFactorsTitle: string;
  priceFactors: string[];
  expert?: { name: string; role: string; bio: string; image: string };
  faqTitle: string;
  faq: [string, string][];
  relatedTitle: string;
  /** Пов'язані послуги: [категорія, назва, опис, адреса]. */
  related: [string, string, string, string][];
  /** Додаткові секції сторінки — блоки поза базовою схемою. */
  extraSections?: ServicePageExtraSection[];
  /** Тонкі налаштування розмітки Schema.org для цієї сторінки. */
  schema?: {
    /** Назва послуги в Service — за замовчуванням коротка назва сторінки. */
    name?: string;
    /** Тип послуги в Service. */
    serviceType?: string;
    /** false — сторінка без ціни: без Offer і hasOfferCatalog. */
    offers?: boolean;
  };
  leadTitle: string;
  leadText: string;
  /** Підпис кнопки відправки лід-форми; без поля — загальний. */
  leadSubmit?: string;
  /**
   * Власні варіанти «Що вас цікавить» у лід-формі сторінки — замість категорій.
   * «Не знаю, з чого почати» додається автоматично в кінець.
   */
  leadTopics?: string[];
  /** Плейсхолдер коментаря в лід-формі сторінки. */
  leadCommentPlaceholder?: string;
};
