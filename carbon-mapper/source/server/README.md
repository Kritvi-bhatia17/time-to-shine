# Server for reading screenshots with Claude

Lets everyone who opens the site read screenshots with Claude, without a key of their own. **You pay for every screenshot anyone submits.**

1. Make a Claude API key at platform.claude.com and set a monthly spend limit you are happy with.
2. In this folder, run `npx wrangler login`, then `npx wrangler deploy`. Note the address it prints.
3. Run `npx wrangler secret put ANTHROPIC_API_KEY` and paste the key when asked. Never put it in a file.
4. Put the address in `config.js`, run `python3 build.py` and push.

The server accepts requests only from the site's own address and limits how often one person can use it. Someone determined can get round both, so the spend limit is your real protection. If the component list or the instructions in `app.js` change, copy them to `worker.js` too.
