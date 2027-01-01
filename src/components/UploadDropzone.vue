<script setup lang="ts">
import { ref } from 'vue'
import { ACCEPTED_MIME_TYPES } from '@/utils/constants'

defineProps<{ compact: boolean; fileName: string }>()

const emit = defineEmits<{ select: [file: File] }>()

const isDragging = ref(false)

function pick(files: FileList | null | undefined): void {
  const file = files?.[0]
  if (file) emit('select', file)
}

function onChange(event: Event): void {
  const input = event.target as HTMLInputElement
  pick(input.files)
  input.value = ''
}

function onDrop(event: DragEvent): void {
  isDragging.value = false
  pick(event.dataTransfer?.files)
}
</script>

<template>
  <label
    class="flex cursor-pointer flex-col items-center rounded-2xl border-2 border-dashed bg-white/80 px-6 text-center transition focus-within:border-accent hover:border-accent dark:bg-stone-900/80"
    :class="[
      compact ? 'py-5' : 'py-16',
      isDragging ? 'scale-[1.01] border-accent' : 'border-stone-300 dark:border-stone-700',
    ]"
    @dragover.prevent="isDragging = true"
    @dragleave="isDragging = false"
    @drop.prevent="onDrop"
  >
    <input type="file" class="sr-only" :accept="ACCEPTED_MIME_TYPES.join(',')" @change="onChange" />
    <span class="pointer-events-none max-w-full truncate text-lg font-semibold">
      {{ compact ? fileName : 'Drop your logo here' }}
    </span>
    <span class="pointer-events-none mt-1 text-sm text-stone-500">
      {{
        compact ? 'Click, drop or paste to replace' : 'or click to browse, or paste with Ctrl/⌘ + V'
      }}
    </span>
    <span v-if="!compact" class="pointer-events-none mt-6 text-xs text-stone-500">
      PNG, JPG, SVG or WebP up to 10 MB. A square image of 512px or more works best.
    </span>
  </label>
</template>
