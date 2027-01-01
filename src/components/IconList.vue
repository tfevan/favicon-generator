<script setup lang="ts">
import type { GeneratedIcon } from '@/types/favicon'
import { downloadBlob } from '@/utils/download'

defineProps<{ icons: GeneratedIcon[]; busy: boolean }>()

defineEmits<{ downloadAll: [] }>()
</script>

<template>
  <section class="card" aria-labelledby="files-title">
    <div class="flex flex-wrap items-center justify-between gap-3">
      <h2 id="files-title" class="text-lg font-bold">Your icons</h2>
      <button
        type="button"
        class="btn bg-accent-strong text-white hover:brightness-110 disabled:opacity-50"
        :disabled="busy"
        @click="$emit('downloadAll')"
      >
        Download all (.zip)
      </button>
    </div>

    <ul class="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
      <li v-for="icon in icons" :key="icon.fileName">
        <button
          type="button"
          class="group flex w-full cursor-pointer flex-col items-center rounded-xl border border-stone-200 p-3 transition hover:border-accent dark:border-stone-800"
          :disabled="busy"
          @click="downloadBlob(icon.blob, icon.fileName)"
        >
          <span class="checkerboard grid h-24 w-full place-items-center rounded-lg">
            <img :src="icon.url" alt="" class="max-h-20 max-w-20" />
          </span>
          <span class="mt-2 w-full truncate text-xs font-medium">{{ icon.fileName }}</span>
          <span class="text-xs text-stone-500 group-hover:text-accent">
            {{ icon.size }}px · Download
          </span>
        </button>
      </li>
    </ul>
  </section>
</template>
