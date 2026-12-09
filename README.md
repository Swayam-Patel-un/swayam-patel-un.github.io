# Swayam Patel: personal site

A static site built with [Astro](https://astro.build) and Tailwind CSS. The pages work without JavaScript; the only scripts are the light/dark toggle and the email link.

## Run it

```bash
npm install        # first time only
npm run dev        # http://localhost:4321, reloads as you edit
npx astro dev stop # stop the dev server (Astro 7 runs it in the background)
npm run build      # production build into dist/
npm run preview    # serve dist/ to check the build
```

## Edit the words

All copy lives in `content/`. You never need to touch the code to change text.

- `content/site.yaml` holds the home page (hero, research card, work, projects, talks, education, honours and links) and the project pages. Each project card opens its own page at `/projects/<slug>/`, which then links to the code on GitHub.
- `content/research.md` holds the research page (`/research/`). The header details are at the top of the file and the body is plain Markdown. Maths works with `$...$` and `$$...$$` (KaTeX).

**TODO notes:** any value or paragraph that starts with `TODO` shows as an amber note in `npm run dev` and is removed from `npm run build`. Replace the notes with real text when you have it.

**Switches:**
- Work figures (T2): the public site shows no retrieval numbers. To add one later, give `industry` in `site.yaml` a `result` (value + label).
- `showFigures` in `research.md` (T1) turns on the research figures, with image files placed in `public/figures/`.

## Files

- **CV:** put the PDF at `public/cv.pdf`. The orange CV button and the footer link appear automatically.
- **Share preview:** `public/og.png` is the card shown when the link is shared. After changing your name or headline, run `npm run og` to remake it (uses Google Chrome).
- **Layout and styles:** `src/pages/` holds the pages (home, research, `projects/[slug].astro`), `src/components/` the pieces, and `src/styles/global.css` the colours, type and print styles.
- **Site URL:** set by the deploy workflow from the repo's Pages settings (see `astro.config.mjs`). Local builds use the root.

## Publish

Every push to `main` builds the site and publishes it to GitHub Pages (`.github/workflows/deploy.yml`). One-time setup: on GitHub, open the repo's **Settings → Pages** and set **Source** to **GitHub Actions**. A repo named `portfolio` is served at `https://swayam-patel-un.github.io/portfolio/`; a repo named `swayam-patel-un.github.io` is served at `https://swayam-patel-un.github.io/`. Either works without code changes.
