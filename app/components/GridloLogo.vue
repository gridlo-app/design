<script setup lang="ts">
withDefaults(defineProps<{
  size?: number
  palette?: PaletteId
}>(), {
  size: 24,
  palette: 'green'
})
</script>

<template>
  <span
    class="inline-flex items-center font-display font-bold tracking-tight text-fg"
    :style="{ gap: `${size * 0.4}px`, fontSize: `${size}px`, lineHeight: 1 }"
  >
    <GridloMark
      :size="size"
      :palette="palette"
    />
    gridlo
  </span>
</template>
