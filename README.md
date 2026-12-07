# B8 — Building Infinity

Business operating repo for B8: strategy, specs, config-as-code for GoHighLevel, Supabase schema, sales copy, agent prompts — and, next, the website and automations built in Claude Code.

**Start here:** [`docs/00-work-plan.md`](docs/00-work-plan.md)

## Setup (once per machine)
```bash
git clone https://github.com/nestalee24/B8 && cd B8
git config core.hooksPath .githooks     # blocks committing secrets / private data
cp .env.example .env                    # fill GHL_PRIVATE_INTEGRATION_TOKEN + GHL_LOCATION_ID
npm run ghl:check                       # verify token, save IDs
npm run ghl:bootstrap                   # preview custom fields + tags
npm run ghl:bootstrap -- --apply        # create them
```
Then open Claude Code in the repo, run `/mcp` to sign in to the `highlevel` server, and start with `/build-site`.

## ⚠ Data rule
Real contacts, prospect lists and client material go in `data/private/` (gitignored), GHL or Supabase — never in a committed file.
