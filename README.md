# cv.ybbr.cc

Personal CV / portfolio — a bold, interactive single-page site.
Built to show off code fluency, AI-augmented work, and academic record.

## Stack

- **Vite** + **React** + **TypeScript**
- **Tailwind CSS v4** (via `@tailwindcss/vite`)
- **Framer Motion** for interactions/animation
- Ships as **static files** (`dist/`) — no backend, no runtime cost.

## Develop

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # type-check + production build -> dist/
npm run preview  # preview the production build locally
```

## Editing content

All content lives in one typed file: [`src/data/content.ts`](src/data/content.ts).
Edit `profile`, `skillGroups`, `projects`, `aiHighlights`, `certifications`,
and `education`. Fields marked `// TODO` are placeholders.

Verifiable PDFs (certificates, transcript) live under [`public/assets/`](public/assets/)
so they're served as-is, and are referenced from `content.ts`
(e.g. `file: '/assets/certs/aws.pdf'`).

## Deploy to Laravel Forge (static site)

1. Push this repo to GitHub.
2. In Forge, create a **new site** on your server for `cv.ybbr.cc`.
3. **Deploy script:**
   ```bash
   cd $FORGE_SITE_PATH
   git pull origin $FORGE_SITE_BRANCH
   npm ci
   npm run build
   ```
4. Point the nginx **web root** at `.../dist`. Add an SPA-friendly fallback so
   deep links work (see [`deploy/nginx.conf.snippet`](deploy/nginx.conf.snippet)).
5. **DNS (Namecheap):** add a CNAME record `cv` → your Forge server's hostname
   (or an A record to the server IP). Then issue a Let's Encrypt SSL cert in
   Forge for `cv.ybbr.cc`.

Every `git push` to the deploy branch rebuilds and serves the new static bundle.
