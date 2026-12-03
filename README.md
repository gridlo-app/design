# gridlo.app design system

A [Nuxt Layer](https://nuxt.com/docs/guide/going-further/layers) shared by the App and the gridlo.app site:
colours, fonts, tracker palettes, Nuxt UI configuration, icons, logo and brand files are defined here once.

## Use

```ts
// nuxt.config.ts
export default defineNuxtConfig({
  extends: [[process.env.GRIDLO_DESIGN || 'github:gridlo-app/design#main', { install: true }]]
})
```

Early stage: projects follow the `main` branch (tags come later). For local work set `GRIDLO_DESIGN=../design` to use a checkout next to the project.

## What is inside

| Path | Content |
| --- | --- |
| `app/assets/css/main.css` | Tailwind and Nuxt UI imports, light / dark tokens (`--hd-*`, `bg-page`, `text-fg`, …), fonts, `no-scrollbar` |
| `app/app.config.ts` | Nuxt UI colours and Tabler icons for every Nuxt UI default |
| `app/utils/palettes.ts` | Tracker palettes (4 levels, light and dark), `levelColor`, `levelTextColor`, `paletteOf`, `ON_ACCENT` |
| `app/utils/cardTheme.ts` | Share card colours as hex, for the canvas that cannot read CSS variables |
| `app/plugins/palettes.ts` | Injects the palette CSS variables (`--pal-<id>-<level>`, `--hd-num-<level>`) |
| `app/components/` | `GridloLogo`, `GridloMark`, `HeatmapTiles` |
| `public/` | Favicons and the apple-touch-icon |
| `brand/` | Source files of the logo and the app icon (see `brand/README.md`) |
| `nuxt.config.ts` | Inter and Space Grotesk self-hosted by `@nuxt/fonts`; icons bundled at build time |

Explicit imports use the `#design` alias, e.g. `import type { PaletteId } from '#design/utils/palettes'`.

## Develop

```sh
pnpm install
pnpm dev          # playground: http://localhost:3000
pnpm lint
pnpm typecheck
```

## Release

For now a push to `main` is the release: `app` and `web` pick it up on their next build.
