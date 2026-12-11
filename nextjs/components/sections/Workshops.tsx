/** workshops: event list: five dated sessions with price, places left and a Book link, beside a lane where a drum inks each date (animation: scene:workshops-index) */
export default function Workshops() {
  return (
    <section id="workshops" className="workshops" data-8b-section="workshops" aria-labelledby="workshops-title">
      <div className="wrap grid workshops__grid">
        <div className="workshops__head">
          <h2 id="workshops-title" className="m-text-2" data-8b-motion="register">Learn the drum.</h2>
          <p className="m-text-5">Evening sessions for six people at a time. You leave with an edition of your own and ink under your nails.</p>
          <figure className="m-photo workshops__photo" data-8b-motion="screen">
            <img src="https://images.unsplash.com/photo-1766932901295-d4185660341b?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Nnx8d29ya3Nob3AlMjB0YWJsZSUyMGhhbmRzfGVufDF8MHx8fDE3OTEyOTU0Njd8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=640&amp;q=60" alt="People of all ages working side by side at long craft tables" width="1600" height="1067" loading="lazy" />
          </figure>
        </div>
        <div className="workshops__sheet">
          <div className="workshops__lane" aria-hidden="true">
            <div className="workshops__carriage">
              <div className="workshops__trail m-trail" />
              <span className="workshops__drum m-disc" />
            </div>
          </div>
          <ol className="workshops__list" data-8b-items=":scope > li">
            <li className="session">
              <p className="session__date">
                <time dateTime="2026-10-15">Thu 15 Oct</time>
              </p>
              <h3 className="m-text-6">First pass</h3>
              <p className="session__text">Two inks, one A4 print. For anyone who has never touched a duplicator.</p>
              <p className="session__meta m-text-4">3 hours · £65 · 2 places left</p>
              {" "}
              <a data-8b-placeholder="email" className="m-link session__book" href="mailto:hello@dotdrum.example?subject=Workshop%3A%20First%20pass">Book a place</a>
            </li>
            <li className="session">
              <p className="session__date">
                <time dateTime="2026-10-24">Sat 24 Oct</time>
              </p>
              <h3 className="m-text-6">A zine in a day</h3>
              <p className="session__text">Write, lay out, print and saddle-stitch sixteen pages before the light goes.</p>
              <p className="session__meta m-text-4">6 hours · £120 · 4 places left</p>
              {" "}
              <a data-8b-placeholder="email" className="m-link session__book" href="mailto:hello@dotdrum.example?subject=Workshop%3A%20A%20zine%20in%20a%20day">Book a place</a>
            </li>
            <li className="session">
              <p className="session__date">
                <time dateTime="2026-11-04">Wed 4 Nov</time>
              </p>
              <h3 className="m-text-6">Halftone photographs</h3>
              <p className="session__text">Turn your own photos into dots, choose a screen and print them in two inks.</p>
              <p className="session__meta m-text-4">3 hours · £70 · 6 places left</p>
              {" "}
              <a data-8b-placeholder="email" className="m-link session__book" href="mailto:hello@dotdrum.example?subject=Workshop%3A%20Halftone%20photographs">Book a place</a>
            </li>
            <li className="session">
              <p className="session__date">
                <time dateTime="2026-11-14">Sat 14 Nov</time>
              </p>
              <h3 className="m-text-6">Overprint lab</h3>
              <p className="session__text">Tints, knockouts and deliberate misregistration, with a proof of every overlap.</p>
              <p className="session__meta m-text-4">4 hours · £85 · 3 places left</p>
              {" "}
              <a data-8b-placeholder="email" className="m-link session__book" href="mailto:hello@dotdrum.example?subject=Workshop%3A%20Overprint%20lab">Book a place</a>
            </li>
            <li className="session">
              <p className="session__date">
                <time dateTime="2026-11-26">Thu 26 Nov</time>
              </p>
              <h3 className="m-text-6">Posters for the season</h3>
              <p className="session__text">Design and print a run of twenty A3 posters for your own winter event.</p>
              <p className="session__meta m-text-4">3 hours · £70 · 5 places left</p>
              {" "}
              <a data-8b-placeholder="email" className="m-link session__book" href="mailto:hello@dotdrum.example?subject=Workshop%3A%20Posters%20for%20the%20season">Book a place</a>
            </li>
          </ol>
        </div>
      </div>
    </section>
  );
}
