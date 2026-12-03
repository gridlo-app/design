<script setup lang="ts">
withDefaults(defineProps<{
  levels: readonly number[]
  palette: PaletteId
  rows?: number
  gap?: number
}>(), {
  rows: 7,
  gap: 3
})
</script>

<template>
  <div
    class="grid grid-flow-col"
    :style="{ gridTemplateRows: `repeat(${rows}, minmax(0, 1fr))`, gap: `${gap}px` }"
  >
    <span
      v-for="(level, i) in levels"
      :key="i"
      class="aspect-square rounded-[22%]"
      :style="{ background: levelColor(palette, level) }"
    />
  </div>
</template>
