<script setup lang="ts">
import { ref } from 'vue'

const props = defineProps<{ title: string; code: string }>()

const label = ref('Copy')

async function copy(): Promise<void> {
  try {
    await navigator.clipboard.writeText(props.code)
    label.value = 'Copied'
  } catch {
    label.value = 'Copy failed'
  }

  setTimeout(() => (label.value = 'Copy'), 2000)
}
</script>

<template>
  <section class="overflow-hidden rounded-2xl bg-stone-900 text-stone-100 ring-1 ring-stone-800">
    <div class="flex items-center justify-between border-b border-stone-800 px-5 py-3">
      <h2 class="text-sm font-semibold">{{ title }}</h2>
      <button type="button" class="btn bg-stone-800 hover:bg-stone-700" @click="copy">
        <span aria-live="polite">{{ label }}</span>
      </button>
    </div>
    <pre
      class="overflow-x-auto p-5 text-xs leading-relaxed"
      tabindex="0"
    ><code>{{ code }}</code></pre>
  </section>
</template>
