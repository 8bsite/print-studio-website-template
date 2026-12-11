'use client';

import { useEffect, useRef, useState, type FormEvent } from 'react';

const money = new Intl.NumberFormat('en-GB', { style: 'currency', currency: 'GBP' });
const whole = new Intl.NumberFormat('en-GB', { style: 'currency', currency: 'GBP', maximumFractionDigits: 0 });

const ADDRESS = 'mailto:hello@dotdrum.example';
const SUBJECT = 'Quote request from the website';

type Item = { value: string; label: string; checked?: boolean; data: Record<string, string> };

const FORMATS: Item[] = [
  { value: 'a6', label: 'A6 cards', data: { 'data-rate': '0.09', 'data-label': 'A6 cards' } },
  { value: 'a5', label: 'A5 zine', data: { 'data-rate': '0.15', 'data-label': 'A5 zine' } },
  { value: 'a4', label: 'A4 sheet', checked: true, data: { 'data-rate': '0.24', 'data-label': 'A4 sheet' } },
  { value: 'a3', label: 'A3 poster', data: { 'data-rate': '0.4', 'data-label': 'A3 poster' } }
];
const INKS: Item[] = [
  { value: 'one', label: 'One ink', data: { 'data-factor': '1', 'data-passes': '1', 'data-label': 'One ink' } },
  { value: 'both', label: 'Blue and pink', checked: true, data: { 'data-factor': '1.7', 'data-passes': '2', 'data-label': 'Blue and pink' } }
];
const SIDES: Item[] = [
  { value: 'single', label: 'Single-sided', checked: true, data: { 'data-factor': '1', 'data-label': 'Single-sided' } },
  { value: 'double', label: 'Double-sided', data: { 'data-factor': '1.85', 'data-label': 'Double-sided' } }
];
const PAPERS = [
  { value: 'recycled', factor: '1', label: 'Recycled, 90 g' },
  { value: 'uncoated', factor: '1.15', label: 'Uncoated, 120 g' },
  { value: 'card', factor: '1.6', label: 'Card, 300 g' }
];

const INITIAL = {
  format: 'A4 sheet', copies: '200', inks: 'Blue and pink', paper: 'Recycled, 90 g', sides: 'Single-sided',
  total: '£118', unit: '£0.59', days: '2', href: `${ADDRESS}?subject=Quote%20request%20from%20the%20website`
};

