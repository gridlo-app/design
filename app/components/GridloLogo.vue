<script setup lang="ts">
const props = withDefaults(defineProps<{
  size?: number
  palette?: PaletteId
  stacked?: boolean
}>(), {
  size: 24,
  palette: 'green',
  stacked: false
})

// Stacked: the mark over the word, as on the launch screen (mark 72, gap 12, word 30).
const layout = computed(() => props.stacked
  ? { flexDirection: 'column' as const, gap: `${props.size / 6}px`, fontSize: `${props.size * 5 / 12}px` }
  : { gap: `${props.size * 0.4}px`, fontSize: `${props.size}px` })
</script>

<template>
  <span
    class="inline-flex items-center font-display font-bold tracking-tight text-fg"
    :style="{ ...layout, lineHeight: 1 }"
  >
    <GridloMark
      :size="size"
      :palette="palette"
    />
    gridlo
  </span>
</template>
