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

// Subtle reveal on scroll: content below the fold fades up once as it enters view.
{
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!reduce && 'IntersectionObserver' in window) {
    const SEL = '.section-head, .thesis-card, .pillar, .step, .engage-card, .ins-card, .fmt, .role-col, .who-card, .who-img, .values-pics, .values-body, .pl-banner, .pl-cols, .meet-card, .md-step, .md-gantt, .md-out, .in-feature, .in-item, .in-pub, .commit-tile, .ways-x, .pt-why, .ct-grid, .ct-faq-pic, .ct-faq, .ct-visit-text, .ct-visit-pic, .cta-img .wrap';
    const done = el => {
      el.classList.remove('rv', 'in');
      el.style.transitionDelay = '';
    };
    const io = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (!e.isIntersecting) return;
        const el = e.target;
        io.unobserve(el);
        el.classList.add('in');
        setTimeout(() => done(el), 1200 + (parseInt(el.style.transitionDelay) || 0));
      });
    }, { rootMargin: '0px 0px -8% 0px' });
    document.querySelectorAll(SEL).forEach(el => {
      if (el.getBoundingClientRect().top < window.innerHeight * 0.92) return;
      const sibs = [...el.parentElement.children].filter(c => c.matches(SEL));
      el.style.transitionDelay = Math.min(sibs.indexOf(el), 3) * 90 + 'ms';
      el.classList.add('rv');
      io.observe(el);
    });
  }
}

// Events slider: one event at a time, with previous/next controls and swipe.
document.querySelectorAll('.ev-slider').forEach(slider => {
  const slides = [...slider.querySelectorAll('.ev-slide')];
  const count = slider.querySelector('.ev-count b');
  let i = 0;
  const show = n => {
    i = (n + slides.length) % slides.length;
    slides.forEach((s, k) => {
      const on = k === i;
      s.classList.toggle('is-on', on);
      s.setAttribute('aria-hidden', on ? 'false' : 'true');
      s.querySelectorAll('a').forEach(a => on ? a.removeAttribute('tabindex') : a.setAttribute('tabindex', '-1'));
      if (on) s.querySelectorAll('img[loading="lazy"]').forEach(img => img.loading = 'eager');
    });
    if (count) count.textContent = i + 1;
  };
  slider.querySelector('.ev-prev')?.addEventListener('click', () => show(i - 1));
  slider.querySelector('.ev-next')?.addEventListener('click', () => show(i + 1));
  let x0 = null;
  slider.addEventListener('pointerdown', e => { x0 = e.clientX; });
  slider.addEventListener('pointerup', e => {
    if (x0 === null) return;
    const dx = e.clientX - x0; x0 = null;
    if (Math.abs(dx) > 50) show(i + (dx < 0 ? 1 : -1));
  });
});
