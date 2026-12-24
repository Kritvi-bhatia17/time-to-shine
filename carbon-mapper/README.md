# Carbon component mapper

Maps an existing product's interface to Carbon Design System components. An independent helper, not an official IBM or Carbon tool.

- `index.html`, `app.js`: the site.
- `core.js`: component catalog, decision guides, scanner and code parser, shared by everything here.
- `reader.js`: reads screenshots in the browser. It finds shapes from the pixels and text with Tesseract. Images are not uploaded.
- `config.js`: optional address of a server that reads screenshots with Claude for everyone. Without it, visitors can use their own Claude API key, or the quick reader.
- `source/server`: that server, with set-up steps.
- `ocr/`: Tesseract.js 5.1.1 and its English data (Apache-2.0, see `ocr/LICENSE`).
- `sample.js`: the invented sample screen.
- `kit.json`: the extension and plugin files, which the site zips for download.
- `source/bob/carbon-mapper`: a skill for IBM Bob. Bob reads the screenshot; the site opens its `.scan.json` file.
- `source/extension`, `source/figma`: the same files, readable. After changing them, or `core.js`, run `python3 build.py` to refresh the copies and `kit.json`.

It is a static site with no build step and no server. History (images, results and choices) is saved in each visitor's browser with IndexedDB and never leaves it.
