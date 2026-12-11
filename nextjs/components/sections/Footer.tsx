import type { CSSProperties } from 'react';

/** footer: width-filling dotdrum wordmark, links, address, socials, copyright and the Design: 8B credit */
export default function Footer() {
  return (
    <footer id="footer" className="footer" data-8b-section="footer">
      <div className="wrap">
        <p className="footer__word m-text-3" style={{ '--len': "7" } as CSSProperties} data-8b-motion="register">dotdrum</p>
        <div className="footer__cols">
          <nav className="footer__nav" aria-label="Footer">
            <ul data-8b-items=":scope > li">
              <li>
                <a className="m-link" href="#inks">Inks</a>
              </li>
              <li>
                <a className="m-link" href="#process">Process</a>
              </li>
              <li>
                <a className="m-link" href="#editions">Editions</a>
              </li>
              <li>
                <a className="m-link" href="#workshops">Workshops</a>
              </li>
              <li>
                <a className="m-link" href="#quote">Price a run</a>
              </li>
              <li>
                <a className="m-link" href="#contact">Contact</a>
              </li>
            </ul>
          </nav>
          <p className="footer__address">Unit 4, Inkwell Yard Works<br />Sheffield S0 0AA<br /><a data-8b-placeholder="email" className="m-link" href="mailto:hello@dotdrum.example">hello@dotdrum.example</a></p>
          <ul className="footer__social" data-8b-items=":scope > li">
            <li>
              <a data-8b-placeholder="social" className="m-link" href="https://www.instagram.com/">Instagram</a>
            </li>
            <li>
              <a data-8b-placeholder="social" className="m-link" href="https://www.are.na/">Are.na</a>
            </li>
            <li>
              <a data-8b-placeholder="social" className="m-link" href="https://www.youtube.com/">YouTube</a>
            </li>
          </ul>
        </div>
        <div className="footer__base">
          <p className="m-text-4">© 2026 Dotdrum Press · Printed in two inks in Sheffield · Design: <a href="https://8b.com/" style={{ color: "inherit" }} data-8b-credit="">8B</a></p>
          {" "}
          <a className="m-link" href="#press">Back to the top</a>
        </div>
      </div>
    </footer>
  );
}
