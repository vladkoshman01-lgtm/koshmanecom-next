'use client';

import React, { useState } from 'react';
import AnimatedButton from '@/components/ui/AnimatedButton';
import Link from '@/components/ui/LocaleLink';
import type { ServicePageCalculator } from '@/data/servicePages/types';

/**
 * Простий калькулятор-оцінка для сторінки послуги (зараз — Pinterest Ads).
 *
 * Три поля: бюджет, середній чек, конверсія сайту. Результат — діапазон, а не одне
 * число: ціна кліку береться з `cpcRange` (публічні бенчмарки, джерела під калькулятором).
 * Формули прості й прозорі: кліки = бюджет / CPC, замовлення = кліки × конверсія,
 * виручка = замовлення × чек. Жодних обіцянок — лише орієнтир перед консультацією.
 *
 * Розмітка має data-атрибути, щоб статичне прев'ю могло порахувати те саме без React.
 */
export default function ServiceCalculator({
  calc,
  locale,
  onCta,
}: {
  calc: ServicePageCalculator;
  locale: string;
  onCta: () => void;
}) {
  const [budget, setBudget] = useState(calc.defaults.budget);
  const [aov, setAov] = useState(calc.defaults.aov);
  const [cr, setCr] = useState(calc.defaults.cr);

  const [cpcLow, cpcHigh] = calc.cpcRange;
  const b = Math.max(0, budget || 0);
  const a = Math.max(0, aov || 0);
  const c = Math.max(0, cr || 0) / 100;

  // Дорожчий клік → менше кліків (нижня межа), дешевший → більше (верхня).
  const clicks: [number, number] = [b / cpcHigh, b / cpcLow];
  const orders: [number, number] = [clicks[0] * c, clicks[1] * c];
  const revenue: [number, number] = [orders[0] * a, orders[1] * a];
  const perEuro: [number, number] = b ? [revenue[0] / b, revenue[1] / b] : [0, 0];

  const int = new Intl.NumberFormat(locale, { maximumFractionDigits: 0 });
  const dec = new Intl.NumberFormat(locale, { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  const range = ([lo, hi]: [number, number], f: Intl.NumberFormat, prefix = '') =>
    `${prefix}${f.format(lo)} – ${prefix}${f.format(hi)}`;

  const input =
    'mt-2 w-full border border-[#D6D6D6] bg-white px-4 py-3 text-lg font-semibold text-[#222222] outline-none transition-colors focus:border-brand-orange';

  const fields: { key: string; label: string; hint?: string; value: number; set: (v: number) => void; step: number; suffix: string }[] = [
    { key: 'budget', label: calc.budgetLabel, value: budget, set: setBudget, step: 50, suffix: '€' },
    { key: 'aov', label: calc.aovLabel, value: aov, set: setAov, step: 5, suffix: '€' },
    { key: 'cr', label: calc.crLabel, hint: calc.crHint, value: cr, set: setCr, step: 0.1, suffix: '%' },
  ];

  const results: { key: string; label: string; value: string }[] = [
    { key: 'clicks', label: calc.results.clicks, value: range(clicks, int) },
    { key: 'orders', label: calc.results.orders, value: range(orders, int) },
    { key: 'revenue', label: calc.results.revenue, value: range(revenue, int, '€') },
    { key: 'perEuro', label: calc.results.perEuro, value: range(perEuro, dec, '€') },
  ];

  return (
    <section id="calculator" className="scroll-mt-16 bg-white md:scroll-mt-[5.125rem]">
      <div
        className="shell py-14 md:py-24"
        data-calc=""
        data-cpc-low={cpcLow}
        data-cpc-high={cpcHigh}
        data-locale={locale}
      >
        <h2 className="fs-44 mob-26 m-0 font-bold text-[#222222]">{calc.title}</h2>
        <p className="m-0 mt-5 max-w-[46rem] text-base leading-[1.65] text-[#222222] md:text-lg">{calc.intro}</p>

        <div className="mt-10 grid gap-6 md:mt-12 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] md:gap-10">
          {/* Поля */}
          <div className="flex flex-col gap-6 bg-[#F4F4F4] p-6 md:p-9">
            {fields.map((f) => (
              <label key={f.key} className="block">
                <span className="text-[0.9375rem] font-semibold text-[#222222]">{f.label}</span>
                <span className="relative block">
                  <input
                    type="number"
                    inputMode="decimal"
                    min={0}
                    step={f.step}
                    name={f.key}
                    value={Number.isFinite(f.value) ? f.value : ''}
                    onChange={(e) => f.set(parseFloat(e.target.value))}
                    className={`${input} pr-12`}
                  />
                  <span className="pointer-events-none absolute right-4 top-1/2 mt-1 -translate-y-1/2 text-base font-semibold text-[#888888]">
                    {f.suffix}
                  </span>
                </span>
                {f.hint ? <span className="mt-2 block text-[0.8125rem] leading-[1.5] text-[#777777]">{f.hint}</span> : null}
              </label>
            ))}
          </div>

          {/* Результат */}
          <div className="flex flex-col bg-[#141414] p-6 text-white md:p-9">
            <div className="text-[0.8125rem] font-bold uppercase tracking-[0.12em] text-brand-orange md:text-sm">
              {calc.resultsTitle}
            </div>
            <div className="mt-4 grid gap-px bg-white/10 sm:grid-cols-2">
              {results.map((r) => (
                <div key={r.key} className="bg-[#141414] py-5 sm:pr-6 sm:even:pl-6">
                  <div className="text-[0.875rem] text-white/65">{r.label}</div>
                  <div className="mt-1.5 text-[1.5rem] font-bold leading-tight md:text-[1.75rem]" data-out={r.key}>
                    {r.value}
                  </div>
                </div>
              ))}
            </div>
            <p className="m-0 mt-5 text-[0.875rem] leading-[1.55] text-white/70">{calc.note}</p>
            <div className="mt-7 flex">
              <AnimatedButton variant="primary" onClick={onCta}>
                {calc.cta}
              </AnimatedButton>
            </div>
          </div>
        </div>

        {/* Джерела орієнтирів */}
        <div className="mt-8 text-[0.8125rem] leading-[1.6] text-[#777777]">
          <span className="font-semibold text-[#555555]">{calc.sourcesLabel} </span>
          {calc.sources.map(([text, href], i) => (
            <React.Fragment key={text}>
              {i ? '; ' : ''}
              {href && href.startsWith('/') ? (
                <Link href={href} className="underline underline-offset-2 hover:text-brand-orange">
                  {text}
                </Link>
              ) : href ? (
                <a href={href} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2 hover:text-brand-orange">
                  {text}
                </a>
              ) : (
                text
              )}
            </React.Fragment>
          ))}
          .
        </div>
      </div>
    </section>
  );
}
