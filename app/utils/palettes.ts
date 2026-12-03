type Shades = readonly [string, string, string, string]

/**
 * Four shades per palette, levels 1–4. Dark mode runs from dim to bright (bright = more), as GitHub does on a
 * dark background. Level 4 is also the tracker's accent colour.
 */
export const PALETTES = {
  green: ['#0e4429', '#006d32', '#26a641', '#39d353'],
  orange: ['#5a3212', '#8a4a17', '#c8661f', '#f5913f'],
  blue: ['#12345a', '#1b5490', '#2f7bd0', '#62acff'],
  yellow: ['#4a3d12', '#7a6318', '#b8922a', '#f2c94c'],
  purple: ['#3a2560', '#5a3796', '#8559d0', '#b893ff'],
  teal: ['#0f4a46', '#17716a', '#24a196', '#3fd0c4'],
  pink: ['#5c1f3b', '#8f2f5c', '#cc4f87', '#ff7eb6'],
  red: ['#5a1d1d', '#8c2c2c', '#c94a4a', '#f87171']
} as const satisfies Record<string, Shades>

/** Light mode runs from pale to deep (deep = more); green is GitHub's own light scale. */
export const LIGHT_PALETTES: Record<keyof typeof PALETTES, Shades> = {
  green: ['#9be9a8', '#40c463', '#30a14e', '#216e39'],
  orange: ['#ffd8b5', '#f8a65e', '#e07b28', '#a24f10'],
  blue: ['#b6d8ff', '#6cb0f7', '#2f7bd0', '#1b4f8a'],
  yellow: ['#fbe7a1', '#f2c94c', '#c99a1f', '#8a6510'],
  purple: ['#dccbff', '#b893ff', '#8559d0', '#5a3796'],
  teal: ['#b4ece6', '#5fd6ca', '#24a196', '#136b63'],
  pink: ['#ffcfe4', '#ff8fc0', '#cc4f87', '#8f2f5c'],
  red: ['#fdc9c9', '#f58a8a', '#c94a4a', '#8c2c2c']
}

/** Text and icons on an accent (level 4) fill. */
export const ON_ACCENT = '#0e1013'

export type PaletteId = keyof typeof PALETTES
export const PALETTE_IDS = Object.keys(PALETTES) as PaletteId[]

const FALLBACK: PaletteId = 'teal'

export function paletteKey(palette: string): PaletteId {
  return palette in PALETTES ? palette as PaletteId : FALLBACK
}

export function paletteOf(id: string): Shades {
  return PALETTES[paletteKey(id)]
}

/** Tile colour per level 0–4 as a CSS variable, so it follows the light / dark mode. */
export function levelColor(palette: string, level: number) {
  return level > 0 ? `var(--pal-${paletteKey(palette)}-${level})` : 'var(--hd-empty)'
}

/** Day number on a tile: readable on every level, in both modes. */
export function levelTextColor(level: number) {
  return level > 0 ? `var(--hd-num-${level})` : 'var(--hd-text)'
}

/** Palette variables for both modes, injected once by plugins/palettes.ts. */
export function paletteCss() {
  const vars = (set: Record<string, Shades>) =>
    Object.entries(set).flatMap(([id, shades]) => shades.map((c, i) => `--pal-${id}-${i + 1}:${c};`)).join('')
  const darkNum = '--hd-num-1:#f0f2f4;--hd-num-2:#f0f2f4;--hd-num-3:#0e1013;--hd-num-4:#0e1013;'
  const lightNum = '--hd-num-1:#0e1013;--hd-num-2:#0e1013;--hd-num-3:#ffffff;--hd-num-4:#ffffff;'
  return `:root{${vars(LIGHT_PALETTES)}${lightNum}}.dark{${vars(PALETTES)}${darkNum}}`
}
