# Worldloppet — concept redesign

A static, multi-page concept redesign of [worldloppet.com](https://www.worldloppet.com/), built with plain HTML, CSS and vanilla JavaScript. Content is sourced from Worldloppet; the visual direction is inspired by Russian ski-marathon editorial design.

## Pages

- `index.html` — homepage (English)
- `ru/index.html` — homepage (Russian)
- `races.html` — 18 active member races + 2 suspended
- `calendar.html` — 2026/27, 2027/28 and 2025/26 seasons
- `passports.html` — passport, Masters and Global Skiers
- `results.html` — global ranking, Masters, latest results
- `news.html` — stories from the Worldloppet family
- `about.html` — history, leadership, partners
- `gallery.html` — photo gallery with lightbox
- `ru/*.html` — full Russian versions of all eight pages

## Languages

The site is fully bilingual: every page has an English and a Russian version. Use the `RU` / `EN` switch in the header to move between them. Russian pages live under `ru/` and share the same CSS, JavaScript and image assets.

## Local development

Any static server works:

```bash
python3 -m http.server 8080
```

Then open <http://localhost:8080>.

## Deployment

The site is published with GitHub Pages directly from the `main` branch. Every push to `main` triggers a rebuild.

## Notes

- All fonts, images and logos are stored locally under `assets/`.
- Header and footer are injected by `assets/js/app.js` on every page (`body[data-page]`).
- Photography and trademarks belong to Worldloppet and the respective race organisers and partners.

---

Deployed automatically on every push to `main`.
