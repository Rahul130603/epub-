# Gentize EPUB Studio

Standalone React + Vite product landing page. No converter, backend, uploads, downloads or external application routes. All calls to action navigate within the page. The four-format simulator is illustrative and never processes real files.

## Run

Requires Node.js 20.19+ or 22+ and npm.

```sh
npm install
npm run dev
```

## Production

```sh
npm run lint
npm run build
npm run preview
```

Deploy the generated `dist/` folder to any static host. Section navigation uses hash anchors, not a router.

## Implementation notes

- React lazy chunks for all five below-fold sections, loaded near the viewport.
- CSS motion, IntersectionObserver reveals, rAF scroll progress and count-ups; no animation library.
- All artwork is inline CSS/SVG. No image downloads.
- Fonts use Google Fonts with swap and stylesheet preload; system fallbacks work offline. For a fully offline landing page, self-host the font files and replace the remote stylesheet.
- FAQ grid-row expansion and native reader font-size changes intentionally require layout work, as requested. Other major animations use transforms/opacity, with SVG dash animation for flow.
- Product specifications and compatibility are supplied design targets, not independently tested converter behavior. Validation readouts are labeled as illustrative.
- Verify actual frame rate, browser accessibility, and production lint/build on target devices before deployment.
