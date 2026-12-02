# Transverz Website

Official B2B and product website for **Transverz** (`https://transverz.com`) — Sovereign Meeting Intelligence & Institutional Second Brain.

## Development

```bash
npm ci
npm run dev
```

## Lint & Production Build

```bash
npm run lint
VITE_BASE_PATH=/ npm run build
```

Static output is written to `dist/` (including `dist/CNAME` and `dist/favicon.png`) and deployed automatically to GitHub Pages via `.github/workflows/deploy.yml` on every push to `main`.
