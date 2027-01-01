import { onMounted, onUnmounted } from 'vue'

/** Calls back with any image pasted anywhere on the page. */
export function usePasteImage(onImage: (file: File) => void): void {
  function handlePaste(event: ClipboardEvent): void {
    const file = [...(event.clipboardData?.files ?? [])].find(({ type }) =>
      type.startsWith('image/'),
    )

    if (file) {
      event.preventDefault()
      onImage(file)
    }
  }

  onMounted(() => window.addEventListener('paste', handlePaste))
  onUnmounted(() => window.removeEventListener('paste', handlePaste))
}
