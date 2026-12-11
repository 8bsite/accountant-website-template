import type { CSSProperties } from 'react';

/** tax-year: pinned horizontal track of twelve months with colour-coded deadline chips (demo: UK tax year April to March) (animation: scene:year-filed) */
export default function Year() {
  return (
    <section id="year" className="year" data-8b-section="tax-year">
      <div className="yr-pin">
        <div className="yr-head wrap grid">
          <span className="m-rule" aria-hidden="true" />
          {" "}
          <h2 className="m-text-3">The tax year, handled before it's due.</h2>
          <p className="m-text yr-intro">April to March, every date a small business has to meet. They live in our diary, not yours: we file a week early and tell you on the one page.</p>
          <ul className="yr-key" aria-label="Kinds of deadline">
            <li><span className="yr-swatch" style={{ '--chip': "var(--color-3)" } as CSSProperties} aria-hidden="true" />Returns and accounts</li>
            <li><span className="yr-swatch" style={{ '--chip': "var(--color-4)" } as CSSProperties} aria-hidden="true" />VAT and quarterly updates</li>
            <li><span className="yr-swatch" style={{ '--chip': "var(--color-5)" } as CSSProperties} aria-hidden="true" />Payroll and pensions</li>
          </ul>
        </div>
        <div className="yr-view">
          <ol className="yr-track" data-8b-items=":scope > .yr-month">
            <li className="yr-month">
              <h3 className="yr-name">April<span>2026</span></h3>
              <ul className="yr-chips" data-8b-items=":scope > li">
                <li className="yr-chip" style={{ '--chip': "var(--color-5)" } as CSSProperties}>
                  <span className="yr-chip__fill" aria-hidden="true" />
                  <span className="yr-date">6 April</span>
                  <span className="yr-what">New tax year: payroll codes and tax pots reset</span>
                </li>
                <li className="yr-chip" style={{ '--chip': "var(--color-5)" } as CSSProperties}>
                  <span className="yr-chip__fill" aria-hidden="true" />
                  <span className="yr-date">22 April</span>
                  <span className="yr-what">PAYE for March paid to HMRC</span>
                </li>
              </ul>
            </li>
            <li className="yr-month">
              <h3 className="yr-name">May<span>2026</span></h3>
              <ul className="yr-chips" data-8b-items=":scope > li">
                <li className="yr-chip" style={{ '--chip': "var(--color-4)" } as CSSProperties}>
                  <span className="yr-chip__fill" aria-hidden="true" />
                  <span className="yr-date">7 May</span>
                  <span className="yr-what">VAT return, January to March</span>
                </li>
                <li className="yr-chip" style={{ '--chip': "var(--color-5)" } as CSSProperties}>
                  <span className="yr-chip__fill" aria-hidden="true" />
                  <span className="yr-date">31 May</span>
                  <span className="yr-what">P60s to every employee</span>
                </li>
              </ul>
            </li>
            <li className="yr-month">
              <h3 className="yr-name">June<span>2026</span></h3>
              <ul className="yr-chips" data-8b-items=":scope > li">
                <li className="yr-chip" style={{ '--chip': "var(--color-5)" } as CSSProperties}>
                  <span className="yr-chip__fill" aria-hidden="true" />
                  <span className="yr-date">22 June</span>
                  <span className="yr-what">PAYE for May paid to HMRC</span>
                </li>
                <li className="yr-chip" style={{ '--chip': "var(--color-3)" } as CSSProperties}>
                  <span className="yr-chip__fill" aria-hidden="true" />
                  <span className="yr-date">30 June</span>
                  <span className="yr-what">Accounts at Companies House for September year ends</span>
                </li>
              </ul>
            </li>
            <li className="yr-month">
              <h3 className="yr-name">July<span>2026</span></h3>
              <ul className="yr-chips" data-8b-items=":scope > li">
                <li className="yr-chip" style={{ '--chip': "var(--color-5)" } as CSSProperties}>
                  <span className="yr-chip__fill" aria-hidden="true" />
                  <span className="yr-date">6 July</span>
                  <span className="yr-what">P11D forms for staff benefits</span>
                </li>
                <li className="yr-chip" style={{ '--chip': "var(--color-3)" } as CSSProperties}>
                  <span className="yr-chip__fill" aria-hidden="true" />
                  <span className="yr-date">31 July</span>
                  <span className="yr-what">Second payment on account</span>
                </li>
              </ul>
            </li>
            <li className="yr-month">
              <h3 className="yr-name">August<span>2026</span></h3>
              <ul className="yr-chips" data-8b-items=":scope > li">
                <li className="yr-chip" style={{ '--chip': "var(--color-4)" } as CSSProperties}>
                  <span className="yr-chip__fill" aria-hidden="true" />
                  <span className="yr-date">7 August</span>
                  <span className="yr-what">VAT return and the first quarterly update</span>
                </li>
                <li className="yr-chip" style={{ '--chip': "var(--color-5)" } as CSSProperties}>
                  <span className="yr-chip__fill" aria-hidden="true" />
                  <span className="yr-date">22 August</span>
                  <span className="yr-what">PAYE for July paid to HMRC</span>
                </li>
              </ul>
            </li>
            <li className="yr-month">
              <h3 className="yr-name">September<span>2026</span></h3>
              <ul className="yr-chips" data-8b-items=":scope > li">
                <li className="yr-chip" style={{ '--chip': "var(--color-5)" } as CSSProperties}>
                  <span className="yr-chip__fill" aria-hidden="true" />
                  <span className="yr-date">22 September</span>
                  <span className="yr-what">PAYE for August paid to HMRC</span>
                </li>
                <li className="yr-chip" style={{ '--chip': "var(--color-3)" } as CSSProperties}>
                  <span className="yr-chip__fill" aria-hidden="true" />
                  <span className="yr-date">30 September</span>
                  <span className="yr-what">Accounts at Companies House for December year ends</span>
                </li>
              </ul>
            </li>
            <li className="yr-month">
              <h3 className="yr-name">October<span>2026</span></h3>
              <ul className="yr-chips" data-8b-items=":scope > li">
                <li className="yr-chip" style={{ '--chip': "var(--color-3)" } as CSSProperties}>
                  <span className="yr-chip__fill" aria-hidden="true" />
                  <span className="yr-date">5 October</span>
                  <span className="yr-what">New sole traders registered for Self Assessment</span>
                </li>
                <li className="yr-chip" style={{ '--chip': "var(--color-3)" } as CSSProperties}>
                  <span className="yr-chip__fill" aria-hidden="true" />
                  <span className="yr-date">31 October</span>
                  <span className="yr-what">Paper tax returns, for the few who still post them</span>
                </li>
              </ul>
            </li>
            <li className="yr-month">
              <h3 className="yr-name">November<span>2026</span></h3>
              <ul className="yr-chips" data-8b-items=":scope > li">
                <li className="yr-chip" style={{ '--chip': "var(--color-4)" } as CSSProperties}>
                  <span className="yr-chip__fill" aria-hidden="true" />
                  <span className="yr-date">7 November</span>
                  <span className="yr-what">VAT return and the second quarterly update</span>
                </li>
                <li className="yr-chip" style={{ '--chip': "var(--color-5)" } as CSSProperties}>
                  <span className="yr-chip__fill" aria-hidden="true" />
                  <span className="yr-date">22 November</span>
                  <span className="yr-what">PAYE for October paid to HMRC</span>
                </li>
              </ul>
            </li>
            <li className="yr-month">
              <h3 className="yr-name">December<span>2026</span></h3>
              <ul className="yr-chips" data-8b-items=":scope > li">
                <li className="yr-chip" style={{ '--chip': "var(--color-5)" } as CSSProperties}>
                  <span className="yr-chip__fill" aria-hidden="true" />
                  <span className="yr-date">22 December</span>
                  <span className="yr-what">PAYE paid early, before the break</span>
                </li>
                <li className="yr-chip" style={{ '--chip': "var(--color-3)" } as CSSProperties}>
                  <span className="yr-chip__fill" aria-hidden="true" />
                  <span className="yr-date">30 December</span>
                  <span className="yr-what">Returns that collect small debts through your tax code</span>
                </li>
              </ul>
            </li>
            <li className="yr-month">
              <h3 className="yr-name">January<span>2027</span></h3>
              <ul className="yr-chips" data-8b-items=":scope > li">
                <li className="yr-chip" style={{ '--chip': "var(--color-3)" } as CSSProperties}>
                  <span className="yr-chip__fill" aria-hidden="true" />
                  <span className="yr-date">31 January</span>
                  <span className="yr-what">Self Assessment return and the tax it shows</span>
                </li>
                <li className="yr-chip" style={{ '--chip': "var(--color-3)" } as CSSProperties}>
                  <span className="yr-chip__fill" aria-hidden="true" />
                  <span className="yr-date">31 January</span>
                  <span className="yr-what">First payment on account for next year</span>
                </li>
              </ul>
            </li>
            <li className="yr-month">
              <h3 className="yr-name">February<span>2027</span></h3>
              <ul className="yr-chips" data-8b-items=":scope > li">
                <li className="yr-chip" style={{ '--chip': "var(--color-4)" } as CSSProperties}>
                  <span className="yr-chip__fill" aria-hidden="true" />
                  <span className="yr-date">7 February</span>
                  <span className="yr-what">VAT return and the third quarterly update</span>
                </li>
                <li className="yr-chip" style={{ '--chip': "var(--color-5)" } as CSSProperties}>
                  <span className="yr-chip__fill" aria-hidden="true" />
                  <span className="yr-date">22 February</span>
                  <span className="yr-what">PAYE for January paid to HMRC</span>
                </li>
              </ul>
            </li>
            <li className="yr-month">
              <h3 className="yr-name">March<span>2027</span></h3>
              <ul className="yr-chips" data-8b-items=":scope > li">
                <li className="yr-chip" style={{ '--chip': "var(--color-5)" } as CSSProperties}>
                  <span className="yr-chip__fill" aria-hidden="true" />
                  <span className="yr-date">22 March</span>
                  <span className="yr-what">PAYE for February paid to HMRC</span>
                </li>
                <li className="yr-chip" style={{ '--chip': "var(--color-3)" } as CSSProperties}>
                  <span className="yr-chip__fill" aria-hidden="true" />
                  <span className="yr-date">31 March</span>
                  <span className="yr-what">Last call for pension top-ups and allowances</span>
                </li>
              </ul>
            </li>
          </ol>
        </div>
      </div>
    </section>
  );
}
