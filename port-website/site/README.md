# Port website

The one-page site for Port. Vite and React, prerendered to static HTML at build time, so the page
shows before any JavaScript runs.

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # type-check, build, prerender into dist/
npm run preview  # serve dist/
```

From `port-website/`, `npm run dev` installs the dependencies in `site/` and starts the same server.

Vercel builds it with `port-website/vercel.json`, so the Vercel project's root directory must be set
to `port-website/`. Install and build run in `site/`, and `site/dist` is published.

## Layout

- `src/content.ts`: the links, version and every example row. Change copy and examples here.
- `src/components/`: the menu bar, hero, popover, groups, install section and footer, the waves,
  and the icons (Port's mark is Lucide's anchor).
- `src/waves.ts`: the swell maths from the app's popover header, used for every wave on the page.
- `src/hooks.ts`: the sticky menu bar and popover on scroll, and the light, system and dark themes.
- `src/styles.css`: every colour, size and font, taken from the design.

The theme is stored in `localStorage` as `port-theme` and applied to `<html data-theme>` by a small
script in `index.html` before the first paint.