/** The price form and its live job ticket: every change reprices the ticket and rewrites the Send this ticket mail link. */
export default function QuoteBuilder() {
  const form = useRef<HTMLFormElement>(null);
  const [out, setOut] = useState(INITIAL);

  const update = () => {
    const el = form.current;
    if (!el) return;
    const format = el.querySelector<HTMLInputElement>('input[name="format"]:checked');
    const inks = el.querySelector<HTMLInputElement>('input[name="inks"]:checked');
    const sides = el.querySelector<HTMLInputElement>('input[name="sides"]:checked');
    const paper = el.querySelector<HTMLSelectElement>('select[name="paper"]')?.selectedOptions[0];
    const copiesInput = el.querySelector<HTMLInputElement>('input[name="copies"]');
    if (!format || !inks || !sides || !paper || !copiesInput) return;
    const min = Number(copiesInput.min), max = Number(copiesInput.max);
    const copies = Math.min(max, Math.max(min, Math.round(Number(copiesInput.value) || min)));
    const total = Number(el.dataset.setup) * Number(inks.dataset.passes)
      + copies * Number(format.dataset.rate) * Number(inks.dataset.factor) * Number(paper.dataset.factor) * Number(sides.dataset.factor);
    const next = {
      format: format.dataset.label ?? '',
      copies: copies.toLocaleString('en-GB'),
      inks: inks.dataset.label ?? '',
      paper: (paper.textContent ?? '').trim(),
      sides: sides.dataset.label ?? '',
      total: whole.format(Math.round(total)),
      unit: money.format(total / copies),
      days: (copies <= 500 ? el.dataset.daysSmall : copies <= 1500 ? el.dataset.daysMid : el.dataset.daysLarge) ?? '',
      href: ''
    };
    const lines = [
      `Format: ${next.format}`, `Copies: ${next.copies}`, `Inks: ${next.inks}`, `Paper: ${next.paper}`, `Sides: ${next.sides}`,
      `Total: ${next.total}`
    ];
    next.href = `${ADDRESS}?subject=${encodeURIComponent(SUBJECT)}&body=${encodeURIComponent(lines.join('\n'))}`;
    setOut(next);
  };

  // The HTML version prices the ticket once on load, which also adds the body to the mail link.
  useEffect(update, []);

  const choices = (name: string, items: Item[]) => items.map(item => (
    <Choice key={item.value} name={name} item={item} />
  ));

  return (
    <>
      <form ref={form} data-8b-placeholder="form" className="quote__form" data-setup="18" data-days-small="2" data-days-mid="3" data-days-large="5" aria-label="Job details" onInput={update} onChange={update} onSubmit={(event: FormEvent) => event.preventDefault()}>
        <fieldset className="quote__set">
          <legend className="m-text-4">Format</legend>
          {choices('format', FORMATS)}
        </fieldset>
        <div className="quote__field">
          <label className="m-text-4" htmlFor="quote-copies">Copies, 30 to 3,000</label>
          {" "}
          <input id="quote-copies" className="m-field" type="number" name="copies" min="30" max="3000" step="10" defaultValue="200" inputMode="numeric" />
        </div>
        <fieldset className="quote__set">
          <legend className="m-text-4">Inks</legend>
          {choices('inks', INKS)}
        </fieldset>
        <div className="quote__field">
          <label className="m-text-4" htmlFor="quote-paper">Paper</label>
          {" "}
          <select id="quote-paper" className="m-field" name="paper" defaultValue="recycled">
            {" "}
            {PAPERS.map(paper => (
              <Option key={paper.value} paper={paper} />
            ))}
          </select>
        </div>
        <fieldset className="quote__set">
          <legend className="m-text-4">Sides</legend>
          {choices('sides', SIDES)}
        </fieldset>
      </form>
      <aside className="quote__ticket m-surface" data-8b-motion="screen" aria-labelledby="quote-ticket-title">
        <p id="quote-ticket-title" className="quote__ticket-title m-text-4">Job ticket</p>
        <dl className="quote__lines">
          <div>
            <dt>Format</dt>
            <dd data-out="format">{out.format}</dd>
          </div>
          <div>
            <dt>Copies</dt>
            <dd data-out="copies">{out.copies}</dd>
          </div>
          <div>
            <dt>Inks</dt>
            <dd data-out="inks">{out.inks}</dd>
          </div>
          <div>
            <dt>Paper</dt>
            <dd data-out="paper">{out.paper}</dd>
          </div>
          <div>
            <dt>Sides</dt>
            <dd data-out="sides">{out.sides}</dd>
          </div>
        </dl>
        <p className="quote__total" aria-live="polite">
          <span className="m-text-4" data-out-label="">Total</span>
          <strong className="quote__sum m-text-6" data-out="total">{out.total}</strong>
        </p>
        <p className="quote__unit"><span data-out="unit">{out.unit}</span> a copy, ready in <span data-out="days">{out.days}</span> working days</p>
        {" "}
        <a data-8b-placeholder="email" className="m-btn-2" data-quote-mail="" data-subject={SUBJECT} href={out.href}>
          <span className="m-btn-2__label">Send this ticket</span>
        </a>
        {" "}
        <p className="quote__note m-text-4">Setup of £18 per ink included</p>
      </aside>
    </>
  );
}

function Choice({ name, item }: { name: string; item: Item }) {
  return (
    <>
      {" "}
      <label className="quote__choice">
        <input type="radio" name={name} defaultValue={item.value} {...item.data} defaultChecked={item.checked} />
        <span>{item.label}</span>
      </label>
    </>
  );
}

function Option({ paper }: { paper: { value: string; factor: string; label: string } }) {
  return (
    <>
      <option value={paper.value} data-factor={paper.factor}>{paper.label}</option>
      {" "}
    </>
  );
}
