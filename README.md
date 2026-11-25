# iadrabbit.github.io

Personal site / CV of Federico Zota — built with [Astro](https://astro.build) + [Tailwind CSS](https://tailwindcss.com).

> **Disclaimer:** this website is entirely vibe-coded. I don't do frontend 🙃
> The content, though (experience, projects, writeups, research), is all my own work.

```sh
bun install
bun run dev      # http://localhost:4321
bun run build    # static output in dist/
```

- CV content lives in `src/data/cv.ts`: edit it to update the site.
- Writeups, research & cheatsheets are pulled at build time from my public Notion page
  (https://iadrabbit.notion.site/), see `src/data/notion.ts`.
- Static files (CV PDF, `.well-known/`) live in `public/`.
- Deployed to GitHub Pages by `.github/workflows/deploy.yml` on every push
  (repo Settings → Pages → Source: **GitHub Actions**).
