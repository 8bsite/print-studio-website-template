/** editions: shop: eight products in four staggered lanes, each with photo, title, format, price and Order link (demo: zines, prints and books) (animation: scene:editions-pistons) */
export default function Editions() {
  return (
    <section id="editions" className="editions" data-8b-section="editions" aria-labelledby="editions-title">
      <div className="wrap grid editions__head">
        <h2 id="editions-title" className="m-text-2" data-8b-motion="register">From our own drum.</h2>
        <p className="m-text-5">Small editions we publish ourselves, in the same two inks. When a run sells out, it stays sold out.</p>
      </div>
      <div className="wrap editions__rack">
        <div className="editions__lane editions__lane--low" data-8b-items=":scope > .edition">
          <div className="editions__trail m-trail" aria-hidden="true" />
          <article className="edition">
            <figure className="m-photo edition__photo">
              <img src="https://images.unsplash.com/photo-1721709384897-5afd4684eb93?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Mnx8emluZXxlbnwxfDF8fHwxNzkxMjk1NDQ5fDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=290&amp;q=60" alt="An open zine with a gradient cover lying on a desk among notebooks" width="1600" height="2400" loading="lazy" />
            </figure>
            <h3 className="m-text-6">Soft Machines</h3>
            <p className="edition__meta m-text-4">Zine · 32 pp · A5</p>
            <p className="edition__buy">
              <span className="edition__price">£9</span>
              <a data-8b-placeholder="email" className="m-link" href="mailto:shop@dotdrum.example?subject=Order%3A%20Soft%20Machines">Order</a>
            </p>
          </article>
          <article className="edition">
            <figure className="m-photo edition__photo">
              <img src="https://images.unsplash.com/photo-1723588131343-ad089b18cf80?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTR8fGFydCUyMHByaW50fGVufDF8MXx8fDE3OTEyOTU0NjZ8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=290&amp;q=60" alt="A scatter of bright printed cards with blotted textures" width="1600" height="2133" loading="lazy" />
            </figure>
            <h3 className="m-text-6">Pink Weather</h3>
            <p className="edition__meta m-text-4">Postcards · set of 12</p>
            <p className="edition__buy">
              <span className="edition__price">£14</span>
              <a data-8b-placeholder="email" className="m-link" href="mailto:shop@dotdrum.example?subject=Order%3A%20Pink%20Weather">Order</a>
            </p>
          </article>
        </div>
        <div className="editions__lane editions__lane--high" data-8b-items=":scope > .edition">
          <article className="edition">
            <figure className="m-photo edition__photo">
              <img src="https://images.unsplash.com/photo-1669690972278-2680553fe7bd?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MXx8Ym9va2xldHxlbnwxfDF8fHwxNzkxMjk1NDY4fDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=290&amp;q=60" alt="Two slim booklets casting long shadows on a pale surface" width="1600" height="2133" loading="lazy" />
            </figure>
            <h3 className="m-text-6">Quiet Pages</h3>
            <p className="edition__meta m-text-4">Booklet · 24 pp · A6</p>
            <p className="edition__buy">
              <span className="edition__price">£6</span>
              <a data-8b-placeholder="email" className="m-link" href="mailto:shop@dotdrum.example?subject=Order%3A%20Quiet%20Pages">Order</a>
            </p>
          </article>
          <article className="edition">
            <figure className="m-photo edition__photo">
              <img src="https://images.unsplash.com/photo-1707989515901-e31084a89a37?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8N3x8bWFnYXppbmUlMjBzdGFja3xlbnwxfDF8fHwxNzkxMjk1NDY2fDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=290&amp;q=60" alt="A loose pile of printed pamphlets on a wooden table" width="1600" height="2400" loading="lazy" />
            </figure>
            <h3 className="m-text-6">Overprint Almanac</h3>
            <p className="edition__meta m-text-4">Book · 96 pp · A5</p>
            <p className="edition__buy">
              <span className="edition__price">£22</span>
              <a data-8b-placeholder="email" className="m-link" href="mailto:shop@dotdrum.example?subject=Order%3A%20Overprint%20Almanac">Order</a>
            </p>
          </article>
          <div className="editions__trail m-trail" aria-hidden="true" />
        </div>
        <div className="editions__lane editions__lane--low" data-8b-items=":scope > .edition">
          <div className="editions__trail m-trail" aria-hidden="true" />
          <article className="edition">
            <figure className="m-photo edition__photo">
              <img src="https://images.unsplash.com/photo-1712640365578-fbdf50b55ddc?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Mnx8Ym9va2xldHxlbnwxfDF8fHwxNzkxMjk1NDY4fDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=290&amp;q=60" alt="The pages of a thin publication fanned open in a curl" width="1600" height="2408" loading="lazy" />
            </figure>
            <h3 className="m-text-6">Fold Here</h3>
            <p className="edition__meta m-text-4">Zine · 16 pp · A6</p>
            <p className="edition__buy">
              <span className="edition__price">£5</span>
              <a data-8b-placeholder="email" className="m-link" href="mailto:shop@dotdrum.example?subject=Order%3A%20Fold%20Here">Order</a>
            </p>
          </article>
          <article className="edition">
            <figure className="m-photo edition__photo">
              <img src="https://images.unsplash.com/photo-1767652723573-161f1c223d63?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MjN8fHBvc3RlciUyMGRlc2lnbnxlbnwxfDF8fHwxNzkxMjk1NDY4fDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=290&amp;q=60" alt="Four bold posters pasted side by side on a brick wall" width="1600" height="2400" loading="lazy" />
            </figure>
            <h3 className="m-text-6">Night Buses</h3>
            <p className="edition__meta m-text-4">Posters · 3 × A3</p>
            <p className="edition__buy">
              <span className="edition__price">£30</span>
              <a data-8b-placeholder="email" className="m-link" href="mailto:shop@dotdrum.example?subject=Order%3A%20Night%20Buses">Order</a>
            </p>
          </article>
        </div>
        <div className="editions__lane editions__lane--high" data-8b-items=":scope > .edition">
          <article className="edition">
            <figure className="m-photo edition__photo">
              <img src="https://images.unsplash.com/photo-1789811870656-7eba4d7a9acb?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTZ8fG1hZ2F6aW5lJTIwc3RhY2t8ZW58MXwxfHx8MTc5MTI5NTQ2Nnww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=290&amp;q=60" alt="Stacks of independent magazines laid out on a table" width="1600" height="2400" loading="lazy" />
            </figure>
            <h3 className="m-text-6">Back Issues</h3>
            <p className="edition__meta m-text-4">Magazine · 64 pp · A4</p>
            <p className="edition__buy">
              <span className="edition__price">£12</span>
              <a data-8b-placeholder="email" className="m-link" href="mailto:shop@dotdrum.example?subject=Order%3A%20Back%20Issues">Order</a>
            </p>
          </article>
          <article className="edition">
            <figure className="m-photo edition__photo">
              <img src="https://images.unsplash.com/photo-1790715077259-3be59b05110e?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTd8fG1hZ2F6aW5lJTIwc3RhY2t8ZW58MXwxfHx8MTc5MTI5NTQ2Nnww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=290&amp;q=60" alt="A tall stack of weathered magazines seen from the spines" width="1600" height="2400" loading="lazy" />
            </figure>
            <h3 className="m-text-6">Spine Index</h3>
            <p className="edition__meta m-text-4">Box of ten zines</p>
            <p className="edition__buy">
              <span className="edition__price">£45</span>
              <a data-8b-placeholder="email" className="m-link" href="mailto:shop@dotdrum.example?subject=Order%3A%20Spine%20Index">Order</a>
            </p>
          </article>
          <div className="editions__trail m-trail" aria-hidden="true" />
        </div>
      </div>
    </section>
  );
}
