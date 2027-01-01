<script setup lang="ts">
import { useTheme } from '@/composables/useTheme'

const { isDark, toggle } = useTheme()
</script>

<template>
  <header class="relative mx-auto flex max-w-6xl items-center justify-between px-4 py-5">
    <a href="/" class="flex items-center gap-2 font-bold tracking-tight">
      <span class="grid size-7 grid-cols-2 gap-0.5 rounded-md bg-accent p-1.5" aria-hidden="true">
        <span
          v-for="cell in 4"
          :key="cell"
          :class="cell === 1 || cell === 4 ? 'bg-white' : 'bg-white/50'"
        />
      </span>
      Favicon Generator
    </a>
    <nav class="flex items-center gap-2">
      <a
        href="https://github.com/tfevan/favicon-generator"
        target="_blank"
        rel="noopener noreferrer"
        class="btn hover:bg-stone-200/70 dark:hover:bg-stone-800"
      >
        GitHub
      </a>
      <button
        type="button"
        class="btn border border-stone-300 dark:border-stone-700"
        :aria-pressed="isDark"
        @click="toggle"
      >
        {{ isDark ? 'Light' : 'Dark' }}
        <span class="sr-only">theme</span>
      </button>
    </nav>
  </header>
</template>
