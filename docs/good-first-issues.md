# Starter issues

Copy each block into a new GitHub issue with the labels shown. Keep this file in sync as issues get done.

---

### Add a Go skill
Labels: `good first issue`, `skills`

Add `web/skills/go.md` with idiomatic Go rules (error handling, modules, `go test`, small interfaces) and an entry in `web/skills/index.json` with tags like `go`, `golang`. See CONTRIBUTING.md → Adding a skill.

### Add a Rust skill
Labels: `good first issue`, `skills`

Same as the Go skill: `web/skills/rust.md` covering ownership, `Result`/`?`, cargo, clippy and tests.

### Add a Flutter / Dart skill
Labels: `good first issue`, `skills`

`web/skills/flutter.md`: widget structure, state management basics, responsive layouts, `flutter test`.

### Add a Vue / Nuxt skill
Labels: `good first issue`, `skills`

`web/skills/vue.md`: Composition API, single-file components, Pinia, Nuxt routing.

### Add a Svelte / SvelteKit skill
Labels: `good first issue`, `skills`

`web/skills/svelte.md`: runes, stores, load functions, form actions.

### Add a Tailwind CSS skill
Labels: `good first issue`, `skills`

`web/skills/tailwind.md`: utility-first patterns, design tokens in config, avoiding class soup, dark mode.

### Add a Django skill
Labels: `good first issue`, `skills`

`web/skills/django.md`: models, migrations, class-based views, forms, security settings.

### Add a Perplexity provider
Labels: `good first issue`, `providers`

Perplexity's API is OpenAI-compatible. Add it to `web/shared/catalog.js` following the `groq` or `together` entry, and mention it in the README provider list.

### Add a Moonshot (Kimi) provider
Labels: `good first issue`, `providers`

Same pattern as the Perplexity issue, for Moonshot's OpenAI-compatible endpoint.

### Unit tests for `esc()` in web/js/markdown.js
Labels: `good first issue`, `tests`

`esc()` escapes HTML in model output, so it matters for security. Add `server/test/markdown.test.js` covering `& < > " '`, numbers and empty strings. Note: the module imports a browser-only vendor file, so you may need to move `esc` into a tiny shared module first.

### Hindi UI translation
Labels: `help wanted`, `i18n`

Diji is English-only (`<html lang="en">`). Propose a small i18n approach (a strings object per language) and translate the main screens into Hindi. Discuss the approach in the issue before a big PR.

### Keyboard shortcut cheat sheet
Labels: `good first issue`, `ui`

Add a `?` shortcut that opens a small dialog listing Diji's shortcuts (Ctrl+S saves a checkpoint, etc.). Must be keyboard and screen-reader friendly.

### Docs: Run Diji fully local with Ollama
Labels: `good first issue`, `docs`

Write `docs/ollama.md`: install Ollama, pull a coding model, `ALLOW_LOCAL_LLM=1 npm start`, pick the server in Settings. Add screenshots and link it from the README.
