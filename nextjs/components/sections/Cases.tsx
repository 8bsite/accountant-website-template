import type { CSSProperties } from 'react';

/** client-stories: three client quotes as split blocks: dark panel with portrait and name, colour panel with the quote */
export default function Cases() {
  return (
    <section id="cases" className="cases" data-8b-section="client-stories">
      <div className="cs-head wrap">
        <span className="m-rule" aria-hidden="true" data-8b-motion="rule" style={{ '--rule-delay': "0s" } as CSSProperties} />
        {" "}
        <h2 className="m-text-3">Three kinds of year, kept.</h2>
      </div>
      <div className="cs-list" data-8b-items=":scope > .cs-case">
        <article className="cs-case" style={{ '--case-color': "var(--color-5)" } as CSSProperties}>
          <div className="cs-portrait">
            <span className="cs-glyph" aria-hidden="true">“</span>
            {" "}
            <figure className="cs-photo m-photo" style={{ '--photo-tint': "var(--color-3)", '--tint-delay': "0s" } as CSSProperties} data-8b-motion="tint">
              <img className="m-photo__img" src="https://images.unsplash.com/photo-1771594836586-837aa05be563?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTB8fGhhaXJkcmVzc2VyJTIwc2Fsb24lMjBvd25lcnxlbnwxfDF8fHwxNzkxMzY1NzE4fDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=280&amp;q=60" alt="Mo Adeyemi in a plaid shirt in his barbershop" width="2048" height="3072" loading="lazy" />
            </figure>
            <p className="cs-who">
              <strong>Mo Adeyemi</strong>
              <span className="m-text-6">The Cutting Room, Easton. Barbershop, four chairs.</span>
            </p>
          </div>
          <div className="cs-quote">
            <blockquote className="cs-text m-text-4">
              <p>I used to find out what I owed in January. Now I know on the 10th of every month, and January is <mark className="m-mark" style={{ '--mark-color': "var(--color-1)", '--mark-delay': "0s" } as CSSProperties} data-8b-motion="mark">boring</mark>.</p>
            </blockquote>
            <p className="cs-fact m-text-6"><span className="m-rule" aria-hidden="true" data-8b-motion="rule" style={{ '--rule-delay': "0.08s" } as CSSProperties} />Client since 2021. Self Assessment, VAT and payroll for three.</p>
          </div>
        </article>
        <article className="cs-case" style={{ '--case-color': "var(--color-3)" } as CSSProperties}>
          <div className="cs-portrait">
            <span className="cs-glyph" aria-hidden="true">“</span>
            {" "}
            <figure className="cs-photo m-photo" style={{ '--photo-tint': "var(--color-4)", '--tint-delay': "0.08s" } as CSSProperties} data-8b-motion="tint">
              <img className="m-photo__img" src="https://images.unsplash.com/photo-1707814370421-bdfa00dcf791?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTB8fGJha2VyJTIwYmFrZXJ5JTIwb3duZXJ8ZW58MXwxfHx8MTc5MTM2NTUwMnww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=280&amp;q=60" alt="Tom Ferris smiling behind the counter of his bakery" width="2848" height="4288" loading="lazy" />
            </figure>
            <p className="cs-who">
              <strong>Tom Ferris</strong>
              <span className="m-text-6">Ferris &amp; Daughter, Bedminster. Bakery and two market stalls.</span>
            </p>
          </div>
          <div className="cs-quote">
            <blockquote className="cs-text m-text-4">
              <p>They found <mark className="m-mark" style={{ '--mark-color': "var(--color-1)", '--mark-delay': "0.08s" } as CSSProperties} data-8b-motion="mark">£4,200 of expenses</mark> my last accountant never claimed. The new oven has more or less paid for itself.</p>
            </blockquote>
            <p className="cs-fact m-text-6"><span className="m-rule" aria-hidden="true" data-8b-motion="rule" style={{ '--rule-delay': "0.16s" } as CSSProperties} />Client since 2023. Bookkeeping, Corporation Tax and payroll for six.</p>
          </div>
        </article>
        <article className="cs-case" style={{ '--case-color': "var(--color-4)" } as CSSProperties}>
          <div className="cs-portrait">
            <span className="cs-glyph" aria-hidden="true">“</span>
            {" "}
            <figure className="cs-photo m-photo" style={{ '--photo-tint': "var(--color-5)", '--tint-delay': "0.16s" } as CSSProperties} data-8b-motion="tint">
              <img className="m-photo__img" src="https://images.unsplash.com/photo-1753351052363-53ce102830eb?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MjB8fGNhZmUlMjBvd25lciUyMGNvdW50ZXJ8ZW58MXwwfHx8MTc5MTM2NTUyOHww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=620&amp;q=60" alt="Priya Nair smiling in her coffee shop" width="3800" height="2138" loading="lazy" />
            </figure>
            <p className="cs-who">
              <strong>Priya Nair</strong>
              <span className="m-text-6">Sol Coffee, Stokes Croft. Café with nine staff.</span>
            </p>
          </div>
          <div className="cs-quote">
            <blockquote className="cs-text m-text-4">
              <p>Payroll for nine people used to eat my Sunday. Now I approve it <mark className="m-mark" style={{ '--mark-color': "var(--color-1)", '--mark-delay': "0.16s" } as CSSProperties} data-8b-motion="mark">on my phone</mark> on the 23rd and get on with the week.</p>
            </blockquote>
            <p className="cs-fact m-text-6"><span className="m-rule" aria-hidden="true" data-8b-motion="rule" style={{ '--rule-delay': "0s" } as CSSProperties} />Client since 2024. Payroll, pensions and VAT.</p>
          </div>
        </article>
      </div>
    </section>
  );
}
