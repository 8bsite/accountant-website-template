import type { CSSProperties } from 'react';

// A block's height (--h) is its price as a share of the dearest plan, never below 0.08.
const PRICE_MAX = Math.max(45, 125, 210, 1);
const height = (price: number) => Math.max(price / PRICE_MAX, 0.08).toFixed(3);

/** fees: three fixed monthly plans as colour blocks whose heights follow their prices (animation: scene:fees-rise) */
export default function Fees() {
  return (
    <section id="fees" className="fees" data-8b-section="fees">
      <div className="wrap">
        <div className="fe-head grid">
          <span className="m-rule" aria-hidden="true" data-8b-motion="rule" style={{ '--rule-delay': "0s" } as CSSProperties} />
          {" "}
          <h2 className="m-text-3">Fixed monthly fees. The height of each block is its price.</h2>
          <p className="m-text">No hourly billing and no year-end invoice. Prices exclude VAT; payroll is £6 per employee a month on any plan.</p>
        </div>
        <div className="fe-plans" data-8b-items=":scope > .fe-plan">
          <article className="fe-plan" style={{ '--plan-color': "var(--color-5)", '--h': height(45) } as CSSProperties}>
            <div className="fe-stage">
              <span className="fe-fill" aria-hidden="true" />
              <div className="fe-top">
                <h3 className="m-text-4">Sole trader</h3>
                <p className="fe-price">
                  <data value="45">£45</data>
                  <small>a month</small>
                </p>
              </div>
            </div>
            <ul className="fe-list m-text" data-8b-items=":scope > li">
              <li>Bookkeeping from your bank feed</li>
              <li>Your Self Assessment return</li>
              <li>Making Tax Digital quarterly updates</li>
              <li>The one page every month</li>
            </ul>
            {" "}
            <a className="m-btn" href="#contact">
              <span className="m-btn__label">Start as a sole trader</span>
              <span className="m-btn__arrow" aria-hidden="true">→</span>
            </a>
          </article>
          <article className="fe-plan" style={{ '--plan-color': "var(--color-4)", '--h': height(125) } as CSSProperties}>
            <div className="fe-stage">
              <span className="fe-fill" aria-hidden="true" />
              <div className="fe-top">
                <h3 className="m-text-4">Limited company</h3>
                <p className="fe-price">
                  <data value="125">£125</data>
                  <small>a month</small>
                </p>
              </div>
            </div>
            <ul className="fe-list m-text" data-8b-items=":scope > li">
              <li>Bookkeeping and VAT returns</li>
              <li>Year-end accounts and Corporation Tax</li>
              <li>Director's Self Assessment</li>
              <li>Confirmation statement at Companies House</li>
              <li>The one page and a quarterly chat</li>
            </ul>
            {" "}
            <a className="m-btn" href="#contact">
              <span className="m-btn__label">Start as a company</span>
              <span className="m-btn__arrow" aria-hidden="true">→</span>
            </a>
          </article>
          <article className="fe-plan" style={{ '--plan-color': "var(--color-3)", '--h': height(210) } as CSSProperties}>
            <div className="fe-stage">
              <span className="fe-fill" aria-hidden="true" />
              <div className="fe-top">
                <h3 className="m-text-4">Company with staff</h3>
                <p className="fe-price">
                  <data value="210">£210</data>
                  <small>a month</small>
                </p>
              </div>
            </div>
            <ul className="fe-list m-text" data-8b-items=":scope > li">
              <li>Everything in the company plan</li>
              <li>Payroll for up to ten, pensions included</li>
              <li>Management accounts each quarter</li>
              <li>Cash forecasts for the bank or a loan</li>
              <li>A monthly chat with your accountant</li>
            </ul>
            {" "}
            <a className="m-btn" href="#contact">
              <span className="m-btn__label">Start with your team</span>
              <span className="m-btn__arrow" aria-hidden="true">→</span>
            </a>
          </article>
        </div>
      </div>
    </section>
  );
}
