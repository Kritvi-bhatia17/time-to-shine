// Carbon component mapper for Figma. Reads the selected frames or screenshots and draws the mapped picture beside them.
figma.showUI(__html__, { width: 400, height: 640, themeColors: false });
const LIMIT = 12000, BLUE = { r: 15 / 255, g: 98 / 255, b: 254 / 255 }, AMBER = { r: 142 / 255, g: 106 / 255, b: 0 }, WHITE = { r: 1, g: 1, b: 1 }, INK = { r: 22 / 255, g: 22 / 255, b: 22 / 255 }, GREY = { r: 82 / 255, g: 82 / 255, b: 82 / 255 };
let count = 0;
const send = m => figma.ui.postMessage(m);
const paint = c => [{ type: 'SOLID', color: c }];

const solid = list => {
  if (!Array.isArray(list)) return null;
  const p = list.filter(f => f.visible !== false && (f.opacity === undefined || f.opacity > 0.1)).pop();
  if (!p) return null;
  if (p.type === 'SOLID') return [p.color.r * 255, p.color.g * 255, p.color.b * 255, p.opacity === undefined ? 1 : p.opacity];
  return [128, 128, 200, 1];
};
const hasPicture = n => Array.isArray(n.fills) && n.fills.some(f => f.type === 'IMAGE' && f.visible !== false);
// A screenshot is a picture with no text layers. Anything with text layers is a design.
const isShot = n => {
  if (hasPicture(n) && !('children' in n && n.children.length)) return true;
  return 'findOne' in n && !n.findOne(c => c.type === 'TEXT') && (hasPicture(n) || !!n.findOne(hasPicture));
};
const flat = list => list.reduce((a, n) => a.concat(n.type === 'SECTION' ? flat(n.children) : n), []);

async function chosen() {
  const out = [];
  for (let n of flat(Array.from(figma.currentPage.selection))) {
    let top = n;
    while (top.parent && top.parent.type !== 'PAGE') { if (top.getPluginData('cm-source')) break; top = top.parent; }
    const id = top.getPluginData('cm-source');
    if (id) n = await figma.getNodeByIdAsync(id);
    if (n && n.absoluteBoundingBox && n.absoluteBoundingBox.width >= 40 && n.absoluteBoundingBox.height >= 40 && (isShot(n) || 'children' in n) && !out.some(o => o.id === n.id)) out.push(n);
  }
  return out.slice(0, 10);
}
async function tell() {
  const list = await chosen();
  send({ type: 'selection', items: list.map(n => ({ name: n.name, shot: isShot(n) })) });
}

async function read(node, ox, oy) {
  if (node.visible === false || count >= LIMIT) return null;
  count++;
  const b = node.absoluteBoundingBox;
  const out = { i: node.id, n: node.name, t: node.type, b: b ? [b.x - ox, b.y - oy, b.width, b.height] : [0, 0, 0, 0] };
  if (node.type === 'TEXT') { out.s = node.characters.slice(0, 200); return out; }
  out.f = solid(node.fills);
  out.k = !!solid(node.strokes);
  out.r = typeof node.cornerRadius === 'number' ? node.cornerRadius : 0;
  out.e = Array.isArray(node.effects) && node.effects.some(e => e.type === 'DROP_SHADOW' && e.visible !== false);
  if (node.type === 'INSTANCE') {
    const m = await node.getMainComponentAsync();
    if (m) {
      const isSet = m.parent && m.parent.type === 'COMPONENT_SET';
      out.m = isSet ? m.parent.name : m.name;
      if (isSet) out.p = m.name;
    }
  }
  if ('children' in node) {
    out.c = [];
    for (const k of node.children) { const r = await read(k, ox, oy); if (r) out.c.push(r); }
  }
  return out;
}

// What an exported picture covers, which can be larger than the layer when it has a shadow
const area = n => n.absoluteRenderBounds || n.absoluteBoundingBox;

async function map() {
  const list = await chosen(), pages = [];
  if (!list.length) return send({ type: 'pages', pages });
  count = 0;
  for (const n of list) {
    const b = n.absoluteBoundingBox, a = area(n);
    if (isShot(n)) {
      const jpg = await n.exportAsync({ format: 'JPG', constraint: { type: 'SCALE', value: Math.min(2, 1568 / Math.max(a.width, a.height)) } });
      pages.push({ source: n.id, name: n.name, shot: true, jpg, w: a.width, h: a.height, x: a.x - b.x, y: a.y - b.y });
    } else pages.push({ source: n.id, name: n.name, tree: await read(n, b.x, b.y) });
  }
  send({ type: 'pages', pages, cut: count >= LIMIT });
}

