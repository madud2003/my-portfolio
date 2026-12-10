# My Portfolio

Next.js + Tailwind CSS + Framer Motion single-page portfolio.

## Run it

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Make it yours

Everything you see on the page comes from one file: `lib/portfolio.ts`.
Replace the placeholder name, bio, skills, projects, education and links with your own.

- Accent colour and theme: the CSS variables at the top of `app/globals.css`
- Fonts: `app/layout.tsx` (DM Sans + Space Grotesk via `next/font/google`)
- Page structure: `components/portfolio.tsx`

## Deploy

Push to GitHub and import the repo on Vercel, or run `npm run build`.

## Live GitHub projects

The site reads your public repos from GitHub (`lib/github.ts`) and refreshes them about once an hour.

- Your six curated projects live in `lib/portfolio.ts`. Set `repo` to a project's exact GitHub repo name to link it automatically.
- Every other public repo (forks and archived repos excluded) appears under "Live from GitHub".
- Hide a repo by adding its name to `hideRepos` in `lib/portfolio.ts`.
- Optional but recommended: add a `GITHUB_TOKEN` environment variable on Vercel (Settings -> Environment Variables).
  A token with no scopes is enough for public repos, and it avoids GitHub's 60-requests-per-hour limit on shared build servers.
