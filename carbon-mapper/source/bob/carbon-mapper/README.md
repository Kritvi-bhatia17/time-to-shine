# Carbon mapper skill for IBM Bob

Bob looks at a product screenshot and maps it to Carbon components.

## Install

Put this `carbon-mapper` folder in `.bob/skills/` in your project to share it with your team, or in `~/.bob/skills/` to use it everywhere. Check that it appears in Bob's Skills settings.

## Use

1. In Agent mode, save your screenshot in the project and attach it to the chat.
2. Ask: "Use the carbon-mapper skill to map this screen."
3. Open the `.scan.json` file it makes on the Carbon component mapper site, under Other ways to start, IBM Bob. Check it there and correct anything wrong.
4. Choose "Copy corrections" on the site and paste them to Bob. It adds them to `references/lessons.md` for next time.

An independent helper, not an official IBM or Carbon tool. `scripts/pack.py` needs Python 3 and sends nothing anywhere.
