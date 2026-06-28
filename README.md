# Gihan Bandara Portfolio

Premium interactive portfolio built with Next.js App Router, TypeScript, Tailwind CSS, Framer Motion, and React Three Fiber.

## Local Development

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Quality Checks

```bash
npm run typecheck
npm run lint
npm run build
```

## GitHub Pages Deployment

This repo includes `.github/workflows/deploy.yml`.

1. Push the project to GitHub.
2. In GitHub, go to `Settings > Pages`.
3. Set `Source` to `GitHub Actions`.
4. Push to the `main` branch.

The workflow builds a static export into `out/` and deploys it to GitHub Pages.
