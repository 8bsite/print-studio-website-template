/** process: how it works: five numbered steps on a horizontal track beside a sheet that gets printed step by step (animation: scene:process-run) */
export default function Process() {
  return (
    <section id="process" className="process" data-8b-section="process" aria-labelledby="process-title">
      <div className="process__stage">
        <div className="wrap process__head">
          <h2 id="process-title" className="m-text-2" data-8b-motion="register">One sheet, two passes.</h2>
          <p className="m-text-5">From your file to a dry stack in five stations. Two hundred A3 posters take about forty minutes of drum time.</p>
        </div>
        <div className="wrap process__body">
          <div className="process__sheet" aria-hidden="true">
            <span className="sheet__under" />
            {" "}
            <span className="sheet__under" />
            {" "}
            <div className="sheet">
              <div className="sheet__plate sheet__plate--blue">
                <span className="sheet__disc" />
                <span className="sheet__bar" />
                <span className="sheet__bar sheet__bar--thin" />
              </div>
              <div className="sheet__plate sheet__plate--pink">
                <span className="sheet__dot" />
                <span className="sheet__dot" />
                <span className="sheet__dot" />
                <span className="sheet__dot" />
              </div>
            </div>
          </div>
          <div className="process__window">
            <ol className="process__track" data-8b-items=":scope > li">
              <li className="station">
                <span className="station__no">1</span>
                {" "}
                <h3 className="m-text-6">Artwork</h3>
                <p>One page per colour, everything in black. Mark which page is blue and which is pink; we set the screens.</p>
                <p className="station__time m-text-4">You · whenever it is ready</p>
              </li>
              <li className="station">
                <span className="station__no">2</span>
                {" "}
                <h3 className="m-text-6">Masters</h3>
                <p>The duplicator burns each page into a stencil: a thin film with thousands of pinholes, one master per ink.</p>
                <p className="station__time m-text-4">Machine · 30 seconds each</p>
              </li>
              <li className="station">
                <span className="station__no">3</span>
                {" "}
                <h3 className="m-text-6">Blue pass</h3>
                <p>The blue drum turns at up to 130 sheets a minute, pressing ink through its master onto every sheet.</p>
                <p className="station__time m-text-4">First pass · ten minutes to dry</p>
              </li>
              <li className="station">
                <span className="station__no">4</span>
                {" "}
                <h3 className="m-text-6">Pink pass</h3>
                <p>The same stack goes through again under the pink drum. We nudge the registration by hand until the marks meet.</p>
                <p className="station__time m-text-4">Second pass · the colours appear</p>
              </li>
              <li className="station">
                <span className="station__no">5</span>
                {" "}
                <h3 className="m-text-6">Dry, trim, fold</h3>
                <p>A night on the rack, then the guillotine, the folder and the long-arm stapler. Packed flat in recycled card.</p>
                <p className="station__time m-text-4">Ready the next working day</p>
              </li>
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
