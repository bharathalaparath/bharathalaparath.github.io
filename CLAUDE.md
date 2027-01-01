# CLAUDE.md: Bharath Iyer portfolio site

Context for Claude Code. Read this first, then look at the files it points to.

## What this project is

A personal portfolio site for Bharath Iyer, Quality & Integration Lead (SAP ERP integration testing, test automation, AI-enabled delivery) at Deloitte USI, Mumbai. It is shared with a professional network (recruiters, hiring managers, colleagues) and hosted free on GitHub Pages at `https://bharathalaparath.github.io`.

Goals, in order: look credible and current, be easy to update by someone who is not a front-end developer, stay free to host.

## Tech and hard constraints

- Plain static site. No framework, no bundler, no build step, no npm packages. Do not add any without asking.
- Three kinds of files only: HTML/CSS/JS, images, and PDFs (the resume and the certificates).
- All paths are relative (`images/...`, `content.js`), so the site works at the root of a user site or under a project path.
- Works when opened from disk (`file://`) and over HTTP. Do not use `fetch()` for local files.
- External requests allowed: Google Fonts (Bricolage Grotesque, Hanken Grotesk) and Credly badge images (`images.credly.com`). Nothing else.
- Browser storage: only `localStorage['theme']`, always inside try/catch.
- Must stay accessible: skip link, visible focus rings, keyboard use for dialogs and the image viewer, `prefers-reduced-motion` respected, text contrast at WCAG AA in both themes.

## File map

```
index.html      Layout, CSS (in <style>), and app JS (inline <script>). Rarely edited.
content.js      ALL changing content, as one global object: var SITE = {...}
README.md       Owner-facing guide (folder map, naming rules, update recipes)
.nojekyll       Publish files as they are
resume/         Bharath_Iyer_Resume.pdf (keep this exact file name)
images/
  profile.jpg
  badges/         badge images that are not hotlinked (ISTQB)
  certificates/   certificate PDFs, one flat folder, `platform-course-name.pdf`
  hobbies/        hobby photos
  projects/       project screenshots
  moments/        award and community photos
```

## How content flows

`content.js` defines `SITE`. `index.html` reads it at load and renders the sections. Missing images never break the page: cards show a text face until the image file loads (`data-ok` attribute is added on load).

### SITE schema (content.js)

| Field | Shape |
|---|---|
| `updated` | `'YYYY-MM'`, shown in footer as "Last updated" |
| `links` | `{ email, linkedin, github, resume, credly }`. An empty value hides every element with a matching `data-link` attribute |
| `photo`, `status`, `now` | portrait path, green chip text, "Right now" tile text |
| `projects[]` | `{ type, title, face, summary, period, image, highlights[], outcome, tech[], links:[{label,url}], note }`. `type` is `'Demo project'` or `'Freelance project'` and drives the filter chips. Empty `url`, `outcome`, `period`, `note` are hidden |
| `skills[]` | `{ id, label, title, items[] }` (`label` = filter chip, `title` = card heading) |
| `claudeBadges[]` | `{ code, title, level, image, url, description, skills[] }`. `image` is a Credly image URL. Empty `url` falls back to `links.credly` |
| `otherBadges[]` | Same shape as `claudeBadges[]` plus `issuer`. `image` is a local file in `images/badges/`. Empty `url` means no verify button (no Credly fallback). Empty `skills` hides that block. Shown after the Claude badges in the same grid; only Claude badges feed the hero tile |
| `certs[]` | `{ platform, title, date, file, url }`. `file` is a PDF and the card opens it in a new tab. `date` is `'YYYY-MM'` or `'YYYY'`, optional. Sorted newest first. Items from the last 120 days get a "New" tag. Optional `url` adds a Verify button |
| `moments[]` | `{ title, caption, date, file }` |
| `hobbies[]` | `{ title, caption, file }`. Shown in written order under Moments. Empty `file` gives a text-only card |
| `awards[]` | `{ text, when }` |

### Still hard-coded in index.html

Hero text, the "My test suite" card (5 checks), the Work accordion (7 items), Education, Leadership list, Contact copy, `<title>`/Open Graph tags, JSON-LD (Person), and the Mumbai clock (`Asia/Kolkata`). Edit these in the HTML. If one starts changing often, move it into `content.js` following the existing pattern.

## Design system (keep consistent)

- Layout: floating pill nav, bento hero grid (12 columns from 62rem), sections separated by a top border, max content width 68rem.
- Signature element: the "My test suite" card that runs checks to "Passed". Keep it. It also auto-runs once on load unless reduced motion is on.
- Theme: `data-theme="light|dark"` on `<html>`, set before paint by an inline head script from localStorage or the system setting. Colors are CSS variables in `:root` and `:root[data-theme="dark"]`. Never hard-code colors outside those variables (exception: `#fff` behind badge and certificate images so transparent art stays readable).
- Tokens: `--paper --surface --ink --muted --line --accent --pass --tint --tint-pass --btn-bg --btn-fg --shadow`.
- Type: Bricolage Grotesque for headings (`font-stretch` 85 to 90 percent on display sizes), Hanken Grotesk for body.
- Radii: tiles 24px, cards 16 to 20px, buttons 12px, chips pill.
- Components already built and reusable: `makeChips()` filter chips, `makeShot()` gallery cards, three `<dialog>` elements (`#badgeDialog`, `#projectDialog`, `#lightbox`), reading-progress bar, nav highlight via IntersectionObserver.
- Global rule `[hidden] { display: none !important; }` exists so hidden buttons stay hidden. Keep it.
- Skills use tabs (one area at a time). Sideways rows: projects, badges, certificates, moments and hobbies all use `makeScroller()` (arrow buttons plus swipe; the arrow bar hides itself when everything fits). After hiding or showing cards, call the function it returns.
- Motion: small, user-triggered hover lifts only. No scroll-triggered reveal animations, parallax, or autoplay media.

