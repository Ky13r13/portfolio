(() => {
  const list = document.querySelector('#course-list');
  const nav = document.querySelector('.curriculum .case-nav');
  const input = document.querySelector('#course-search');
  const status = document.querySelector('#course-count');
  const normalize = text => text.toLowerCase().replace(/[^a-z0-9+]/g, '');

  function append(parent, tag, text) {
    const element = document.createElement(tag);
    if (text) element.textContent = text;
    parent.append(element);
    return element;
  }

  const dateFormat = new Intl.DateTimeFormat('en-US', {
    month: 'short', day: 'numeric', year: 'numeric', timeZone: 'UTC'
  });

  const sections = coursework.subjects.map(({ id, title, courses }) => {
    const jump = append(nav, 'a', title);
    jump.href = '#' + id;
    const section = append(list, 'section');
    section.id = id;
    append(section, 'h2', title);
    const rows = courses.map(course => {
      const row = append(section, 'article');
      row.id = course.slug;
      const heading = append(row, 'h3');
      append(heading, 'span', course.code);
      append(heading, 'strong', course.name);
      append(row, 'p', course.description);
      const links = append(row, 'div');
      links.className = 'course-skills';
      for (const key of course.keys) {
        const skill = coursework.skills.get(key);
        const link = append(links, 'a', skill.label);
        link.href = '../index.html#skill-' + key;
        link.className = skill.branch;
      }
      if (course.url) {
        const work = append(row, 'a', course.link + ' ↗');
        work.href = course.url;
        work.className = 'course-work';
      }
      const note = append(row, 'small', 'Last updated ');
      note.className = 'last-updated';
      const date = append(note, 'time', dateFormat.format(new Date(course.updated)));
      date.dateTime = course.updated;
      return { row, terms: normalize([title, course.code, course.name, course.description, links.textContent].join(' ')) };
    });
    return { section, jump, rows };
  });

  function filter() {
    const query = normalize(input.value);
    let total = 0;
    for (const { section, jump, rows } of sections) {
      let count = 0;
      for (const { row, terms } of rows) {
        row.hidden = !terms.includes(query);
        if (!row.hidden) count++;
      }
      section.hidden = jump.hidden = !count;
      total += count;
    }
    status.textContent = total ? total + (total === 1 ? ' entry' : ' entries') : 'No matches. Try a course number or a different skill.';
  }

  function revealTarget() {
    const target = document.getElementById(location.hash.slice(1));
    if (!target || !list.contains(target)) return;
    if (target.closest('[hidden]')) {
      input.value = '';
      filter();
    }
    target.scrollIntoView({ behavior: 'instant' });
  }

  input.addEventListener('input', filter);
  window.addEventListener('hashchange', revealTarget);
  filter();
  revealTarget();
})();
