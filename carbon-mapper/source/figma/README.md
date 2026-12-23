# Carbon mapper scan for Figma

Reads frames and suggests matching Carbon components.

## Install

1. In the Figma desktop app, open a design file.
2. Open Plugins, Development, "Import plugin from manifest" and choose `manifest.json` in this folder.

## Use

1. Select the frames you want to map. With nothing selected, it reads the whole page.
2. Run the plugin. Click a result to jump to that layer.
3. Choose "Copy scan" and paste it on the Carbon component mapper site, under Figma file.

It uses component and layer names first, then shape and text. Well-named components give the best results. The plugin only reads your file and has no network access.
