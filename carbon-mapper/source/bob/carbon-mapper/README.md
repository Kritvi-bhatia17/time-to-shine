# Carbon mapper skill for IBM Bob

Bob looks at a product screenshot and maps it to Carbon components.

## Install

Put this `carbon-mapper` folder in `.bob/skills/` in your project to share it with your team, or in `~/.bob/skills/` to use it everywhere. Check that it appears in Bob's Skills settings.

## Use

1. In Agent mode, save your screenshot in the project and attach it to the chat.
2. Ask: "Use the carbon-mapper skill to map this screen."
3. Your screenshot opens in the browser with every match marked on it.
4. Tell Bob what is wrong in plain words. It updates the picture, and asks before saving the correction for next time.

An independent helper, not an official IBM or Carbon tool. `scripts/pack.py` needs Python 3 and sends nothing anywhere.
