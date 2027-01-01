<script setup lang="ts">
import type { FitMode, RenderOptions } from '@/types/favicon'

const options = defineModel<RenderOptions>({ required: true })
const appName = defineModel<string>('appName', { required: true })
const themeColor = defineModel<string>('themeColor', { required: true })

const fitModes: readonly { value: FitMode; label: string }[] = [
  { value: 'contain', label: 'Fit' },
  { value: 'cover', label: 'Fill' },
]

const sliders = [
  { key: 'padding', label: 'Padding', max: 30 },
  { key: 'radius', label: 'Corner radius', max: 50 },
] as const

function toggleBackground(event: Event): void {
  const { checked } = event.target as HTMLInputElement
  options.value.background = checked ? '#ffffff' : null
}
</script>

<template>
  <section class="card space-y-5" aria-labelledby="customize-title">
    <h2 id="customize-title" class="text-lg font-bold">Customize</h2>

    <fieldset>
      <legend class="mb-2 text-sm font-medium">Image fit</legend>
      <div class="grid grid-cols-2 gap-1 rounded-xl bg-stone-100 p-1 dark:bg-stone-800">
        <label
          v-for="mode in fitModes"
          :key="mode.value"
          class="btn has-checked:bg-white has-checked:shadow-sm has-focus-visible:outline-2 has-focus-visible:outline-accent dark:has-checked:bg-stone-950"
        >
          <input v-model="options.fit" type="radio" :value="mode.value" class="sr-only" />
          {{ mode.label }}
        </label>
      </div>
    </fieldset>

    <label v-for="slider in sliders" :key="slider.key" class="block">
      <span class="flex justify-between text-sm font-medium">
        {{ slider.label }}
        <span class="text-stone-500 tabular-nums">{{ options[slider.key] }}%</span>
      </span>
      <input
        v-model.number="options[slider.key]"
        type="range"
        min="0"
        :max="slider.max"
        class="mt-2 w-full accent-accent"
      />
    </label>

    <div class="flex min-h-9 items-center justify-between">
      <label class="flex items-center gap-2 text-sm font-medium">
        <input
          type="checkbox"
          class="size-4 accent-accent"
          :checked="options.background !== null"
          @change="toggleBackground"
        />
        Background color
      </label>
      <input
        v-if="options.background !== null"
        v-model="options.background"
        type="color"
        aria-label="Background color value"
        class="h-9 w-14 cursor-pointer"
      />
    </div>

    <div
      class="grid grid-cols-[1fr_auto] gap-3 border-t border-stone-200 pt-5 dark:border-stone-800"
    >
      <label class="text-sm font-medium">
        App name
        <input
          v-model="appName"
          type="text"
          maxlength="45"
          placeholder="My App"
          class="mt-2 w-full rounded-lg border border-stone-300 bg-transparent px-3 py-2 font-normal dark:border-stone-700"
        />
      </label>
      <label class="text-sm font-medium">
        Theme
        <input v-model="themeColor" type="color" class="mt-2 block h-10 w-14 cursor-pointer" />
      </label>
    </div>
  </section>
</template>