## Writing and content rules

- Plain language, first person, short sentences. No buzzwords, no em dashes, no emoji.
- Never publish: a phone number, client names, client data or screens from freelance work, or anything confidential from Deloitte projects. Describe work and results generically.
- Only state facts the owner has confirmed. Draft wording must be flagged to the owner, not silently shipped.
- The resume PDF must be a public version without a phone number.
- Metrics currently used and confirmed from the owner's resume: manual testing effort cut by 70%, regression cycle time cut by 50%. Do not invent new numbers.

## Conventions

- File names: lowercase, hyphens, no spaces. Certificates `platform-course-name.pdf`, screenshots `project-name.png`, moments `event-or-award-year.jpg`. Resume name never changes.
- Images under about 300 KB. Add `width`/`height` on `<img>` where known.
- Commit messages start with a verb: "Add Udemy certificate: Java Best Practices", "Update project summary", "Fix broken link".
- Keep `index.html` JS in the existing style (ES5-compatible, no modules, one IIFE, DOM built with the `h()` helper using `textContent`, never `innerHTML` with content from `SITE`).

## Local preview and checks

Preview: `python3 -m http.server 8000` from the project root, then open `http://localhost:8000`.

Before finishing any change, verify:
1. No console errors on load.
2. No horizontal scroll at 390px and 1280px widths.
3. Light and dark themes both look right.
4. Empty `links` entries hide their buttons; missing image files fall back to text.
5. Dialogs open, close with Escape, and return focus.
6. Download resume button downloads `Bharath_Iyer_Resume.pdf` when the file exists.

Optional automated check: Playwright (Python) with a page-error listener and a `scrollWidth - clientWidth` overflow check at both widths.

## Decisions already made (do not reopen without asking)

- Hosting: GitHub Pages user site (`bharathalaparath.github.io`), free, public repo.
- No framework or build step. One content file the owner edits on github.com.
- Demo projects live in separate repos (`selenium-java-automation-framework`, `fake-news-detection-nlp`) and are linked from the Projects section. Freelance work is described on the site only.
- Claude badges come from Credly (hotlinked images). The owner's Credly profile: `https://www.credly.com/users/bharath-iyer.71b7f6d3/badges/credly`.

## Open items (check with the owner)

Done so far: LinkedIn and GitHub links, ISTQB profile link, certificates as PDFs, profile photo, moments photos, hobbies block, GitHub links for two demo projects, live on GitHub Pages.

To do (owner will work on these after the current update):
- [ ] Deloitte Impact Day (2025, Team Coordinator): add the photo. The moments entry is a text placeholder (`file: ''`).
- [ ] Hobbies: add photos and captions for Travel, Trekking, Music, Food, Photography, Sports, Graphic design, Video editing (text placeholders now). Taekwondo has 2 photos.
- [ ] Moments dates: "RC SIES" (2 photos) and "Buddy Council Member" have no `date`, so they sort last. Add the year.
- [ ] Turn on `og:image` in `index.html` (currently commented out). Best with a 1200x630 image; the portrait is tall and gets cropped in link previews.
- [ ] Replace each Claude badge `url` with its own Credly "Share > Link" URL (all four fall back to the general Credly profile).
- [ ] Projects: confirm the draft descriptions, add `outcome` lines, `period`, and screenshots. The freelance card is generic.
- [ ] Add `sameAs` (LinkedIn, GitHub) to the JSON-LD block.
- [ ] Give moment and hobby photos more specific alt text (duplicate titles read the same to screen readers).
- [ ] Skills: consider ordering or a "strongest in" line.
- [ ] Work: add earlier roles or internships if any. Consider 2 or 3 short recommendations.
- [ ] Trim images still over about 300 KB (for example `deloitte-impact-day-2024.jpg`).
- [ ] Add more certificate verification URLs (Udemy, LinkedIn Learning) where they exist.
- [ ] Decide wording: the page description and Work section still mention SAP; tagline says "product releases".

## Working with the owner

Bharath is a QA automation professional, not a front-end specialist. He prefers simple, clean solutions, explanations in small steps with a real example, and changes he can maintain himself through `content.js`. When you change structure, say in plain words where he should edit next time. Prefer extending the existing patterns over introducing new ones.

## First-session checklist

1. Read `content.js`, then skim `index.html` (CSS first, then the JS at the bottom).
2. Run the local preview and confirm the checks above pass.
3. Ask which open item to tackle first.
