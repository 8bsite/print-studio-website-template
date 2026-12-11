/** studio: about the studio: paragraph, list of four machines, three photos at alternating heights */
export default function Studio() {
  return (
    <section id="studio" className="studio" data-8b-section="studio" aria-labelledby="studio-title">
      <div className="wrap grid studio__grid">
        <div className="studio__copy">
          <h2 id="studio-title" className="m-text-2" data-8b-motion="register">A small room with a loud machine.</h2>
          <p className="m-text-5">Ines and Tom run the studio from a former bicycle workshop off Inkwell Yard. Most days one of them feeds paper while the other talks someone out of a fifth colour.</p>
          <dl className="studio__kit" data-8b-items=":scope > div">
            <div>
              <dt className="m-text-6">Two-drum duplicator</dt>
              <dd>Prints both inks in one feed, up to 130 sheets a minute, A3 at most.</dd>
            </div>
            <div>
              <dt className="m-text-6">Guillotine</dt>
              <dd>Cuts a 500-sheet stack square to within half a millimetre.</dd>
            </div>
            <div>
              <dt className="m-text-6">Long-arm stapler</dt>
              <dd>Saddle-stitches zines up to 64 pages, one by one.</dd>
            </div>
            <div>
              <dt className="m-text-6">Drying rack</dt>
              <dd>Eighty shelves, always full on a Friday.</dd>
            </div>
          </dl>
        </div>
        <div className="studio__photos">
          <figure className="m-photo studio__photo studio__photo--wide" data-8b-motion="screen">
            <img src="https://images.unsplash.com/photo-1778690142874-af0794fc5470?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MXx8aW5rJTIwcm9sbGVyfGVufDF8MHx8fDE3OTEyOTU0NTF8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=590&amp;q=60" alt="A freshly inked print being peeled away from the block" width="1600" height="1067" loading="lazy" />
          </figure>
          <figure className="m-photo studio__photo" data-8b-motion="screen">
            <img src="https://images.unsplash.com/photo-1764025851210-9ad5ed83e01f?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MXx8c3RhcGxlciUyMHBhcGVyfGVufDF8MHx8fDE3OTEyOTU0NzB8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=570&amp;q=60" alt="A heavy stapler resting on a stack of printed sheets" width="1600" height="1068" loading="lazy" />
          </figure>
          <figure className="m-photo studio__photo studio__photo--low" data-8b-motion="screen">
            <img src="https://images.unsplash.com/photo-1771440047775-5a20019f0091?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8OXx8c3RhcGxlciUyMHBhcGVyfGVufDF8MHx8fDE3OTEyOTU0NzB8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=570&amp;q=60" alt="Hands trimming a printed sheet on a cutting mat among tape and tools" width="1600" height="1067" loading="lazy" />
          </figure>
        </div>
      </div>
    </section>
  );
}
