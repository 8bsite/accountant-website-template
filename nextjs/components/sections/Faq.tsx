import type { CSSProperties } from 'react';

/** questions: questions and answers on a sage ground (native <details>) */
export default function Faq() {
  return (
    <section id="faq" className="faq" data-8b-section="questions">
      <div className="fq wrap grid">
        <div className="fq-head">
          <span className="m-rule" aria-hidden="true" data-8b-motion="rule" style={{ '--rule-delay': "0s" } as CSSProperties} />
          {" "}
          <h2 className="m-text-3">Questions people ask before they switch.</h2>
          <p className="m-text">Anything else, ask on the free call. There is no such thing as a silly tax question, only expensive ones left unasked.</p>
        </div>
        <div className="fq-list" data-8b-items=":scope > details">
          <details className="fq-item">
            <summary>
              <span className="m-text-4">Do I need an accountant as a sole trader?</span>
              <span className="fq-icon m-icon" aria-hidden="true">
                <span>+</span>
              </span>
            </summary>
            <p className="m-text fq-a">Not by law. But from April 2026 sole traders earning over £50,000 send HMRC quarterly updates under Making Tax Digital, and most would rather not. We keep the records and send the updates for you.</p>
          </details>
          <details className="fq-item">
            <summary>
              <span className="m-text-4">What does the fixed fee include?</span>
              <span className="fq-icon m-icon" aria-hidden="true">
                <span>+</span>
              </span>
            </summary>
            <p className="m-text fq-a">Everything on your plan, including calls, emails and letters from HMRC. If you need something outside it, such as a mortgage reference or a company restructure, we quote first and you decide.</p>
          </details>
          <details className="fq-item">
            <summary>
              <span className="m-text-4">Which software do you use?</span>
              <span className="fq-icon m-icon" aria-hidden="true">
                <span>+</span>
              </span>
            </summary>
            <p className="m-text fq-a">Xero for most clients and FreeAgent for some sole traders. If you already use QuickBooks we work in it. You never have to learn any of them.</p>
          </details>
          <details className="fq-item">
            <summary>
              <span className="m-text-4">Can you sort out last year's late return?</span>
              <span className="fq-icon m-icon" aria-hidden="true">
                <span>+</span>
              </span>
            </summary>
            <p className="m-text fq-a">Yes. We file late returns, appeal penalties where there is a reasonable excuse and set up a payment plan with HMRC if you need one.</p>
          </details>
          <details className="fq-item">
            <summary>
              <span className="m-text-4">Can we meet in person?</span>
              <span className="fq-icon m-icon" aria-hidden="true">
                <span>+</span>
              </span>
            </summary>
            <p className="m-text fq-a">Our office is on Tally Wharf by the harbour and the kettle is usually on. Most monthly chats happen by phone or video, whichever you prefer.</p>
          </details>
          <details className="fq-item">
            <summary>
              <span className="m-text-4">How easy is it to leave?</span>
              <span className="fq-icon m-icon" aria-hidden="true">
                <span>+</span>
              </span>
            </summary>
            <p className="m-text fq-a">One month's notice and no exit fee. We hand everything to your next accountant the way we would want it handed to us.</p>
          </details>
        </div>
      </div>
    </section>
  );
}
