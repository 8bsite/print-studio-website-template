/** faq: questions and answers (native <details>) */
export default function Faq() {
  return (
    <section id="faq" className="faq" data-8b-section="faq" aria-labelledby="faq-title">
      <div className="wrap grid faq__grid">
        <h2 id="faq-title" className="m-text-2" data-8b-motion="register">Before you send a file.</h2>
        <div className="faq__list" data-8b-items=":scope > details">
          <details className="faq__item">
            <summary>
              <span className="m-text-6">What file should I send?</span>
              <span className="m-icon-btn" aria-hidden="true">
                <span className="m-icon-btn__dot" />
              </span>
            </summary>
            <div className="faq__answer">
              <p>A PDF with one page per ink, everything in black. Make page one the blue and page two the pink; we turn greys into halftone on the machine.</p>
            </div>
          </details>
          <details className="faq__item">
            <summary>
              <span className="m-text-6">Can you match a brand colour?</span>
              <span className="m-icon-btn" aria-hidden="true">
                <span className="m-icon-btn__dot" />
              </span>
            </summary>
            <div className="faq__answer">
              <p>No, and that is the point: riso inks are fixed. We keep Medium Blue and Fluorescent Pink on the drums; tints and overprints give you sixteen more.</p>
            </div>
          </details>
          <details className="faq__item">
            <summary>
              <span className="m-text-6">What are the smallest and largest runs?</span>
              <span className="m-icon-btn" aria-hidden="true">
                <span className="m-icon-btn__dot" />
              </span>
            </summary>
            <div className="faq__answer">
              <p>Thirty copies is the smallest run worth a master; the largest we have printed is 3,000 flyers. Beyond that we will send you to an offset printer we trust.</p>
            </div>
          </details>
          <details className="faq__item">
            <summary>
              <span className="m-text-6">Why does every copy look a little different?</span>
              <span className="m-icon-btn" aria-hidden="true">
                <span className="m-icon-btn__dot" />
              </span>
            </summary>
            <div className="faq__answer">
              <p>The drum lays wet ink and the paper shifts by a hair between passes. A little misregistration is part of the look; if your design needs it tight, we run slower.</p>
            </div>
          </details>
          <details className="faq__item">
            <summary>
              <span className="m-text-6">Which papers work?</span>
              <span className="m-icon-btn" aria-hidden="true">
                <span className="m-icon-btn__dot" />
              </span>
            </summary>
            <div className="faq__answer">
              <p>Uncoated stock from 70 to 300 g, up to A3. Coated and glossy papers will not take the ink, so we keep a shelf of good uncoated ones for you to choose from.</p>
            </div>
          </details>
          <details className="faq__item">
            <summary>
              <span className="m-text-6">How long does a job take?</span>
              <span className="m-icon-btn" aria-hidden="true">
                <span className="m-icon-btn__dot" />
              </span>
            </summary>
            <div className="faq__answer">
              <p>Most runs are ready two working days after you approve the proof. Large runs and bound zines take up to five.</p>
            </div>
          </details>
        </div>
      </div>
    </section>
  );
}
