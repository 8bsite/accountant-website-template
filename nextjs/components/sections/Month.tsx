import type { CSSProperties } from 'react';

// Month-end cash balances; each bar's height (--v) is its share of the largest.
const BARS = [
  { month: 'October', value: 9840 },
  { month: 'November', value: 11320 },
  { month: 'December', value: 15760 },
  { month: 'January', value: 8210 },
  { month: 'February', value: 7350 },
  { month: 'March', value: 9120 },
  { month: 'April', value: 10480 },
  { month: 'May', value: 11950 },
  { month: 'June', value: 12600 },
  { month: 'July', value: 13870 },
  { month: 'August', value: 12940 },
  { month: 'September', value: 14205 }
];
const BAR_MAX = Math.max(...BARS.map(bar => bar.value), 1);

/** monthly-report: sample one-page report beside four numbered notes (demo: a bakery's September) (animation: scene:month-walk) */
export default function Month() {
  return (
    <section id="month" className="month" data-8b-section="monthly-report">
      <div className="mo-grid wrap grid">
        <div className="mo-intro">
          <span className="m-rule" aria-hidden="true" data-8b-motion="rule" style={{ '--rule-delay': "0s" } as CSSProperties} />
          {" "}
          <h2 className="m-text-3">Your month, on one page.</h2>
          <p className="m-text mo-lead">On the 10th of every month your accountant sends one page about the month before. No dashboard to learn and no jargon: what came in, what went out, what to put aside and what happens next.</p>
        </div>
        <ol className="mo-notes" data-8b-items=":scope > li">
          <li className="mo-note">
            <span className="mo-key" aria-hidden="true">1</span>
            <h3 className="m-text-4">Profit, not turnover</h3>
            <p className="m-text">What the business actually made after costs, set against the same month last year, with one line on why it moved.</p>
          </li>
          <li className="mo-note">
            <span className="mo-key" aria-hidden="true">2</span>
            <h3 className="m-text-4">Cash you can see coming</h3>
            <p className="m-text">Twelve months of bank balance as one row of bars, so a quiet February is a plan, not a surprise.</p>
          </li>
          <li className="mo-note">
            <span className="mo-key" aria-hidden="true">3</span>
            <h3 className="m-text-4">Tax already set aside</h3>
            <p className="m-text">The exact amount to move into a separate pot this month. January stops being the frightening one.</p>
          </li>
          <li className="mo-note">
            <span className="mo-key" aria-hidden="true">4</span>
            <h3 className="m-text-4">What happens next</h3>
            <p className="m-text">The coming deadlines, who files them and when. The answer is usually: we do, a week early.</p>
          </li>
        </ol>
        <article className="mo-sheet" aria-label="Sample monthly report">
          <header className="mo-sheet__head">
            <p className="m-text-5">Monthly report · September 2026</p>
            <p className="mo-client">Ferris &amp; Daughter Bakery Ltd</p>
            <p className="m-text-6">Prepared by Hana Okafor on 10 October</p>
          </header>
          <div className="mo-part" role="group" aria-label="1. Profit">
            <h3 className="m-text-5">1 · Profit</h3>
            <dl className="mo-rows">
              <div>
                <dt>Money in</dt>
                <dd>£38,420</dd>
              </div>
              <div>
                <dt>Money out</dt>
                <dd>£31,960</dd>
              </div>
              <div className="is-total">
                <dt>Profit</dt>
                <dd>£6,460</dd>
              </div>
            </dl>
            <p className="m-text-6">Up £1,180 on September 2025. Flour costs fell after the supplier change in June.</p>
          </div>
          <div className="mo-part" role="group" aria-label="2. Cash">
            <h3 className="m-text-5">2 · Cash in the bank</h3>
            <div className="mo-cash">
              <p className="mo-big">£14,205</p>
              <ol className="mo-bars" data-8b-items=":scope > .mo-bar" data-8b-fixed="12">
                {BARS.map(bar => (
                  <li className="mo-bar" key={bar.month} style={{ '--v': (bar.value / BAR_MAX).toFixed(3) } as CSSProperties}>
                    <span className="mo-bar__fill" aria-hidden="true" />
                    <data className="sr-only" value={bar.value}>{bar.month} £{bar.value.toLocaleString('en-GB')}</data>
                    <span className="mo-bar__label" aria-hidden="true">{bar.month.charAt(0)}</span>
                  </li>
                ))}
              </ol>
            </div>
          </div>
          <div className="mo-part" role="group" aria-label="3. Tax set aside">
            <h3 className="m-text-5">3 · Tax set aside</h3>
            <dl className="mo-rows">
              <div>
                <dt>Corporation Tax for September</dt>
                <dd>£1,230</dd>
              </div>
              <div>
                <dt>VAT collected</dt>
                <dd>£2,940</dd>
              </div>
            </dl>
            <p className="mo-pot">Move £4,170 to the tax pot by the 15th.</p>
          </div>
          <div className="mo-part" role="group" aria-label="4. Next">
            <h3 className="m-text-5">4 · Next</h3>
            <dl className="mo-rows">
              <div>
                <dt>VAT return, July to September</dt>
                <dd>we file 31 Oct</dd>
              </div>
              <div>
                <dt>Payroll for 6</dt>
                <dd>runs 25 Oct</dd>
              </div>
              <div>
                <dt>Quarterly chat with Hana</dt>
                <dd>14 Nov, 9:30</dd>
              </div>
            </dl>
          </div>
        </article>
      </div>
    </section>
  );
}
