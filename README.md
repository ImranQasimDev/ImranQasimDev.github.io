# Muhammad Imran Qasim — Unity Developer Portfolio

React + Vite + Tailwind portfolio, deployed to GitHub Pages by `.github/workflows/deploy.yml`.

## Edit your content

Everything visitors see lives in **`src/data/portfolioData.js`**:

- `profile`: name, role, summary, email, location, and `github` / `linkedin` links (leave empty to hide)
- `focusAreas`, `skillGroups`: About and Skills sections
- `projects`: project cards and detail popups. Add screenshots under `public/projects/` and set
  `coverImage: "/projects/my-game.png"`, `screenshots: ["/projects/a.png"]`, plus `playStore`, `live`, `video` or `github` links
- `experience`: work timeline

To show a resume button, put your CV at `public/resume.pdf` and set `resumeUrl: "/resume.pdf"`.
Only publish a CV you are happy for anyone to download.

## Run locally

```bash
npm install
npm run dev
```

## Deploy to GitHub Pages

1. Create a public repo named `<your-username>.github.io` and push this folder to its `main` branch.
2. In the repo, open Settings → Pages and set Source to **GitHub Actions**.
3. Every push to `main` rebuilds and publishes the site at `https://<your-username>.github.io/`.

If you use a different repo name, set `base: "/<repo-name>/"` in `vite.config.js`.

## Admin panel

Open `https://imranqasimdev.github.io/#/admin` and sign in with a GitHub fine-grained token
(Repository access: only this repository; Permissions: Contents read and write, Actions read-only).
Edits to projects, images, videos, profile, skills and experience are saved as one commit to `main`,
and the deploy workflow publishes them in about a minute.

Content is stored in `src/content/site.json` and `src/content/projects.json`; uploaded images go to `public/projects/<slug>/`.
