/**
 * Текст заявки в Telegram: джерело, форма, послуга, попередження.
 * Запуск: cd functions && npm run build && node test/lead-message.test.mjs
 */
import assert from 'node:assert/strict';
import { parseLead } from '../lib/leadGuard.js';
import { describeSource, formatLeadMessage } from '../lib/leadSource.js';

const touch = (params = {}, referrer = '', landing = '/') => ({ params, referrer, landing, at: '2026-12-08T09:00:00.000Z' });
const cases = [
  [touch({ gclid: 'x', utm_campaign: 'pinterest_sk' }), /^Google Ads \(клік по рекламі\) · кампанія «pinterest_sk»/],
  [touch({ utm_source: 'facebook', utm_medium: 'paid', utm_campaign: 'etsy', fbclid: 'y' }), /^Facebook, реклама/],
  [touch({ fbclid: 'y' }), /^Facebook \/ Instagram/],
  [touch({ utm_source: 'chatgpt.com' }), /^ChatGPT$/],
  [touch({}, 'www.google.sk'), /^Google, звичайний пошук/],
  [touch({}, 'chatgpt.com'), /^ChatGPT$/],
  [touch({}, 'gemini.google.com'), /^Gemini/],
  [touch({}, 'example.org/blog'), /^сайт example\.org\/blog$/],
  [touch(), /^прямий захід/],
];
for (const [t, re] of cases) assert.match(describeSource(t), re, JSON.stringify(t));

// Заявка нового формату
const parsed = parseLead({
  name: 'Олена <b>',
  phone: '+421 900 123 456',
  topic: 'Реклама — Pinterest Ads',
  comment: 'Магазин прикрас',
  form: 'Вікно заявки на послугу',
  trigger: { text: 'Обговорити проєкт', section: "Pinterest Ads для e-shopov" },
  page: '/sk/sluzby/pinterest-ads',
  source: { visit: touch({ gclid: 'abc', utm_campaign: 'pinterest_sk', evil: 'x' }, '', '/sk/sluzby/pinterest-ads'), first: touch({}, 'www.google.sk', '/sk/blog/etsy') },
  elapsedMs: 40000,
});
assert.equal(parsed.kind, 'ok');
assert.equal(parsed.lead.meta.visit.params.evil, undefined);
const text = formatLeadMessage(parsed.lead);
assert.match(text, /Імʼя: Олена &lt;b&gt;/);
assert.match(text, /Послуга: Реклама — Pinterest Ads/);
assert.match(text, /Кнопка: «Обговорити проєкт» \(блок Pinterest Ads для e-shopov\)/);
assert.match(text, /Сторінка: koshmanecom\.com\/sk\/sluzby\/pinterest-ads · словацька версія/);
assert.match(text, /Перший візит 08\.12\.2026: Google, звичайний пошук/);
assert.doesNotMatch(text, /⚠️/);
console.log(text, '\n');

// Старий формат (вкладка, відкрита до оновлення) і номер +7
const old = parseLead({ name: 'Юрій', phone: '+79109437893', siteOrNiche: 'пишіть у WhatsApp', page: '/' });
const oldText = formatLeadMessage(old.lead);
assert.match(oldText, /Задача: пишіть у WhatsApp/);
assert.match(oldText, /⚠️ Номер \+7/);
console.log(oldText);
console.log('\nOK');
