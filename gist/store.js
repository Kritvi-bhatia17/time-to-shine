/* Gist, outside Claude. Notes come from notes.json. Pins, ticks and recall progress
   are kept in this browser only, and both looks share them. */
(() => {
  const KEY = 'gist-state';
  const read = () => { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch { return {}; } };
  const write = s => localStorage.setItem(KEY, JSON.stringify(s));
  const snap = o => ({ docs: Object.entries(o).map(([id, d]) => ({ id, data: () => d })), metadata: {} });
  const db = {
    collection: name => ({
      onSnapshot(ok, fail) {
        if (name === 'state') return ok(snap(read()));
        fetch('notes.json').then(r => { if (!r.ok) throw r.status; return r.json(); })
          .then(list => ok(snap(Object.fromEntries(list.map(({ id, ...n }) => [id, n]))))).catch(fail);
      }
    }),
    doc: path => {
      const id = path.split('/')[1];
      return { async set(d) { const s = read(); s[id] = d; write(s); } };
    }
  };
  window.claude = { use: async name => (name === 'db' ? db : null) };
  /* remember the look, and carry the open note across */
  window.gistLook = look => { try { localStorage.setItem('gist-look', look); } catch {} };
  document.addEventListener('click', e => {
    const a = e.target.closest('a.look');
    if (a) { gistLook(a.dataset.look); a.href = a.getAttribute('href').split('#')[0] + '?look' + location.hash; }
  });
})();
