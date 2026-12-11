/** runs: list of recent clients and jobs set in large type (demo: a press log) (animation: scene:runs-lens) */
export default function Runs() {
  return (
    <section id="runs" className="runs" data-8b-section="runs" aria-labelledby="runs-title">
      <div className="wrap">
        <div className="runs__head grid">
          <h2 id="runs-title" className="m-text-2" data-8b-motion="register">Lately on the drum.</h2>
          <p className="m-text-5">A page from the press log: who came in, what went through, and in which ink.</p>
        </div>
        <ol className="runs__log" data-8b-items=":scope > li">
          <li className="run">
            <p className="run__client m-text-6">Low Tide Records</p>
            <p className="run__job">Sleeve inserts · 500 copies · blue and pink</p>
          </li>
          <li className="run">
            <p className="run__client m-text-6">Hollow Oak Poetry Night</p>
            <p className="run__job">Programmes · 120 copies · blue</p>
          </li>
          <li className="run">
            <p className="run__client m-text-6">Gallery Seven</p>
            <p className="run__job">Exhibition posters · 80 × A3 · blue and pink</p>
          </li>
          <li className="run">
            <p className="run__client m-text-6">Northern Soup</p>
            <p className="run__job">Zine, issue 12 · 300 copies · pink</p>
          </li>
          <li className="run">
            <p className="run__client m-text-6">The Cycling Kitchen</p>
            <p className="run__job">Menus · 200 copies · blue and pink</p>
          </li>
          <li className="run">
            <p className="run__client m-text-6">Small Hours Collective</p>
            <p className="run__job">Notebook covers · 1,000 copies · blue</p>
          </li>
        </ol>
      </div>
    </section>
  );
}