async function place(m) {
  const at = figma.viewport.center, rect = figma.createRectangle(), k = m.w > 1600 ? 0.5 : 1;
  rect.name = m.name;
  rect.resize(m.w * k, m.h * k);
  rect.fills = [{ type: 'IMAGE', scaleMode: 'FILL', imageHash: figma.createImage(m.bytes).hash }];
  figma.currentPage.appendChild(rect);
  let right = -Infinity;
  for (const n of figma.currentPage.children) if (n !== rect && n.absoluteBoundingBox) right = Math.max(right, n.absoluteBoundingBox.x + n.absoluteBoundingBox.width);
  rect.x = right === -Infinity ? Math.round(at.x - rect.width / 2) : Math.round(right + 120);
  rect.y = Math.round(at.y - rect.height / 2);
  figma.viewport.scrollAndZoomIntoView([rect]);
  figma.currentPage.selection = [rect];
  if (m.items) send({ type: 'pages', pages: [{ source: rect.id, name: m.name, items: m.items, w: rect.width, h: rect.height }] });
  else await tell();
}

let fonts;
async function font() {
  if (fonts) return fonts;
  for (const f of [['IBM Plex Sans', 'SemiBold', 'Regular'], ['Inter', 'Semi Bold', 'Regular'], ['Roboto', 'Bold', 'Regular']]) {
    try {
      const bold = { family: f[0], style: f[1] }, normal = { family: f[0], style: f[2] };
      await figma.loadFontAsync(bold); await figma.loadFontAsync(normal);
      return fonts = { bold, normal };
    } catch (e) { /* try the next one */ }
  }
  throw new Error('font');
}
function write(text, size, name, color) {
  const t = figma.createText();
  t.fontName = name; t.fontSize = size; t.fills = paint(color); t.characters = text;
  return t;
}
function plain(name, w, h) {
  const f = figma.createFrame();
  f.name = name; f.fills = []; f.clipsContent = false; f.resize(Math.max(1, w), Math.max(1, h));
  return f;
}

