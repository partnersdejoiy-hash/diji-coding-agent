# Contributing to Diji

Thanks for helping make Diji better! Every merged pull request counts, from a typo fix to a new feature. You don't need to be an expert: the UI is plain HTML, CSS and JavaScript with **no build step**.

## Find something to work on

- Issues labelled [`good first issue`](https://github.com/partnersdejoiy-hash/diji-coding-agent/labels/good%20first%20issue) are small and well described.
- [`help wanted`](https://github.com/partnersdejoiy-hash/diji-coding-agent/labels/help%20wanted) issues are bigger.
- **Easiest first PR: add a skill.** See [Adding a skill](#adding-a-skill) below.
- Found a bug? Open an issue first (use the template) so nobody duplicates work.

Comment "I'd like to take this" on an issue and a maintainer will assign it to you.

## Run Diji locally

Needs Node 20+.

```bash
git clone https://github.com/<you>/diji-coding-agent
cd diji-coding-agent/server
npm install
npm run setup   # downloads Chromium for the cloud browser (once)
npm start       # http://localhost:8787
```

Edit files in `web/` and refresh the page. No bundler, no compile step.

## Project layout

```
web/            UI + Vercel functions (no build step)
  js/           app shell, agent loop, workspace, settings, skills…
  api/          chat, models, MCP, deploy and browser proxies
  skills/       built-in SKILL.md playbooks + index.json
server/         Oracle server: cloud browser + chat proxy + tests
```

## Adding a skill

1. Create `web/skills/<id>.md` with front matter:

   ```markdown
   ---
   name: <id>
   description: One line on what the skill helps with.
   ---
   # Title

   - Short, concrete rules the model should follow.
   ```

2. Add an entry to `web/skills/index.json`: `{ "id", "name", "description", "tags" }`. Tags are words that make Diji auto-pick the skill.
3. Write the playbook yourself. Don't copy text from other projects unless its license allows it, and say where it came from.

`npm test` checks that every skill in `index.json` has a file and the other way round.

## Before you open a pull request

```bash
cd server && npm test
```

- Keep each PR to one change. Small PRs get merged fast.
- Match the style around you: plain modern JS (ES modules), no new dependencies without a good reason.
- UI changes must work from 320px phones to wide desktops, in light and dark mode, with the keyboard. Add a screenshot to the PR.
- Never commit API keys or tokens.

## Commit messages

Short and in the imperative: `Add Rust skill`, `Fix preview on Safari`.

## Code of Conduct

By taking part you agree to our [Code of Conduct](CODE_OF_CONDUCT.md).

## License

Diji is MIT licensed. By contributing you agree your work is released under the same license.
