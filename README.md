# AstroT Website

[![Website](https://img.shields.io/website?url=https%3A%2F%2Fft2801.github.io%2FAstroT-website%2F&label=website)](https://ft2801.github.io/AstroT-website/)
[![Pages](https://img.shields.io/github/deployments/Ft2801/AstroT-website/github-pages?label=pages)](https://github.com/Ft2801/AstroT-website/deployments)
[![AstroT release](https://img.shields.io/github/v/release/Ft2801/AstroT?label=AstroT)](https://github.com/Ft2801/AstroT/releases/latest)
[![Languages](https://img.shields.io/badge/languages-IT%20%7C%20EN%20%7C%20ES%20%7C%20FR%20%7C%20DE-blue)](https://ft2801.github.io/AstroT-website/)
[![HTML5](https://img.shields.io/badge/HTML5-static-E34F26?logo=html5&logoColor=white)](https://developer.mozilla.org/docs/Web/HTML)
[![Content](https://img.shields.io/badge/content-all%20rights%20reserved-lightgrey)](#license)

Official website of **[AstroT](https://github.com/Ft2801/AstroT)**, the free and open source suite for astronomical image processing, available for Windows, macOS and Linux.

**Website:** <https://ft2801.github.io/AstroT-website/>

## Contents

The website is available in five languages: Italian, English, Spanish, French and German.

| Section       | Content                                                                                                                                                |
| ------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Home          | Introduction to AstroT                                                                                                                                 |
| Features      | Work areas and tools                                                                                                                                   |
| Download      | Link to the GitHub releases, system requirements and portable packages                                                                                 |
| Documentation | Guides: getting started, stacking, stretch and colour, scripts, live stacking, plate solving, stars, AI tools, planets, masks, comets and command line |
| FAQ           | Frequently asked questions                                                                                                                             |

## Repository structure

```
index.html              Home page in Italian
404.html                Page not found (not indexed)
robots.txt              Crawler rules and sitemap URL
sitemap.xml             Sitemap with hreflang alternates
site.webmanifest        Manifest for installation and icons
favicon*.png, *.ico     Browser and system icons
apple-touch-icon.png    iOS icon
maskable-512.png        Adaptive Android icon
assets/css/             Stylesheets
assets/js/              Site scripts
assets/fonts/           Fonts (Space Grotesk)
assets/img/             Images, logo and social image (og-home.webp, 1200x630)
{it,en,es,fr,de}/       Pages of each language
.nojekyll               Disables Jekyll processing on GitHub Pages
```

## Publishing

The website is static and needs no build step. To publish it on GitHub Pages:

1. In **Settings > Pages**, choose _Deploy from a branch_.
2. Select the `main` branch and the `/ (root)` folder.
3. Wait for the deployment and open the URL shown by GitHub.

After every change, update the `lastmod` field in `sitemap.xml` and the `dateModified` dates of the edited pages.

## Local development

No dependencies are needed. From the repository folder:

```bash
python3 -m http.server 8000
```

then open <http://localhost:8000/>. On GitHub Pages the path is `/AstroT-website/`: internal links are relative, so they work in both cases.

## License

Copyright (c) 2026 Fabio Tempera. The texts, images, logo and code of the website belong to Fabio Tempera, all rights reserved: reuse requires written permission.

The AstroT software is distributed under the GPL-3.0-or-later license: see the [application repository](https://github.com/Ft2801/AstroT).

Third-party components included in the website keep their own license:

| Component     | File                           | License     |
| ------------- | ------------------------------ | ----------- |
| Basecoat UI   | `assets/css/basecoat.min.css`  | MIT         |
| Tailwind CSS  | included in `basecoat.min.css` | MIT         |
| Lenis         | `assets/js/lenis.min.js`       | MIT         |
| Space Grotesk | `assets/fonts/space-grotesk-*` | SIL OFL 1.1 |
