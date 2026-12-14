# Kage no Tsumi — Shadow Sin

A dark, atmospheric interactive story site about **Kage no Tsumi** (影の罪 — Shadow Sin).

Built with **Vite + React + TypeScript + Tailwind CSS**.

> “I am not a killer. I am the sin you left behind.”

## Features

- Home page with character introduction and sin count
- Story Hub for official chapters and the Community Archives
- Community Archives with separate views for all entries, side stories, and notes
- Write and edit community stories or personal notes using Markdown
- Live Markdown preview with support for headings, emphasis, links, lists, blockquotes, code blocks, and tables
- Safe Markdown rendering without injecting raw HTML
- Community entries are saved in the current browser using localStorage
- Export and import JSON backups of community entries; imports merge without replacing existing pages
- Persistent sin counter
- Dark theme with soft pink accents
- Fully client-side

> **A note about Community Archives:** Stories and notes created through the writing page are stored locally in that browser. They are not automatically uploaded or shared with other visitors.
> Browser storage limits vary, and a full quota can prevent new saves or imports. Export a JSON backup from The Community Archives regularly; importing a backup merges pages and skips IDs already present.

## Quick start

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Run lint checks
npm run lint

# Run tests
npm test

# Build for production
npm run build

# Preview production build
npm run preview
```

## Project structure

```
src/
  components/     # Shared UI and Markdown rendering
  pages/          # Home, Hub, Write
  lib/            # Storage helpers (localStorage)
  App.tsx
  main.tsx
  index.css
scripts/          # Build-time route generation
```

## Deploy

Any static host works after `npm run build`:

- GitHub Pages
- Vercel / Netlify / Cloudflare Pages
- Any static file server

The output is in the `dist/` folder.

## Theme tokens

| Token        | Value                      |
|--------------|----------------------------|
| Background   | `#000000`                  |
| Surface      | `#0a0a0b`                  |
| Text         | `#f4f1ef`                  |
| Muted        | `#a8a3a1`                  |
| Accent       | `#f2c6d4` (pink)           |
| Line         | `rgba(255,255,255,0.12)`   |

## Roadmap ideas

- [ ] Shared backend for community chapters and notes
- [ ] More official chapters
- [ ] Character portrait / gallery
- [ ] Japanese language support

## License

MIT

---

*KAGE NO TSUMI · SHADOW SIN · A STORY STILL BEING WRITTEN*
