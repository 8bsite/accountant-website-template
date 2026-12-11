import type { CSSProperties } from 'react';

/** footer: black footer: address and contacts, links, a giant year and a width-filling wordmark, copyright and the Design: 8B credit (animation: scene:footer-close) */
export default function Footer() {
  return (
    <footer id="footer" data-8b-section="footer">
      <div className="ft-cols grid">
        <div className="ft-col">
          <p className="m-text-5">Visit</p>
          <p className="m-text">3 Tally Wharf<br />Bristol BS1 0XX</p>
        </div>
        <div className="ft-col">
          <p className="m-text-5">Talk</p>
          <ul className="m-text">
            <li>
              <a data-8b-placeholder="phone" className="m-link-2" href="tel:+441170000000">0117 000 0000</a>
            </li>
            <li>
              <a data-8b-placeholder="email" className="m-link-2" href="mailto:hello@tallyhouse.example">hello@tallyhouse.example</a>
            </li>
          </ul>
        </div>
        <nav className="ft-col" aria-label="Footer">
          <p className="m-text-5">Pages</p>
          <ul className="m-text">
            <li>
              <a className="m-link-2" href="#month">The one page</a>
            </li>
            <li>
              <a className="m-link-2" href="#services">Services</a>
            </li>
            <li>
              <a className="m-link-2" href="#year">The tax year</a>
            </li>
            <li>
              <a className="m-link-2" href="#fees">Fees</a>
            </li>
          </ul>
        </nav>
        <p className="ft-year"><span className="sr-only">Tax year </span>26/27</p>
      </div>
      <p className="ft-mark" style={{ '--len': "10" } as CSSProperties}>Tallyhouse</p>
      <div className="ft-base m-text-6">
        <p>© 2026 Tallyhouse Accountants Ltd, Bristol · Design: <a href="https://8b.com/" style={{ color: "inherit" }} data-8b-credit="">8B</a>.</p>
        <p>Chartered accountants for small businesses and sole traders.</p>
      </div>
    </footer>
  );
}
