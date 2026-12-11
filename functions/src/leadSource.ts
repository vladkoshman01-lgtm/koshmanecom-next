/**
 * Звідки заявка: розбір даних з форми і текст повідомлення в Telegram.
 *
 * Лише чиста логіка без мережі — щоб можна було перевірити тестом
 * (functions/test/lead-message.test.mjs).
 */

const TRACKED = [
  'utm_source',
  'utm_medium',
  'utm_campaign',
  'utm_term',
  'utm_content',
  'gclid',
  'gbraid',
  'wbraid',
  'fbclid',
  'msclkid',
  'ttclid',
] as const;

const MAX = 200;

export type Touch = { params: Record<string, string>; referrer: string; landing: string; at: string };

export type LeadMeta = {
  /** Послуга / тема, яку людина обрала. */
  topic: string;
  comment: string;
  /** Яка форма. */
  form: string;
  /** Кнопка, що відкрила форму, і блок сторінки. */
  trigger: { text: string; section: string } | null;
  visit: Touch | null;
  first: Touch | null;
};

function str(value: unknown, max = MAX): string {
  return typeof value === 'string' ? value.trim().slice(0, max) : '';
}

function obj(value: unknown): Record<string, unknown> | null {
  return value && typeof value === 'object' && !Array.isArray(value) ? (value as Record<string, unknown>) : null;
}

function parseTouch(raw: unknown): Touch | null {
  const t = obj(raw);
  if (!t) return null;
  const rawParams = obj(t.params) ?? {};
  const params: Record<string, string> = {};
  for (const key of TRACKED) {
    const value = str(rawParams[key]);
    if (value) params[key] = value;
  }
  const at = str(t.at, 40);
  return { params, referrer: str(t.referrer), landing: str(t.landing), at: Number.isNaN(Date.parse(at)) ? '' : at };
}

/** Нові поля форми. Старі вкладки їх не шлють — тоді все порожнє. */
export function parseMeta(body: Record<string, unknown>): LeadMeta {
  const trigger = obj(body.trigger);
  const source = obj(body.source);
  return {
    topic: str(body.topic, 300),
    comment: str(body.comment, 2000),
    form: str(body.form, 100),
    trigger: trigger ? { text: str(trigger.text, 80), section: str(trigger.section, 60) } : null,
    visit: parseTouch(source?.visit),
    first: parseTouch(source?.first),
  };
}

/** Відомі сайти й мітки → зрозуміла назва. */
const HOSTS: Array<[RegExp, string]> = [
  [/(^|\.)gemini\.google\./, 'Gemini (AI-чат Google)'],
  [/(^|\.)(chatgpt\.com|chat\.openai\.com|openai\.com)$|^chatgpt/, 'ChatGPT'],
  [/(^|\.)perplexity\.ai$|^perplexity/, 'Perplexity'],
  [/(^|\.)copilot\.microsoft\.com$/, 'Copilot'],
  [/(^|\.)claude\.ai$/, 'Claude'],
  [/(^|\.)google\.[a-z.]+$|^google$/, 'Google'],
  [/(^|\.)bing\.com$|^bing$/, 'Bing'],
  [/(^|\.)(facebook\.com|fb\.com|fb\.me)$|^(facebook|fb)$/, 'Facebook'],
  [/(^|\.)instagram\.com$|^(instagram|ig)$/, 'Instagram'],
  [/(^|\.)(t\.me|telegram\.org|telegram\.me)$|^(telegram|tg)$/, 'Telegram'],
  [/(^|\.)(linkedin\.com|lnkd\.in)$|^linkedin$/, 'LinkedIn'],
  [/(^|\.)(pinterest\.[a-z.]+|pin\.it)$|^pinterest$/, 'Pinterest'],
  [/(^|\.)(youtube\.com|youtu\.be)$|^youtube$/, 'YouTube'],
  [/(^|\.)tiktok\.com$|^tiktok$/, 'TikTok'],
  [/(^|\.)clutch\.co$|^clutch$/, 'Clutch'],
];

function siteName(hostOrSource: string): string | null {
  const value = hostOrSource.toLowerCase().split('/')[0].replace(/^www\./, '');
  for (const [re, name] of HOSTS) if (re.test(value)) return name;
  return null;
}

const PAID = /^(cpc|ppc|paid|paidsocial|paid_social|paid-social|ads?|display|cpm|retargeting)$/i;

