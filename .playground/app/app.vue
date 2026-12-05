<script setup lang="ts">
const SAMPLE = [0, 1, 2, 0, 3, 4, 2, 1, 0, 0, 2, 3, 4, 4, 1, 0, 2, 2, 3, 0, 1, 4, 3, 2, 1, 0, 0, 2]
const colorMode = useColorMode()
</script>

<template>
  <UApp>
    <main class="mx-auto flex max-w-3xl flex-col gap-10 p-8 text-fg">
      <header class="flex items-center justify-between">
        <GridloLogo :size="32" />
        <UButton
          :icon="colorMode.value === 'dark' ? 'i-tabler-sun' : 'i-tabler-moon'"
          variant="ghost"
          color="neutral"
          aria-label="Toggle colour mode"
          @click="colorMode.preference = colorMode.value === 'dark' ? 'light' : 'dark'"
        />
      </header>

      <section class="flex items-end gap-6">
        <GridloLogo
          :size="72"
          stacked
        />
        <GridloMark :size="16" />
        <GridloMark :size="32" />
        <GridloMark :size="64" />
        <GridloMark
          :size="64"
          palette="orange"
        />
      </section>

      <section class="grid grid-cols-2 gap-6 sm:grid-cols-4">
        <div
          v-for="id in PALETTE_IDS"
          :key="id"
          class="flex flex-col gap-2"
        >
          <span class="text-sm text-fg-muted">{{ id }}</span>
          <HeatmapTiles
            :levels="SAMPLE"
            :palette="id"
            class="w-32"
          />
        </div>
      </section>

      <section class="flex flex-wrap gap-3">
        <UButton label="Primary" />
        <UButton
          label="Outline"
          variant="outline"
          color="neutral"
        />
        <USwitch default-value />
      </section>
    </main>
  </UApp>
</template>
