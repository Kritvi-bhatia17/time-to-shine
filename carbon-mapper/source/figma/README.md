# Carbon component mapper for Figma

Matches a screen to Carbon components and draws the mapped picture beside it on the canvas.

## Install

1. In the Figma desktop app, open a design file you can edit.
2. Open Plugins, Development, "Import plugin from manifest" and choose `manifest.json` in this folder.

## Use

1. Choose "Upload a screenshot", or select a frame or a screenshot on the canvas.
2. Press Submit. The mapped picture appears on the canvas, with a numbered list in the plugin.
3. Click a component to see it on the picture. Choose another name if it is wrong. The plugin remembers it for next time.

Frames with real layers are read inside Figma, and nothing leaves it. Well-named components give the best results.

Screenshots are read by IBM Bob on your own computer. The first time, the plugin asks for a code. In Bob, type "Use the carbon-mapper skill to connect Figma" to get it, and keep that chat open.

If Bob has already mapped the screen, choose "Open a result Bob already made" and pick the `.scan.json` file in the `carbon-mapping` folder.
