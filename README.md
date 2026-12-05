# Kerfa

[![Live Preview](https://img.shields.io/badge/Live_Preview-Visit_Website-2ea44f?style=for-the-badge)](https://sirnaeemasghar.github.io/code_and_chill_kerfa/)

Kerfa is a frontend recreation of the Hollin & Pell sales workspace. Explore the dashboard, move deals through the pipeline, build quotes, and browse orders, accounts, products, and reports with sample data.

## Credits & Disclaimer

This independent frontend recreation was built for learning and demonstration, using the publicly accessible design as a visual reference. [Code and Chill](https://codeandchill.store/) created the original design and provides the official template.

This is an unofficial project without affiliation with or endorsement from Code and Chill. Rights to the original design, branding, and third-party materials remain with their respective owners. Obtain permission from the relevant rights holders before reusing or redistributing their materials.

## Tech Stack

- React 19
- Vite
- GSAP

## Local Preview

Use Node.js 22 or newer.

```sh
npm ci
npm run dev
```

Open [http://localhost:5173/](http://localhost:5173/). Deal and quote changes reset on reload. Theme, accent, and backdrop preferences are saved in the browser.

To build and preview the production bundle locally, run the following commands.

```sh
npm run build
npm run preview
```

## GitHub Pages

The GitHub Actions workflow builds and publishes `dist/` on pushes to `main`. It uses the base path configured by GitHub Pages to load scripts, styles, and background images. To reproduce the Pages build locally, run `PAGES_BASE_PATH=/code_and_chill_kerfa/ npm run build`.
