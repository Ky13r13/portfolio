(() => {
  const map = document.querySelector('.skill-map');
  const viewport = map.querySelector('.map-window');
  const sheet = map.querySelector('.map-sheet');
  const world = map.querySelector('.map-world');
  const svg = map.querySelector('svg');
  const evidence = map.querySelector('.map-evidence');
  const source = document.querySelector('.skill-panels');
  const colors = ['#76dbcc', '#efbb82', '#a7b6ff', '#e5a6dc'];
  let zoom = 1;
  let focusedBranch = -1;
  const core = world.querySelector('.map-core');
  core.addEventListener('click', () => focusBranch(-1));
  evidence.querySelector('.map-evidence-body').addEventListener('click', event => {
    if (event.target.closest('a')) evidence.close();
  });

  function node(tag, className, text) {
    const el = document.createElement(tag);
    el.className = className;
    el.textContent = text;
    return el;
  }

  function edge(color) {
    const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    path.setAttribute('stroke', color);
    svg.append(path);
    return path;
  }

  // Add course evidence to existing project skills and create course-only nodes.
  for (const [key, skill] of coursework.skills) {
    const panel = source.querySelector('#skills-' + skill.branch);
    let row = panel.querySelector('[data-skill="' + key + '"]');
    if (!row) {
      row = node('details', 'course-only');
      row.dataset.skill = key;
      row.append(node('summary', '', skill.label));
      panel.append(row);
    }
    const courses = node('ul', 'map-courses');
    for (const course of skill.courses) {
      const item = document.createElement('li');
      const link = node('a', '', course.code + ' · ' + course.name);
      link.href = 'classes/curriculum-skills.html#' + course.slug;
      item.append(link);
      courses.append(item);
    }
    row.append(node('h4', '', 'Related coursework'), courses);
  }

  const branches = [...source.children].map((panel, index) => {
    const color = colors[index];
    const label = node('button', 'map-branch', panel.querySelector('h3').textContent);
    label.type = 'button';
    label.setAttribute('aria-pressed', 'false');
    label.addEventListener('click', () => focusBranch(focusedBranch === index ? -1 : index));
    label.style.setProperty('--branch', color);
    world.append(label);
    const trunk = edge(color);
    const skills = [...panel.querySelectorAll('details')].map(row => {
      const summary = row.querySelector('summary');
      const name = summary.firstChild.textContent.trim();
      const rating = summary.querySelector('.skill-rating')?.textContent;
      const button = node('button', 'map-skill', name);
      button.type = 'button';
      if (row.dataset.skill) button.id = 'skill-' + row.dataset.skill;
      button.style.setProperty('--branch', color);
      button.setAttribute('aria-controls', evidence.id);
      button.setAttribute('aria-pressed', 'false');
      button.setAttribute('aria-haspopup', 'dialog');
      if (rating) button.append(node('span', 'map-rating', rating));
      world.append(button);
      const path = edge(color);
      for (const [enter, leave] of [['pointerenter','pointerleave'], ['focus','blur']]) {
        const state = enter === 'focus' ? 'key-preview' : 'preview';
        button.addEventListener(enter, () => [trunk, path].forEach(el => el.classList.add(state)));
        button.addEventListener(leave, () => [trunk, path].forEach(el => el.classList.remove(state)));
      }
      button.addEventListener('click', () => {
        for (const skill of world.querySelectorAll('.map-skill')) {
          skill.setAttribute('aria-pressed', String(skill === button));
        }
        svg.querySelectorAll('.active').forEach(el => el.classList.remove('active'));
        trunk.classList.add('active');
        path.classList.add('active');
        evidence.style.setProperty('--branch', color);
        const heading = node('h3', '', name);
        heading.id = 'skill-evidence-title';
        const meta = node('p', 'map-meta', label.textContent);
        if (rating) meta.append(' · Self-rated ' + rating);
        if (row.classList.contains('course-only')) meta.append(' · Coursework');
        const content = [...row.children].filter(el => el !== summary).map(el => el.cloneNode(true));
        const body = evidence.querySelector('.map-evidence-body');
        body.replaceChildren(meta, heading, ...content);
        for (const link of body.querySelectorAll('a[data-image]')) {
          const image = document.createElement('img');
          image.alt = '';
          image.src = link.dataset.image;
          link.prepend(image);
        }
        evidence.showModal();
        evidence.scrollTop = 0;
      });
      return {button, path};
    });
    return {label, trunk, skills};
  });

  function focusBranch(index) {
    const nodes = [...world.querySelectorAll('button')];
    for (const element of nodes) element.getAnimations().forEach(animation => animation.cancel());
    const positions = nodes.map(element => element.getBoundingClientRect());
    focusedBranch = index;
    zoom = 1;
    draw();
    viewport.scrollTo(0, 0);
    if (document.documentElement.dataset.motion === 'paused' ||
        window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const scale = world.getBoundingClientRect().width / world.offsetWidth;
    nodes.forEach((element, i) => {
      if (element.hidden) return;
      const last = element.getBoundingClientRect();
      const first = positions[i];
      const from = first.width ? {
        translate: `${(first.x - last.x) / scale}px ${(first.y - last.y) / scale}px`
      } : {opacity: 0};
      element.animate([from, {translate: '0px 0px', opacity: 1}], {duration: 220, easing: 'ease-out'});
    });
  }

  function place(el, [x, y]) {
    el.style.left = x + 'px';
    el.style.top = y + 'px';
  }

  function draw() {
    const portrait = viewport.clientWidth < 620;
    const width = portrait ? 400 : 1080;
    const focused = focusedBranch >= 0;
    const count = Math.max(...branches.map(branch => branch.skills.length));
    const rows = focused ? Math.ceil(branches[focusedBranch].skills.length / 2) : count;
    const height = focused
      ? Math.max(portrait ? 420 : 490, rows * 84 + (portrait ? 120 : 0))
      : count * 152 + (portrait ? 240 : 86);
    const center = [width / 2, height / 2];
    const scale = viewport.clientWidth / width * zoom;
    world.classList.toggle('portrait', portrait);
    world.style.width = width + 'px';
    world.style.height = height + 'px';
    world.style.transform = 'scale(' + scale + ')';
    sheet.style.width = width * scale + 'px';
    sheet.style.height = height * scale + 'px';
    viewport.style.height = height * viewport.clientWidth / width + 'px';
    core.textContent = focused ? 'All skills' : 'Engineering';
    place(core, focused && portrait ? [67, 54] : center);
    branches.forEach(({label, trunk, skills}, i) => {
      const hidden = focused && focusedBranch !== i;
      label.hidden = hidden;
      trunk.style.display = hidden || focused ? 'none' : '';
      label.setAttribute('aria-pressed', String(focusedBranch === i));
      const side = i === 0 || i === 3 ? -1 : 1;
      const vertical = i < 2 ? -1 : 1;
      const bx = center[0] + side * (portrait ? 102 : 158);
      const by = center[1] + vertical * (portrait ? 82 : 104);
      const origin = focused ? [center[0], center[1] - (portrait ? 68 : 106)] : [bx, by];
      if (focused && portrait) origin.splice(0, 2, 268, 55);
      place(label, origin);
      trunk.setAttribute('d', 'M ' + center.join(' ') + ' L ' + bx + ' ' + by);
      skills.forEach(({button, path}, j) => {
        button.hidden = hidden;
        path.style.display = hidden ? 'none' : '';
        if (hidden) return;
        if (focused) {
          const left = j % 2 === 0;
          const x = center[0] + (left ? -1 : 1) * (portrait ? 117 : 322);
          const row = (Math.floor(j / 2) + .5) / Math.ceil(skills.length / 2);
          const y = portrait ? 120 + row * (height - 120) : row * height;
          place(button, [x, y]);
          const mid = (origin[0] + x) / 2;
          path.setAttribute('d', `M ${origin.join(' ')} C ${mid} ${origin[1]}, ${mid} ${y}, ${x} ${y}`);
          return;
        }
        const t = (j + .5) / skills.length;
        const y = center[1] + vertical * ((portrait ? 112 : 24) + t * (height / 2 - (portrait ? 120 : 42)));
        const x = portrait ? center[0] + side * 116 :
          center[0] + side * (223 + 184 * Math.cos(t * Math.PI / 2));
        place(button, [x, y]);
        const bend = portrait ? (bx < center[0] ? 184 : 216) : (bx + x) / 2;
        if (portrait) {
          const exit = bend + (bx < center[0] ? -7 : 7);
          path.setAttribute('d', `M ${bx} ${by} H ${bend} V ${y} H ${exit} L ${x} ${y}`);
          return;
        }
        path.setAttribute('d', 'M '+bx+' '+by+' C '+bend+' '+by+', '+bend+' '+y+', '+x+' '+y);
      });
    });
    viewport.toggleAttribute('data-pannable', zoom > 1);
    map.querySelector('output').textContent = Math.round(zoom * 100) + '%';
    map.querySelector('[data-zoom="out"]').disabled = zoom === 1;
    map.querySelector('[data-zoom="in"]').disabled = zoom === 3;
  }

  map.querySelector('.map-toolbar').addEventListener('click', event => {
    const action = event.target.dataset.zoom;
    if (!action) return;
    if (action === 'fit') {
      focusBranch(-1);
      return;
    }
    const previous = zoom;
    const x = viewport.scrollLeft + viewport.clientWidth / 2;
    const y = viewport.scrollTop + viewport.clientHeight / 2;
    zoom = zoom + (action === 'in' ? .5 : -.5);
    draw();
    viewport.scrollTo(x * zoom / previous - viewport.clientWidth / 2,
                      y * zoom / previous - viewport.clientHeight / 2);
  });
  let drag;
  viewport.addEventListener('pointerdown', event => {
    if (event.pointerType !== 'mouse' || event.button !== 0 || zoom === 1 || event.target.closest('button')) return;
    drag = {x: event.clientX, y: event.clientY, left: viewport.scrollLeft, top: viewport.scrollTop};
    viewport.setPointerCapture(event.pointerId);
    event.preventDefault();
  });
  viewport.addEventListener('pointermove', event => {
    if (drag) viewport.scrollTo(drag.left + drag.x - event.clientX, drag.top + drag.y - event.clientY);
  });
  viewport.addEventListener('pointerup', () => { drag = null; });
  viewport.addEventListener('lostpointercapture', () => { drag = null; });
  source.hidden = true;
  map.hidden = false;
  draw();
  function openLinkedSkill() {
    if (!location.hash.startsWith('#skill-')) return;
    const button = document.getElementById(location.hash.slice(1));
    if (!button || !button.matches('.map-skill')) return;
    const index = branches.findIndex(branch => branch.skills.some(skill => skill.button === button));
    focusBranch(index);
    button.scrollIntoView({ block: 'center', behavior: 'instant' });
    button.focus({ preventScroll: true });
    button.click();
  }
  evidence.addEventListener('close', () => {
    if (location.hash.startsWith('#skill-')) history.replaceState(null, '', '#skills');
  });
  window.addEventListener('hashchange', openLinkedSkill);
  openLinkedSkill();
  new ResizeObserver(draw).observe(map.querySelector('.map-toolbar'));
})();
