# Gist

My design notes, in two looks: **Manila** (paper folders on a green desk) and **Linen** (soft white cards). The button at the top switches between them and keeps the same note open.

- `index.html` is Manila, `linen.html` is Linen
- `notes.json` holds the notes, `photos/` holds the original pages
- `store.js` loads the notes and keeps pins, ticks and recall progress in the visitor's own browser

There is nothing to build. To run it locally: `python3 -m http.server`, then open http://localhost:8000.
