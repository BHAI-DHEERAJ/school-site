# school-site

The website for **Tagore Sr. Sec. School, Satrod Kalan Cantt (Hisar), Haryana**.

Rebuilt from scratch as a single hand-built page — no framework, no build step,
no CDN. Photos live at the repo root; type is self-hosted under `fonts/`.

## Layout

```
index.html        the whole page
css/fonts.css     @font-face for the self-hosted type
css/style.css     all styling (paper/ink/marigold design system)
js/main.js        tilt, parallax, reveals, the 3D album ring — vanilla only
fonts/            Anton, Instrument Serif, Archivo (woff2, latin)
favicon.svg       the school badge
*.JPG             school photos used by the hero and the album
```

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