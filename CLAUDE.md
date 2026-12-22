# hyeongjunlee.me: rules for agents and maintainers

Personal research site of Hyeong Jun Lee. Astro static site in `site/`, deployed to GitHub Pages.
Read `PRODUCT.md`, `DESIGN.md` and `.impeccable/surfaces/site-src-pages-index-astro.md` (Revisions 2, 2a, 2b) before changing anything visible.
Where those files and this one disagree, this file wins. The copy and navigation guidance was updated on 2026-12-20.
DESIGN.md still records a 240-word budget, a 1280px container, a quiet plate without drift, the Updates row above
the plate, the name as the first screen's largest line, film plates in both schemes and a footer without the large
address; all of these are superseded.
The owner writes in Korean; the site stays English. Recipes for routine edits are in `MAINTENANCE.md`.

## Owner rules (bind every change)

- Add no new visible text unless the owner asks for it.
- The home must never read as text-heavy, messy or hectic (owner, 2026-12-08). Anything added to it has to pass that test first; when in doubt, leave it out.
- No mono type in prose. Mono is for numbers, units, identifiers, DOIs, years, tables and link rows only.
- One left edge and one right edge: every block spans the centred column. Narrow text by measure (ch), never by a narrower box.
- No dataset identifiers in visible text (no case ids, no file or array names).
- The vessel's idle drift stays ON everywhere, home plate included (`--drift-period`, `VesselViewer.tsx`). Only reduced motion stops it.
- Home `<main>` holds at most 250 visible words (`scripts/budget.mjs` enforces it; a closed `<details>` counts only its `<summary>`).
- At most three `mailto:` per page: the nav's Email button, the address shown as text (home identity row, CV header) and the footer's large address; redirect stubs carry none. The address is always `profile.email`.

## Where facts live

- `site/src/data/content.ts` is the single source of truth, derived from the owner's CV (current copy: 2026-11-20). The CV wins over older site copy.
- Never type a number, count, date, DOI or name in a component, page or twin. Import it from content.ts and format it with `src/lib/format.ts`; shared lines come from `src/lib/schema.ts`.
- `profile.email` is the only public address. `profile.tagline` is the owner's one sentence, chosen 2026-12-20 (change it only when the owner asks). `profile.nameKo` is the Korean name shown beside the English one in the lead (and in the agent files' headings); its glyphs ship as a Pretendard subset (recipe in MAINTENANCE.md). `profile.fields` holds the four fields in display order. `cfdReference` holds the CFD bound (up to 35 min on 64 CPU cores); `public/data/pino/manifest.json` mirrors it and schema.ts fails the build if they drift.
- Everything exported from content.ts ships in the JS bundle: export only public fields. Maintainer notes go in comments.
- Never export or render the phone number, the referee section, or anything patient-identifiable.

## Copy rules