const marks = {};
async function draw(m) {
  const src = await figma.getNodeByIdAsync(m.source);
  if (!src || !src.absoluteBoundingBox) return send({ type: 'gone' });
  const f = await font(), b = src.absoluteBoundingBox, a = area(src);
  const png = await src.exportAsync({ format: 'PNG', constraint: { type: 'SCALE', value: Math.min(2, 4000 / Math.max(a.width, a.height)) } });
  const old = figma.currentPage.children.find(n => n.getPluginData('cm-source') === m.source);
  const size = Math.max(9, Math.min(48, Math.round(b.width / 105))), pad = size * 2, side = size * 24, line = Math.max(1, size / 7);
  const board = figma.createFrame();
  try { fillBoard(); } catch (e) { board.remove(); throw e; }
  function fillBoard() {
  board.name = 'Carbon mapping: ' + m.name;
  board.setPluginData('cm-source', m.source);
  board.fills = paint(WHITE); board.strokes = paint({ r: .88, g: .88, b: .88 });
  figma.currentPage.appendChild(board);

  const title = write(m.name, size * 1.6, f.bold, INK);
  board.appendChild(title); title.x = pad; title.y = pad;
  const top = pad * 1.5 + title.height;
  const shot = figma.createRectangle();
  shot.name = 'Screen'; shot.resize(a.width, a.height);
  shot.fills = [{ type: 'IMAGE', scaleMode: 'FILL', imageHash: figma.createImage(png).hash }];
  board.appendChild(shot); shot.x = pad + a.x - b.x; shot.y = top + a.y - b.y;

  const layer = plain('Matches', b.width, b.height);
  board.appendChild(layer); layer.x = pad; layer.y = top;
  const names = [], ids = [];
  for (const it of m.items.slice().sort((p, q) => q.box[2] * q.box[3] - p.box[2] * p.box[3])) {
    const r = figma.createRectangle(), color = it.low ? AMBER : BLUE;
    r.name = it.n + ' ' + it.name; r.resize(Math.max(1, it.box[2]), Math.max(1, it.box[3]));
    r.fills = []; r.strokes = paint(color); r.strokeWeight = line; r.strokeAlign = 'INSIDE';
    layer.appendChild(r); r.x = it.box[0]; r.y = it.box[1];
    ids[it.i] = r.id; names.push([it, color]);
  }
  const taken = [];
  for (const pair of names.reverse()) {
    const it = pair[0], tag = plain(it.n + ' ' + it.name, 10, 10), t = write(it.n + ' ' + it.name, size, f.bold, WHITE);
    tag.fills = paint(pair[1]); tag.appendChild(t); t.x = size / 3; t.y = 0; tag.resize(t.width + size / 1.5, t.height);
    layer.appendChild(tag);
    const l = it.box[0], y0 = it.box[1], r = l + it.box[2], y1 = y0 + it.box[3], tw = tag.width, th = tag.height;
    const fits = p => p[0] >= 0 && p[1] >= 0 && p[0] + tw <= b.width && p[1] + th <= b.height && !taken.some(q => p[0] < q[2] && q[0] < p[0] + tw && p[1] < q[3] && q[1] < p[1] + th);
    const at = [[l, y0 - th], [r - tw, y0 - th], [l, y1], [r - tw, y1], [l, y0], [r - tw, y0], [r, y0], [l - tw, y0]].find(fits) || [Math.max(0, Math.min(l, b.width - tw)), Math.max(0, Math.min(y0, b.height - th))];
    tag.x = at[0]; tag.y = at[1]; taken.push([at[0], at[1], at[0] + tw, at[1] + th]);
  }

  const list = plain('Components', side, 10), left = b.width + pad * 2;
  board.appendChild(list); list.x = left; list.y = top;
  let y = 0;
  for (const g of m.groups) {
    const head = write(g.n + '  ' + g.name + (g.count > 1 ? ' \u00d7 ' + g.count : ''), size * 1.15, f.bold, INK), sub = write(g.text, size, f.normal, g.low ? AMBER : GREY);
    for (const t of [head, sub]) { list.appendChild(t); t.textAutoResize = 'HEIGHT'; t.resize(side, t.height); t.x = 0; t.y = y; y += t.height + size / 4; }
    y += size;
  }
  list.resize(side, Math.max(1, y));
  board.resize(left + side + pad, top + Math.max(b.height, y) + pad);
  board.x = old ? old.x : Math.round(b.x + b.width + 80);
  board.y = old ? old.y : Math.round(b.y);
  if (old) old.remove();
  else {
    // Move past anything already standing there
    for (let i = 0; i < 200; i++) {
      const hit = figma.currentPage.children.find(n => n !== board && n.absoluteBoundingBox && n.x < board.x + board.width && n.x + n.width > board.x && n.y < board.y + board.height && n.y + n.height > board.y);
      if (!hit) break;
      board.x = Math.round(hit.x + hit.width + 80);
    }
  }
  marks[m.source] = ids;
  }
  if (m.first) figma.viewport.scrollAndZoomIntoView([board]);
  figma.commitUndo();
  send({ type: 'drawn' });
}

async function show(m) {
  const n = await figma.getNodeByIdAsync(m.node || (marks[m.source] || [])[m.i] || '');
  if (!n || n.removed) return;
  const now = figma.currentPage.selection;
  if (now.length !== 1 || now[0].id !== n.id) { quiet = true; figma.currentPage.selection = [n]; }
  figma.viewport.scrollAndZoomIntoView([n]);
}

let quiet = false, line = Promise.resolve();
const then = job => { line = line.then(job).catch(e => { console.error(e); send({ type: 'failed' }); }); };
figma.on('selectionchange', () => { if (quiet) { quiet = false; return; } tell(); });
figma.on('currentpagechange', () => tell());
figma.ui.onmessage = m => {
  if (m.type === 'ready') then(async () => { send({ type: 'saved', lessons: await figma.clientStorage.getAsync('lessons') || {}, code: await figma.clientStorage.getAsync('code') || '' }); await tell(); });
  if (m.type === 'map') then(map);
  if (m.type === 'place') then(() => place(m));
  if (m.type === 'draw') then(() => draw(m));
  if (m.type === 'show') then(() => show(m));
  if (m.type === 'save') figma.clientStorage.setAsync(m.key, m.value);
  if (m.type === 'copied') figma.notify('Scan copied');
};
