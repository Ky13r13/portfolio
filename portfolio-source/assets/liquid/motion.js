(() => {
  const root = document.documentElement;
  const toggle = document.querySelector('.motion-toggle');
  const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
  // Local-file previews have no shared web origin for a session preference.
  const storage = location.protocol === 'file:' ? null : window.sessionStorage;
  let choice = storage?.getItem('portfolio-ambient-motion');
  let running;
  const scenes = new Map();
  let loader;
  let scrollFrame = 0;

  function updatePolarization() {
    scrollFrame = 0;
    if (!running || preference.matches || document.hidden) return;
    for (const [canvas, scene] of scenes) {
      const { top, bottom, height } = canvas.getBoundingClientRect();
      if (bottom <= 0 || top >= innerHeight) continue;
      const progress = (innerHeight - top) / (innerHeight + height);
      scene.setOptions({ analyzer: Math.PI / 2 - .48 * progress });
    }
  }

  function schedulePolarization() {
    if (running && !preference.matches && !scrollFrame) {
      scrollFrame = requestAnimationFrame(updatePolarization);
    }
  }

  function prismMotion() {
    return choice ? (running ? 'playing' : 'paused') : 'auto';
  }

  // Case pages get a decorative prism behind the title; the homepage places its own hosts.
  function prismHosts() {
    const hosts = [...document.querySelectorAll('[data-prism]')];
    const caseMain = document.querySelector('.case-main');
    if (!hosts.length && caseMain) {
      const host = document.createElement('div');
      host.className = 'case-prism';
      host.dataset.prism = '';
      caseMain.prepend(host);
      hosts.push(host);
    }
    return hosts;
  }

  // Each host is an empty placeholder that the WebGL canvas replaces. Without WebGL it stays empty.
  async function mountPrisms() {
    const hosts = prismHosts();
    if (!hosts.length || location.protocol === 'file:') return;
    try {
      const { createGlass, presets } = await import('../../glass/index.js');
      function mount(host) {
        const steer = host.dataset.prism === 'steer';
        const canvas = document.createElement('canvas');
        canvas.className = `prism ${host.className}`.trim();
        if (steer) {
          canvas.tabIndex = 0;
          canvas.setAttribute('aria-label', 'Prism light patterns. Use the arrow keys to steer.');
        } else {
          canvas.setAttribute('aria-hidden', 'true');
        }
        host.replaceWith(canvas);
        try {
          scenes.set(canvas, createGlass(canvas, {
            ...presets.prism,
            motion: prismMotion(),
            speed: steer ? 0.21 : 0.15,
            yaw: steer ? -0.28 : 0.42,
            maxPixels: steer ? 300000 : 110000
          }));
        } catch (error) {
          canvas.replaceWith(host);
          console.warn('Prism unavailable. Showing the page without it.', error);
        }
      }
      loader = new IntersectionObserver(entries => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          loader.unobserve(entry.target);
          mount(entry.target);
        }
        schedulePolarization();
      }, { rootMargin: '240px' });
      for (const host of hosts) loader.observe(host);
      window.addEventListener('scroll', schedulePolarization, { passive: true });
    } catch (error) {
      console.warn('Prism unavailable. Showing the page without it.', error);
    }
  }

  function syncMotion() {
    running = choice === 'running' || (choice !== 'paused' && !preference.matches);
    root.dataset.motion = running ? 'running' : 'paused';
    for (const scene of scenes.values()) scene.setOptions({ motion: prismMotion() });
    schedulePolarization();
    toggle.ariaLabel = running ? 'Pause ambient motion' : 'Resume ambient motion';
    toggle.title = toggle.ariaLabel;
  }

  toggle.addEventListener('click', () => {
    choice = running ? 'paused' : 'running';
    storage?.setItem('portfolio-ambient-motion', choice);
    syncMotion();
  });
  preference.addEventListener('change', syncMotion);
  document.addEventListener('visibilitychange', syncMotion);
  mountPrisms().then(syncMotion);
  window.addEventListener('pagehide', event => {
    if (event.persisted) return;
    loader?.disconnect();
    window.removeEventListener('scroll', schedulePolarization);
    cancelAnimationFrame(scrollFrame);
    for (const scene of scenes.values()) scene.dispose();
    scenes.clear();
  });
  toggle.hidden = false;
  syncMotion();
})();
