/** inks: colour chart: two ink plates overprint into a 4×4 grid of tints (demo: blue and pink) (animation: scene:inks-register) */
export default function Inks() {
  return (
    <section id="inks" className="inks" data-8b-section="inks" aria-labelledby="inks-title">
      <div className="wrap grid inks__grid">
        <div className="inks__copy">
          <h2 id="inks-title" className="m-text-2" data-8b-motion="register">Two inks. Sixteen colours.</h2>
          <p className="m-text-5">Blue under pink makes a violet neither drum holds. Screen each ink at 30 or 60 percent and the overlaps hand you a whole palette.</p>
          <dl className="inks__list" data-8b-items=":scope > div">
            <div>
              <dt className="m-text-6">Medium Blue</dt>
              <dd>The first pass. Dense and cool; it carries type, line and shadow.</dd>
            </div>
            <div>
              <dt className="m-text-6">Fluorescent Pink</dt>
              <dd>The second pass. It glows under shop lights and is brightest on uncoated paper.</dd>
            </div>
            <div>
              <dt className="m-text-6">Overprint</dt>
              <dd>Where the two meet. We proof every overlap on your paper before the run.</dd>
            </div>
          </dl>
        </div>
        <figure className="inks__chart">
          <div className="inks__axis inks__axis--x m-text-4">
            <span>0%</span>
            <span>30%</span>
            <span>60%</span>
            <span>100%</span>
          </div>
          <div className="inks__axis inks__axis--y m-text-4">
            <span>0%</span>
            <span>30%</span>
            <span>60%</span>
            <span>100%</span>
          </div>
          <div className="inks__stage" aria-hidden="true">
            <div className="inks__plate inks__plate--blue">
              <span className="inks__tint" />
              <span className="inks__tint inks__tint--30" />
              <span className="inks__tint inks__tint--60" />
              <span className="inks__tint inks__tint--100" />
              <span className="inks__mark" />
            </div>
            <div className="inks__plate inks__plate--pink">
              <span className="inks__tint" />
              <span className="inks__tint inks__tint--30" />
              <span className="inks__tint inks__tint--60" />
              <span className="inks__tint inks__tint--100" />
              <span className="inks__mark" />
            </div>
          </div>
          <figcaption className="inks__caption m-text-4">Blue tint across, pink tint down: sixteen overprints from two drums</figcaption>
        </figure>
      </div>
    </section>
  );
}
