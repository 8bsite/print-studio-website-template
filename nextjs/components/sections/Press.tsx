import type { CSSProperties } from 'react';
import OffscreenSection from '@/components/ui/OffscreenSection';

/** opening: two-screen opening: big two-line headline and four drums with halftone trails, then a pink panel with the studio statement, a photo and three facts (animation: scene:press-pass) */
export default function Press() {
  return (
    <OffscreenSection id="press" className="press" data-8b-section="opening" aria-labelledby="press-title">
      <div className="press__s1 wrap grid">
        <h1 id="press-title" className="press__title m-text-3">
          <span className="press__line press__line--big" style={{ '--len': "9" } as CSSProperties}>Two inks,</span>
          {" "}
          <span className="press__line press__line--small" style={{ '--len': "18" } as CSSProperties}>ten thousand dots.</span>
        </h1>
        <div className="press__copy">
          <p className="m-text-5">Dotdrum is a risograph studio and small press. We print zines, posters and books on a two-drum duplicator: Medium Blue first, Fluorescent Pink second.</p>
          <div className="press__actions">
            <a className="m-btn" href="#quote">
              <span className="m-btn__label">Price a run</span>
            </a>
            {" "}
            <a className="m-link" href="#editions">See the editions</a>
          </div>
        </div>
        <div className="press__art lanes" aria-hidden="true">
          <div className="lane lane--down">
            <div className="lane__print">
              <div className="m-trail" />
            </div>
            <div className="drum">
              <div className="drum__intro">
                <div className="drum__bob">
                  <div className="drum__disc m-disc" />
                </div>
              </div>
            </div>
          </div>
          <div className="lane lane--up">
            <div className="lane__print">
              <div className="m-trail" />
            </div>
            <div className="drum">
              <div className="drum__intro">
                <div className="drum__bob">
                  <div className="drum__disc m-disc" />
                </div>
              </div>
            </div>
          </div>
          <div className="lane lane--down">
            <div className="lane__print">
              <div className="m-trail" />
            </div>
            <div className="drum">
              <div className="drum__intro">
                <div className="drum__bob">
                  <div className="drum__disc m-disc" />
                </div>
              </div>
            </div>
          </div>
          <div className="lane lane--up">
            <div className="lane__print">
              <div className="m-trail" />
            </div>
            <div className="drum">
              <div className="drum__intro">
                <div className="drum__bob">
                  <div className="drum__disc m-disc" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="press__s2 wrap grid">
        <div className="press__panel">
          <div className="press__bands" aria-hidden="true">
            <span className="press__band" />
            <span className="press__band" />
            <span className="press__band" />
            <span className="press__band" />
          </div>
          <h2 className="press__statement m-text-2">The paper moves. The drums stay. Every colour is a second pass.</h2>
          <p className="press__note">Medium Blue goes down first and dries for a minute; Fluorescent Pink follows on the same sheet. The order never changes, and neither do the drums.</p>
        </div>
        <div className="press__more">
          <figure className="press__photo m-photo" data-8b-motion="screen">
            <img src="https://images.unsplash.com/photo-1778690133450-ddb08af48d76?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8M3x8aW5rJTIwcm9sbGVyfGVufDF8MHx8fDE3OTEyOTU0NTF8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=570&amp;q=60" alt="A hand rolling black ink across a slab with a rubber brayer" width="1600" height="1067" loading="lazy" />
          </figure>
          <p>We started with one secondhand duplicator and a box of misprinted flyers. Six years on we run short editions for artists, bands, galleries and anyone with a PDF and a deadline.</p>
          <ul className="press__facts">
            <li>Runs from 30 to 3,000 copies</li>
            <li>Soy-based inks, recycled stock as standard</li>
            <li>Collect in Sheffield or post anywhere in the UK</li>
          </ul>
          {" "}
          <a className="m-link" href="#process">How a run works</a>
        </div>
      </div>
    </OffscreenSection>
  );
}
