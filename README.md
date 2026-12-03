# [Phong Nguyen - Portfolio Website](https://phongnguyen.vercel.app/)

Personal engineering portfolio website built with Vite, React, and TypeScript featuring clean typography, warm minimalist aesthetic, responsive layouts, and project showcases.

## Live Website
- **URL**: [https://phongnguyen.vercel.app/](https://phongnguyen.vercel.app/)

## Tech Stack
- **Framework**: React 19 + TypeScript
- **Bundler**: Vite
- **Styling**: Modern CSS3 (CSS Variables, Flexbox, CSS Grid)
- **Linter**: Oxlint

## Project Structure
- [`src/App.tsx`](src/App.tsx) - Page layout, one component per section
- [`src/components/`](src/components) - Header, hero, mountain, projects, skills, education and contact
- [`src/lib/ridge.ts`](src/lib/ridge.ts) - Mountain geometry
- [`src/data/`](src/data) - Profile, projects, skills, education and interests
- [`src/index.css`](src/index.css) - Colors, typography and styling
- [`public/img/`](public/img) - Project screenshots
- [`tests/`](tests) - Content and geometry checks

## Local Development

```bash
npm install
npm run dev
```

Run checks:
```bash
node --test "tests/*.test.mjs"
npm run lint
```

Build for production:
```bash
npm run build
```

---

## Author
- **Phong Nguyen (Alex)**
- GitHub: [@AlexDaPiggie](https://github.com/AlexDaPiggie)
- LinkedIn: [Hoai Phong Nguyen](https://www.linkedin.com/in/hoai-phong-nguyen-9367a4384/)
- Portfolio: [Phong Nguyen](https://phongnguyen.vercel.app/)