- Full sentences. No telegraphic clauses, no fragments, no label stacks.
- Write in plain English. Use the present tense for ongoing work and the past tense for completed studies. Use commas, slashes or spacing to separate items.
- No marketing adjectives. No "consequence" sentences (what this means, why it matters). No decorative sentences.
- Frame the work around clinical problems across computational hemodynamics, physics-informed machine learning, wearable biosensing and medical device engineering. Reserve organ names and imaging modalities for specific projects.
- Author-role honesty: J2 first, J4 co-first, C1 first, J1/J3/C2 co-author, M1 first author under revision. Never present co-authored work as led. Registered vs pending and presenter vs co-author stay explicit.
- Precision: kPa one decimal; FFR two decimals in captions and readouts, three in metrics tables and for CFD-PINO differences; seconds two decimals; mm one decimal. The A⁺4DCT values are the source table's two decimals.
- Project titles are noun phrases and carry no parenthetical status label ("(ongoing)", "(published)"); status belongs to the outputs line and the years.
- `/research` orders projects newest first by start year; within a year the demo projects come first, then content.ts order (the comparator in `schema.ts`).
- `/research` prints in full only the projects with a demo, a results plate, a paper figure or a paper (`featured` in `schema.ts`); the rest fold into one closed "Other projects" row at the end, in the same order.
- Home runs identity, plate with its four result figures, record strip, Work, Selected, Updates.
- The identity block leads with `profile.tagline` as the first screen's statement, in the display face; the name is the h1 but sits small above it, with the Korean name beside it. The role line follows with the Yonsei emblem, then the fields and the link row.
- Under the home plate the result is four figures, CFD then PINO for time and for FFR (`flow` in `schema.ts`): the CFD values in tertiary ink, the PINO values in full ink. `plateSentence` says the same thing and stays in the HTML, visually hidden, for screen readers and agents; the figures are `aria-hidden`. Nowhere else on home states the result.
- The record strip prints four counts from `counts` in `schema.ts` (journal articles, conference talks, patents with the registered number, awards). Never type a count.
- Edit home Work in `researchFields` in content.ts. Its field names also supply `profile.fields`. Pair each field with a question, finding or documented contribution and link to the project or patent record. The viscosity question leads into the wearable PPG device application. Keep the tricuspid implant in the research record.
- Lead a research summary with the question, observation or finding the reader should notice. Use "I" for a documented contribution and "we" for shared work. State author roles in the outputs. Keep exploratory findings and proposed studies distinct from validated results.
- Paper titles under Selected open their research projects. DOI links open the papers. On phones the home plate links directly to the CFD and PINO comparison.
- Fixed labels: PINO metrics read "current model, 85 cases, 10-fold CV", always. Manuscript status reads "manuscript under revision (EAAI)", printed once per entry (on /research it sits in the outputs line).
- Never state a speed-up above "about 1,000x", never convert the CFD bound to hours, never extrapolate it to fewer cores.
- Never fabricate testimonials, press, citation counts or download numbers.
- Join value and unit with U+202F; use a true minus; write ranges with an en dash and one trailing unit.
- A plate prints nothing while it loads, and a plate that fails prints one of four approved sentences: "The vessel did not load. Reload the page to try again." (likewise "The pressure curve"); the two plates that carry a Retry control print only the fact ("The recording did not load.", "The CT frames did not load."). Never a file name, URL or status code in a plate; the reason goes to the console.

## Layout rules

