# Vikram Ahir — Portfolio Website

A premium, animated, responsive portfolio website for **Vikram Ahir**, International Trade &
Export Operations Professional. Built with React, Vite, Tailwind CSS, and Framer Motion, and
ready to deploy on GitHub Pages.

## Tech stack

- **React 19** + **Vite** — component architecture, fast dev server and build
- **Tailwind CSS** — utility-first styling with a custom design-token theme (colors, fonts,
  animations) defined in `tailwind.config.js`
- **Framer Motion** — scroll reveals, staggered animations, animated stat counters
- **lucide-react** — icon set

## Project structure

```
src/
├── components/        # One component per section (Hero, About, Experience, ...)
├── data/
│   └── portfolioData.js   # ALL site content lives here — edit this file to update the site
├── assets/
│   └── vikram-photo.jpg
├── App.jsx             # Assembles all sections in order
├── main.jsx             # React entry point
└── index.css            # Tailwind directives + global styles
public/
├── cv/Vikram_Ahir_CV.pdf   # Linked from every "Download CV" button
├── favicon-32.png, apple-touch-icon.png, icon-192.png, icon-512.png
.github/workflows/deploy.yml  # GitHub Actions workflow — auto-deploys to GitHub Pages on push
```

## Updating content

Almost everything on the site — the summary, stats, experience, expertise, education,
certifications, skills, and contact details — is defined in a single file:

```
src/data/portfolioData.js
```

Edit the values there and the site updates automatically; you generally shouldn't need to
touch the component files. A few things to know:

- **LinkedIn URL**: `profile.linkedinUrl` is currently empty (the CV only lists the handle
  `@vikramahir7`, not a full URL). Add the full `https://linkedin.com/in/...` URL there once
  you have it, and the "Connect on LinkedIn" button will link out correctly.
- **CV file**: replace `public/cv/Vikram_Ahir_CV.pdf` with an updated CV any time — the
  filename is referenced by `profile.cvFile` in the data file, so keep the name in sync if you
  rename it.
- **Photo**: replace `src/assets/vikram-photo.jpg` with a new image of the same filename, or
  update the `import photo from "../assets/vikram-photo.jpg"` lines in `Hero.jsx` and
  `About.jsx` if you use a different filename.

## Running locally

Requires [Node.js](https://nodejs.org) 18 or later.

```bash
# 1. Install dependencies
npm install

# 2. Start the dev server (with hot reload)
npm run dev

# 3. Open the URL shown in the terminal (usually http://localhost:5173)
```

## Building for production

```bash
npm run build      # outputs to dist/
npm run preview    # serve the production build locally to sanity-check it
```

## Deploying to GitHub Pages

### 1. Create a GitHub repository

Create a new repository on GitHub, e.g. `vikram-ahir-portfolio`.

### 2. Set the base path

Open `vite.config.js` and confirm the `base` option matches your repository name:

```js
export default defineConfig({
  plugins: [react()],
  base: '/vikram-ahir-portfolio/', // must match your repo name, with leading/trailing slashes
})
```

> If you're deploying to a **user/organization page** (a repo named
> `<your-username>.github.io`) or a **custom domain**, set `base: '/'` instead.

### 3. Upload the project

```bash
git init
git add .
git commit -m "Initial commit — Vikram Ahir portfolio"
git branch -M main
git remote add origin https://github.com/<your-username>/vikram-ahir-portfolio.git
git push -u origin main
```

### 4. Enable GitHub Pages

In your GitHub repository: **Settings → Pages → Build and deployment → Source**, select
**GitHub Actions**.

### 5. Deploy

The included workflow (`.github/workflows/deploy.yml`) automatically builds and deploys the
site to GitHub Pages every time you push to `main`. You can also trigger it manually from the
**Actions** tab (**Deploy to GitHub Pages → Run workflow**).

Your site will be live at:

```
https://<your-username>.github.io/vikram-ahir-portfolio/
```

### 6. Adding a custom domain later

1. In **Settings → Pages → Custom domain**, enter your domain (e.g. `vikramahir.com`) and save.
   GitHub will create a `CNAME` file in your deployed site automatically.
2. At your domain registrar, add a `CNAME` record pointing to `<your-username>.github.io`
   (for a subdomain like `www.vikramahir.com`), or the GitHub Pages `A` records (for an apex
   domain — see [GitHub's DNS documentation](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site)).
3. Once the domain is verified, set `base: '/'` in `vite.config.js`, commit, and push — a
   custom domain is served from the root, not a subpath.

## Notes on accuracy

All content — job titles, employers, dates, shipment/port/market figures, certifications, and
education — is sourced directly from the uploaded CV. No figures, clients, or claims were
invented; anything not present in the CV was intentionally left out rather than filled in.

## Accessibility & performance

- Semantic HTML landmarks, keyboard-navigable menu, visible focus states
- `prefers-reduced-motion` is respected — animations shorten to near-instant for users who
  have that setting enabled
- Images are compressed and lazy-loaded where appropriate
- Single font family per role (display / body / mono) loaded via `<link>` with `preconnect`
