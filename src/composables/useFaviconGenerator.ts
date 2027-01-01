import { onScopeDispose, reactive, readonly, ref, shallowRef, watch } from 'vue'
import type { GeneratedIcon, GeneratorStatus, RenderOptions } from '@/types/favicon'
import { DEFAULT_OPTIONS } from '@/utils/constants'
import { generateIcons } from '@/utils/generator'
import { loadImage } from '@/utils/image'
import { validateImageFile } from '@/utils/validation'

/** Stops sliders from triggering a render on every pixel of movement. */
const RENDER_DELAY = 120

export function useFaviconGenerator() {
  const icons = shallowRef<GeneratedIcon[]>([])
  const source = shallowRef<HTMLImageElement | null>(null)
  const fileName = ref('')
  const status = ref<GeneratorStatus>('idle')
  const error = ref<string | null>(null)
  const options = reactive<RenderOptions>({ ...DEFAULT_OPTIONS })
  let latestUpload = 0
  let latestRender = 0
  let timer: ReturnType<typeof setTimeout> | undefined

  function replaceIcons(next: GeneratedIcon[]): void {
    icons.value.forEach(({ url }) => URL.revokeObjectURL(url))
    icons.value = next
  }

  function fail(cause: unknown): void {
    error.value = cause instanceof Error ? cause.message : 'Something went wrong.'
    status.value = icons.value.length ? 'ready' : 'idle'
  }

  async function render(): Promise<void> {
    const image = source.value
    if (!image) return

    const run = ++latestRender
    status.value = 'processing'

    try {
      const files = await generateIcons(image, { ...options })

      // A newer render has replaced this one.
      if (run !== latestRender) return

      replaceIcons(files.map((file) => ({ ...file, url: URL.createObjectURL(file.blob) })))
      status.value = 'ready'
    } catch (cause) {
      if (run === latestRender) fail(cause)
    }
  }

  async function load(file: File): Promise<void> {
    const upload = ++latestUpload
    error.value = validateImageFile(file)
    if (error.value) return

    try {
      const image = await loadImage(file)
      if (upload !== latestUpload) return

      source.value = image
      fileName.value = file.name
      await render()
    } catch (cause) {
      if (upload === latestUpload) fail(cause)
    }
  }

  function reset(): void {
    latestUpload += 1
    latestRender += 1
    clearTimeout(timer)
    replaceIcons([])
    source.value = null
    fileName.value = ''
    error.value = null
    status.value = 'idle'
    Object.assign(options, DEFAULT_OPTIONS)
  }

  watch(options, () => {
    clearTimeout(timer)
    timer = setTimeout(render, RENDER_DELAY)
  })

  onScopeDispose(reset)

  return {
    icons,
    options,
    fileName: readonly(fileName),
    status: readonly(status),
    error: readonly(error),
    load,
    reset,
  }
}
