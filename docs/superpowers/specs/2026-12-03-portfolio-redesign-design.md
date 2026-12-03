# Portfolio redesign - design

Status: approved by Phong on 2026-12-03.

## Intent
Turn mockup E (`mockups/e-ridge.html`) into the real site. Visitors should see someone who loves programming, with real machine learning and software work, who wants to understand what they build.

## Goals
- Look like mockup E on desktop and phone.
- Replace the `:>` in the headline with a one-color smiley whose eyes blink.
- Show the 4.0 GPA in the intro.
- Keep all 8 projects and their facts.

## Not doing
- No job or internship wording, no phone number.
- No Tailwind, shadcn or new libraries.
- No publishing until Phong approves.

## Approaches
1. **Rebuild in the current React app (chosen).** Keeps TypeScript, data files and Vercel setup. Components and CSS are mostly rewritten.
2. Ship the mockup HTML as the site. Fastest, but throwaway code, content mixed into markup.
3. Restyle the current components. Smallest change, but the current card layout would not reach the mockup.

Phong picked mockup E and asked for it as the real site. The choice of approach 1 is the builder's.

## Page, top to bottom
1. **Header:** location, name, GitHub, LinkedIn, email.
2. **Hero:** "Freaking love *programming*" + blinking smiley. Intro with 4.0 GPA and the four interests. One button, "See my work".
3. **Drawn mountain:** five labeled, clickable project points. On phones the labels become a list below.
4. **Interests:** Microcontrollers, Simulation & optimization, System design, Machine learning. One line each, as in the mockup.
5. **Selected work:** drone, De Anza chatbot, job description generator, Rolex finder. Image, summary, one number, tech, all existing links.
6. **More projects:** logistic regression in C++, watch pricing, Titanic, Fashion MNIST.
7. **Skills** (not in mockup): one row per category, same style as interests, plain text lists.
8. **Education** (not in mockup): one row per school with period, GPA and highlights.
9. **About and contact:** photo, short hello, email with copy button, GitHub, LinkedIn.

## Builder's calls (check these)
- Each project gets a closed "Details" toggle holding its existing bullet points, so no content is lost.
- Project filter buttons are removed.
- Resume button stays, using the current `public/CV_PhongNguyen.pdf` (Phong's decision, 2026-12-03). The PDF still contains the phone number; the page itself does not show it.
- Numbers follow the mockup, including Top 2% (rank 260 of 12,700+) and R² 0.94 from the CV, and the 0.16° team result from the drone docs.
- Browser tab title becomes "Phong Nguyen", description drops "AI/ML Engineer".
- Long dashes in existing text become `-`.

## Smiley
- Inline SVG, headline text color, sized to the headline.
- Eyes close briefly about every 3.6 s.
- Still when the visitor has reduced motion turned on.
- Read by screen readers as "smiling face".

## Look
- Colors: background `#f3f0e9`, dark green `#222d2a`, body text `#4c5651`, hover accent `#9a5535`.
- Fonts: Jost, and Cormorant Garamond italic for the name, the headline accent and section names.
- Mountain is generated in code and looks the same on every load.

## Constraints and checks
- Work on a `redesign` branch.
- Content lives in `src/data/`. Unused old components and styles are deleted.
- Images go in `public/img/`.
- The uncommitted `package.json`, `package-lock.json` and `.mcp.json` changes are not part of this work. `mockups/` is not committed.
- Done means: build and lint pass, screenshots at 1440 px and 390 px match the mockup, no sideways scrolling, keyboard focus visible, Lighthouse accessibility checked.
