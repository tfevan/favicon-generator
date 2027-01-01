<script setup lang="ts">
import { computed, ref } from 'vue'
import AppHeader from '@/components/AppHeader.vue'
import CodeSnippet from '@/components/CodeSnippet.vue'
import CustomizePanel from '@/components/CustomizePanel.vue'
import HeroSection from '@/components/HeroSection.vue'
import IconList from '@/components/IconList.vue'
import PreviewPanel from '@/components/PreviewPanel.vue'
import UploadDropzone from '@/components/UploadDropzone.vue'
import { useFaviconGenerator } from '@/composables/useFaviconGenerator'
import { usePasteImage } from '@/composables/usePasteImage'
import { downloadBlob } from '@/utils/download'
import { buildManifest, HEAD_SNIPPET } from '@/utils/snippet'
import { createZip } from '@/utils/zip'

const { icons, options, fileName, status, error, load, reset } = useFaviconGenerator()

const appName = ref('')
const themeColor = ref('#ffffff')
const manifest = computed(() => buildManifest(appName.value, themeColor.value))

usePasteImage(load)

async function downloadAll(): Promise<void> {
  const files = await Promise.all(
    icons.value.map(async ({ fileName: name, blob }) => ({
      name,
      data: new Uint8Array(await blob.arrayBuffer()),
    })),
  )
  const data = new TextEncoder().encode(manifest.value)
  const zip = createZip([...files, { name: 'site.webmanifest', data }])

  downloadBlob(new Blob([zip], { type: 'application/zip' }), 'favicons.zip')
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
            <CodeSnippet title="Add to your HTML <head>" :code="HEAD_SNIPPET" />
            <CodeSnippet title="site.webmanifest" :code="manifest" />
          </div>
        </div>
      </template>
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
