(() => {
  const M = globalThis.CarbonMap, ID = 'carbon-mapper-panel';
  const old = document.getElementById(ID); if (old) { old.remove(); return; }
  const E = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const host = document.createElement('div'); host.id = ID; host.style.cssText = 'all:initial;position:absolute;left:0;top:0;z-index:2147483647';
  const root = host.attachShadow({ mode: 'open' });
  root.innerHTML = `<style>*{box-sizing:border-box}${M.GLYPHCSS}
.p{position:fixed;right:0;top:0;bottom:0;width:360px;max-width:92vw;background:#fff;color:#161616;font:14px/1.4 "IBM Plex Sans",Helvetica,Arial,sans-serif;border-left:1px solid #c6c6c6;display:flex;flex-direction:column}.p.left{right:auto;left:0;border:0;border-right:1px solid #c6c6c6}
header{background:#161616;color:#fff;display:flex;align-items:center;padding-left:16px;min-height:48px}header b{flex:1;font-weight:600}header button{background:none;border:0;color:#fff;min-width:48px;height:48px}header button:hover{background:#353535}
button{font:inherit;cursor:pointer}:focus-visible{outline:2px solid #0f62fe;outline-offset:-2px}header :focus-visible{outline-color:#fff}
.s{padding:12px 16px;border-bottom:1px solid #e0e0e0}.s strong{font-size:16px}.s p{margin:4px 0 0;color:#525252;font-size:13px}.l{flex:1;overflow:auto}
.g{width:100%;display:grid;grid-template-columns:24px 48px minmax(0,1fr);gap:10px;align-items:center;border:0;border-bottom:1px solid #e0e0e0;background:none;text-align:left;padding:9px 16px;color:inherit}.g:hover{background:#e8e8e8}.g.on{background:#f4f4f4}.g .glyph{width:48px;height:30px}.n{background:var(--c);color:#fff;font-weight:600;font-size:12px;text-align:center;line-height:20px}.g b{font-weight:600;display:block}.g small{font-size:12px;color:#525252;display:block;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.d{background:#f4f4f4;padding:4px 16px 14px;border-bottom:1px solid #e0e0e0;font-size:13px}.d p{margin:6px 0}.f{padding:12px 16px;border-top:1px solid #c6c6c6;display:grid;gap:8px}.b{background:#0f62fe;color:#fff;border:0;text-align:left;padding:0 16px;min-height:44px}.b:hover{background:#0050e6}.b.t{background:none;color:#0f62fe;border:1px solid #0f62fe}.b.t:hover{background:#0f62fe;color:#fff}.b.x{background:none;color:#0f62fe;min-height:36px;padding:0}.b[disabled]{background:#e0e0e0;color:#8d8d8d;border:0;cursor:default}.f p{margin:0;font-size:13px;color:#525252}
.o{position:absolute;border:2px solid var(--c);pointer-events:none}.o.on{background:color-mix(in srgb,var(--c) 25%,transparent)}.o i{position:absolute;left:-2px;top:-2px;font:600 11px/16px Helvetica,Arial,sans-serif;background:var(--c);color:#fff;min-width:16px;padding:0 4px;text-align:center}</style>
<div id="ov"></div><div class="p" role="region" aria-label="Carbon mapper"><header><b>Carbon mapper</b><button id="side" title="Move to the other side" aria-label="Move to the other side">⇄</button><button id="again" title="Scan again" aria-label="Scan again">↻</button><button id="x" title="Close" aria-label="Close">✕</button></header><div class="s" id="sum"></div><div class="l" id="l"></div><div class="f"><button class="b" id="add">Add this page</button><button class="b t" id="copy">Copy scan</button><p id="msg" role="status"></p><button class="b x" id="clear">Clear saved pages</button></div></div>`;
  document.documentElement.appendChild(host);
  const $ = s => root.getElementById(s), COL = { ready: '#0f62fe', decide: '#8e6a00', custom: '#da1e28', carbon: '#198038' };
  let items = [], els = [], gs = [], unknown = {}, on = null, pages = [], added = false;
  const hasStore = typeof chrome !== 'undefined' && chrome.storage;
  const store = async p => { pages = p; if (hasStore) await chrome.storage.local.set({ pages: p }); foot(); };
  function scan() {
    items = []; els = []; const o = M.liveOpts(window, e => e === host || (e !== document.body && e.checkVisibility && !e.checkVisibility()));
    const box = o.box; o.box = e => { const b = box(e); return b; };
    o.each = (m, e) => els.push(e); const r = M.scan(document.body, o); items = r.items; unknown = r.unknown;
    gs = M.group(items.map((x, i) => ({ ...x, i }))).sort((a, b) => b.n - a.n); gs.forEach((g, i) => { g.no = i + 1; g.st = M.status(g); }); on = null; added = false; draw(); list(); foot();
  }
  function draw() {
    const m = new Map(); gs.forEach(g => g.idx.forEach((i, n) => m.set(i, [g, n])));
    $('ov').innerHTML = els.map((e, i) => { const r = e.getBoundingClientRect(), [g, n] = m.get(i); if (r.width < 3 || (on && on !== g.key)) return ''; return `<div class="o${on === g.key ? ' on' : ''}" style="--c:${COL[g.st]};left:${r.left + scrollX}px;top:${r.top + scrollY}px;width:${r.width}px;height:${r.height}px">${n && !on ? '' : `<i>${g.no}</i>`}</div>`; }).join('');
  }
  const STAT = { ready: 'Clear match', decide: 'Needs a decision', custom: 'Outside core Carbon', carbon: 'Already Carbon' };
  function list() {
    const f = document.querySelectorAll('iframe').length, d = gs.filter(g => g.st === 'decide').length;
    $('sum').innerHTML = `<strong>${items.length} elements, ${gs.length} mappings</strong><p>${gs.length ? d + (d === 1 ? ' needs a decision.' : ' need a decision.') : 'Nothing found on this page yet.'}${f ? ' Content inside embedded frames is not scanned.' : ''} Open menus and dialogs, then scan again to include them.</p>`;
    $('l').innerHTML = gs.map(g => { const c = M.C[g.id]; return `<button class="g${on === g.key ? ' on' : ''}" data-k="${E(g.key)}" aria-expanded="${on === g.key}"><span class="n" style="--c:${COL[g.st]}">${g.no}</span>${M.glyph(g.id)}<span><b>${E(c.pkg === 'x' ? g.id.replace('-', ' ') + ': ' + c.name.toLowerCase() : c.name)}${g.kind ? ', ' + E(g.kind) : ''}</b><small>${g.n > 1 ? g.n + ' × ' : ''}${E(g.from)}${g.labels[0] ? ' “' + E(g.labels[0]) + '”' : ''}</small></span></button>${on === g.key ? `<div class="d"><p>${STAT[g.st]}. ${E(c.use)}</p><p>${g.why.map(E).join('. ')}.</p>${g.alts.length ? `<p>Could also be ${g.alts.slice(0, 3).map(a => E(M.C[a].name)).join(', ')}.</p>` : ''}<p>${E(c.watch)}</p></div>` : ''}`; }).join('');
  }
  function foot(t) { const n = pages.length; $('add').disabled = added || !items.length; $('add').textContent = added ? 'Page added' : 'Add this page'; $('copy').textContent = n ? `Copy scan (${n} ${n === 1 ? 'page' : 'pages'})` : 'Copy this page only'; $('clear').hidden = !n; $('clear').style.display = n ? '' : 'none'; $('msg').textContent = t || (n ? 'Go to the next screen and click the extension again.' : 'Add each screen you want to map, then copy once.'); }
  const page = () => ({ name: (document.title || location.pathname).slice(0, 60), kind: 'scan', w: Math.max(innerWidth, document.documentElement.scrollWidth), h: Math.min(Math.max(document.body.scrollHeight, innerHeight), Math.max(innerHeight, ...items.map(i => i.box ? i.box[1] + i.box[3] : 0))), items, unknown });
  root.addEventListener('click', async e => {
    const b = e.target.closest('button'); if (!b) return;
    if (b.dataset.k) { on = on === b.dataset.k ? null : b.dataset.k; list(); draw(); if (on) { const g = gs.find(g => g.key === on); els[g.idx[0]].scrollIntoView({ block: 'center' }); draw(); const r = root.querySelector('.g.on'); if (r) { r.scrollIntoView({ block: 'nearest' }); r.focus(); } } return; }
    if (b.id === 'x') return close(); if (b.id === 'again') return scan(); if (b.id === 'side') return root.querySelector('.p').classList.toggle('left');
    if (b.id === 'add') { added = true; return store(pages.concat(page())); }
    if (b.id === 'clear') return store([]).then(() => { added = false; foot('Saved pages cleared.'); });
    if (b.id === 'copy') { const t = JSON.stringify({ tool: 'carbon-mapper', version: 1, pages: pages.length ? pages : [page()] }); let ok = true; try { await navigator.clipboard.writeText(t); } catch (_) { const a = document.createElement('textarea'); a.value = t; root.appendChild(a); a.select(); ok = document.execCommand('copy'); a.remove(); } foot(ok ? 'Copied. Paste it on the Carbon component mapper site, under Live product.' : 'The browser blocked copying. Click the page once and try again.'); }
  });
  const re = () => requestAnimationFrame(draw), key = e => { if (e.key === 'Escape') close(); };
  function close() { host.remove(); removeEventListener('resize', re); document.removeEventListener('scroll', re, true); removeEventListener('keydown', key); }
  addEventListener('resize', re); document.addEventListener('scroll', re, true); addEventListener('keydown', key);
  if (hasStore) chrome.storage.local.get('pages').then(d => { pages = Array.isArray(d.pages) ? d.pages : []; foot(); });
  scan();
})();
