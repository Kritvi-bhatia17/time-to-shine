/* Reads a screenshot in the browser. Text comes from Tesseract (in ocr/), shapes from the pixels.
   analyse() is a pure function: pixels and words in, component matches out. */
(function (G) {
'use strict';
const FIELDHINT = [[/\b(date|dob|birthday|deadline|due|from date|to date)\b/i, 'date-picker', 'The label asks for a date'], [/\btime\b/i, 'time-picker', 'The label asks for a time'], [/password|passcode/i, 'password-input', 'The label says password'], [/\b(notes?|description|comments?|message|bio)\b/i, 'text-area', 'The label suggests longer text'], [/\b(quantity|qty|amount|count|age)\b/i, 'number-input', 'The label asks for a number']];

async function analyse(img, recog) {
  const W = img.width, H = img.height, D = img.data, N = W * H, out = [];
  const px = (x, y) => { const p = (Math.max(0, Math.min(H - 1, y | 0)) * W + Math.max(0, Math.min(W - 1, x | 0))) * 4; return [D[p], D[p + 1], D[p + 2]]; };
  const diff = (a, b) => Math.max(Math.abs(a[0] - b[0]), Math.abs(a[1] - b[1]), Math.abs(a[2] - b[2]));
  const sat = c => Math.max(...c) - Math.min(...c), lum = c => c[0] * .3 + c[1] * .59 + c[2] * .11;

  /* flat areas of colour */
  const st = new Int32Array(N), areas = T => { const lab = new Int32Array(N).fill(-1), comps = [];
  for (let s = 0; s < N; s++) if (lab[s] < 0) {
    const id = comps.length; let n = 0, top = 0, x0 = W, y0 = H, x1 = 0, y1 = 0; st[top++] = s; lab[s] = id;
    while (top) {
      const p = st[--top], x = p % W, y = (p / W) | 0, q = p * 4; n++; if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y;
      for (let k = 0; k < 4; k++) { const r = k === 0 ? (x ? p - 1 : -1) : k === 1 ? (x < W - 1 ? p + 1 : -1) : k === 2 ? p - W : p + W; if (r < 0 || r >= N || lab[r] >= 0) continue; const t = r * 4; if (Math.abs(D[q] - D[t]) <= T && Math.abs(D[q + 1] - D[t + 1]) <= T && Math.abs(D[q + 2] - D[t + 2]) <= T) { lab[r] = id; st[top++] = r; } }
    }
    comps.push({ id, n, x: x0, y: y0, w: x1 - x0 + 1, h: y1 - y0 + 1, s });
  } return { lab, comps }; }, coarse = areas(3), { lab, comps } = coarse;
  /* letters give the scale: u is 1 when body text is 14px */
  const marks = (max, ban, R) => { const m = new Uint8Array(N), res = []; for (let p = 0; p < N; p++) if (comps[lab[p]].n < max && !(ban && ban[p])) m[p] = 1;
    for (let s = 0; s < N; s++) if (m[s] === 1) { let top = 0, x0 = W, y0 = H, x1 = 0, y1 = 0, n = 0; st[top++] = s; m[s] = 2; while (top) { const p = st[--top], x = p % W, y = (p / W) | 0; n++; if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; for (let dy = -R; dy <= R; dy++) for (let dx = -R; dx <= R; dx++) { const X = x + dx, Y = y + dy; if (X < 0 || Y < 0 || X >= W || Y >= H) continue; const r = Y * W + X; if (m[r] === 1) { m[r] = 2; st[top++] = r; } } } res.push({ x: x0, y: y0, w: x1 - x0 + 1, h: y1 - y0 + 1, n }); } return res; };
  const lh = marks(160, null, 1).filter(b => b.h >= 4 && b.h <= 40 && b.w >= 3 && b.w < b.h * 14 && b.n > 6).map(b => b.h).sort((a, b) => a - b), u = Math.max(.45, Math.min(4, (lh[Math.floor(lh.length * .55)] || 12) / 12.5));

  /* rectangles: areas whose four sides are straight and unbroken */
  let boxes = [];
  /* three passes: the fine one keeps faint outlines from leaking, the loose one copes with compressed images */
  for (const { lab, comps } of [coarse, areas(1), areas(9)]) for (const c of comps) {
    if (c.w < 9 * u || c.h < 3 * u || c.n < c.w * c.h * .22) continue;
    const side = (fx, fy, len) => { let ok = 0, t = 0; const a = len * .22, b = len * .78; for (let k = a; k <= b; k++) { t++; if (lab[fy(k) * W + fx(k)] === c.id) ok++; } return ok / (t || 1); }, sides = i => [side(k => (c.x + k) | 0, () => c.y + i, c.w), side(k => (c.x + k) | 0, () => c.y + c.h - 1 - i, c.w), side(() => c.x + i, k => (c.y + k) | 0, c.h), side(() => c.x + c.w - 1 - i, k => (c.y + k) | 0, c.h)];
    const i = (c.h < 12 ? [0, 1] : c.h < 60 * u ? [1, 0, 2, 3, Math.round(c.h * .09), Math.round(c.h * .12)] : [1, 0, 2, 3]), tries = i.map(sides); if (![0, 1, 2, 3].every(k => tries.some(t => t[k] > .8))) continue;
    const inset = Math.min(1, (c.h / 6) | 0);
    let r = 0; while (r < c.h / 2 && lab[(c.y + inset) * W + c.x + r] !== c.id) r++;
    const fill = px(c.s % W, c.s / W), g = Math.max(4, Math.round(4 * u)), cx = c.x + c.w / 2, cy = c.y + c.h / 2;
    const outs = [[cx, c.y - g], [cx, c.y + c.h + g], [c.x - g, cy], [c.x + c.w + g, cy]].filter(p => p[0] >= 0 && p[1] >= 0 && p[0] < W && p[1] < H).map(p => px(...p)), around = outs.sort((a, b) => lum(a) - lum(b))[outs.length >> 1] || fill;
    boxes.push({ x: c.x, y: c.y, w: c.w, h: c.h, r, fill, around, filled: diff(fill, around) > 9, fine: comps !== coarse.comps, strong: diff(fill, around) > 24 && (sat(fill) > 70 || lum(fill) < 95), edge: (c.x < 2) + (c.y < 2) + (c.x + c.w > W - 3) + (c.y + c.h > H - 3), id: c.id });
  }
  const inside = (a, b, m = 1) => a.x >= b.x - m && a.y >= b.y - m && a.x + a.w <= b.x + b.w + m && a.y + a.h <= b.y + b.h + m, mid = (a, b) => { const x = a.x + a.w / 2, y = a.y + a.h / 2; return x > b.x && x < b.x + b.w && y > b.y && y < b.y + b.h; };
  const area = b => b.w * b.h;
  boxes = boxes.sort((a, b) => area(a) - area(b)).filter((b, i, l) => !l.slice(0, i).some(a => inside(a, b, 2) && area(a) > area(b) * .86));

  /* the hole in an “o” is not a control: letters have close neighbours */
  { const near = marks(260 * u * u, null, 1).filter(m => m.h >= 4 * u && m.w < 300 * u); boxes = boxes.filter(b => b.w > 26 * u || b.h > 26 * u || !near.some(m => { const v = Math.min(m.y + m.h, b.y + b.h) - Math.max(m.y, b.y); if (v < b.h * .5 || m.h > b.h * 2.6 + 3) return false; const gap = m.x > b.x + b.w ? m.x - b.x - b.w : b.x > m.x + m.w ? b.x - m.x - m.w : -1; return gap >= 0 ? gap < 3.6 * u : inside(b, m, 1) && (m.w > b.w * 1.9 + 3 || b.w < 9 * u); })); }

  /* everything that is neither a box nor its outline: letters and icons, joined into lines */
  const ban = new Uint8Array(N), boxId = new Set(boxes.filter(b => !b.fine).map(b => b.id)); for (let p = 0; p < N; p++) if (boxId.has(lab[p])) ban[p] = 1;
  { const o = Math.max(2, Math.round(2.4 * u)); for (const b of boxes) { const q = Math.min(b.r, 8 * u) * .42; for (let y = Math.max(0, b.y - o); y <= Math.min(H - 1, b.y + b.h - 1 + o); y++) for (let x = Math.max(0, b.x - o); x <= Math.min(W - 1, b.x + b.w - 1 + o); x++) { const dx = Math.min(x - b.x, b.x + b.w - 1 - x), dy = Math.min(y - b.y, b.y + b.h - 1 - y); if (dx < 1 || dy < 1 || dx + dy < q * 2) ban[y * W + x] = 1; } } }
  const bits = marks(260 * u * u, ban, 1).filter(b => b.h <= 46 * u && b.w <= 420 * u && b.n > 2 && !(b.h < 3 * u && b.w > 14 * u) && !(b.w < 1.6 * u && b.h > 16 * u));
  const home = w => boxes.find(b => mid(w, b)), runs = [];
  for (const b of bits.sort((a, b) => a.x - b.x)) { b.hb = home(b); if (b.h < 2.2 * u && b.w < 2.2 * u && b.n < 3) continue;
    const l = runs.filter(l => l.hb === b.hb && b.x - l.x - l.w < 6.2 * u * Math.max(1, l.h / (15 * u)) && Math.min(l.y + l.h, b.y + b.h) - Math.max(l.y, b.y) > Math.min(l.h, b.h) * .45 && Math.max(l.h, b.h) < Math.min(Math.max(l.h, 9 * u), Math.max(b.h, 9 * u)) * 2.1).sort((a, c) => (c.x + c.w) - (a.x + a.w))[0];
    if (l) { const y1 = Math.max(l.y + l.h, b.y + b.h); l.w = Math.max(l.w, b.x + b.w - l.x); l.y = Math.min(l.y, b.y); l.h = y1 - l.y; } else runs.push({ x: b.x, y: b.y, w: b.w, h: b.h, hb: b.hb }); }
  const cand = runs.filter(l => l.w >= 3 * u && l.h >= 5 * u && l.h <= 40 * u), read = await recog(cand, u), lines = [], icons = runs.filter(l => !cand.includes(l) && l.w >= 5 * u && l.h >= 2 * u);
  cand.forEach((l, i) => { let ws = read[i] || []; const good = w => /[A-Za-z0-9]/.test(w.t) && (w.c > 38 || w.t.length > 4 && w.c > 22);
    const one = ws.length === 1 && ws[0].t.length < 3, square = l.w < l.h * 1.7;
    if (ws.length === 1 && /^[vVwWyY~¥]{1,2}$/.test(ws[0].t) || !ws.some(good) || (one && square && !(/^\d+$/.test(ws[0].t) && ws[0].c > 45)) || (square && l.w > 9 * u && ws.map(w => w.t).join('').length < 4 && !(ws.length === 1 && ws[0].c > 72 && /^([A-Za-z]{2,}|\d+)$/.test(ws[0].t)))) { icons.push(l); return; }
    while (ws.length > 1 && (!good(ws[0]) || (ws[0].t.length < 3 && ws[0].c < 80 && !/^(a|i|to|in|on|my|no|\d+)$/i.test(ws[0].t)))) { const d = ws.shift(); icons.push({ x: l.x, y: l.y, w: Math.max(4, d.x + d.w - l.x), h: l.h }); }
    while (ws.length > 1 && (!good(ws[ws.length - 1]) || (/^[vVwW~¥Y]{1,2}$/.test(ws[ws.length - 1].t)))) { const d = ws.pop(); icons.push({ x: d.x, y: l.y + l.h * .3, w: Math.max(5 * u, d.w), h: Math.min(l.h * .4, 5 * u) }); }
    const x = ws[0].x, e = Math.max(...ws.map(w => w.x + w.w)); lines.push({ x: ws[0] === (read[i] || [])[0] ? l.x : x, y: l.y, w: e - x, h: l.h, t: ws.map(w => w.t).join(' '), hb: l.hb }); });
  lines.sort((a, b) => a.x - b.x); for (let i = 0; i < lines.length; i++) for (let j = i + 1; j < lines.length; j++) { const a = lines[i], b = lines[j], g = b.x - a.x - a.w; if (a.hb === b.hb && g > -2 && g < 10 * u && Math.abs(a.y + a.h / 2 - b.y - b.h / 2) < 4 * u && Math.max(a.h, b.h) < Math.min(a.h, b.h) * 1.8) { const y1 = Math.max(a.y + a.h, b.y + b.h); a.t += ' ' + b.t; a.w = b.x + b.w - a.x; a.y = Math.min(a.y, b.y); a.h = y1 - a.y; lines.splice(j--, 1); } }
  boxes = boxes.filter(b => !lines.some(w => inside(b, w, 1) && b.h < 26 * u));
  for (const l of lines) { const bg = px(l.x - 2 * u, l.y + l.h / 2); let best = bg, d = 0; for (let y = l.y | 0; y < l.y + l.h; y++) for (let x = l.x | 0; x < l.x + l.w; x++) { const c = px(x, y), e = diff(c, bg); if (e > d) { d = e; best = c; } } l.col = best; }

  /* the app window, without any margin around it */
  const real = boxes.filter(b => b.edge < 3).concat(lines); if (!real.length) return { items: [], lines: 0, unit: u, text: [] };
  const win = { x: Math.min(...real.map(b => b.x)), y: Math.min(...real.map(b => b.y)) }; win.w = Math.max(...real.map(b => b.x + b.w)) - win.x; win.h = Math.max(...real.map(b => b.y + b.h)) - win.y;

  const C = G.CarbonMap.C, GU = G.CarbonMap.GUIDES, claimed = [], hue = c => { const [r, g, b] = c; return sat(c) < 14 ? 'gray' : r >= g && r >= b ? (g > b + 18 && g > r * .55 ? 'yellow' : 'red') : g >= b ? 'green' : 'blue'; };
  const put = (id, b, conf, from, why, o = {}) => {
    const alts = o.alts || []; const g = GU[C[id].guide]; if (g) for (const n of Object.values(g.nodes)) for (const a of n[1]) if (a[1][0] !== '>' && a[1] !== id && !alts.includes(a[1])) alts.push(a[1]);
    const it = { id, conf, from, why: [].concat(why), alts: alts.slice(0, 4), kind: o.kind || '', label: String(o.label || '').slice(0, 48), notes: o.notes || [], items: o.items || [], carbon: '', box: [b.x, b.y, b.w, b.h].map(Math.round) }; { const l = b.fill && lines.find(l => mid(l, b)), h = b.fill && hue(sat(b.fill) > 40 ? b.fill : l ? l.col : b.fill); it.hue = { yellow: 'magenta' }[h] || h || ''; } out.push(it); if (o.own !== false) claimed.push(b); b.done = id; return it;
  };
  const taken = b => claimed.some(c => c !== b && mid(b, c)), has = (b, l) => l.filter(i => mid(i, b));
  const text = b => has(b, lines).sort((a, c) => a.y - c.y || a.x - c.x);

  /* areas split only by thin rules belong together */
  const stacks = []; for (const b of boxes.filter(b => b.w > 90 * u && b.h > 14 * u).sort((a, c) => a.y - c.y)) { const p = stacks.find(p => Math.abs(p.x + p.w - b.x - b.w) < 6 * u && Math.abs(p.x - b.x) < 7 * u && b.y - p.y - p.h < 5 * u && b.y - p.y - p.h > -3); if (p) { p.h = b.y + b.h - p.y; p.x = Math.min(p.x, b.x); p.parts.push(b); } else stacks.push({ ...b, parts: [b] }); }

  /* dialog over a dimmed page */
  let modal = null; for (const b of boxes.slice().reverse()) if (!b.edge && b.w > W * .22 && b.w < W * .8 && b.h > H * .15 && b.h < H * .92 && lum(b.fill) - lum(b.around) > 45 && Math.abs(b.x + b.w / 2 - W / 2) < W * .08 && lines.filter(l => !mid(l, b)).length > 3) { const t = text(b)[0]; modal = b; put('modal', b, 82, 'panel over a dimmed page', ['It sits above a darkened page'], { label: t && t.t, own: false }); break; }

  /* side navigation: a tall column with a stack of short, aligned lines */
  let side = null;
  { const cols = stacks.filter(b => b.w >= 100 * u && b.w <= 340 * u && b.h > win.h * .55 && b.x < win.x + 24 * u).sort((a, b) => area(b) - area(a));
    const nav = z => { const l = lines.filter(l => mid(l, z) && l.t.length < 28).sort((a, b) => a.y - b.y); let best = []; for (const a of l) { const g = l.filter(b => Math.abs(b.x - a.x) < 7 * u); if (g.length > best.length) best = g; } return best; };
    let z = cols[0], g = z ? nav(z) : []; if (g.length < 4) { z = { x: win.x, y: win.y, w: Math.min(win.w * .24, 280 * u), h: win.h }; g = nav(z).filter((l, i, a) => !i || l.y - a[i - 1].y < 64 * u); if (modal || g.length < 5 || g[g.length - 1].y - g[0].y < win.h * .3 && g.length < 6 || g.some((l, i) => i && l.y - g[i - 1].y < 22 * u) || g.some(l => l.x + l.w > z.x + z.w) || boxes.some(b => g.filter(l => mid(l, b)).length === 1 && b.w > z.w * 1.5) || boxes.filter(b => b.h > 24 * u && b.h < 60 * u && b.w > 80 * u && mid(b, z)).length > 2) z = null; }
    if (z) { const y1 = z.y + z.h; for (const b of boxes) if (Math.abs(b.x - z.x) < 5 * u && Math.abs(b.w - z.w) < 7 * u && Math.abs(b.y + b.h - z.y) < 6 * u) { z = Object.assign({}, z, { y: b.y, h: y1 - b.y }); b.done = 'side'; } if (z.parts) z.parts.forEach(b => b.done = 'side'); side = z; put('side-nav', z, 88, 'left column of links', ['A tall column on the left', g.length + ' short, aligned lines of text'], { items: g.slice(0, 6).map(l => l.t), own: false }); } }
  /* top bars */
  const left = side ? side.x + side.w : win.x, bars = boxes.filter(b => b.h >= 34 * u && b.h <= 100 * u && b.w > (win.x + win.w - left) * .86 && !text(b).some(l => l.h > 40 * u)).sort((a, b) => a.y - b.y);
  let bar = bars.find(b => b.y < win.y + 14 * u) || null; const inBar = b => bar && mid(b, bar);
  if (bar && text(bar).length + has(bar, icons).length > 1) put('header', bar, bar.filled ? 90 : 84, 'bar across the top', ['A full-width bar at the top', 'Holds a title and actions'], { label: (text(bar).sort((a, b) => a.x - b.x)[0] || {}).t, own: false }); else bar = null;
  const second = bar && bars.find(b => b !== bar && Math.abs(b.y - bar.y - bar.h) < 6 * u); if (second && text(second).length) put('page-header', second, 79, 'title row under the top bar', ['A page title with actions beside it'], { label: text(second)[0].t.replace(/^\W+/, ''), own: false, alts: ['breadcrumb'] });

  /* uploads: named by their text, since dashed edges are not closed shapes */
  { const up = lines.filter(l => /\b(drag|drop)\b.*\b(your|file|files|image|images|here|and)\b|browse (files|to upload)|click to (browse|upload)|choose files?\b|\bto browse\b|\bdrop (your|files?|images?)\b/i.test(l.t)); if (up.length) { const l0 = up[0], near = lines.concat(icons).filter(l => Math.abs(l.x + l.w / 2 - l0.x - l0.w / 2) < 60 * u && Math.abs(l.y - l0.y) < 46 * u && (l.t || l.y < l0.y)); const hb = boxes.find(b => mid(l0, b) && area(b) < area(win) * .3 && b.h < 320 * u && Math.abs(b.x + b.w / 2 - l0.x - l0.w / 2) < b.w * .2 && text(b).length < 6), x = Math.min(...near.map(l => l.x)) - 14 * u, y = Math.min(...near.map(l => l.y)) - 14 * u; put('file-uploader', hb || { x, y, w: Math.max(...near.map(l => l.x + l.w)) - x + 14 * u, h: Math.max(...near.map(l => l.y + l.h)) - y + 14 * u }, 90, 'drop area for files', ['The text says “' + l0.t + '”'], { label: 'Upload files', notes: ['It looks like drag and drop, so use FileUploaderDropContainer.'] }); } }

  const tables = [];
  /* tables: three or more rows whose cells line up */
  const small4 = b => b.h >= 20 * u && b.h <= 62 * u && b.w >= 40 * u && b.w < win.w * .8, cellOK = l => !(l.hb && small4(l.hb) && l.hb.w < win.w * .45 && l.hb.h > 25 * u && (l.hb.w > 90 * u || l.hb.strong)) && !(side && mid(l, side)) && !taken(l) && !inBar(l);
  { const rows = []; for (const l of lines.filter(cellOK).sort((a, b) => a.y + a.h / 2 - b.y - b.h / 2)) { const c = l.y + l.h / 2, r = rows[rows.length - 1]; if (r && c - r.c < 7 * u) r.l.push(l); else rows.push({ c, l: [l] }); }
    let run = []; const flush = () => { if (run.length >= 4) { const all = run.flatMap(r => r.l); let b = { x: Math.min(...all.map(l => l.x)) - 10 * u, y: run[0].c - 16 * u }; b.w = Math.max(...all.map(l => l.x + l.w)) - b.x + 10 * u; b.h = run[run.length - 1].c + 16 * u - b.y; const f = stacks.filter(k => inside({ x: b.x + 12 * u, y: b.y + 14 * u, w: b.w - 24 * u, h: b.h - 28 * u }, k, 2) && k.h < b.h * 1.5 && k.w < b.w * 2.2 && k.parts.length > 1).concat(boxes.filter(k => inside(b, k, 14 * u) && area(k) < area(b) * 1.8)).sort((a, c) => area(a) - area(c))[0]; const z = f || b, chk = boxes.filter(k => mid(k, z) && k.w < 24 * u && k.h < 24 * u && Math.abs(k.w - k.h) < 4 * u); put('data-table', z, 88, 'rows and columns of text', [run.length + ' rows with cells that line up'], { label: 'Table: ' + run[0].l.slice().sort((a, b) => a.x - b.x).slice(0, 3).map(l => l.t).join(', '), items: run[0].l.slice().sort((a, b) => a.x - b.x).slice(0, 5).map(l => l.t), own: false, notes: chk.length > 2 ? ['Rows can be selected: add TableSelectRow and TableBatchActions.'] : [] }).table = 1; b = z; chk.forEach(k => k.done = 'cell'); all.forEach(l => l.cell = z); tables.push(z); } run = []; };
    for (const r of rows) { const p = run[run.length - 1], cols = p ? r.l.filter(l => p.l.some(k => Math.abs(k.x - l.x) < 9 * u)).length : 0; if (r.l.length >= 3 && (!p || (cols >= Math.min(3, p.l.length - 1) - (run.length < 2 ? 1 : 0) && cols >= 2 && r.c - p.c < 84 * u))) run.push(r); else { flush(); if (r.l.length >= 3) run.push(r); } } flush(); }

  /* messages */
  for (const b of boxes) { const t = text(b), s = t.map(l => l.t).join(' '); if (b.done || taken(b) || !b.filled || b.strong || sat(b.fill) < 7 || lum(b.fill) < 195 || b.w < 220 * u || b.h < 28 * u || b.h > 120 * u || s.length < 15 || tables.some(k => mid(b, k)) || side && mid(b, side)) continue; const act = t.length > 1 && t.some(l => l.x > b.x + b.w * .7 && l.t.length < 24); put('inline-notification', b, 80, hue(b.fill) + ' message box', ['A tinted box holding a sentence'], { label: t.slice().sort((a, c) => a.x - c.x)[0].t, kind: { red: 'error', green: 'success', yellow: 'warning' }[hue(b.fill)] || 'info', notes: act ? ['It holds an action, so use ActionableNotification.'] : [] }); }
  /* paths and page numbers */
  { const rowOf = l => lines.concat(icons.map(i => ({ ...i, ic: 1 }))).filter(k => Math.abs(k.y + k.h / 2 - l.y - l.h / 2) < 6 * u && !(side && mid(k, side)) && !(bar && mid(k, bar))).sort((a, b) => a.x - b.x);
    for (const l of lines.filter(l => !l.cell && !taken(l) && !(side && mid(l, side)) && !(bar && mid(l, bar)) && l.y < win.y + win.h * .4).sort((a, b) => a.y - b.y || a.x - b.x)) { const row = rowOf(l), i = row.findIndex(k => k.x === l.x && k.t === l.t), g = [row[i]]; for (let k = i + 1; k < row.length && row[k].x - g[g.length - 1].x - g[g.length - 1].w < 18 * u; k++) g.push(row[k]); while (g.length && g[g.length - 1].ic) g.pop(); const n = g.filter(k => !k.ic), sep = g.filter(k => k.ic); if (n.length > 1 && n.length < 7 && sep.length >= n.length - 1 && sep.every(k => k.w < 10 * u) && n.every(k => k.t.length < 32 && !(k.hb && k.hb.h < 50 * u && k.hb.w < 200 * u))) { const e = g[g.length - 1]; put('breadcrumb', { x: l.x, y: l.y - 3 * u, w: e.x + e.w - l.x, h: l.h + 6 * u }, 86, 'path of links', ['Names in a row with a separator between them'], { items: n.map(k => k.t).slice(0, 5) }); break; } }
    const num = lines.filter(l => /^\d{1,3}$/.test(l.t) && !l.cell && !taken(l)); let pg = null; for (const a of num) { const b = num.find(b => +b.t === +a.t + 1 && Math.abs(b.y - a.y) < 5 * u && b.x - a.x > 6 * u && b.x - a.x < 60 * u); if (b && +a.t < 3) { pg = a; break; } }
    const say = lines.find(l => /\b\d+ *[-–—] *\d+ of \d+|\bpage \d+ of \d+|\bper page\b|\bshowing \d+/i.test(l.t)), at = pg || say; if (at && !(bar && mid(at, bar))) { const row = rowOf(at).filter(k => (k.ic || k.t.length < 40) && !tables.some(t => mid(k, t))).map(k => k.hb && k.hb.h < 50 * u && k.hb.w < 220 * u ? k.hb : k); const x = Math.min(...row.map(k => k.x)) - 4 * u, y = Math.min(...row.map(k => k.y)) - 4 * u, sized = say && Math.abs(say.y - at.y) < 8 * u; put(sized ? 'pagination' : 'pagination-nav', { x, y, w: Math.max(...row.map(k => k.x + k.w)) - x + 4 * u, h: Math.max(...row.map(k => k.y + k.h)) - y + 4 * u }, 86, 'page controls', [sized ? 'The text says “' + say.t.slice(0, 40) + '”' : 'Numbered pages in a row']); } }
  /* switches: a rounded track with a round knob */
  for (const b of boxes) if (!b.done && !taken(b) && !text(b).length && b.h >= 11 * u && b.h <= 32 * u && b.w / b.h > 1.4 && b.w / b.h < 2.6 && b.r > b.h * .16 && b.filled && !tables.some(t => mid(b, t))) { const n = lines.filter(l => Math.abs(l.y + l.h / 2 - b.y - b.h / 2) < 10 * u && Math.min(Math.abs(l.x - b.x - b.w), Math.abs(b.x - l.x - l.w)) < 60 * u)[0]; put('toggle', b, 80, 'pill switch', ['A small rounded track with no text'], { label: n && n.t }); }

  /* boxes, smallest first */
  const labelOf = b => lines.filter(l => !l.used && !mid(l, b) && b.y - (l.y + l.h) > -2 * u && b.y - (l.y + l.h) < 20 * u && l.x > b.x - 8 * u && l.x < b.x + Math.min(b.w * .5, 60 * u) && !(l.hb && small4(l.hb) && l.hb.h < 46 * u && !l.hb.edge && area(l.hb) < area(b) * 3 && l.hb.y + l.hb.h <= b.y + 1)).sort((a, c) => c.y - a.y)[0];
  const hint0 = s => /\b(select|pick|choose)? ?(a )?(date|time)\b|dd.mm|mm.dd|yyyy/i.test(s) && s.length < 24;
  const mark = b => has(b, icons).filter(i => i.w < 18 * u && i.h < 18 * u);
  for (const b of boxes) b.seg = b.w > 130 * u && boxes.some(k => k !== b && Math.abs(k.x - b.x) < 4 * u && Math.abs(k.w - b.w) < 6 * u && (Math.abs(k.y - b.y - b.h) < 5 * u || Math.abs(b.y - k.y - k.h) < 5 * u));
  for (const b of boxes) {
    if (b.done || b.edge > 1 || b.seg || taken(b)) continue;
    const t = text(b), ic = mark(b), s = t.map(l => l.t).join(' '), rows = new Set(t.map(l => Math.round((l.y + l.h / 2) / (8 * u)))).size, inSide = side && mid(b, side), kids = boxes.filter(k => k !== b && inside(k, b) && k.w > 8 * u);
    const tbl = tables.some(k => mid(b, k)), cont = t.concat(ic), cl = Math.min(...cont.map(c => c.x)) - b.x, cr = b.x + b.w - Math.max(...cont.map(c => c.x + c.w)), centred = cont.length && Math.abs(cl - cr) < Math.max(7 * u, b.w * .1) && !(t.length && ic.some(i => i.x - t[t.length - 1].x - t[t.length - 1].w > 16 * u));
    const rt = ic.filter(i => i.x + i.w / 2 > b.x + b.w - Math.max(24 * u, b.h * .85) && i.w >= 4 * u && i.w < 15 * u && (i.h < i.w * .95 || i.h < i.w * 1.2 && i.w < 10 * u)), chev = rt.length && (!t.length || rt[0].x > t[t.length - 1].x) ? rt[0] : null, square = Math.abs(b.w - b.h) < Math.max(5 * u, b.h * .2);
    /* small controls */
    if (!t.length && square && b.w >= 9 * u && b.w <= 28 * u) { if (tbl) continue; const round = b.r > b.w * .24, knob = !ic.length && (round && b.strong || lum(b.fill) > 235 && sat(b.around) > 60); const n = lines.find(l => l.x - b.x - b.w > 0 && l.x - b.x - b.w < 16 * u && Math.abs(l.y + l.h / 2 - b.y - b.h / 2) < 8 * u); if (n && !inSide && !inBar(b)) put(knob ? 'toggle' : round ? 'radio' : 'checkbox', b, knob ? 60 : 76, knob ? 'round knob beside text' : round ? 'small circle beside text' : 'small square beside text', ['A small mark with a label to its right'], { label: n.t, alts: knob ? ['radio', 'checkbox'] : [] }); continue; }
    if (!t.length && !ic.length && b.h >= 3.6 * u && b.h <= 13 * u && b.w > 70 * u && !boxes.some(k => k !== b && k.h > 16 * u && Math.abs(k.x - b.x) < 8 * u && Math.abs(k.w - b.w) < 14 * u && Math.abs(b.y - k.y - k.h) < 5 * u) && b.filled && !inSide) { const p = out.find(i => i.id === 'progress-bar' && Math.abs(i.box[1] - b.y) < 3 * u && Math.min(Math.abs(i.box[0] + i.box[2] - b.x), Math.abs(b.x + b.w - i.box[0])) < 6 * u); if (p) { const x = Math.min(p.box[0], b.x); p.box[2] = Math.max(p.box[0] + p.box[2], b.x + b.w) - x; p.box[0] = x; p.conf = 82; b.done = 'part'; continue; } put('progress-bar', b, 66, 'thin filled bar', ['A thin bar with a fill'], { alts: ['slider'] }); continue; }
    if (b.h < 11 * u) continue;
    /* pale label with text in the same colour: a status, unless it reads like an action */
    if (t.length && rows === 1 && b.filled && !b.strong && !inBar(b) && !inSide && !chev && b.h <= 34 * u && b.w <= 170 * u && s.length < 22 && sat(b.fill) > 7 && lum(b.fill) > 175 && sat(t[0].col) > 30 && hue(b.fill) === hue(t[0].col) && !/^(add|new|create|edit|export|import|view|save|delete|remove|cancel|submit|apply|upload|download|invite|open|send|see|learn|get|try|buy|start|manage|update|share|copy|filter|reset|back|next|continue)\b/i.test(s)) { const h = hue(t[0].col); put('tag', b, 82, h + ' pill', ['A pale fill with text in the same colour'], { label: s, kind: { yellow: 'magenta' }[h] || h, alts: ['button'] }); continue; }
    if (t.length && (b.filled || tbl) && rows === 1 && b.h <= 27 * u && b.w <= 170 * u && s.length < 26 && (b.r >= b.h * .1 || tbl) && !(b.strong && !tbl && b.h > 21 * u) && !inBar(b) && !inSide) { if (/^\d{1,3}\+?$/.test(s)) continue; const h = hue(sat(b.fill) > 40 ? b.fill : t[0].col); put('tag', b, 80, h + ' pill', ['A small rounded label with a fill'], { label: s, kind: { yellow: 'magenta' }[h] || h }); continue; }
    if (b.h >= 20 * u && b.h <= 66 * u && b.w >= 18 * u && rows <= 1) {
      if (/^\W*(search|find|filter)\b/i.test(s) && b.w > 70 * u && !b.strong) { put('search', b, 92, 'search field', ['The placeholder says “' + s + '”'], { label: 'Search' }); continue; }
      if (inSide) continue;
      if (!t.length && chev && !b.strong && b.w > 30 * u) { put('dropdown', b, 66, 'field with an arrow', ['A box with an arrow at the end'], { label: (labelOf(b) || {}).t }); continue; }
      if (!t.length && b.strong && !square && b.w > 44 * u && b.w < 260 * u && has(b, icons).length) { put('button', b, 78, 'solid button', ['A small solid box with a mark or label inside'], { label: '', kind: hue(b.fill) === 'red' ? 'danger' : 'primary' }); continue; }
      if (!t.length) { if (square && b.w <= 58 * u && has(b, icons).length && !inBar(b)) put('icon-button', b, 78, 'square button with an icon', ['A small box with an icon and no text'], { kind: b.strong ? 'primary' : b.filled ? 'secondary' : 'ghost' }); if (!(b.w > 90 * u && !b.strong)) continue; }
      const lb = labelOf(b), multi = t.length > 1 && t[t.length - 1].x - t[0].x - t[0].w > 40 * u, danger = hue(b.fill) === 'red' && b.strong;
      if (multi && !lb) continue;
      if (t.length && (b.strong || (centred && !lb && !(hint0(s) && ic.length))) && b.w < 260 * u) { const verb = chev && t.length && chev.x - t[t.length - 1].x - t[t.length - 1].w < 16 * u; put(verb ? 'menu-button' : 'button', b, b.strong ? 90 : 80, b.strong ? 'solid ' + (danger ? 'red ' : '') + 'button' : b.filled ? 'light button' : 'outlined button', [b.strong ? 'A short label on a solid fill' : 'A short label centred in a box'].concat(verb ? 'An arrow at the end' : []), { label: s, kind: danger || /^(delete|remove)\b/i.test(s) ? 'danger' : b.strong ? 'primary' : b.filled ? 'secondary' : 'tertiary' }); continue; }
      if (b.w < 34 * u || (b.w > win.w * .8 && !lb)) continue;
      if (lb) lb.used = 1; const L = lb ? lb.t.replace(/[^\w)?.]+$/, '') : s, hint = FIELDHINT.find(f => f[0].test(lb ? lb.t : '') || /date|time/.test(f[1]) && !/\bdue|to\b/i.test(s) && f[0].test(s) && s.length < 24);
      if (chev) put('dropdown', b, 74, 'field with an arrow', ['A box with an arrow at the end'].concat(lb ? 'A label above it' : []), { label: L, alts: hint && hint[1] === 'number-input' ? ['number-input'] : [] });
      else if (t.length || lb) { if (!lb && !b.r && b.w < 120 * u) continue; put(hint ? hint[1] : 'text-input', b, hint ? 80 : lb ? 88 : 78, 'field', [t.length ? 'A box holding one line of text' : 'An empty box'].concat(lb ? 'A label above it' : [], hint ? hint[2] : []), { label: L, alts: hint ? ['text-input'] : [] }); }
      continue;
    }
    if (inSide || inBar(b) || b === bar || b === second || b === side) continue;
    if (b.h > 60 * u && b.h < 240 * u && b.w > 130 * u && !kids.length && rows <= 3 && labelOf(b) && !b.filled) { const lb = labelOf(b); lb.used = 1; put('text-area', b, 82, 'tall field', ['A tall box with a label above it'], { label: lb.t }); continue; }
  }
  /* the same word in the same kind of box is the same component */
  { const tags = out.filter(i => i.id === 'tag'); for (const i of out) if (i.id === 'button' && i.kind !== 'primary' && i.label) { const t = tags.find(t => t.label === i.label && Math.abs(t.box[3] - i.box[3]) < 6 * u); if (t) Object.assign(i, { id: 'tag', kind: t.kind, from: t.from, conf: t.conf, why: ['Matches the other “' + i.label + '” labels'], alts: ['button'] }); } }
  /* joined buttons act as one switch */
  { const bt = out.filter(i => /^(button|text-input)$/.test(i.id)).sort((a, b) => a.box[0] - b.box[0]), used = new Set(); for (const a of bt) { if (used.has(a)) continue; const g = [a]; for (const b of bt) { const l = g[g.length - 1]; if (b !== l && !used.has(b) && Math.abs(b.box[1] - l.box[1]) < 3 && Math.abs(b.box[3] - l.box[3]) < 3 && b.box[0] - l.box[0] - l.box[2] >= 0 && b.box[0] - l.box[0] - l.box[2] < 3.5 * Math.max(1, u)) g.push(b); } if (g.length > 1 && g.every(i => i.id === 'button')) { g.forEach(i => { used.add(i); out.splice(out.indexOf(i), 1); }); const x = g[0].box, l = g[g.length - 1].box; put('content-switcher', { x: x[0], y: x[1], w: l[0] + l[2] - x[0], h: x[3] }, 72, 'joined buttons', ['Buttons that share an edge'], { items: g.map(i => i.label), own: false }); } } }

  /* cards: stacked areas with the same sides are one card */
  { const c = boxes.filter(b => !b.done && b.edge < 2 && b.w > 120 * u && b.w < win.w * .82 && b.h > 26 * u && !(side && mid(b, side) && b.w <= side.w) && b !== bar && b !== second).sort((a, b) => a.y - b.y), g = [];
    for (const b of c) { const p = g.find(p => Math.abs(p.x - b.x) < 4 * u && Math.abs(p.w - b.w) < 6 * u && Math.abs(b.y - p.y - p.h) < 5 * u); if (p) p.h = b.y + b.h - p.y; else g.push(Object.assign({}, b)); }
    const cards = g.filter(b => b.h > 56 * u && area(b) < area(win) * .62 && (has(b, lines).length + has(b, icons).length > 1 && has(b, lines).length) && !tables.some(k => inside(b, k, 8 * u)) && !out.some(i => i.id === 'data-table' && inside({ x: i.box[0], y: i.box[1], w: i.box[2], h: i.box[3] }, b, 6) && area(b) < i.box[2] * i.box[3] * 1.5));
    for (const b of cards) if (!cards.some(o => o !== b && inside(b, o) && cards.length > 8) && !claimed.some(k => k !== b && inside(b, k))) { const t = text(b)[0]; put('tile', b, 76, 'card', ['A bordered or filled area that groups content'], { label: t && t.t.replace(/\W+$/, ''), own: false }); } }

  /* text patterns */
  const home0 = l => l.hb && l.hb.h < 50 * u && l.hb.w < 260 * u;
  const free = l => !taken(l) && !(side && mid(l, side)) && !inBar(l) && !l.cell;
  { for (const c of comps) if (c.h <= 4.5 * u && c.h >= 1 && c.w > 18 * u && c.w < 190 * u && c.n > c.w * c.h * .7) { const col = px(c.s % W, c.s / W); if (sat(col) < 60 && lum(col) > 110) continue; const own = lines.find(l => free(l) && c.y - l.y - l.h > 0 && c.y - l.y - l.h < 27 * u && l.x > c.x - 5 * u && l.x + l.w < c.x + c.w + 22 * u && l.t.length < 26); if (!own) continue; const row = lines.filter(l => free(l) && Math.abs(l.y + l.h / 2 - own.y - own.h / 2) < 5 * u && l.t.length < 26 && l.h < own.h * 1.6).sort((a, b) => a.x - b.x); if (row.length < 2 || own.w < c.w * .35) continue; const l = row[row.length - 1]; put('tabs', { x: row[0].x - 8 * u, y: own.y - 10 * u, w: l.x + l.w - row[0].x + 16 * u, h: c.y + c.h - own.y + 11 * u }, 82, 'row of labels with one underlined', ['One label in the row is underlined'], { items: row.map(l => l.t).slice(0, 5) }); break; } }
  for (const l of lines) { const n = free(l) && l.t.length < 22 && out.find(i => i.id === 'button' && Math.abs(i.box[1] + i.box[3] / 2 - l.y - l.h / 2) < 6 * u && Math.min(Math.abs(i.box[0] - l.x - l.w), Math.abs(l.x - i.box[0] - i.box[2])) < 36 * u); if (n && !home0(l)) put('button', { x: l.x - 8 * u, y: n.box[1], w: l.w + 16 * u, h: n.box[3] }, 79, 'text button', ['Text lined up with a button'], { label: l.t, kind: 'ghost' }); }
  for (const l of lines) if ((free(l) || l.cell) && l.t.length < 34 && sat(l.col) > 90 && hue(l.col) === 'blue' && !boxes.some(b => mid(l, b) && b.strong) && !out.some(i => i.id === 'tag' && mid(l, { x: i.box[0], y: i.box[1], w: i.box[2], h: i.box[3] }))) put('link', l, 72, 'coloured text', ['Coloured text on its own'], { label: l.t, own: false });
  for (const i of icons) if (i.w > 7 * u && i.w < 17 * u && Math.abs(i.w - i.h) < 4 * u && !(side && mid(i, side)) && !inBar(i) && !taken(i)) { const l = lines.find(l => i.x - l.x - l.w > 1 * u && i.x - l.x - l.w < 12 * u && Math.abs(l.y + l.h / 2 - i.y - i.h / 2) < 6 * u); if (l && !l.cell && !(l.hb && small4(l.hb) && l.hb.h < 40 * u && l.hb.w < 90 * u)) put('toggletip', i, 62, 'small icon after a heading', ['A small icon right after “' + l.t.slice(0, 30) + '”'], { label: 'About ' + l.t.toLowerCase().replace(/\W+$/, '') }); }
  return { items: out, boxes, unit: u, lines: lines.length, text: lines.map(l => l.t), icons };
}

/* ---------- text recognition ---------- */
let worker = null, cur = null;
const script = src => new Promise((ok, no) => { const s = document.createElement('script'); s.src = src; s.onload = ok; s.onerror = () => no(new Error('load')); document.head.append(s); });
async function start() {
  const base = new URL('ocr/', location.href).href; if (!G.Tesseract) await script(base + 'tesseract.min.js');
  const w = await G.Tesseract.createWorker('eng', 1, { workerPath: base + 'worker.min.js', corePath: base, langPath: base.replace(/\/$/, ''), workerBlobURL: false, logger: m => cur && m.status === 'recognizing text' && cur(m.progress) });
  await w.setParameters({ tessedit_pageseg_mode: '6', user_defined_dpi: '300', preserve_interword_spaces: '1' }); return w;
}
/* Each line is enlarged and redrawn as black on white, one per row, so small or light text reads well */
function sheet(canvas, cand, u, step) {
  return (async () => {
    worker = worker || start().catch(e => { worker = null; throw e; }); const w = await worker, res = cand.map(() => []), PER = 60, src = canvas.getContext('2d');
    for (let at = 0; at < cand.length; at += PER) {
      const part = cand.slice(at, at + PER), k = l => Math.min(6, 2.7 / u, 46 / l.h * 1.0), ROW = 78, c = document.createElement('canvas'); c.width = Math.ceil(Math.max(500, ...part.map(l => l.w * k(l) + 80))); c.height = part.length * ROW + 30; const x = c.getContext('2d'); x.fillStyle = '#fff'; x.fillRect(0, 0, c.width, c.height); x.imageSmoothingQuality = 'high';
      part.forEach((l, i) => { const g = 2, X = Math.max(0, l.x - g), Y = Math.max(0, l.y - g), w = Math.min(canvas.width - X, l.w + 2 * g), h = Math.min(canvas.height - Y, l.h + 2 * g), im = src.getImageData(X, Y, w, h), d = im.data, q = [0, (w - 1) * 4, (h - 1) * w * 4, (h * w - 1) * 4].map(p => [d[p], d[p + 1], d[p + 2]]), bg = [0, 1, 2].map(c => q.map(v => v[c]).sort((a, b) => a - b)[1]); let mx = 1; const v = new Float32Array(w * h); for (let p = 0; p < w * h; p++) { v[p] = Math.max(Math.abs(d[p * 4] - bg[0]), Math.abs(d[p * 4 + 1] - bg[1]), Math.abs(d[p * 4 + 2] - bg[2])); if (v[p] > mx) mx = v[p]; } for (let p = 0; p < w * h; p++) { const o = 255 - Math.min(255, v[p] / mx * 275); d[p * 4] = d[p * 4 + 1] = d[p * 4 + 2] = o; d[p * 4 + 3] = 255; }
        const t = document.createElement('canvas'); t.width = w; t.height = h; t.getContext('2d').putImageData(im, 0, 0); x.drawImage(t, 30, 15 + i * ROW + (ROW - h * k(l)) / 2, w * k(l), h * k(l)); });
      cur = p => step((at + p * part.length) / cand.length); const r = await w.recognize(c);
      for (const o of r.data.words) { const i = Math.floor(((o.bbox.y0 + o.bbox.y1) / 2 - 15) / ROW), l = part[i], t = o.text.trim(); if (!l || !t) continue; res[at + i].push({ t, c: o.confidence, x: l.x - 2 + (o.bbox.x0 - 30) / k(l), w: (o.bbox.x1 - o.bbox.x0) / k(l) }); }
    }
    res.forEach(a => a.sort((p, q) => p.x - q.x)); return res;
  })();
}
async function read(canvas, step) { return analyse(canvas.getContext('2d', { willReadFrequently: true }).getImageData(0, 0, canvas.width, canvas.height), (c, u) => sheet(canvas, c, u, step || (() => {}))); }
G.CarbonReader = { analyse, read, warm: () => { worker = worker || start().catch(() => { worker = null; }); } };
})(globalThis);
