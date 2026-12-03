<script setup lang="ts">
const props = withDefaults(defineProps<{
  size?: number
  palette?: PaletteId
}>(), {
  size: 24,
  palette: 'green'
})

const TILE = 190
const STEP = 234
const LEVELS = [1, 3, 2, 0, 2, 4, 2, 1, 3]

const tiles = computed(() => LEVELS.map((level, i) => ({
  x: (i % 3) * STEP,
  y: Math.floor(i / 3) * STEP,
  fill: level > 0 ? PALETTES[props.palette][level - 1] : 'var(--hd-empty)'
})))
</script>

<template>
  <svg
    :width="size"
    :height="size"
    viewBox="0 0 658 658"
    aria-hidden="true"
  >
    <rect
      v-for="(tile, i) in tiles"
      :key="i"
      :x="tile.x"
      :y="tile.y"
      :width="TILE"
      :height="TILE"
      rx="44"
      :fill="tile.fill"
    />
  </svg>
</template>