- One centred fluid column: `--width-frame: clamp(50rem, 76vw, 78rem)`; the CV uses `--width-record: clamp(60rem, 80vw, 82rem)` (`src/styles/tokens.css`).
- Every block (nav, identity, plates, rows, tables, footer) spans that column edge to edge.
- Plates are 2:1; the home plate is a 5:2 strip from 900px up so the plate and its figures stay in the first screen; both go 3:4 portrait on narrow screens. The home portrait (`profile-home.jpg`, a 4:5 head-and-shoulders crop, 12rem wide) sits on the right of the identity block; JSON-LD and cv.json use the same file. The CV carries no photo (owner, 2026-12-10).
- On /research at 900px and wider a featured project sets its title on the left of the column and its summary and outputs on the right, so a line of prose stays near 70 characters; the demo, plate or figure below spans the whole column.
- Phones (640px and under) are a disclosure layer, never a different site: the home Work rows are hidden (the fields line and the nav's Research carry them), Selected prints its DOI as the word "DOI", a research outputs line shows its first item and a caret that reveals the rest, the CV folds Talks, Patents, Funded projects, Awards, Teaching and Skills behind their headings (open on desktop, inert there) under a jump row of section links, and prose steps down one size. The server HTML keeps every word; `scripts/smoke.mjs` checks the layer at 390 and its absence at 1440.
- Research demos: each Method and metrics row ships closed at every width and is a real control everywhere. There is no citation line (the outputs line links the CV); PINO prints the same four result figures as home above its plates and keeps its Pd/Pa curve in view under the viewer. Short project links wrap below the h1 at all widths.
- A paper figure on /research is an image on the page ground with a hairline, never a plate; the page shows a display WebP and "View full figure" opens the original.
- A figure must show what went in, what came out and how well, readable at a glance by a professor outside the field (owner, 2026-12-09). A paper's workflow diagram or a slide pasted as is does not pass. The viscosity and gray-zone FFR projects therefore carry plots drawn for the site, measured against predicted, as theme-aware SVG (recipe and data sources in MAINTENANCE.md).
- For the blood viscosity project, BESCO 2026 slide 14 shows measured curves. Keep the slide 31 concept behind the follow-up question and credit its sources. The rendering still uses the fixed viscosity.
- The A⁺4DCT plate shows nine cases ordered by calcium score, without the deck's baked captions; under the light scheme each cycle plays on a white panel (`-light.mp4`).
- Theme follows the system: light box by default, film under `prefers-color-scheme: dark`. A plate is film under the dark scheme and a drafting sheet under the light one: a pale blue-grey ground, a navy hairline and navy ink, set once on `.plate` in `tokens.css`; a viewer plate (`plate--grid`) also carries a measured grid. No toggle, no per-page surface switch. Components read semantic aliases only (`--bg`, `--ink`, `--line` and their tiers).
- Keep dark and light consistent: same ink family, same red; on film secondary ink at least 0.80 L and mono at least 13px; AA contrast in both.
- Print is ink on white paper in either scheme: `tokens.css` forces the light aliases on `:root` under `@media print` (a plate prints as its scheme draws it).
- No shadows, glows, gradients (outside colormaps and the sheet's grid lines), blur, kickers, eyebrows or section numbers. Icons are inline Phosphor SVG.
- Institution emblems are the only logos: Yonsei on the home role line, Yonsei and Pusan National beside the CV's education and appointment rows (`src/assets/brand/`, vector, minified; the Yonsei file must stay near 10 KB on the wire).
- Motion: a `[data-rise]` line (the tagline, the /research h1 and project titles) rises word by word and a `[data-fade]` block eases up 14px, each once on entering the viewport; a 2px signal line under the nav fills with the scroll. All of it runs only under `html.js-motion` (set where motion is not reduced) and on screen, so print, no-JS and reduced motion read the page whole. No other scroll choreography. Controls answer the hand and nothing else moves: a button sinks to 0.97 on a press and eases back, a segmented control's signal underline slides to the pressed segment (`useSegmentIndicator.ts`), and a disclosure a reader opens eases its height (Updates, Method and metrics, Other projects, the CV folds). A navigation between pages cross-fades over `--duration-base` (`@view-transition` in `global.css`). No count-up numbers, magnetic buttons or cursor spotlights.

## Conversion rule

- Nav on every page: name, Research, CV, Email (the one primary action, `mailto:` from `profile.email`).
- Footer: the one-line statement, then `profile.email` as a large display-face link across the column, then the link row: LinkedIn, Google Scholar, ORCID only, minus whatever the last viewport already shows (`omit`, `links: false`).
- Keep actions distinct within a viewport. Work and Selected can lead to the same project from different contexts. The CV PDF is linked from the /cv/ action bar, llms.txt, cv.md and cv.json.

## Agent layer

- `public/robots.txt` keeps explicit AI user-agent groups with `Content-Signal: search=yes, ai-input=yes` (ai-train unstated).
- Generated from content.ts via `lib/schema.ts`: `/llms.txt`, `/llms-full.txt`, markdown twins `/index.md`, `/research.md`, `/cv.md`, `/cv.json` (JSON Resume with `meta.canonical`), and JSON-LD (`Person` and friends) on every page.
- Agent discovery, generated by `lib/agents.ts`: `/.well-known/ai-catalog.json` (ARD), `/.well-known/agent-skills/index.json` and its one `SKILL.md`; `Base.astro` registers three read-only WebMCP tools where the browser has the API. The site has no API, MCP server or sign-in, so it publishes no API catalog, server card, OAuth metadata or auth.md; do not add placeholders for them. `build.yml` archives the Pages artifact itself because `upload-pages-artifact` drops dot-folders.
- `updates` is derived in `schema.ts` from milestones only (the current appointment, the Ph.D., awards, registered patents), newest first, capped at `UPDATES_MAX`, and printed on home (one closed `<details>` after Selected, the last block before the footer), `index.md`, `llms.txt` and `llms-full.txt`. Papers, funded projects and talks are not updates. Never type an update by hand.
- Every visible number must also be in the server-rendered HTML (Astro markup, not only inside an island) and in the twins. Change a page, change its twin in the same edit.

## Build gate and checks

Run from `site/` (pnpm; Node 20.3 or newer):

- `pnpm check`: astro check; must report 0 errors.
- `pnpm build`: astro build, then `scripts/budget.mjs`. It fails on words, mailto count and targets, home h1, JSON-LD and agent files. `node scripts/budget.mjs --soft` reports without failing.
- `pnpm preview`: serves `dist/public` on 4321.
- `pnpm shots`: with preview running; writes light and dark, desktop and mobile captures to `.impeccable/review/`.
- `pnpm smoke`: after a build; starts its own preview, drives headless Chromium through /, /research/ and /cv/ at two widths and fails on console errors, a missing viewer or wipe control, a home Updates row that is missing, open on load or does not open on click, a home plate without its poster when JavaScript is off, a failed plate that prints anything but its sentence, extra mailto links, broken redirects or missing agent files. CI runs it before deploying.
- Impeccable detector (from the repo root; user-level skill install):
  `~/.claude/skills/impeccable/scripts/impeccable detect --json site/src/styles site/src/components site/src/layouts site/src/islands site/src/pages site/src/lib`
- Wire size: home first load (HTML, CSS, JS, fonts, portrait, emblem, `manifest.json`, `vessel.bin.gz`) at most 470 KB; it measured about 462 KB on 2026-12-10. Per URL:
  `curl -sS --compressed -o /dev/null -w '%{size_download}\n' http://localhost:4321<path>`
- Before reporting done: check, build, shots in both schemes at 1440x900 and 390px, detector clean, wire size under budget.

## Git

- Push = deploy. When the owner says to apply a change ("반영하자", "바꾸자", "적용해줘"), the agent he is talking to ships it without asking again: commit, push `main`, wait for the Actions run, check the live page (owner, 2026-11-12). The Hermes `web` agent ships the same way.
- Gate before every push: `pnpm check`, `pnpm build` and `pnpm smoke` pass, and the screenshots are compared when anything visible moved. If the deploy breaks, `git revert` and push; never force-push.
- Work the owner has not asked to apply (drafts, experiments, a subagent's branch) stays on a branch and is not pushed.
- Short imperative subject in plain words, as in `git log`.
- End every commit message with a `Co-Authored-By: Claude <model> <noreply@anthropic.com>` line naming the model that did the work, as the history does.
- Never commit `website_assets/`, `assets-raw/`, `.claude/` or `REDESIGN_PLAN.md`. Edit `site/public/uploads/resume.pdf` only through the redaction recipe in MAINTENANCE.md.

## The owner has rejected these; do not reintroduce them

- Mono readout lines in human copy (corner readouts, `key value / key value` strings in place of a sentence).
- Fragments and telegraphic clauses.
- Identifiers in visible text (case ids, file names, internal codes).
- Decorative or "consequence" sentences.
- Text measures or boxes that stop short of the column, centred narrow boxes, indented captions.
- Inconsistent dark and light (a page surface that switches ground, ink that changes family, a plate that is neither film nor the light sheet).
- Repeated actions: Email or CV twice in one viewport, per-section mail links, closing contact blocks beyond the footer's one address.
- Turning the idle drift off.
- Figures that need explaining: a paper's workflow diagram, a slide used as is, a grid of renders with no input, output or result (owner, 2026-12-09).
- A home that looks text-heavy, messy or hectic.
