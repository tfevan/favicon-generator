<script setup lang="ts">
import { computed, ref } from 'vue'
import AppHeader from '@/components/AppHeader.vue'
import CodeSnippet from '@/components/CodeSnippet.vue'
import CustomizePanel from '@/components/CustomizePanel.vue'
import FaqSection from '@/components/FaqSection.vue'
import HeroSection from '@/components/HeroSection.vue'
import IconList from '@/components/IconList.vue'
import PreviewPanel from '@/components/PreviewPanel.vue'
import UploadDropzone from '@/components/UploadDropzone.vue'
import { useFaviconGenerator } from '@/composables/useFaviconGenerator'
import { useFileDropGuard } from '@/composables/useFileDropGuard'
import { usePasteImage } from '@/composables/usePasteImage'
import { buildIconBundle } from '@/utils/bundle'
import { downloadBlob } from '@/utils/download'
import { buildManifest, HEAD_SNIPPET } from '@/utils/snippet'

const { icons, options, fileName, status, error, load, reset } = useFaviconGenerator()

const appName = ref('')
const themeColor = ref('#ffffff')
const manifest = computed(() => buildManifest(appName.value, themeColor.value))

const downloadError = ref('')

usePasteImage(load)
useFileDropGuard()

async function downloadAll(): Promise<void> {
  downloadError.value = ''

  try {
    downloadBlob(await buildIconBundle(icons.value, manifest.value), 'favicons.zip')
  } catch {
    downloadError.value = 'The ZIP file could not be created. Download the icons one by one.'
  }
}
</script>

<template>
  <div
    class="relative min-h-screen bg-stone-50 text-stone-900 antialiased dark:bg-stone-950 dark:text-stone-100"
  >
    <div class="pixel-grid pointer-events-none absolute inset-x-0 top-0 h-128" aria-hidden="true" />
    <AppHeader />

    <main class="relative mx-auto max-w-6xl px-4 pb-16">
      <HeroSection />

      <div class="mx-auto max-w-2xl">
        <UploadDropzone :compact="icons.length > 0" :file-name="fileName" @select="load" />
        <p v-if="error" class="mt-3 text-center text-sm text-red-600" role="alert">{{ error }}</p>
        <p class="sr-only" role="status">
          {{ status === 'processing' ? 'Generating icons' : '' }}
          {{ status === 'ready' ? 'Icons are ready' : '' }}
        </p>
      </div>

      <template v-if="icons.length">
        <div class="mt-8 grid items-start gap-6 lg:grid-cols-[20rem_1fr]">
          <div class="space-y-6">
            <CustomizePanel
              v-model="options"
              v-model:app-name="appName"
              v-model:theme-color="themeColor"
            />
            <button
              type="button"
              class="btn w-full border border-stone-300 dark:border-stone-700"
              @click="reset"
            >
              Start over
            </button>
          </div>

          <div class="min-w-0 space-y-6">
            <PreviewPanel :icons="icons" :app-name="appName" />
            <IconList :icons="icons" :busy="status === 'processing'" @download-all="downloadAll" />
            <p v-if="downloadError" class="text-sm text-red-600" role="alert">
              {{ downloadError }}
            </p>
            <CodeSnippet title="Add to your HTML <head>" :code="HEAD_SNIPPET" />
            <CodeSnippet title="site.webmanifest" :code="manifest" />
          </div>
        </div>
      </template>

      <FaqSection />
    </main>

    <footer
      class="border-t border-stone-200 py-6 text-center text-sm text-stone-500 dark:border-stone-800"
    >
      Built by
      <a href="https://github.com/tfevan" class="font-medium underline underline-offset-4">
        Talha Faisal
      </a>
    </footer>
  </div>
</template>
