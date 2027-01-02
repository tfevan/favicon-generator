# Favicon Generator

[![CI and Deploy](https://github.com/tfevan/favicon-generator/actions/workflows/deploy.yml/badge.svg)](https://github.com/tfevan/favicon-generator/actions/workflows/deploy.yml)
![Vue](https://img.shields.io/badge/Vue-3-42b883)
![TypeScript](https://img.shields.io/badge/TypeScript-strict-3178c6)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)

Create every favicon a website needs from a single image, entirely in the browser.

**[Live demo → favicon.talhaf.com](https://favicon.talhaf.com)**

![Favicon Generator screenshot](docs/screenshot.png)

## Features

- `favicon.ico` with 16, 32 and 48px images
- PNG favicons, Apple Touch Icon (180px) and Android icons (192px, 512px)
- Drag and drop, file picker or clipboard paste
- Padding, corner radius, background color and fit or fill
- Live browser tab, iPhone and Android previews
- ZIP download, `<head>` snippet and `site.webmanifest`
- Dark mode, responsive and keyboard accessible
- Private by design: images are never uploaded

## Engineering highlights

- **Own ICO and ZIP encoders**, written against the binary formats with no runtime dependencies besides Vue
- **Race-safe rendering**: a newer upload or option change discards stale results
- **Leak-free previews**: object URLs are revoked when replaced or disposed
- **Strict TypeScript**, ESLint, Prettier and Vitest, all enforced in CI before deployment

## Architecture

```
src/
├── components/   Presentational UI
├── composables/  State and browser events
├── utils/        Framework-free logic (ICO, ZIP, canvas, validation)
└── types/        Shared types
```

## Getting started

Requires Node.js 22.22.2+ or 24.15+.

```bash
git clone https://github.com/tfevan/favicon-generator.git
cd favicon-generator
npm install
npm run dev
```

| Command         | Description                  |
| --------------- | ---------------------------- |
| `npm run dev`   | Start the development server |
| `npm test`      | Run the tests                |
| `npm run lint`  | Lint the code                |
| `npm run build` | Type-check and build         |

## Deployment

Every push to `main` is verified and deployed to GitHub Pages by [GitHub Actions](.github/workflows/deploy.yml).

## Author

**Talha Faisal**, full-stack developer. [GitHub](https://github.com/tfevan)

## License

[MIT](LICENSE)
