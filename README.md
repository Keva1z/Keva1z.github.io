# Keva1z — personal portfolio

A lightweight, fully static personal portfolio hosted on GitHub Pages.

## Stack

- Semantic HTML
- Modern CSS (responsive layout, dark theme by default with an optional light theme, reduced-motion support)
- Vanilla JavaScript (RU/EN switch (Russian by default), theme toggle, mobile navigation)
- GitHub Actions + GitHub Pages

No framework, package manager, runtime or backend is required. The site is intentionally dependency-free.

## Run locally

Open `index.html` in a browser, or start a tiny local server from the repository root:

```bash
python -m http.server 8000

# Or

uv run -m http.server 8000
```

Then visit http://localhost:8000.

## Personal photos

The page uses these local image files:

- `assets/portrait.webp` — portrait photo
- `assets/tessa.webp` — Tessa (tricolor cat)
- `assets/tesla.webp` — Tesla (black Maine Coon)

Add the corresponding WebP files to the `assets/` directory. Until then, decorative fallbacks are shown automatically.

## Deploy

The workflow in `.github/workflows/pages.yml` deploys the repository root on every push to `main`.

In repository settings, set **Pages → Build and deployment → Source → GitHub Actions**.
