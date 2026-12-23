// Reads the selected frames (or every top-level frame on the page) and sends a plain copy to the panel.
figma.showUI(__html__, { width: 380, height: 640, themeColors: false });
const LIMIT = 12000;
let count = 0;

const solid = list => {
  if (!Array.isArray(list)) return null;
  const p = list.filter(f => f.visible !== false && (f.opacity === undefined || f.opacity > 0.1)).pop();
  if (!p) return null;
  if (p.type === 'SOLID') return [p.color.r * 255, p.color.g * 255, p.color.b * 255, p.opacity === undefined ? 1 : p.opacity];
  return [128, 128, 200, 1];
};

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

async function scan() {
  count = 0;
  const sel = figma.currentPage.selection;
  const flat = l => l.reduce((a, n) => a.concat(n.type === 'SECTION' ? flat(n.children) : n), []);
  const from = flat(sel.length ? sel : figma.currentPage.children).filter(n => 'children' in n && n.absoluteBoundingBox);
  figma.ui.postMessage({ type: 'busy' });
  const frames = [];
  for (const n of from.slice(0, 40)) { const b = n.absoluteBoundingBox; const r = await read(n, b.x, b.y); if (r) frames.push(r); }
  figma.ui.postMessage({ type: 'frames', frames, selected: sel.length > 0, cut: count >= LIMIT || from.length > 40 });
}

figma.ui.onmessage = async m => {
  if (m.type === 'scan') { try { await scan(); } catch (e) { figma.ui.postMessage({ type: 'failed' }); } }
  if (m.type === 'show') { const n = await figma.getNodeByIdAsync(m.id); if (n) { figma.currentPage.selection = [n]; figma.viewport.scrollAndZoomIntoView([n]); } }
  if (m.type === 'copied') figma.notify('Scan copied');
};
