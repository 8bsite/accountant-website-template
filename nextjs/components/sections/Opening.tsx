import type { CSSProperties } from 'react';
import IdleStage from '@/components/ui/IdleStage';

/** opening: first screen: a black cover square with headline and two buttons over a collage of eight tinted photos with captions (demo: the trades of the clients), then a black statement screen (animation: scene:opening-cover) */
export default function Opening() {
  return (
    <section id="opening" className="opening" data-8b-section="opening">
      <IdleStage>
        <div className="op-tiles" data-8b-items=":scope > .op-tile" data-8b-fixed="8">
          <figure className="op-tile">
            <div className="op-tile__frame m-photo">
              <img fetchPriority="high" className="m-photo__img" src="https://images.unsplash.com/photo-1635273051937-a0ddef9573b6?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NHx8YmFyYmVyJTIwYXQlMjB3b3JrfGVufDF8MXx8fDE3OTEzNjU1MDB8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=320&amp;q=60" alt="A barber in a hat trimming a customer's fade" width="4000" height="6000" />
            </div>
            <figcaption className="m-badge">Barber</figcaption>
          </figure>
          <figure className="op-tile">
            <div className="op-tile__frame m-photo">
              <img className="m-photo__img" src="https://images.unsplash.com/photo-1782038522371-a9c8455d6c3b?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTF8fGZsb3Jpc3QlMjBhcnJhbmdpbmclMjBmbG93ZXJzfGVufDF8MHx8fDE3OTEzNjU1MDF8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=420&amp;q=60" alt="A florist's hand holding a white peony among pink flowers" width="3639" height="2439" />
            </div>
            <figcaption className="m-badge">Florist</figcaption>
          </figure>
          <figure className="op-tile">
            <div className="op-tile__frame m-photo">
              <img className="m-photo__img" src="https://images.unsplash.com/photo-1615774925655-a0e97fc85c14?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Mnx8ZWxlY3RyaWNpYW4lMjBhdCUyMHdvcmt8ZW58MXwxfHx8MTc5MTM2NTUwMnww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=250&amp;q=60" alt="An electrician in a hard hat testing a fuse board" width="3024" height="4032" />
            </div>
            <figcaption className="m-badge">Electrician</figcaption>
          </figure>
          <figure className="op-tile">
            <div className="op-tile__frame m-photo">
              <img srcSet="https://images.unsplash.com/photo-1625489409904-324a5e9591e1?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NXx8YmFrZXIlMjBiYWtlcnklMjBvd25lcnxlbnwxfDF8fHwxNzkxMzY1NTAyfDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=190&amp;q=60 190w, https://images.unsplash.com/photo-1625489409904-324a5e9591e1?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NXx8YmFrZXIlMjBiYWtlcnklMjBvd25lcnxlbnwxfDF8fHwxNzkxMzY1NTAyfDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=270&amp;q=60 270w" sizes="(max-width: 767px) 63px, 21vw" className="m-photo__img" src="https://images.unsplash.com/photo-1625489409904-324a5e9591e1?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NXx8YmFrZXIlMjBiYWtlcnklMjBvd25lcnxlbnwxfDF8fHwxNzkxMzY1NTAyfDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=270&amp;q=60" alt="A baker setting fresh rolls on a tray" width="4000" height="5000" />
            </div>
            <figcaption className="m-badge">Baker</figcaption>
          </figure>
          <figure className="op-tile">
            <div className="op-tile__frame m-photo">
              <img className="m-photo__img" src="https://images.unsplash.com/photo-1739117441029-9f2a8e59e8b2?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTR8fHRhaWxvciUyMHNld2luZyUyMHdvcmtzaG9wfGVufDF8MHx8fDE3OTEzNjU1MDN8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=340&amp;q=60" alt="A tailor guiding fabric through a sewing machine" width="3532" height="2269" />
            </div>
            <figcaption className="m-badge">Tailor</figcaption>
          </figure>
          <figure className="op-tile">
            <div className="op-tile__frame m-photo">
              <img className="m-photo__img" src="https://images.unsplash.com/photo-1619642737579-a7474bee1044?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8N3x8bWVjaGFuaWMlMjBnYXJhZ2V8ZW58MXwxfHx8MTc5MTM2NTUwNHww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=270&amp;q=60" alt="A mechanic leaning into an engine bay" width="8007" height="9240" />
            </div>
            <figcaption className="m-badge">Mechanic</figcaption>
          </figure>
          <figure className="op-tile">
            <div className="op-tile__frame m-photo">
              <img loading="lazy" className="m-photo__img" src="https://images.unsplash.com/photo-1753351052617-62818ffc9173?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTV8fGNhZmUlMjBvd25lciUyMGNvdW50ZXJ8ZW58MXwwfHx8MTc5MTM2NTUyOHww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=590&amp;q=60" alt="Two café owners standing behind their counter" width="3800" height="2138" />
            </div>
            <figcaption className="m-badge">Café owners</figcaption>
          </figure>
          <figure className="op-tile">
            <div className="op-tile__frame m-photo">
              <img loading="lazy" className="m-photo__img" src="https://images.unsplash.com/photo-1675034741473-afed58a142e8?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NHx8aGFpcmRyZXNzZXIlMjBzYWxvbiUyMG93bmVyfGVufDF8MXx8fDE3OTEzNjU3MTh8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=200&amp;q=60" alt="A hairdresser cutting a client's hair in her salon" width="4000" height="6000" />
            </div>
            <figcaption className="m-badge">Hairdresser</figcaption>
          </figure>
        </div>
        <div className="op-ground" aria-hidden="true" />
        <div className="op-cover">
          <div className="op-head">
            <h1 className="m-text-2 op-title">Accounts, kept plainly.</h1>
            <p className="m-text-4 op-lead">Bookkeeping, tax returns and payroll for Bristol's small businesses. One fixed monthly fee, one accountant who knows your name.</p>
          </div>
          <div className="op-actions">
            <a className="m-btn-2" href="#contact">
              <span className="m-btn-2__label">Book a free call</span>
              <span className="m-btn-2__icon" aria-hidden="true">+</span>
            </a>
            {" "}
            <a className="m-link-2" href="#fees">See the fees</a>
          </div>
          <p className="op-year"><span className="sr-only">Tax year </span>26/27</p>
        </div>
      </IdleStage>
      <div className="op-second">
        <p className="m-text-2 op-statement">Last year you did the books at midnight. This year you get one page on the 10th of every month, whether you <mark className="m-mark" style={{ '--mark-color': "var(--color-3)" } as CSSProperties}>cut hair</mark>, <mark className="m-mark" style={{ '--mark-color': "var(--color-4)" } as CSSProperties}>bake bread</mark> or <mark className="m-mark" style={{ '--mark-color': "var(--color-5)" } as CSSProperties}>wire houses</mark>.</p>
        <ul className="op-ledger" data-8b-items=":scope > li">
          <li>
            <span className="m-rule" aria-hidden="true" />
            <span className="m-text-5">Fixed fee</span>
            <p className="m-text">Agreed before we start and never billed by the hour, however many questions you ask.</p>
          </li>
          <li>
            <span className="m-rule" aria-hidden="true" />
            <span className="m-text-5">One accountant</span>
            <p className="m-text">The same person answers every call and email, and knows what your business did last spring.</p>
          </li>
          <li>
            <span className="m-rule" aria-hidden="true" />
            <span className="m-text-5">One page</span>
            <p className="m-text">Profit, cash, tax set aside and the next deadline, in plain English, by the 10th.</p>
          </li>
        </ul>
        {" "}
        <a className="m-link-2 op-more" href="#month">See how the one page works</a>
      </div>
    </section>
  );
}
