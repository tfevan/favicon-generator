import { onScopeDispose, readonly, ref, shallowRef } from 'vue'
import type { GeneratedIcon, GeneratorStatus } from '@/types/favicon'
import { generateIcons } from '@/utils/generator'
import { validateImageFile } from '@/utils/validation'

export function useFaviconGenerator() {
  const icons = shallowRef<GeneratedIcon[]>([])
  const status = ref<GeneratorStatus>('idle')
  const error = ref<string | null>(null)
  let currentRun = 0

  function releaseIcons(): void {
    icons.value.forEach(({ url }) => URL.revokeObjectURL(url))
    icons.value = []
  }

  function reset(): void {
    currentRun += 1
    releaseIcons()
    error.value = null
    status.value = 'idle'
  }

  async function generate(file: File): Promise<void> {
    reset()
    const run = currentRun
    const validationError = validateImageFile(file)

    if (validationError) {
      error.value = validationError
      status.value = 'error'
      return
    }

    status.value = 'processing'

    try {
      const files = await generateIcons(file)

      // A newer upload has replaced this one.
      if (run !== currentRun) return

      icons.value = files.map((icon) => ({ ...icon, url: URL.createObjectURL(icon.blob) }))
      status.value = 'ready'
    } catch (cause) {
      if (run !== currentRun) return

      error.value = cause instanceof Error ? cause.message : 'Something went wrong.'
      status.value = 'error'
    }
  }

  onScopeDispose(reset)

  return {
    icons,
    status: readonly(status),
    error: readonly(error),
    generate,
    reset,
  }
}
