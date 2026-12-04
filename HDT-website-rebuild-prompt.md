# Claude Code prompt: HDT website rebuild (two versions)

> Paste everything below this line into Claude Code, run from the `HDT Website` folder.

---

You are a senior product designer and front-end engineer. Rebuild the website for **HDT**, formerly "Hire DigITalent" (current site: https://www.hiredigitalent.com/). Build **two separate versions** of the site in this folder. Both are full rebrands, not reskins: new name, new narrative, new design.

## 1. The brief in one paragraph

HDT connects companies with the technical people who build modern technology, AI above all. The old site reads like a traditional staffing agency: stock imagery, "IT", "digital transformation", "human connections, digital solutions". The new site must read like a 2026 technology company, closer in feel to an AI lab or developer-tools startup than to a recruiting firm. HDT is the **talent layer for AI-era teams**. Fewer words, more confidence, no filler.

## 2. Assets already in this folder

Use the logo files in `HDT Logos/`. Do not redraw or restyle the logo.

| Use | File |
|---|---|
| Primary logo, white background (nav, footer, hero) | `HDT Logos/option1-brain-HDT-white-transparent.svg` |
| Brain mark on its own (small spaces, loaders, section accents) | `HDT Logos/option1-icon-brain-light.svg` |
| Favicon / app icon / social avatar | `HDT Logos/option2-app-icon-tile.svg` (also export 32, 180, 512 px PNGs) |
| Open Graph image | Build a 1200×630 PNG: white background, primary logo centred |

The brain mark is a network of nodes and links (each node is a person, each link a connection). Version 1 can reuse that geometry for subtle motion. The node coordinates are in the SVG.

## 3. Brand system

**Colour.** These come from the existing brand sheet. Keep them exact.

| Token | Hex | Use |
|---|---|---|
| `--hdt-blue` | `#00B0F0` (RGB 0/176/240, CMYK 69/13/0/0) | Primary accent: links, key words, active states, brain nodes. Use sparingly. |
| `--hdt-gray` | `#A6A6A6` (RGB 166/166/166, CMYK 37/30/30/0) | Secondary brand colour. Hairlines, dividers, decorative strokes, large display numerals only. **Never body text.** It fails contrast on white. |
| `--ink` | `#1D2833` | Primary text (dark slate that pairs with the logo's `#2E3A46`) |
| `--ink-2` | `#5D6B78` | Secondary text (passes AA on white) |
| `--sky` | `#7FD6F7` | Rare tint for highlights and hover glows |
| `--bg` | `#FFFFFF` | Background. Both sites are white. No dark mode. |
| `--line` | `#E6EAEE` | Borders and section rules |

Blue text on white must be 19px+ or bold to meet contrast. Otherwise use blue for underlines and accents and keep the text `--ink`.

**Voice rules.** These are hard constraints. Check them with grep before you finish.

| Never say | Say instead |
|---|---|
| staffing, staffing agency, staffing firm | talent, technical talent, people |
| recruiting, recruiter, recruitment, headhunting | talent partners, people operations, matching, building teams |
| "IT", IT talent, IT leadership | technology, tech, engineering, technology leadership |
| digital transformation, digital solutions | AI adoption, AI-ready teams, building with AI (only when "transformation" is actually needed) |
| candidates, resources, placements | people, engineers, specialists, talent |
| Hire DigITalent, "digITalent" | HDT |
| "Human connections, digital solutions" | (retire it) |
| synergy, best-in-class, cutting-edge, solutions provider | (delete; say the specific thing) |

Tone: short, declarative, precise. Talk like an engineering org. No exclamation marks. Prefer one strong line to a paragraph. If a section works without its paragraph, delete the paragraph.

## 4. Content inventory (source of truth)

Keep every real fact below. **Do not invent** client names, logos, testimonials, placement counts, salaries or job listings. Where a number or proof point would help, put in a clearly marked placeholder (`<!-- TODO: real metric -->` and a visible `—` value in dev) and list it in your final report.

- **Two audiences.**
  1. *Companies* who need technical people. Old copy: talent matched to technical skills and culture.
  2. *Technologists* looking for their next role. Old copy: personalised career guidance based on goals, strengths and values, backed by a broad network.
- **Capabilities.** Reorder so AI leads, and rename:
  1. AI & Machine Learning
  2. Data & Analytics
  3. Cloud & Platform Engineering (was Cloud & DevOps)
  4. Cybersecurity
  5. Software Engineering (was Application Development)
  6. Infrastructure & Networks
  7. Product Management
  8. Program & Delivery Leadership (merges Program/Project Management + Agile Delivery; drop "Transformation")
  9. Technology Leadership (was IT Leadership)
- **About.** Founded to connect top technology talent with the most important technology work across North America. Built on long-term relationships with both specialists and clients. Deep network across software, cloud, data, AI, product and executive leadership. Based in the Greater Toronto Area (Oakville / Mississauga, Ontario).
- **Leadership.** Condense each bio to one line plus a LinkedIn link. Keep the existing LinkedIn URLs from the current site.
  - **Raj Patel.** 20 years connecting technology talent across banking, financial services, CPG and media. Oakville, ON.
  - **Graham Vey.** 10+ years with enterprise, mid-market and startup teams in finance, government, retail and technology consulting.
  - **Laura Mucci.** 17+ years across financial services, insurance, public sector, healthcare and retail. Mississauga, ON.
  - Combined: 45+ years. This is a usable, true stat.
- **Open roles.** The current page has the heading but no listings. Build a roles component fed from a local `roles.json` (title, area, location, type, link). Ship it with an empty array and a tasteful empty state ("No open roles listed right now. Send us your profile." with an email link). Do not fabricate roles.
- **Contact.** info@hiredigitalent.com (keep for now; flag that a domain change to an HDT address is pending), (416) 305-1124, LinkedIn https://www.linkedin.com/company/hire-digitalent/. No street address.

### Suggested messaging (starting point; improve it, but keep to the voice rules)

- Hero options: **"The people behind the AI."** / **"Talent for what's next."** / **"Technical talent for AI-era teams."**
- Sub-line: "HDT connects companies with the engineers, data scientists and technology leaders building with AI."
- Positioning line: "Every AI roadmap is a people roadmap."
- Companies: "Build the team your roadmap needs." Technologists: "Find work worth your skills."
- Process (three words max per step): **Understand → Match → Grow.**

## 5. Version 1: `v1-apple/`, Apple.com-inspired, long continuous scroll

**Feel:** apple.com product pages. White, lots of air, huge confident type, one idea per screen, smooth scroll-driven reveals. One continuous page that keeps unfolding (single-page with anchored nav, not literal infinite loading). **No stock photos, no illustrations of handshakes or people at laptops, no icon grids of clip art.** Visual interest comes from type, spacing, motion and the brain network.

**Type:** Inter Tight or Geist for display, Inter for text (self-hosted or Google Fonts, `font-display: swap`). Display sizes `clamp(48px, 8vw, 112px)`, tight tracking (-0.03em), weight 600–700. Body 17–19px, 1.5 line height, max 60ch.

**Layout and sections**, in order:
1. **Nav.** Sticky, translucent white with `backdrop-filter: blur`, hairline bottom border. Logo left. Links: Companies, Technologists, Capabilities, Team, Contact. One pill CTA: "Talk to us". Collapses to a clean full-screen menu on mobile.
2. **Hero.** Full viewport. Headline, one sub-line, two buttons (primary blue pill "Build your team", secondary text link "Explore roles →"). Behind or beside it: the **brain network rendered live** (SVG or canvas from the logo's node coordinates) with nodes softly pulsing and new links drawing in as you scroll. Keep it subtle, 60fps, and pause it when off-screen.
3. **Statement.** One huge sentence that reveals word by word on scroll ("Every AI roadmap is a people roadmap."). Words fade from `--hdt-gray` to `--ink`.
4. **Two sides, one network.** Split section: Companies | Technologists. Each gets a headline, 2 to 3 short lines, and a link. Large, airy cards with rounded corners (24px) and very soft shadows or hairline borders.
5. **Capabilities.** The 9 areas as large typographic list items or a horizontally scrolling rail (scroll-snap). AI & Machine Learning is visually first and largest. Hover or tap reveals one line about each. No icons, or at most a single brain-node dot in blue.
6. **How it works.** Pinned (sticky) scroll scene: Understand → Match → Grow, one step per scroll segment, with a progress line that fills in `--hdt-blue`.
7. **Proof.** A row of big numbers: "45+ years combined leadership", "9 technology disciplines", plus TODO placeholders for real metrics. Numerals can use `--hdt-gray` at display size, labels in `--ink-2`.
8. **Team.** Three people as a clean typographic row (name, one line, LinkedIn). No headshots unless the user adds real ones later. Leave an optional `img` slot.
9. **Open roles.** The `roles.json` component and its empty state.
10. **Closing CTA.** Full-width: "Let's build what's next." + email button.
11. **Footer.** Small logo, contact details, LinkedIn, © HDT 2026.

**Motion rules:** use CSS scroll-driven animations (`animation-timeline: view()`) with an IntersectionObserver fallback. Easing `cubic-bezier(0.22, 1, 0.36, 1)`, durations 400–900ms. Animate opacity and transform only. Respect `prefers-reduced-motion` by turning off pinning, word reveals and node animation and showing the final state.

## 6. Version 2: `v2-retro/`, retro-modern, typewriter, minimal

**Feel:** the quiet, text-first sites of new AI research labs and small tech studios (e.g. humancomputerlab.com). All-white page, almost no visuals, a serif voice that feels like a lab notebook or a terminal printout. Minimum information, maximum restraint. It should fit on one to two screens on desktop.

**Type:** a literary serif for everything (e.g. Newsreader, Instrument Serif or EB Garamond), with a monospace (IBM Plex Mono or JetBrains Mono) for small labels, timestamps and the caret. Body around 18–20px, generous line height, single narrow column (max ~620px), left-aligned with a large left margin on desktop.

**Colour:** `--ink` text on white. `--hdt-blue` only for links, the blinking caret and maybe one highlighted word. `--hdt-gray` for rules and mono labels at large sizes. No cards, shadows or gradients.

**Content and structure.** Plain document flow, no sections with backgrounds:
```
[small brain mark, ~28px]  HDT

<typewriter> The people behind the AI. </typewriter>▍

HDT connects companies with the engineers, data scientists
and technology leaders building with AI.

— for companies →        — for technologists →

Disciplines
AI & ML · Data · Cloud · Security · Software · Product · Leadership

People
Raj Patel · Graham Vey · Laura Mucci   (each a LinkedIn link)

Contact
info@… · (416) 305-1124 · LinkedIn

© HDT 2026   Toronto
```
- **Typewriter animation:** the hero line types out character by character (35–60ms per char, slight random jitter, short pause on punctuation), then the caret keeps blinking. Optionally the line cycles through 2 to 3 alternates ("The people behind the AI." → "Talent for what's next."), deleting and retyping. After the hero finishes, the remaining blocks fade in one by one with a small mono label typing in first (e.g. `01 / disciplines`). Under `prefers-reduced-motion`, render all text immediately.
- "for companies" and "for technologists" open short inline expansions (`<details>` styled minimally) with 2 to 3 lines each. No separate pages.
- Mono labels and a hairline `--hdt-gray` rule between blocks. Nothing else decorative.

## 7. Technical requirements (both versions)

- **Stack:** static HTML + CSS + vanilla JS, no framework or build step, so either version can drop onto any host (Netlify, Vercel, GitHub Pages, Squarespace code injection). Structure:
  ```
  /shared/  tokens.css, fonts, logos (copied from HDT Logos), roles.json, favicon set
  /v1-apple/index.html, styles.css, main.js
  /v2-retro/index.html, styles.css, main.js
  /index.html  simple chooser linking to both versions (dev only)
  ```
- Design tokens (colours, type scale, spacing on an 8px grid, radii, easing) live in `shared/tokens.css` as CSS custom properties. Both versions import it.
- Semantic HTML, one `h1` per page, landmark roles, visible focus rings (blue, 2px offset), keyboard-navigable menu, alt text, WCAG 2.2 AA contrast.
- Responsive from 360px to 1920px. Test 390 (phone), 768 (tablet), 1440 (desktop).
- Performance: no images except SVG logos. Total JS under 30KB per version. Lighthouse ≥ 95 on Performance, Accessibility, Best Practices and SEO.
- SEO: title "HDT: Technical talent for AI-era teams", meta description, Open Graph and Twitter tags, `Organization` JSON-LD with name HDT, legacy name Hire DigITalent, email, phone, LinkedIn.
- No cookies, trackers or third-party scripts.

## 8. Process

1. Read this whole prompt and the contents of `HDT Logos/` first. Write a short plan (sections, copy decisions, motion approach) and then build without waiting for approval.
2. Write all copy first in `shared/copy.md`, check it against the voice rules, then build.
3. Build `shared/`, then `v1-apple/`, then `v2-retro/`.
4. Serve locally (`npx serve .` or `python -m http.server`) and use Playwright to screenshot each version at 390, 768 and 1440 wide (full page) into `screenshots/`. Review the screenshots yourself and fix spacing, overflow and hierarchy issues before finishing.
5. Run the voice check and fix every hit outside comments and the JSON-LD `alternateName`:
   ```bash
   grep -rniE "staffing|recruit|headhunt|digital transformation|digital solutions|hire ?digi|candidates|\bIT\b" v1-apple v2-retro shared --include=*.html --include=*.js --include=*.md --include=*.json
   ```
6. Final report: what you built, the copy you chose and why, every TODO placeholder that needs real data (metrics, headshots, new email domain, real roles), and how to deploy.

## 9. Definition of done

- [ ] Two complete, polished, responsive sites in `v1-apple/` and `v2-retro/`, white background, using the supplied neural brain logo and exact brand colours
- [ ] Zero banned terms (grep is clean). "HDT" everywhere, AI-forward narrative throughout
- [ ] No stock imagery and no fabricated facts. Placeholders are marked and listed
- [ ] V1 has smooth scroll-driven storytelling. V2 has the typewriter serif hero and minimal text-only layout
- [ ] Reduced-motion, keyboard and contrast checks pass. Screenshots saved
