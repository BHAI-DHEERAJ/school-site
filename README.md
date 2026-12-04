# school-site

The website for **Tagore Sr. Sec. School, Satrod Kalan Cantt (Hisar), Haryana**.

Rebuilt from scratch as a single hand-built page — no framework, no build step,
no CDN. Photos live at the repo root; type is self-hosted under `fonts/`.

## Layout

```
index.html        the whole page
css/fonts.css     @font-face for the self-hosted type
css/style.css     all styling (paper/ink/azure design system)
js/main.js        tilt, reveals, gallery, i18n — vanilla only
fonts/            Anton, Instrument Serif, Archivo +
                  Baloo 2, Tiro Devanagari Hindi, Mukta (हिन्दी)
logo.png          the school's real badge (intro, nav, seal)
favicon.svg       badge redrawn in flat colours
images/           every photo — hero background + the gallery
```

## Adding photos

Drop new pics into `images/` — the gallery overlay lists the folder live
(it falls back to a hardcoded list if the server doesn't do directory
listings). No captions: the school will write them later.

## Features

- **Intro splash on every visit** — logo drop, motto, then a credential
  roll-call stamps in (Haryana Govt. recognition, 30+ years, board merit,
  CCTV). Click / Esc to skip.
- **English / हिन्दी toggle** in the nav — swaps every string and the type
  faces; choice persists in `localStorage`.
- Hero is the real building photo, full-bleed, with a taped paper panel.
- **Admissions popup** for 2027–28, once per session, reopenable from the
  corner sticker.
- **Gallery overlay** — "See gallery" opens every pic in `images/`,
  caption-free, with a staggered pop-in.
- Motion respects `prefers-reduced-motion`.

## Run it

Any static server works:

```sh
python3 -m http.server 8080 --bind 0.0.0.0
# then open http://localhost:8080
```

## Notes

- The album is a CSS 3D ring (`rotateY` + `translateZ`); drag it, or use ← →.
- Motion respects `prefers-reduced-motion`.
- Office numbers, address and recognition no. (06096) come from the school's
  own published banner and earlier site.