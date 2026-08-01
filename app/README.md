# Prajwal Chitle — Developer Portfolio

A multi-page personal portfolio built with React, React Router, Vite, and Tailwind CSS — featuring a rotating role identity, a blue-to-violet gradient theme, a glowing full-portrait section, a looping skills marquee, and full dark/light mode support.

**Live site:** _add your Vercel URL here after deploying_

## Tech Stack

- **React 18** — UI
- **React Router** — client-side page navigation (`/`, `/skills`, `/projects`, `/about`, `/contact`)
- **Vite** — build tool & dev server
- **Tailwind CSS** — styling
- **Vercel** — hosting & deployment

## Getting Started

```bash
# install dependencies
npm install

# start the dev server
npm run dev
```

The site will be running at `http://localhost:5173`.

```bash
# build for production
npm run build

# preview the production build locally
npm run preview
```

## Pages

| Route | Page |
|---|---|
| `/` | Home — hero, full portrait + skills marquee, featured projects |
| `/skills` | Full categorized skills grid |
| `/projects` | All projects |
| `/about` | Bio + education timeline |
| `/contact` | Contact links |

## Project Structure

```
src/
├── pages/           → one file per route (Home, SkillsPage, ProjectsPage, AboutPage, ContactPage)
├── components/       → shared pieces (Navbar, Footer, Hero, PortraitGlow, PortraitSection,
│                        SkillsMarquee, Starfield, ProjectCard)
├── data/
│   └── content.js    → all editable text, links, and project data lives here
├── hooks/
│   └── useTheme.js   → dark/light mode logic
├── App.jsx            → routes + layout (Navbar/Footer wrap every page)
└── index.css          → global styles, fonts, Tailwind imports

public/
├── portrait.png       → full-body cutout used in the glowing portrait section
├── resume.pdf          → replace with your real resume — the Resume button links here
└── favicon.svg

vercel.json             → SPA rewrite rule so page refreshes on routes like /skills don't 404
```

## Editing Content

Almost everything on the site — your bio, skills, project descriptions, links, and education — lives in **`src/data/content.js`**. Edit that file and the whole site updates; no need to touch component code.

To update your resume, just replace `public/resume.pdf` with your real file (keep the same filename).

## Deploying to Vercel

1. Push this project to a GitHub repository
2. Go to [vercel.com](https://vercel.com), click **New Project**, and import the repo
3. Vercel auto-detects the Vite framework preset — no configuration needed
4. Click **Deploy**

The included `vercel.json` makes sure routes like `/skills` or `/projects` work correctly on refresh or direct visit (not just when navigated to from within the app).

Every future push to your main branch will automatically redeploy the site.

## License

Personal project — feel free to fork for inspiration, but please don't reuse the content as your own.
