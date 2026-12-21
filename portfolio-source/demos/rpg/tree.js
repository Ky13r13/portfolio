// Count leaves left to right so uneven stories can use arbitrary scene IDs.
export function drawTree(svg, scenes, path) {
  const positions = new Map();
  let leaves = 0;
  let depth = 0;
  function place(id, level) {
    depth = Math.max(depth, level);
    const children = scenes.get(id).choices.map(c => place(c.next_id, level + 1));
    const column = children.length ? (children[0] + children[1]) / 2 : leaves++;
    positions.set(id, { x: 14 + column * 22, y: 15 + level * 44 });
    return column;
  }
  place(1, 0);
  svg.setAttribute('viewBox', `0 0 ${28 + (leaves - 1) * 22} ${30 + depth * 44}`);
  svg.replaceChildren();
  const route = new Set(path);
  const current = path.at(-1);
  const next = scenes.get(current).choices;
  function shape(tag, attributes, label) {
    const element = document.createElementNS(svg.namespaceURI, tag);
    for (const [key, value] of Object.entries(attributes)) element.setAttribute(key, value);
    if (label) element.textContent = label;
    svg.append(element);
  }
  for (const [id, {x,y}] of positions) {
    for (const { next_id } of scenes.get(id).choices) {
      const child = positions.get(next_id);
      shape('path', { d: `M${x} ${y} C${x} ${y+22} ${child.x} ${y+22} ${child.x} ${child.y}`,
        class: route.has(next_id) ? 'taken' : id === current ? 'option' : '' });
    }
  }
  for (const [id, {x,y}] of positions) {
    const option = next.findIndex(c => c.next_id === id);
    if (option >= 0) {
      shape('circle', {cx:x, cy:y, r:10, class:'letter'});
      shape('text', {x, y:y+4, 'text-anchor':'middle'}, option ? 'B' : 'A');
    } else if (id === current) {
      shape('circle', {cx:x, cy:y, r:8, class:'here'});
      shape('circle', {cx:x, cy:y, r:3, class:'visited'});
    } else if (!scenes.get(id).choices.length) {
      shape('rect', {x:x-3, y:y-3, width:6, height:6});
    } else {
      shape('circle', {cx:x, cy:y, r:4, class:route.has(id) ? 'visited' : ''});
    }
  }
}
