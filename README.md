# hoboldi.github.io

Personal website: React + Vite + Tailwind CSS, deployed to GitHub Pages via GitHub Actions.

## Development

```bash
npm install
npm run dev      # local dev server with hot reload
npm run build    # production build into dist/
npm run preview  # serve the production build
npm run lint
```

## Editing content

All text lives in [`src/content.js`](src/content.js): profile, social links, about, projects,
experience, education, publications and skills. Placeholders are marked `TODO`.

- Put images, PDFs and videos in `public/` (e.g. `public/photo.jpg`, `public/logos/`, `public/projects/`)
  and reference them with a leading slash (`'/photo.jpg'`).
- Set `PROFILE.photo` to `'/photo.jpg'` to replace the initials avatar with your portrait.
- A section with an empty list (e.g. `PUBLICATIONS = []`) is hidden along with its navbar link.
  Section order is set in [`src/sections.js`](src/sections.js).
- Update `<title>` and the meta descriptions in [`index.html`](index.html).

## Deployment

Pushing to `main` runs [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml), which builds the
site and deploys it to GitHub Pages. One-time setup: in the repo's **Settings → Pages**, set
**Source** to **GitHub Actions**.
