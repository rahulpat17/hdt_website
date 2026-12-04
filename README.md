# HDT website

Two versions of the HDT site (formerly Hire DigITalent). Static HTML, CSS and vanilla JS. No build step, no framework, no trackers.

| Path | What |
|---|---|
| `v1-apple/` | Long continuous scroll: live brain-network hero, word-by-word statement, capability list, pinned "How we work" scene. |
| `v2-retro/` | Text-first serif page: typewriter hero, inline expanders, mono labels. Fits in one to two screens. |
| `shared/` | `tokens.css`, logos, favicon set, `og-image.png`, `roles.json`, `copy.md` (copy deck) |
| `index.html` | Dev-only chooser linking to both versions |
| `screenshots/` | Playwright captures at 390, 768 and 1440 px |
| `HDT Logos/` | Original logo source files |

## Run locally

```bash
python -m http.server 8765
# open http://localhost:8765/
```

Roles load from `shared/roles.json`, so open the pages over HTTP, not `file://`.

## Open roles

`shared/roles.json` ships as an empty array, which shows the empty state. Add roles like this:

```json
[
  { "title": "Staff ML Engineer", "area": "AI & Machine Learning", "location": "Toronto, ON", "type": "Full-time", "link": "mailto:info@hiredigitalent.com?subject=Staff%20ML%20Engineer" }
]
```

## Deploy

Upload the repo root to any static host (Netlify, Vercel, GitHub Pages). Each version needs `shared/` next to it.
To serve one version at the domain root, copy that version's three files to the root and change `../shared/` to `shared/` in its `index.html` and `main.js`.

## Open items (need real data)

- Proof metrics in v1: "Engineers matched" and "Days to first shortlist" show `—` (marked `TODO` in `v1-apple/index.html`).
- Headshots: optional `<img class="person__img">` slots are commented in the v1 team section.
- Email: `info@hiredigitalent.com` is kept until the HDT domain is live. Search for that address to swap it.
- Absolute `og:image` / canonical URLs once the domain is final.
- Real roles in `shared/roles.json`.
