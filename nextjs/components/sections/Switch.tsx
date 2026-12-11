import type { CSSProperties } from 'react';

/** switching: how to switch: a large photo, a heading with a highlight and three numbered steps */
export default function Switch() {
  return (
    <section id="switch" className="switch" data-8b-section="switching">
      <div className="sw wrap grid">
        <figure className="sw-photo m-photo" data-8b-motion="tint" style={{ '--tint-delay': "0s" } as CSSProperties}>
          <img className="m-photo__img" src="https://images.unsplash.com/photo-1670261197418-40e922b570d2?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MXx8cmVjZWlwdHMlMjBwYXBlciUyMHBpbGV8ZW58MXwwfHx8MTc5MTM2NTUyNnww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=1270&amp;q=60" alt="A heap of loose papers and receipts" width="6062" height="3399" loading="lazy" />
        </figure>
        <div className="sw-copy">
          <span className="m-rule" aria-hidden="true" data-8b-motion="rule" style={{ '--rule-delay': "0s" } as CSSProperties} />
          {" "}
          <h2 className="m-text-3">Switching takes <mark className="m-mark" style={{ '--mark-color': "var(--color-3)", '--mark-delay': "0s" } as CSSProperties} data-8b-motion="mark">one phone call.</mark></h2>
          <p className="m-text">Most of our clients came from another accountant, or from a shoebox. Either is fine. This is the whole process.</p>
          <ol className="sw-steps" data-8b-items=":scope > li">
            <li>
              <span className="m-rule" aria-hidden="true" data-8b-motion="rule" style={{ '--rule-delay': "0.08s" } as CSSProperties} />
              <span className="sw-num">1</span>
              <div>
                <h3 className="m-text-4">Send us what you have</h3>
                <p className="m-text">A software login, a folder of statements or a photo of the shoebox. We sort it.</p>
              </div>
            </li>
            <li>
              <span className="m-rule" aria-hidden="true" data-8b-motion="rule" style={{ '--rule-delay': "0.16s" } as CSSProperties} />
              <span className="sw-num">2</span>
              <div>
                <h3 className="m-text-4">We call your old accountant</h3>
                <p className="m-text">Professional clearance, last year's figures and the HMRC authorisations are our job, not yours.</p>
              </div>
            </li>
            <li>
              <span className="m-rule" aria-hidden="true" data-8b-motion="rule" style={{ '--rule-delay': "0s" } as CSSProperties} />
              <span className="sw-num">3</span>
              <div>
                <h3 className="m-text-4">Your first page arrives</h3>
                <p className="m-text">Usually within two weeks, with anything that was missed before you came to us.</p>
              </div>
            </li>
          </ol>
          {" "}
          <a className="m-link" href="#contact">Start the switch</a>
        </div>
      </div>
    </section>
  );
}
