'use client';

import { useEffect, useRef, useState } from 'react';

/** navigation: top bar: wordmark with the year, section links, Book a free call button; phone menu overlay */
export default function Nav() {
  const [open, setOpen] = useState(false);
  const [away, setAway] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  const close = useRef<HTMLButtonElement>(null);

  // The menu covers the page: stop the smooth wheel scrolling and the page scroll under it, and move focus into it.
  // Escape closes it and returns focus to the Menu button.
  useEffect(() => {
    if (!open) return;
    window.motionKit?.wheel?.stop();
    document.documentElement.style.overflow = 'hidden';
    close.current?.focus();
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') { setOpen(false); toggle.current?.focus(); }
    };
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.documentElement.style.overflow = '';
      window.motionKit?.wheel?.start();
    };
  }, [open]);

  // The bar slides away while scrolling down and comes back on scrolling up, near the top, or on focus.
  useEffect(() => {
    let last = window.scrollY, travel = 0, ticking = false;
    const update = () => {
      ticking = false;
      const y = window.scrollY, delta = y - last;
      last = y;
      if (!delta) return;
      travel = Math.sign(delta) === Math.sign(travel) ? travel + delta : delta;
      if (y < 80) setAway(false);
      else if (travel > 24) setAway(true);
      else if (travel < -24) setAway(false);
    };
    const onScroll = () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header id="nav" className={away ? 'nav is-hidden' : 'nav'} data-8b-section="navigation" onFocus={() => setAway(false)}>
      <a className="nav__logo" href="#opening">Tallyhouse<small>26/27</small></a>
      {" "}
      <a className="nav__cta m-btn-2" href="#contact">
        <span className="m-btn-2__label">Book a free call</span>
        <span className="m-btn-2__icon" aria-hidden="true">+</span>
      </a>
      {" "}
      <nav className="nav__links" aria-label="Main">
        <a className="nav__link" href="#services">Services</a>
        {" "}
        <a className="nav__link" href="#fees">Fees</a>
        {" "}
        <a className="nav__link" href="#faq">Questions</a>
        {" "}
        <a className="nav__link" href="#contact">Contact</a>
      </nav>
      {" "}
      <button className="nav__menu m-icon" type="button" aria-expanded={open} aria-controls="menu" ref={toggle} onClick={() => setOpen(true)}>Menu +</button>
      {" "}
      <div className="menu" id="menu" hidden={!open} onClick={event => { if ((event.target as Element).closest('a')) setOpen(false); }}>
        <div className="menu__top">
          <a className="nav__logo" href="#opening">Tallyhouse<small>26/27</small></a>
          {" "}
          <button className="menu__close m-icon" type="button" ref={close} onClick={() => { setOpen(false); toggle.current?.focus(); }}>Close ×</button>
        </div>
        <nav className="menu__links" aria-label="Menu">
          <a href="#month">The one page</a>
          {" "}
          <a href="#services">Services</a>
          {" "}
          <a href="#year">The tax year</a>
          {" "}
          <a href="#fees">Fees</a>
          {" "}
          <a href="#faq">Questions</a>
          {" "}
          <a href="#contact">Contact</a>
        </nav>
        {" "}
        <a className="menu__cta m-btn-2" href="#contact">
          <span className="m-btn-2__label">Book a free call</span>
          <span className="m-btn-2__icon" aria-hidden="true">+</span>
        </a>
      </div>
    </header>
  );
}
