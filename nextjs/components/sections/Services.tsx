import type { CSSProperties } from 'react';

/** services: three full-width colour slabs, one per service, each with a big name, included list, button and a tinted photo (animation: scene:services-clarity) */
export default function Services() {
  return (
    <section id="services" className="services" data-8b-section="services">
      <div className="sv-head wrap grid">
        <span className="m-rule" aria-hidden="true" data-8b-motion="rule" style={{ '--rule-delay': "0s" } as CSSProperties} />
        {" "}
        <h2 className="m-text-3">Three jobs, done every month whether you remember or not.</h2>
        <p className="m-text">Take one, two or all three. They share the same books, so nothing is typed in twice.</p>
      </div>
      <div className="sv-slabs" data-8b-items=":scope > .sv-slab" data-8b-fixed="3">
        <article className="sv-slab" style={{ '--slab-color': "var(--color-3)", '--photo-tint': "var(--color-4)" } as CSSProperties}>
          <div className="sv-slab__in wrap grid">
            <span className="m-rule" aria-hidden="true" />
            {" "}
            <h3 className="m-text-2 sv-name">Bookkeeping</h3>
            <div className="sv-copy">
              <p className="m-text-4">Every receipt, every month.</p>
              <p className="m-text">Connect your bank and photograph receipts with your phone. We reconcile everything by the 8th, chase what is missing and keep the VAT right, so your one page is ready on the 10th.</p>
            </div>
            <div className="sv-photo m-photo">
              <img className="m-photo__img" src="https://images.unsplash.com/photo-1763958470434-bf7f5065cc3b?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NXx8cmVjZWlwdHMlMjBwYXBlciUyMHBpbGV8ZW58MXwwfHx8MTc5MTM2NTUyNnww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=770&amp;q=60" alt="A loose pile of shop receipts" width="6016" height="4016" loading="lazy" />
              <span className="sv-dots" aria-hidden="true" />
            </div>
            <div className="sv-list">
              <p className="m-text-5">Included</p>
              <ul className="m-text" data-8b-items=":scope > li">
                <li>Bank feeds and receipt capture</li>
                <li>Reconciliation by the 8th of each month</li>
                <li>VAT and Making Tax Digital records</li>
                <li>Chasing unpaid invoices, politely</li>
                <li>The one-page report on the 10th</li>
              </ul>
              {" "}
              <a className="m-btn" href="#fees">
                <span className="m-btn__label">See bookkeeping fees</span>
                <span className="m-btn__arrow" aria-hidden="true">→</span>
              </a>
            </div>
          </div>
        </article>
        <article className="sv-slab" style={{ '--slab-color': "var(--color-5)", '--photo-tint': "var(--color-3)" } as CSSProperties}>
          <div className="sv-slab__in wrap grid">
            <span className="m-rule" aria-hidden="true" />
            {" "}
            <h3 className="m-text-2 sv-name">Tax returns</h3>
            <div className="sv-copy">
              <p className="m-text-4">Filed weeks early, never in the last one.</p>
              <p className="m-text">Self Assessment, Corporation Tax, VAT and the new quarterly updates for sole traders. We prepare them from the books we already keep, you approve them on your phone and we file them.</p>
            </div>
            <div className="sv-photo m-photo">
              <img className="m-photo__img" src="https://images.unsplash.com/photo-1711344397160-b23d5deaa012?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NHx8Y2FsY3VsYXRvciUyMGRvY3VtZW50cyUyMGRlc2t8ZW58MXwwfHx8MTc5MTM2NTUyN3ww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=680&amp;q=60" alt="A desk calculator on a dark table" width="4016" height="3012" loading="lazy" />
              <span className="sv-dots" aria-hidden="true" />
            </div>
            <div className="sv-list">
              <p className="m-text-5">Included</p>
              <ul className="m-text" data-8b-items=":scope > li">
                <li>Self Assessment for you and your partner</li>
                <li>Year-end accounts and Corporation Tax</li>
                <li>VAT returns every quarter</li>
                <li>Making Tax Digital quarterly updates</li>
                <li>Letters from HMRC answered for you</li>
              </ul>
              {" "}
              <a className="m-btn" href="#fees">
                <span className="m-btn__label">See tax return fees</span>
                <span className="m-btn__arrow" aria-hidden="true">→</span>
              </a>
            </div>
          </div>
        </article>
        <article className="sv-slab" style={{ '--slab-color': "var(--color-4)", '--photo-tint': "var(--color-5)" } as CSSProperties}>
          <div className="sv-slab__in wrap grid">
            <span className="m-rule" aria-hidden="true" />
            {" "}
            <h3 className="m-text-2 sv-name">Payroll</h3>
            <div className="sv-copy">
              <p className="m-text-4">Everyone paid, nobody chased.</p>
              <p className="m-text">Payslips, pensions and HMRC submissions for teams of one to forty. You approve the run on the 23rd, your staff are paid on the 25th and the filings go the same afternoon.</p>
            </div>
            <div className="sv-photo m-photo">
              <img className="m-photo__img" src="https://images.unsplash.com/photo-1776142519748-2b897acaecd7?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8M3x8c21hbGwlMjB0ZWFtJTIwa2l0Y2hlbiUyMHN0YWZmfGVufDF8MHx8fDE3OTEzNjU1Mjh8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=770&amp;q=60" alt="Restaurant staff in aprons working together in a kitchen" width="5927" height="3951" loading="lazy" />
              <span className="sv-dots" aria-hidden="true" />
            </div>
            <div className="sv-list">
              <p className="m-text-5">Included</p>
              <ul className="m-text" data-8b-items=":scope > li">
                <li>Weekly or monthly pay runs</li>
                <li>Payslips sent to every phone</li>
                <li>Workplace pension enrolment</li>
                <li>Starters, leavers and P60s</li>
                <li>Real Time Information filings to HMRC</li>
              </ul>
              {" "}
              <a className="m-btn" href="#fees">
                <span className="m-btn__label">See payroll fees</span>
                <span className="m-btn__arrow" aria-hidden="true">→</span>
              </a>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}
