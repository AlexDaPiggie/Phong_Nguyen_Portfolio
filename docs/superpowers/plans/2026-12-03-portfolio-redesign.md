# Portfolio Redesign Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Turn mockup E into the real portfolio site.

**Architecture:** Same Vite + React + TypeScript app. All content lives in `src/data/`, the mountain geometry in a pure module, one component per page section, one stylesheet. `mockups/e-ridge.html` is the visual reference: port its CSS values and mountain algorithm.

**Tech Stack:** React 19, TypeScript, Vite, plain CSS, `node --test` for checks. No new libraries.

**Spec:** `docs/superpowers/specs/2026-12-03-portfolio-redesign-design.md`

## Global Constraints

- No new dependencies. No Tailwind, no shadcn.
- No job or internship wording, no phone number on the page.
- Only the short dash `-` in all text and comments.
- Colors: background `#f3f0e9`, dark green `#222d2a`, body text `#4c5651`, hover accent `#9a5535`.
- Fonts: Jost 300/400/500; Cormorant Garamond 500 and italic 500.
- Never stage `package.json`, `package-lock.json`, `.mcp.json` or `mockups/`.
- Commits are local, on branch `redesign`, authored only by the user, with no attribution lines. No push, no deploy.
- Resume link points to the existing `/CV_PhongNguyen.pdf`.

## Review Focus

1. 320 px wide phone: no sideways scrolling; "Simulation & optimization" and the email wrap. (Task 7)
2. 761-1000 px tablet: mountain labels do not overlap or leave the screen. (Task 7)
3. Reduced motion on: smiley eyes do not move. (Task 4)
4. Clipboard blocked: no false "Copied"; the email stays visible and clickable. (Task 6)
5. Project with no image or no live link: no broken image, no empty link. (Tasks 2, 5)

## Files

| File | Job |
|---|---|
| `src/types/index.ts`, `src/data/{profile,projects,skills,education,interests}.ts` | Content |
| `src/lib/ridge.ts` | Mountain geometry |
| `src/components/{Header,Hero,Smiley,Ridge,Interests}.tsx` | Top of page |
| `src/components/{SelectedWork,MoreProjects,ProjectLinks,ProjectDetails}.tsx` | Projects |
| `src/components/{Skills,Education,About}.tsx` | Rest of page |
| `src/index.css`, `src/App.tsx`, `index.html`, `public/img/` | Style and shell |
| `tests/{data,ridge}.test.mjs` | Checks |

---

### Task 1: Branch and save earlier edits

- [ ] **Step 1:** `git switch -c redesign`
- [ ] **Step 2:** `npm run build` - expect `built in`.
- [ ] **Step 3:** `git add src docs && git commit -m "Remove phone and internship text, add drone project, add redesign spec and plan"`
- [ ] **Step 4:** `git status --short` - only `package.json`, `package-lock.json`, `.mcp.json`, `mockups/` remain.

### Task 2: Content

**Files:** Modify `src/types/index.ts`, `src/data/{projects,profile,education}.ts`; create `src/data/interests.ts`, `tests/data.test.mjs`.

**Interfaces - produces:**
- `Project` gains `summary: string`, `metric: { value: string; caption: string }`, `image?: { src: string; alt: string; contain?: boolean }`, `featured?: number`, `ridge?: { x: number; y: number; label: string; sub: string; href: string }`. Old fields stay until Task 7.
- `profileData` gains `intro: string`, `about: string`; `location` becomes `San Jose, California`.
- `interestsData: { title: string; text: string }[]`

- [ ] **Step 1: Write `tests/data.test.mjs`**

```js
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync, existsSync } from 'node:fs';
import { projectsData as p } from '../src/data/projects.ts';
import { profileData } from '../src/data/profile.ts';

const by = (id) => p.find((x) => x.id === id);

test('projects', () => {
  assert.equal(p.length, 8);
  assert.deepEqual(p.filter((x) => x.featured).sort((a, b) => a.featured - b.featured).map((x) => x.id),
    ['drone-simulation', 'deanza-chatbot', 'linkedin-genai', 'rolex-finder']);
  assert.equal(by('titanic-kaggle').metric.value, 'Top 2%');
  assert.equal(by('watch-price-prediction').metric.value, '0.94');
  assert.equal(by('drone-simulation').metric.value, '0.16°');
  assert.equal(p.filter((x) => x.ridge).length, 5);
  for (const x of p) {
    assert.ok(x.summary && x.metric.caption && x.bullets.length);
    if (x.featured) assert.ok(existsSync('public' + x.image.src), x.id);
    for (const k of ['liveUrl', 'guideUrl', 'githubUrl', 'notebookUrl']) if (k in x) assert.match(x[k], /^https:\/\//);
  }
});

test('profile and text rules', () => {
  assert.match(profileData.intro, /4\.0 GPA/);
  assert.ok(!('phone' in profileData));
  const files = ['index.html', ...readdirSync('src', { recursive: true }).filter((f) => /\.(tsx?|css)$/.test(f)).map((f) => 'src/' + f)];
  for (const f of files) assert.doesNotMatch(readFileSync(f, 'utf8'), /[–—]|internship|786-0664/i, f);
});
```

