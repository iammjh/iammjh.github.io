<img src="favicon_io/android-chrome-192x192.png" width="72" height="72" alt="mjh_ portfolio icon">

# Md. Jahidul Hasan — Portfolio (v4)

Personal portfolio of **Md. Jahidul Hasan (@iammjh)**, a backend developer and full-stack builder based in Dhaka, Bangladesh. Built with HTML, CSS, and vanilla JavaScript, with no framework or build step.

[Portfolio](https://iammjh.github.io/) · [GitHub](https://github.com/iammjh)

## What's inside

v4 is a cinematic, scroll-driven redesign in a single **Azure** palette: a nine-step blue ramp (`#1877ff` → `#e6fdff`) on deep navy (`#020817`).

- **Hero:** the name over a 3D ring of project screenshots, with letters that react to the pointer.
- **Projects:** 15 builds in a sideways-scrolling 3D coverflow. Hardware projects without screenshots get animated, hand-drawn posters.
- **Research:** MIM-HeMIS (brain tumor segmentation with missing MRI modalities), with orbiting rings and the three Dice scores.
- **Experience:** a fly-through tunnel. The paid role, the club leadership role, and club events each have their own card design.
- **Skills:** a draggable sphere of tools, grouped by lightness and by filled or outlined chips.
- **Education:** schools on a sideways-scrolling timeline, with scholarships hanging below the years they were won.
- **Life and contact:** a 3D photo fan, a "new message" card with a magnetic send button, and a scroll-reactive banner.
- **Case studies** ([F1 Pitwall Analytics](projects/f1-analytics.html), [TripBloom](projects/tripbloom.html), [Singularity-Wars](projects/singularity-wars.html), [SDS Chemical Extractor](projects/sds-extractor.html)): each opens on a 3D screen that straightens as you scroll. Then come an instrument-panel readout, five numbered chapters with a side rail, a pipeline diagram with a travelling light, 3D decision cards, and a full-width next-project panel. F1 includes its 43-second feature tour.
- **404:** a 3D, layered "404" in a field of light streaks, with links back.

Pages move between each other with a blue curtain. Returning from a case study lands back on the project you left. All motion follows the operating system's reduced-motion setting.

## Run locally

```sh
python3 -m http.server 8765 --bind 127.0.0.1
```

Open **http://127.0.0.1:8765/**. Use the server rather than `file://` so paths and the service worker match the deployed site.

## Editing

| Area | Files |
| --- | --- |
| All homepage content: projects, research, experience, events, skills, education, awards, photos, links | [data.js](data.js) |
| Homepage layout, styles, and scenes | [index.html](index.html) |
| Case-study pages | [projects/*.html](projects/) |
| Case-study styles and motion, shared by all four | [projects/cs.css](projects/cs.css), [projects/cs.js](projects/cs.js) |
| Not-found page | [404.html](404.html) |
| Shared arrow icons | [assets/ui-icons.svg](assets/ui-icons.svg) |
| Photos, project images, résumé, fonts, video | [assets/](assets/) |
| Browser and app icons | [favicon_io/](favicon_io/) |
| Offline caching | [register-sw.js](register-sw.js), [sw.js](sw.js) |

- **Adding a project:** add it to `projects` in `data.js`. A `cs` path adds a "case study" link. A project without `img` gets a poster: add one to `posters` in `index.html`, keyed by the project `id`, or it falls back to a generic icon.
- **Experience cards** choose their style automatically: an organisation containing "Club" gets the club-leadership card, and anything else gets the profession card. Events always use the ticket card.
- **Scholarships** attach to the school whose years contain the award year.
- **Facts are never invented.** Dates the source does not state stay year-only.

## Identity and social previews

- The **mjh_** icon is ice-white `#e6fdff` on navy `#020817`, with an azure cursor `#22a6ff`. After editing an SVG in `favicon_io/`, re-export its PNG and ICO files ([about.txt](favicon_io/about.txt)).
- [assets/social-card.png](assets/social-card.png) (1200 × 630) is rendered from [assets/social-card.html](assets/social-card.html). After re-rendering, bump `?v=` in the homepage's Open Graph and Twitter/X image URLs.
- The homepage `<head>` keeps the canonical URL, Open Graph and Twitter/X tags, Search Console verification, and `WebSite`/`ProfilePage`/`Person`/`Thesis` structured data.
- Older section links (`#projects`, `#capabilities`, `#journey`, `#activity`) land on their new sections.

## Caching and publishing

GitHub Pages serves the root of `main` at **https://iammjh.github.io/**, with no build step. GitHub serves `404.html` automatically for unknown URLs, so it uses root-absolute paths only.

The service worker fetches pages, styles, and scripts from the network first and falls back to cache. Images, fonts, and icons are served from cache first. When changing cached files, bump `CACHE_NAME` in `sw.js` and keep `?v=` queries in sync with `CORE_ASSETS`. Activating a new version deletes older portfolio caches.

## Branches

- **`main`**: current portfolio (v4, Azure).
- **`v4-azure`**: the branch the v4 redesign was built on.
- **`archive/v3-olive`**: the previous olive design, including its contact form and every v3 stylesheet.
- **`v3`**: the original portfolio, archived at commit `21c8236`.

The self-hosted Space Grotesk, DM Sans, and IBM Plex Mono fonts include their SIL Open Font License files in [assets/fonts/](assets/fonts/).
