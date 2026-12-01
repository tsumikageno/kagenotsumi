# Kage no Tsumi — Shadow Sin

A dark, atmospheric interactive story site about **Kage no Tsumi** (影の罪 — Shadow Sin).

Built with **Vite + React + TypeScript + Tailwind CSS**.

> “I am not a killer. I am the sin you left behind.”

## Features

- Home page with character introduction and sin count
- Story Hub with official chapters + reader-written chapters
- Write new chapters (saved to localStorage)
- Persistent sin counter
- Dark theme with soft pink accents
- Fully client-side

## Quick start

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## Project structure

```
src/
  components/     # Header, Footer
  pages/          # Home, Hub, Write
  lib/            # storage helpers (localStorage)
  App.tsx
  main.tsx
  index.css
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

- [ ] Shared backend for chapters (so all readers see the same stories)
- [ ] Open Graph image / social cards
- [ ] More official chapters
- [ ] Character portrait / gallery
- [ ] Japanese language support

## License

MIT

---

*KAGE NO TSUMI · SHADOW SIN · A STORY STILL BEING WRITTEN*
