'use client';

import { Fragment, useEffect, useRef, useState } from 'react';

const LINKS = [
  { href: '#inks', label: 'Inks' },
  { href: '#process', label: 'Process' },
  { href: '#editions', label: 'Editions' },
  { href: '#workshops', label: 'Workshops' },
  { href: '#contact', label: 'Contact' }
];

const MENU_LINKS = [
  { href: '#inks', label: 'Inks' },
  { href: '#process', label: 'Process' },
  { href: '#editions', label: 'Editions' },
  { href: '#workshops', label: 'Workshops' },
  { href: '#quote', label: 'Price a run' },
  { href: '#contact', label: 'Contact' }
];

/** navigation: top bar: wordmark, section links, Price a run button; phone menu overlay */
export default function Nav() {
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const openRef = useRef(false);
  const wasOpen = useRef(false);
  const toggle = useRef<HTMLButtonElement>(null);
  const close = useRef<HTMLButtonElement>(null);

  openRef.current = open;

  // Hide the bar when scrolling down (menu closed), mark it once the page has moved.
  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      if (Math.abs(y - last) > 2) {
        setHidden(y > last && y > 160 && !openRef.current);
        last = y;
      }
      setScrolled(y > 24);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // The menu covers the page: stop the smooth wheel scrolling under it and move focus into it.
  useEffect(() => {
    if (open === wasOpen.current) return;
    wasOpen.current = open;
    if (open) {
      window.motionKit?.wheel?.stop();
      close.current?.focus();
    } else window.motionKit?.wheel?.start();
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') { setOpen(false); toggle.current?.focus(); }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <header id="nav" className="nav" data-8b-section="navigation" data-hidden={hidden ? '' : undefined} data-scrolled={scrolled ? '' : undefined}>
      <a className="nav__skip" href="#main">Skip to content</a>
      {" "}
      <div className="nav__shell">
        <div className="nav__bar wrap">
          <a className="nav__brand" href="#press" aria-label="Dotdrum, back to the top">
            <span className="nav__mark" aria-hidden="true">
              <span className="m-disc" />
              <span className="m-disc" />
            </span>
            <span className="nav__word">dotdrum</span>
          </a>
          {" "}
          <nav className="nav__links" aria-label="Main">
            {LINKS.map((link, index) => (
              <Fragment key={link.href}>
                {index > 0 ? " " : null}
                <a className="m-link" href={link.href}>{link.label}</a>
              </Fragment>
            ))}
          </nav>
          {" "}
          <a className="m-btn nav__cta" href="#quote">
            <span className="m-btn__label">Price a run</span>
          </a>
          {" "}
          <button className="m-icon-btn nav__toggle" type="button" aria-expanded={open} aria-controls="menu" ref={toggle} onClick={() => setOpen(true)}>
            <span className="m-icon-btn__dot" aria-hidden="true" />
            <span className="m-icon-btn__name">Open menu</span>
          </button>
        </div>
      </div>
      <div id="menu" className="nav__menu" hidden={!open} onClick={event => { if ((event.target as Element).closest('a')) setOpen(false); }}>
        <div className="nav__menu-top">
          <span className="m-text-6">dotdrum</span>
          {" "}
          <button className="m-icon-btn nav__close" type="button" ref={close} onClick={() => { setOpen(false); toggle.current?.focus(); }}>
            <span className="m-icon-btn__dot" aria-hidden="true" />
            <span className="m-icon-btn__name">Close menu</span>
          </button>
        </div>
        <nav className="nav__menu-links" aria-label="Menu">
          {MENU_LINKS.map((link, index) => (
            <Fragment key={link.href}>
              {index > 0 ? " " : null}
              <a className="m-text-2" href={link.href}>{link.label}</a>
            </Fragment>
          ))}
        </nav>
      </div>
    </header>
  );
}