/** Одним рядком: звідки прийшла людина в цьому візиті. */
export function describeSource(touch: Touch | null): string {
  if (!touch) return 'невідомо (стара вкладка або заблоковане сховище)';
  const p = touch.params;
  const extra: string[] = [];
  if (p.utm_campaign) extra.push(`кампанія «${p.utm_campaign}»`);
  if (p.utm_content) extra.push(`оголошення «${p.utm_content}»`);
  if (p.utm_term) extra.push(`ключ «${p.utm_term}»`);
  const tail = extra.length ? ` · ${extra.join(', ')}` : '';

  let main: string;
  if (p.gclid || p.gbraid || p.wbraid) main = 'Google Ads (клік по рекламі)';
  else if (p.msclkid) main = 'Microsoft Ads (клік по рекламі)';
  else if (p.ttclid) main = 'TikTok Ads (клік по рекламі)';
  else if (p.utm_source) {
    const name = siteName(p.utm_source) ?? p.utm_source;
    const medium = p.utm_medium ?? '';
    if (PAID.test(medium)) main = `${name}, реклама`;
    else if (p.fbclid && !medium) main = `${name} (посилання з Facebook/Instagram)`;
    else main = medium ? `${name} / ${medium}` : name;
  } else if (p.fbclid) main = 'Facebook / Instagram (посилання, реклама чи пост — без UTM не відрізнити)';
  else if (touch.referrer) {
    const name = siteName(touch.referrer);
    if (name === 'Google' || name === 'Bing') main = `${name}, звичайний пошук (не реклама)`;
    else main = name ?? `сайт ${touch.referrer}`;
  } else main = 'прямий захід (ввели адресу, закладка або посилання з месенджера)';

  return main + tail;
}

const LANGS: Record<string, string> = { en: 'англійська версія', sk: 'словацька версія' };

export function pageLanguage(path: string): string {
  const m = /^\/(en|sk)(\/|$)/.exec(path);
  return m ? LANGS[m[1]] : 'українська версія';
}

function escapeHtml(text: string) {
  return text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

function shortDate(iso: string): string {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return '';
  return d.toLocaleDateString('uk-UA', { day: '2-digit', month: '2-digit', year: 'numeric', timeZone: 'Europe/Bratislava' });
}

/** Попередження, які варто бачити до того, як відповідати. */
export function leadWarnings(contact: string): string[] {
  const out: string[] = [];
  const compact = contact.replace(/[\s\-()]/g, '');
  if (/^\+?7\d{10}$/.test(compact) || /^8(9\d{9})$/.test(compact)) {
    out.push('⚠️ Номер +7 (Росія або Казахстан) — схоже на спам, перевірте перед відповіддю');
  }
  return out;
}

export type MessageLead = {
  name: string;
  contact: string;
  /** Старий формат: тема й коментар разом. */
  siteOrNiche: string;
  page: string;
  meta: LeadMeta;
};

/** HTML-текст для Telegram (parse_mode: HTML). */
export function formatLeadMessage(lead: MessageLead): string {
  const e = escapeHtml;
  const { meta } = lead;
  const lines = ['<b>Нова заявка з сайту</b>', `Імʼя: ${e(lead.name)}`, `Контакт: ${e(lead.contact)}`];

  const isNew = Boolean(meta.form);
  if (isNew) {
    lines.push(`Послуга: ${meta.topic ? e(meta.topic) : 'не вибрана'}`);
    if (meta.comment) lines.push(`Коментар: ${e(meta.comment)}`);
  } else if (lead.siteOrNiche) {
    lines.push(`Задача: ${e(lead.siteOrNiche)}`);
  }

  lines.push('', '<b>Звідки</b>');
  if (meta.form) lines.push(`Форма: ${e(meta.form)}`);
  if (meta.trigger?.text) {
    const where = meta.trigger.section ? ` (блок ${e(meta.trigger.section)})` : '';
    lines.push(`Кнопка: «${e(meta.trigger.text)}»${where}`);
  }
  if (lead.page) lines.push(`Сторінка: koshmanecom.com${e(lead.page)} · ${pageLanguage(lead.page)}`);
  if (isNew) {
    lines.push(`Джерело: ${e(describeSource(meta.visit))}`);
    if (meta.visit?.landing && meta.visit.landing !== lead.page) lines.push(`Зайшов на сайт через: ${e(meta.visit.landing)}`);
    if (meta.first) {
      const date = shortDate(meta.first.at);
      lines.push(`Перший візит${date ? ` ${date}` : ''}: ${e(describeSource(meta.first))}, сторінка ${e(meta.first.landing || '/')}`);
    }
  }

  const warnings = leadWarnings(lead.contact);
  if (warnings.length) lines.push('', ...warnings.map(e));
  return lines.join('\n');
}
