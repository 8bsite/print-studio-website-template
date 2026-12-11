// The scene scripts of the HTML version (one per animated section), unchanged.
// Each measures its section and sets CSS custom properties; the animation itself is CSS (styles/scenes/).
export function startScenes() {
  const motionKit = window.motionKit;

  // scene-script:press-pass
  motionKit.scene('press-pass', () => {
    const section = document.getElementById('press');
    const lanes = [...section.querySelectorAll('.press__art .lane')];
    const bands = [...section.querySelectorAll('.press__band')];
    const panel = section.querySelector('.press__panel');
    const drums = lanes.map(lane => lane.querySelector('.drum'));
    if (!panel || !lanes.length || lanes.length !== bands.length || drums.includes(null)) throw new Error('press-pass: lanes and bands must match');
    motionKit.measure(() => {
      const top = section.getBoundingClientRect().top;
      const box = panel.getBoundingClientRect();
      const panelBottom = box.bottom - top;
      const distance = Math.max(1, section.offsetHeight - innerHeight);
      const end = Math.min(1, Math.max(0.55, (panelBottom - innerHeight * 0.85) / distance));
      motionKit.set(section, { '--press-run': `${(end * distance).toFixed(1)}px` });
      drums.forEach((drum, index) => {
        const rect = motionKit.box(drum);
        const band = bands[index].getBoundingClientRect();
        const centre = rect.y + rect.h / 2 - top - scrollY;
        motionKit.set(drum, {
          '--press-dx': `${(band.left + scrollX + band.width / 2 - rect.x - rect.w / 2).toFixed(2)}px`,
          '--press-dy': `${(panelBottom - centre).toFixed(2)}px`
        });
        motionKit.set(bands[index], { '--press-d': `${(panelBottom - centre).toFixed(2)}px`, '--press-h': `${band.height.toFixed(2)}px` });
      });
    });
  });

  // scene-script:process-run
  motionKit.scene('process-run', () => {
    const section = document.getElementById('process');
    const windowBox = section.querySelector('.process__window');
    const track = section.querySelector('.process__track');
    if (!windowBox || !track) throw new Error('process-run: stage parts missing');
    motionKit.measure(() => {
      const travel = Math.max(0, track.scrollWidth - windowBox.clientWidth);
      motionKit.set(section, { '--process-travel': `${travel}px`, '--process-height': `${Math.round(innerHeight + Math.max(travel * 1.2, innerHeight * 0.9))}px` });
    });
  });

  // scene-script:workshops-index
  motionKit.scene('workshops-index', () => {
    const section = document.getElementById('workshops');
    const lane = section.querySelector('.workshops__lane');
    const carriage = section.querySelector('.workshops__carriage');
    if (!lane || !carriage || !section.querySelector('.session')) throw new Error('workshops-index: lane parts missing');
    let geometry = null, last = 0;
    const render = progress => {
      last = progress;
      if (!geometry) return;
      const centre = geometry.size / 2 + geometry.travel * progress;
      geometry.rows.forEach(({ row, at }) => row.toggleAttribute('data-waiting', centre < at));
    };
    motionKit.measure(() => {
      const top = motionKit.box(lane).y;
      const size = carriage.offsetHeight;
      const travel = Math.max(0, lane.offsetHeight - size);
      geometry = { size, travel, rows: [...section.querySelectorAll('.session')].map(row => { const box = motionKit.box(row); return { row, at: box.y - top + Math.min(44, box.h / 2) }; }) };
      motionKit.set(section, { '--workshops-travel': `${travel}px` });
      render(last);
    });
    motionKit.track(lane, 'top 62%', 'bottom 62%', render);
  });

  // scene-script:contact-landing
  motionKit.scene('contact-landing', () => {
    const box = document.querySelector('#contact .contact__lanes');
    const lanes = box ? [...box.querySelectorAll('.lane')] : [];
    if (!lanes.length || lanes.some(lane => !lane.querySelector('.drum'))) throw new Error('contact-landing: lanes missing');
    motionKit.measure(() => lanes.forEach(lane => motionKit.set(lane, { '--contact-travel': `${Math.max(0, lane.offsetHeight - lane.querySelector('.drum').offsetHeight)}px` })));
  });
}
