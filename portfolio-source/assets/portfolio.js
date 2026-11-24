(() => {
  const root = document.documentElement;
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');
  const motionAllowed = () => root.dataset.motion ? root.dataset.motion === 'running' : !reducedMotion.matches;

  /* ---------- STL turntable switcher ---------- */
  const modelSwitch = document.querySelector('.model-switch');
  if (modelSwitch) {
    const modelButtons = [...modelSwitch.querySelectorAll('button')];
    modelSwitch.hidden = false;
    for (const button of modelButtons) {
      button.addEventListener('click', () => {
        for (const option of modelButtons) {
          const figure = document.getElementById(option.getAttribute('aria-controls'));
          const active = option === button;
          figure.hidden = !active;
          option.setAttribute('aria-pressed', String(active));
          const video = figure.querySelector('video');
          if (!active) video.pause();
          else syncVideo(video);
        }
      });
    }
  }

  /* ---------- Muted loops play only while visible ---------- */
  const loops = [...document.querySelectorAll('video.autoplay')];
  const visible = new WeakSet();

  function syncVideo(video) {
    const shown = visible.has(video) && !video.closest('[hidden]') && !document.hidden;
    if (shown && motionAllowed()) {
      video.play().catch(error => {
        if (error.name !== 'AbortError' && error.name !== 'NotAllowedError') console.error(error);
      });
    } else {
      video.pause();
    }
  }
  const syncAll = () => loops.forEach(syncVideo);

  if ('IntersectionObserver' in window) {
    const videoWatch = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (entry.isIntersecting) visible.add(entry.target);
        else visible.delete(entry.target);
        syncVideo(entry.target);
      }
    }, {threshold: .25});
    loops.forEach(video => videoWatch.observe(video));
  }
  document.addEventListener('visibilitychange', syncAll);
  reducedMotion.addEventListener('change', syncAll);
  // motion.js toggles data-motion on <html>; follow it.
  new MutationObserver(syncAll).observe(root, {attributes: true, attributeFilter: ['data-motion']});

  /* ---------- Scroll reveals ---------- */
  const reveals = [...document.querySelectorAll('.reveal')];
  if ('IntersectionObserver' in window && !reducedMotion.matches) {
    root.classList.add('can-reveal');
    const revealWatch = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        const el = entry.target;
        el.classList.add('is-in');
        revealWatch.unobserve(el);
        // Hand transitions back to the element's own hover styles.
        setTimeout(() => el.classList.add('settled'), 950 + parseInt(el.style.getPropertyValue('--stagger') || 0, 10));
      }
    }, {rootMargin: '0px 0px -8% 0px', threshold: .08});
    // Stagger siblings that enter together.
    const groups = new Map();
    for (const el of reveals) {
      const siblings = groups.get(el.parentElement) || [];
      el.style.setProperty('--stagger', `${Math.min(siblings.length, 6) * 70}ms`);
      siblings.push(el);
      groups.set(el.parentElement, siblings);
      revealWatch.observe(el);
    }
  }

  /* ---------- Cursor spotlight on cards ---------- */
  const lit = '.tile, .side-card, .career-projects a, .course-library a, .skill-card';
  document.addEventListener('pointermove', event => {
    if (!finePointer.matches) return;
    const card = event.target.closest(lit);
    if (!card) return;
    const box = card.getBoundingClientRect();
    card.style.setProperty('--mx', `${event.clientX - box.left}px`);
    card.style.setProperty('--my', `${event.clientY - box.top}px`);
  }, {passive: true});

  /* ---------- Header state ---------- */
  const header = document.querySelector('.site-header');
  const onScroll = () => header?.classList.toggle('is-scrolled', window.scrollY > 40);
  window.addEventListener('scroll', onScroll, {passive: true});
  onScroll();

  /* ---------- Active nav link ---------- */
  const navLinks = [...document.querySelectorAll('.header-inner nav a[href^="#"]')];
  const sections = navLinks.map(link => document.querySelector(link.getAttribute('href'))).filter(Boolean);
  if ('IntersectionObserver' in window && sections.length) {
    const navWatch = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        for (const link of navLinks) {
          link.classList.toggle('is-current', link.getAttribute('href') === `#${entry.target.id}`);
        }
      }
    }, {rootMargin: '-45% 0px -50% 0px'});
    sections.forEach(section => navWatch.observe(section));
  }
})();
