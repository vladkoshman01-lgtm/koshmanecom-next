/**
 * Звідки прийшла людина, яка залишила заявку.
 *
 * При першому заході на сайт запамʼятовуємо UTM-мітки, мітки кліку по рекламі
 * (gclid — Google Ads, fbclid — Facebook/Instagram тощо), сайт, з якого
 * перейшли (referrer), і сторінку входу. Коли людина надсилає форму, ці дані
 * йдуть разом із заявкою, і в Telegram видно джерело.
 *
 * Поточний візит — у sessionStorage (зникає, коли закрили вкладку).
 * Перший візит узагалі — у localStorage, і лише якщо людина погодилась на
 * аналітичні cookie (див. lib/consent).
 */

import { readConsent } from '@/lib/consent';

export const TRACKED_PARAMS = [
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

export type Touch = {
  /** Лише відомі мітки з TRACKED_PARAMS. */
  params: Record<string, string>;
  /** Сайт, з якого перейшли (тільки чужий домен). */
  referrer: string;
  /** Перша сторінка візиту. */
  landing: string;
  /** ISO-дата. */
  at: string;
};

export type Click = { text: string; section: string; at: number };

const VISIT_KEY = 'kc-visit-source';
const FIRST_KEY = 'kc-first-source';
/** Кнопку, натиснуту давніше, не вважаємо тією, що відкрила форму. */
const CLICK_TTL_MS = 10 * 60 * 1000;

let lastClick: Click | null = null;
let started = false;

function readJson<T>(storage: Storage, key: string): T | null {
  try {
    const raw = storage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : null;
  } catch {
    return null;
  }
}

function writeJson(storage: Storage, key: string, value: unknown) {
  try {
    storage.setItem(key, JSON.stringify(value));
  } catch {
    // приватний режим або заборонене сховище — просто без джерела
  }
}

function externalReferrer(): string {
  try {
    if (!document.referrer) return '';
    const ref = new URL(document.referrer);
    return ref.host === window.location.host ? '' : ref.host + (ref.pathname !== '/' ? ref.pathname : '');
  } catch {
    return '';
  }
}

function currentTouch(): Touch {
  const query = new URLSearchParams(window.location.search);
  const params: Record<string, string> = {};
  for (const key of TRACKED_PARAMS) {
    const value = query.get(key);
    if (value) params[key] = value.slice(0, 200);
  }
  return {
    params,
    referrer: externalReferrer().slice(0, 200),
    landing: window.location.pathname.slice(0, 200),
    at: new Date().toISOString(),
  };
}

/** Перший візит зберігаємо надовго лише за згоди на аналітику. */
function rememberFirst(touch: Touch) {
  if (readConsent() !== 'all') return;
  if (readJson<Touch>(localStorage, FIRST_KEY)) return;
  writeJson(localStorage, FIRST_KEY, touch);
}

/** Текст кнопки чи посилання, на яке натиснули, і блок сторінки, де воно стоїть. */
function onClick(event: MouseEvent) {
  const el = (event.target as Element | null)?.closest?.('button, a');
  if (!el) return;
  const text = (el.textContent || el.getAttribute('aria-label') || '')
    .replace(/[→←↗›»]/g, '')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, 80);
  lastClick = { text, section: blockName(el), at: Date.now() };
}

/** Назва блоку сторінки: шапка, футер або заголовок секції, де стоїть кнопка. */
function blockName(el: Element): string {
  if (el.closest('header')) return 'шапка сайту';
  if (el.closest('footer')) return 'футер';
  const section = el.closest('section');
  if (!section) return '';
  const heading = section.querySelector('h1, h2, h3')?.textContent?.replace(/\s+/g, ' ').trim();
  return (heading || section.id || '').slice(0, 60);
}

/** Викликається один раз при завантаженні сайту (SiteShell). */
export function startLeadSourceTracking() {
  if (started || typeof window === 'undefined') return;
  started = true;

  const touch = currentTouch();
  const hasMarks = Object.keys(touch.params).length > 0;
  const visit = readJson<Touch>(sessionStorage, VISIT_KEY);
  // Новий візит — або в тому самому візиті людина ще раз клікнула по рекламі
  if (!visit || hasMarks) writeJson(sessionStorage, VISIT_KEY, touch);
  rememberFirst(visit ?? touch);

  // capture — щоб записати кнопку раніше, ніж її обробник відкриє форму
  document.addEventListener('click', onClick, true);
}

/** Кнопка, натиснута щойно (для попапу — та, що його відкрила). */
export function takeLastClick(): Click | null {
  if (!lastClick || Date.now() - lastClick.at > CLICK_TTL_MS) return null;
  return lastClick;
}

/** Джерело для заявки: цей візит і перший візит (якщо є і він інший). */
export function readLeadSource(): { visit: Touch | null; first: Touch | null } {
  if (typeof window === 'undefined') return { visit: null, first: null };
  const visit = readJson<Touch>(sessionStorage, VISIT_KEY);
  // Згоду могли дати вже під час цього візиту
  if (visit) rememberFirst(visit);
  const first = readJson<Touch>(localStorage, FIRST_KEY);
  return { visit, first: first && first.at !== visit?.at ? first : null };
}
