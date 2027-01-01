<script setup lang="ts">
import { computed } from 'vue'
import type { GeneratedIcon } from '@/types/favicon'

const props = defineProps<{ icons: GeneratedIcon[]; appName: string }>()

const urls = computed(() => new Map(props.icons.map(({ fileName, url }) => [fileName, url])))
const label = computed(() => props.appName.trim() || 'My App')

const homeScreens = [
  { title: 'iPhone', file: 'apple-touch-icon.png', shape: 'rounded-[22%]' },
  { title: 'Android', file: 'android-chrome-192x192.png', shape: 'rounded-full' },
]
</script>

<template>
  <section class="card" aria-labelledby="preview-title">
    <h2 id="preview-title" class="text-lg font-bold">Live preview</h2>

    <figure class="mt-4">
      <div class="overflow-hidden rounded-xl bg-stone-200 px-3 pt-3 dark:bg-stone-800">
        <div class="flex w-56 items-center gap-2 rounded-t-lg bg-white px-3 py-2 dark:bg-stone-950">
          <img :src="urls.get('favicon-32x32.png')" alt="" class="size-4" />
          <span class="flex-1 truncate text-xs">{{ label }}</span>
          <span class="text-stone-400" aria-hidden="true">×</span>
        </div>
      </div>
      <figcaption class="mt-2 text-xs text-stone-500">Browser tab</figcaption>
    </figure>

    <div class="mt-4 grid grid-cols-2 gap-3">
      <figure v-for="screen in homeScreens" :key="screen.title">
        <div
          class="flex flex-col items-center gap-2 rounded-xl bg-linear-to-br from-sky-500 to-indigo-700 py-6"
        >
          <img
            :src="urls.get(screen.file)"
            alt=""
            class="size-16 object-cover shadow-lg"
            :class="screen.shape"
          />
          <span class="max-w-full truncate px-2 text-xs text-white">{{ label }}</span>
        </div>
        <figcaption class="mt-2 text-xs text-stone-500">{{ screen.title }}</figcaption>
      </figure>
    </div>
  </section>
</template>
