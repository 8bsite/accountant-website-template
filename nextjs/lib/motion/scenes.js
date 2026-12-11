// The scene scripts of the HTML version (one per animated section), unchanged.
// Each measures its section and sets CSS custom properties; the animation itself is CSS (styles/scenes/).
export function startScenes() {
  const motionKit = window.motionKit;

  // scene-script:opening-cover
  motionKit.scene('opening-cover', () => {
    const section = document.getElementById('opening');
    const stage = section.querySelector('.op-stage');
    const cover = stage.querySelector('.op-cover');
    const year = cover.querySelector('.op-year');
    const tiles = [...stage.querySelectorAll('.op-tile')];
    motionKit.measure(() => {
      const s = motionKit.box(stage), c = motionKit.box(cover);
      const cx = c.x + c.w / 2, cy = c.y + c.h / 2;
      motionKit.set(year, { '--opening-year-x': (s.x + s.w - c.x - c.w - 22) + 'px', '--opening-year-y': (s.y + s.h - c.y - c.h - 18) + 'px' });
      tiles.forEach(tile => {
        const t = motionKit.box(tile);
        const dx = t.x + t.w / 2 - cx, dy = t.y + t.h / 2 - cy, len = Math.hypot(dx, dy) || 1;
        motionKit.set(tile, { '--opening-dx': (dx / len * s.w * 0.5).toFixed(2) + 'px', '--opening-dy': (dy / len * s.h * 0.5).toFixed(2) + 'px' });
      });
    });
  });

  // scene-script:month-walk
  motionKit.scene('month-walk', () => {
    if (!motionKit.live) return;
    const section = document.getElementById('month');
    const sheet = section.querySelector('.mo-sheet');
    const parts = [...sheet.querySelectorAll('.mo-part')];
    const notes = [...section.querySelectorAll('.mo-note')];
    const keys = notes.map(note => note.querySelector('.mo-key'));
    const cash = parts.findIndex(part => part.querySelector('.mo-bar__fill'));
    const band = document.createElement('span');
    band.className = 'mo-band';
    band.setAttribute('aria-hidden', 'true');
    sheet.prepend(band);
    const reached = { notes: notes.map(() => false), parts: parts.map(() => false) };
    const update = () => {
      const steps = matchMedia('(min-width: 900px)').matches ? reached.notes : reached.parts;
      const index = steps.lastIndexOf(true);
      keys.forEach((key, i) => key?.classList.toggle('is-on', i === index));
      const part = parts[index];
      if (part) motionKit.set(band, { '--month-band-y': (part.offsetTop - 6) + 'px', '--month-band-s': ((part.offsetHeight + 12) / 100).toFixed(4) });
      sheet.toggleAttribute('data-lit', Boolean(part));
      sheet.toggleAttribute('data-cash', cash >= 0 && index >= cash);
    };
    for (const [name, steps] of Object.entries({ notes, parts })) steps.forEach((step, i) => motionKit.track(step, 'top 58%', 'bottom 58%', progress => {
      reached[name][i] = progress > 0;
      update();
    }));
  });

  // scene-script:services-clarity
  motionKit.scene('services-clarity', () => {
    const list = document.querySelector('#services .sv-slabs');
    const slabs = [...list.querySelectorAll('.sv-slab')];
    motionKit.measure(() => {
      let at = 0;
      slabs.forEach(slab => {
        const height = slab.offsetHeight;
        motionKit.set(slab, { '--services-at': at + 'px', '--services-next': (at + height) + 'px' });
        at += height;
      });
    });
  });

  // scene-script:year-filed
  motionKit.scene('year-filed', () => {
    if (!motionKit.live) return;
    const section = document.getElementById('year');
    const view = section.querySelector('.yr-view');
    const track = section.querySelector('.yr-track');
    const chips = [...track.querySelectorAll('.yr-chip')];
    const line = document.createElement('span');
    line.className = 'yr-line';
    line.setAttribute('aria-hidden', 'true');
    view.append(line);
    view.scrollLeft = 0;
    motionKit.measure(() => {
      const run = Math.max(0, track.scrollWidth - view.clientWidth);
      const lineX = view.clientWidth / 2;
      const box = track.getBoundingClientRect();
      motionKit.set(section, { '--year-run': run + 'px' });
      chips.forEach(chip => {
        const rect = chip.getBoundingClientRect(), width = rect.width || 1;
        const a = rect.left - box.left - lineX, b = a + width;
        const start = Math.max(0, a), end = Math.max(start + 1, b);
        const from = Math.min(1, Math.max(0, -a / width));
        motionKit.set(chip.querySelector('.yr-chip__fill'), { '--year-a': start.toFixed(1) + 'px', '--year-b': end.toFixed(1) + 'px', '--year-from': from.toFixed(4) });
      });
    });
  });

  // scene-script:fees-rise
  motionKit.scene('fees-rise', () => {
    const plans = [...document.querySelectorAll('#fees .fe-plan')];
    motionKit.measure(() => plans.forEach(plan => motionKit.set(plan, { '--fees-rise': (plan.querySelector('.fe-fill')?.offsetHeight || 0) + 'px' })));
  });

  // scene-script:footer-close
  motionKit.scene('footer-close', () => {
    const footer = document.getElementById('footer');
    const year = footer.querySelector('.ft-year');
    motionKit.measure(() => motionKit.set(year, { '--footer-year-x': (-Math.max(0, footer.clientWidth - year.offsetWidth - 40) * 0.6).toFixed(2) + 'px' }));
  });
}
