# Gridlo — logo

Concept A from the mock-up ("Logo — 4 kierunki"): a 3×3 piece of the calendar in the Programowanie greens,
the brightest tile is "today". Tile geometry follows the mock-up (140 px icon, 26 px tiles, 6 px gaps,
6 px radius), scaled to 1024.

| File | Use |
| --- | --- |
| `icon.svg`, `icon-1024.png` | App icon (full-bleed square; iOS and Android mask the corners) |
| `favicon.svg` | Favicon / web (rounded square) |
| `mark-dark.svg`, `mark-light.svg` | The mark alone on a transparent ground (docs) |
| `splash-dark.png`, `splash-light.png` | Launch screen: the mark over the word "gridlo" on a transparent ground, @3x (120×124 pt); the light one in the light palette |

Generated from these: `public/favicon.{svg,ico}` and `public/apple-touch-icon.png` (180 px) in this layer, and in the
app repo `ios/App/App/Assets.xcassets/AppIcon.appiconset/AppIcon-512@2x.png` and
`ios/App/App/Assets.xcassets/Splash.imageset/splash-{light,dark}@{1,2,3}x.png` (scaled from the splash files here),
which Xcode needs there.

Launch screen geometry follows the mock-up ("Ekran startowy"): 20 pt tiles, 6 pt gaps, 5 pt radius (mark 72 pt),
12 pt gap, "gridlo" in Space Grotesk 700 at 30 pt, letter-spacing -0.6 pt.
