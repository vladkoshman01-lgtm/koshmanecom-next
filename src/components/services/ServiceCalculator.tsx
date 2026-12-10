'use client';

import React, { useState } from 'react';
import AnimatedButton from '@/components/ui/AnimatedButton';
import Link from '@/components/ui/LocaleLink';
import type { ServicePageCalculator } from '@/data/servicePages/types';

/**
 * Простий калькулятор-оцінка для сторінки послуги (зараз — Pinterest Ads).
 *
 * Три поля: бюджет, середній чек, конверсія сайту. Головне — покази, переходи й
 * замовлення в перший місяць, далі прогноз по етапах за кривою нашого кейсу
 * (`growth`: множник ефективності відносно першого місяця). Ціна кліку й показу —
 * діапазоном із публічних бенчмарків (джерела під калькулятором).
 * Окупність показуємо словами («з місяця N» або порада підготувати сайт), а не голою цифрою.
 *
 * Розмітка має data-атрибути, щоб статичне прев'ю могло порахувати те саме без React.
 */

type Range = [number, number];

function calcEstimate(
  calc: Pick<ServicePageCalculator, 'cpcRange' | 'cpmRange' | 'growth'>,
  budget: number,
  aov: number,
  crPercent: number,
) {
  const b = Math.max(0, budget || 0);
  const a = Math.max(0, aov || 0);
  const c = Math.max(0, crPercent || 0) / 100;
  const [cpcLow, cpcHigh] = calc.cpcRange;
  const [cpmLow, cpmHigh] = calc.cpmRange;
  const impressions: Range = [(b / cpmHigh) * 1000, (b / cpmLow) * 1000];
  const clicks: Range = [b / cpcHigh, b / cpcLow];
  const stages = calc.growth.map(([, k]) => {
    const orders: Range = [clicks[0] * c * k, clicks[1] * c * k];
    const perEuro: Range = b ? [(orders[0] * a) / b, (orders[1] * a) / b] : [0, 0];
    return { orders, perEuro };
  });
  // Окупність — перший етап, де середина діапазону ≥ 1 € виручки на 1 € реклами.
  const payback = stages.findIndex((s) => (s.perEuro[0] + s.perEuro[1]) / 2 >= 1);
  return { impressions, clicks, stages, payback };
}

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
  const est = calcEstimate(calc, budget, aov, cr);

  const int = new Intl.NumberFormat(locale, { maximumFractionDigits: 0 });
  const dec = new Intl.NumberFormat(locale, { minimumFractionDigits: 1, maximumFractionDigits: 1 });
  // Покази — великі числа, тож коротко: «227 тис.», «227K»
  const compact = new Intl.NumberFormat(locale, { notation: 'compact', maximumFractionDigits: 0 });
  const rg = ([lo, hi]: Range, f: Intl.NumberFormat, prefix = '') =>
    `${prefix}${f.format(lo)} – ${prefix}${f.format(hi)}`;
  const last = est.stages.length - 1;
  const paybackText =
    est.payback >= 0 ? calc.paybackFrom.replace('{stage}', calc.growth[est.payback][0].toLowerCase()) : calc.paybackNo;

  const input =
    'mt-2 w-full border border-[#D6D6D6] bg-white px-4 py-3 text-lg font-semibold text-[#222222] outline-none transition-colors focus:border-brand-orange';

  const fields: { key: string; label: string; hint?: string; value: number; set: (v: number) => void; step: number; suffix: string }[] = [
    { key: 'budget', label: calc.budgetLabel, value: budget, set: setBudget, step: 100, suffix: '€' },
    { key: 'aov', label: calc.aovLabel, value: aov, set: setAov, step: 10, suffix: '€' },
    { key: 'cr', label: calc.crLabel, hint: calc.crHint, value: cr, set: setCr, step: 0.1, suffix: '%' },
  ];

  const main: { key: string; label: string; value: string }[] = [
    { key: 'impressions', label: calc.results.impressions, value: rg(est.impressions, compact) },
    { key: 'clicks', label: calc.results.clicks, value: rg(est.clicks, int) },
    { key: 'orders', label: calc.results.orders, value: rg(est.stages[0].orders, int) },
  ];

  return (
    <section id="calculator" className="scroll-mt-16 bg-white md:scroll-mt-[5.125rem]">
      <div
        className="shell py-14 md:py-24"
        data-calc=""
        data-cpc={calc.cpcRange.join(',')}
        data-cpm={calc.cpmRange.join(',')}
        data-growth={calc.growth.map(([, k]) => k).join(',')}
        data-stages={JSON.stringify(calc.growth.map(([l]) => l))}
        data-payback-from={calc.paybackFrom}
        data-payback-no={calc.paybackNo}
        data-locale={locale}
      >
        <h2 className="fs-44 mob-26 m-0 font-bold text-[#222222]">{calc.title}</h2>
        <p className="m-0 mt-5 max-w-[46rem] text-base leading-[1.65] text-[#222222] md:text-lg">{calc.intro}</p>

        <div className="mt-10 grid gap-6 md:mt-12 md:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] md:gap-10">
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
            <div className="mt-4 grid gap-6 sm:grid-cols-3">
              {main.map((r) => (
                <div key={r.key}>
                  <div className="text-[0.875rem] text-white/65">{r.label}</div>
                  <div className="mt-1.5 text-[1.5rem] font-bold leading-tight md:text-[1.75rem]" data-out={r.key}>
                    {r.value}
                  </div>
                </div>
              ))}
            </div>

            {/* Прогноз по етапах: замовлення на місяць */}
            <div className="mt-8 border-t border-white/15 pt-6">
              <div className="text-[0.9375rem] font-semibold">{calc.stagesTitle}</div>
              <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
                {est.stages.map((s, i) => (
                  <div
                    key={calc.growth[i][0]}
                    className={`p-4 ${i === last ? 'bg-brand-orange text-white' : 'bg-white/[0.06]'}`}
                  >
                    <div className={`text-[0.8125rem] ${i === last ? 'text-white/85' : 'text-white/60'}`}>{calc.growth[i][0]}</div>
                    <div className="mt-1 text-[1.25rem] font-bold leading-tight" data-out={`stage-${i}`}>
                      {rg(s.orders, int)}
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-3 text-[0.8125rem] text-white/60">{calc.stagesUnit}</div>
            </div>

            {/* Окупність словами + дрібно виручка на 1 € */}
            <div className="mt-6 text-[1.0625rem] font-semibold text-white" data-out="payback">
              {paybackText}
            </div>
            <div className="mt-1.5 text-[0.8125rem] text-white/60">
              {calc.results.perEuro}:{' '}
              <span data-out="perEuro">
                {rg(est.stages[0].perEuro, dec, '€')} → {rg(est.stages[last].perEuro, dec, '€')}
              </span>
            </div>

            <p className="m-0 mt-5 text-[0.875rem] leading-[1.55] text-white/70">{calc.note}</p>
            <div className="mt-7 flex">
              <AnimatedButton variant="primary" onClick={onCta}>
                {calc.cta}
              </AnimatedButton>
            </div>
          </div>
        </div>

        {/* Джерела орієнтирів — лише якщо сторінка хоче їх показати */}
        {calc.sources?.length ? (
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
        ) : null}
      </div>
    </section>
  );
}