- [ ] **Step 2:** `node --test tests/data.test.mjs` - expect FAIL.
- [ ] **Step 3:** Copy `mockups/img/{drone,chatbot,jobgen,rolex}.png` to `public/img/`.
- [ ] **Step 4:** Fill data. `summary`, `metric` and short titles come from `mockups/data.js` (`d`, `n`, `u`, `t`). Ridge points (x, y, label, sub, href from that project's mockup link `l`): logistic 190,392 "C++ from scratch" "~98% accuracy"; titanic 340,350 "Kaggle Titanic" "Top 2%"; rolex 520,268 "Rolex Finder" "100k+ images"; chatbot 690,196 "De Anza assistant" "12 models tested"; drone 850,92 "Drone simulation" "control and filters". Drone image has `contain: true`.
- [ ] **Step 5:** `profileData.intro`: "Computer Science student at De Anza College with a 4.0 GPA. Into microcontroller programming, simulation and optimization, system design and machine learning. I love understanding the things I'm doing." `about`: "I study Computer Science at De Anza College, where I lead the Applied Engineering Club. Before that I studied at Ho Chi Minh City National University of Technology."
- [ ] **Step 6:** `interestsData`, in order:
  - "Microcontrollers": "Writing OpenCR firmware that streams live IMU data from the board into my drone project."
  - "Simulation & optimization": "Flight trajectories and a simulation pipeline for a quadcopter, and Optuna tuning for my models."
  - "System design": "A chatbot with fallback models and a scraping pipeline, and a job description app with accounts and payments."
  - "Machine learning": "From logistic regression in C++ to identifying Rolex models from photos."
- [ ] **Step 7:** Education periods use `-`; locations "San Jose, CA" and "Ho Chi Minh City, Vietnam".
- [ ] **Step 8:** `node --test tests/data.test.mjs` - `projects` passes; text rules may still fail on old components until Task 7. `npm run build` passes.
- [ ] **Step 9:** Commit `src tests public/img`: "Add redesign content".

### Task 3: Mountain geometry

**Files:** Create `src/lib/ridge.ts`, `tests/ridge.test.mjs`.

**Interfaces - produces:** `VIEW = { width: 1200, height: 460 }`; `CREST: [number, number][]`; `buildLayers(seed?: number): { fill: string; points: [number, number][] }[]` (default seed 11, 7 layers).

- [ ] **Step 1: Test**

```js
import test from 'node:test';
import assert from 'node:assert/strict';
import { CREST, buildLayers } from '../src/lib/ridge.ts';
import { projectsData } from '../src/data/projects.ts';

test('ridge', () => {
  const a = buildLayers();
  assert.deepEqual(a, buildLayers());
  assert.equal(a.length, 7);
  assert.equal(a[0].fill, '#7d9086');
  assert.equal(a[6].fill, '#222d2a');
  for (const { ridge } of projectsData.filter((p) => p.ridge))
    assert.ok(CREST.some(([x, y]) => x === ridge.x && y === ridge.y), ridge.label);
});
```

- [ ] **Step 2:** `node --test tests/ridge.test.mjs` - FAIL, module not found.
- [ ] **Step 3:** Port `crest`, `cols` and the layer loop from the mockup script.
- [ ] **Step 4:** Test passes.
- [ ] **Step 5:** Commit: "Add mountain geometry".

### Task 4: Top of page

**Files:** Create `Header`, `Hero`, `Smiley`, `Ridge`, `Interests` components; replace `src/index.css`; modify `src/App.tsx`, `index.html`.

**Interfaces - consumes:** Task 2 data, Task 3 geometry. **Produces:** CSS classes `.w` (1160 px container), `.band` (dark section), `.row`; `App` renders `Header`, `main`.

- [ ] **Step 1:** `index.html`: title `Phong Nguyen`; description "Portfolio of Hoai Phong Nguyen - Computer Science student at De Anza College (4.0 GPA). Microcontrollers, simulation and optimization, system design, machine learning."; load the two fonts only.
- [ ] **Step 2:** `Header`: location, "Phong Nguyen", GitHub, LinkedIn, Email, Resume (`download`).
- [ ] **Step 3:** `Hero`: `Freaking love <em>programming</em> <Smiley />`, intro, one button "See my work" to `#work`.
- [ ] **Step 4:** `Smiley`: the mockup SVG, `role="img"`, `aria-label="smiling face"`, 3.6 s `blink` on `.eye`, `animation: none` under `prefers-reduced-motion: reduce`.
- [ ] **Step 5:** `Ridge`: SVG (`aria-hidden`) plus one link per `ridge` entry positioned at `x/12 %`, `y/4.6 %`; list layout at max-width 760 px.
- [ ] **Step 6:** `Interests` from `interestsData`.
- [ ] **Step 7:** Port the mockup CSS. Add visible `:focus-visible`.
- [ ] **Step 8:** `npm run build && npm run lint` pass. In the browser compare 1440 px and 390 px with the mockup. Emulate reduced motion: `getComputedStyle(document.querySelector('.eye')).animationName` is `none`.
- [ ] **Step 9:** Commit: "Rebuild top of page".

### Task 5: Projects

**Files:** Create `SelectedWork`, `MoreProjects`, `ProjectLinks`, `ProjectDetails`; modify `App.tsx`, `index.css`.

**Interfaces - produces:** `ProjectLinks({ project }: { project: Project })`, `ProjectDetails({ project }: { project: Project })`.

- [ ] **Step 1:** `ProjectLinks`: render only URLs that exist: `liveLabel ?? "Live demo"`, `guideLabel ?? "Guide"`, "Code", "Kaggle". New tab, `rel="noopener noreferrer"`.
- [ ] **Step 2:** `ProjectDetails`: closed `<details>`, summary "Details", existing bullets.
- [ ] **Step 3:** `SelectedWork` (`id="work"`, dark band): featured projects in order, alternating sides; image only if present, `loading="lazy"`; title, summary, metric, full tech list, links, details.
- [ ] **Step 4:** `MoreProjects`: the other four in the order logistic, watch, titanic, fashion, as rows with metric, title, summary, tech, links, details.
- [ ] **Step 5:** Build and lint pass. In the browser: 8 titles, every `<a>` has an `href` starting `https://`, `/`, `#` or `mailto:`, and no image has `naturalWidth === 0` after scrolling to the bottom.
- [ ] **Step 6:** Commit: "Rebuild project sections".

### Task 6: Skills, education, about and contact

**Files:** Rewrite `Skills`, `Education`, `About`; modify `App.tsx`, `index.css`.

- [ ] **Step 1:** `Skills`: one row per `skillsData` category, skills joined with ", ".
- [ ] **Step 2:** `Education`: one row per school with degree, period, location, GPA, highlights.
- [ ] **Step 3:** `About` (`id="contact"`): arched photo, "Hello, I'm Phong.", `profileData.about`, email link, "Copy email" button, GitHub, LinkedIn, Resume. Button shows "Copied" for 2 s only after `navigator.clipboard.writeText` resolves; on rejection shows "Copy failed".
- [ ] **Step 4:** Build and lint pass. In the browser replace `navigator.clipboard.writeText` with a rejecting function, click: label reads "Copy failed".
- [ ] **Step 5:** Commit: "Rebuild skills, education and contact".

### Task 7: Cleanup and final checks

- [ ] **Step 1:** Delete `Navbar`, `Contact`, `Footer`, `Projects`, `ProjectCard`, `Icons`, `src/assets/`, `public/icons.svg` after searching that nothing imports them. Remove unused type fields (`category`, `categoryLabel`, `keyMetric`, `displayUrl`, `description`, `title` and `summaryBullets` on profile, unused `icon`) and their data.
- [ ] **Step 2:** Update README "Project Structure".
- [ ] **Step 3:** `node --test "tests/*.test.mjs" && npm run build && npm run lint` - all pass.
- [ ] **Step 4:** At 320, 390, 800 and 1440 px: `document.documentElement.scrollWidth <= innerWidth`; mountain label boxes do not intersect and stay on screen. Screenshot each and compare with the mockup. Fix what differs.
- [ ] **Step 5:** Tab through the page: focus always visible. Run Lighthouse accessibility; fix failures.
- [ ] **Step 6:** Commit: "Remove old components and finish redesign". Show the user the local site.
