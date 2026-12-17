{
  const header = document.querySelector('.header');
  const btn = header.querySelector('.menu-btn');
  const setOpen = open => {
    header.classList.toggle('open', open);
    btn.setAttribute('aria-expanded', open);
    btn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  };
  btn.addEventListener('click', () => setOpen(!header.classList.contains('open')));
  header.querySelectorAll('.nav a').forEach(a => a.addEventListener('click', () => setOpen(false)));
  addEventListener('keydown', e => { if (e.key === 'Escape') setOpen(false); });
}

{
  const links = [...document.querySelectorAll('.toc a')];
  if (links.length) {
    const io = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (e.isIntersecting) links.forEach(a => a.classList.toggle('on', a.getAttribute('href') === '#' + e.target.id));
      });
    }, { rootMargin: '-30% 0px -60% 0px' });
    links.forEach(a => { const t = document.querySelector(a.getAttribute('href')); if (t) io.observe(t); });
  }
}

{
  const btns = [...document.querySelectorAll('.in-filter button')];
  const items = [...document.querySelectorAll('.in-item')];
  btns.forEach(b => b.addEventListener('click', () => {
    const f = b.dataset.filter;
    btns.forEach(x => { const on = x === b; x.classList.toggle('on', on); x.setAttribute('aria-pressed', on); });
    items.forEach(i => { i.hidden = f !== 'all' && i.dataset.type !== f; });
  }));
}

{
  const tabs = [...document.querySelectorAll('.ways-tabs [role="tab"]')];
  const select = t => tabs.forEach(x => {
    const on = x === t;
    x.classList.toggle('on', on);
    x.setAttribute('aria-selected', on);
    x.tabIndex = on ? 0 : -1;
    document.getElementById(x.getAttribute('aria-controls')).classList.toggle('on', on);
  });
  tabs.forEach((t, i) => {
    t.addEventListener('click', () => select(t));
    t.addEventListener('keydown', e => {
      const d = e.key === 'ArrowDown' || e.key === 'ArrowRight' ? 1 : e.key === 'ArrowUp' || e.key === 'ArrowLeft' ? -1 : 0;
      if (!d) return;
      e.preventDefault();
      const n = tabs[(i + d + tabs.length) % tabs.length];
      select(n); n.focus();
    });
  });
}

{
  const qs = [...document.querySelectorAll('.ct-q')];
  qs.forEach(d => d.addEventListener('toggle', () => {
    if (d.open) qs.forEach(o => { if (o !== d) o.open = false; });
  }));
}
