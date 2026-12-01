# Kage no Tsumi — Shadow Sin

A dark, atmospheric story site about **Kage no Tsumi** (影の罪 — Shadow Sin).

> “I am not a killer. I am the sin you left behind.”

The site presents a living narrative: official chapters, a growing sin count, and a hub where readers can add their own chapters. Built as a single self-contained page with a stark black palette and soft pink accents.

## What’s inside

| File | Purpose |
|------|---------|
| `index.html` | Complete site (React + Tailwind production bundle) |
| `README.md` | This file |
| `LICENSE` | MIT License |

## Features

- Story hub with official chapters (The First Sin, The Boy Who Left The Shadows, 147 Marks, …)
- Reader-written chapters that can be added to the hub
- Persistent sin counter
- Dark theme with refined typography (Cormorant Garamond + Manrope)
- Fully client-side — open the HTML file or host it anywhere

## Run locally

No build step required:

```bash
# Open directly
open index.html

# Or serve with any static server
npx serve .
# or
python3 -m http.server 8000
```

Then visit `http://localhost:8000`.

## Deploy

Any static host works:

- **GitHub Pages** — enable Pages on the `main` branch (root)
- Netlify / Vercel / Cloudflare Pages — point to the repository root
- Any web server that serves static files

## Theme

| Token | Value |
|-------|-------|
| Background | `#000000` |
| Surface | `#0a0a0b` |
| Text | `#f4f1ef` |
| Muted | `#a8a3a1` |
| Accent (pink) | `#f2c6d4` |
| Line | `rgba(255,255,255,0.12)` |

## Roadmap ideas

- [ ] Extract source (Vite + React + Tailwind) for easier iteration
- [ ] Optional backend / shared chapter storage
- [ ] Open Graph image / social preview art
- [ ] Light mode toggle (optional)
- [ ] Internationalization (Japanese / English)

## License

MIT — see [LICENSE](LICENSE).

---

*KAGE NO TSUMI · SHADOW SIN · A STORY STILL BEING WRITTEN*
