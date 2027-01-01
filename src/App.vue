<script setup lang="ts">
import { useFaviconGenerator } from '@/composables/useFaviconGenerator'

const { icons, status, error, generate } = useFaviconGenerator()

function onFileChange(event: Event): void {
  const input = event.target as HTMLInputElement
  const file = input.files?.[0]

  if (file) void generate(file)

  input.value = ''
}
</script>

<template>
  <main class="mx-auto max-w-2xl px-4 py-12">
    <h1 class="text-3xl font-bold tracking-tight">Favicon Generator</h1>

    <label class="mt-6 block">
      <span class="text-sm font-medium">Upload an image</span>
      <input
        type="file"
        accept="image/png,image/jpeg,image/svg+xml,image/webp"
        class="mt-2 block w-full text-sm"
        @change="onFileChange"
      />
    </label>

    <p v-if="status === 'processing'" class="mt-4" role="status">Generating…</p>
    <p v-if="error" class="mt-4 text-red-600" role="alert">{{ error }}</p>

    <ul v-if="icons.length" class="mt-8 divide-y divide-slate-200">
      <li v-for="icon in icons" :key="icon.fileName" class="flex items-center gap-4 py-3">
        <img :src="icon.url" alt="" class="size-12 object-contain" />
        <span class="flex-1 truncate text-sm">{{ icon.fileName }}</span>
        <a :href="icon.url" :download="icon.fileName" class="text-sm font-medium text-indigo-600">
          Download
        </a>
      </li>
    </ul>
  </main>
</template>
