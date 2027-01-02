import { onMounted, onUnmounted } from 'vue'

/** Stops the browser from leaving the page when a file misses the drop zone. */
export function useFileDropGuard(): void {
  function prevent(event: DragEvent): void {
    if (event.dataTransfer?.types.includes('Files')) event.preventDefault()
  }

  onMounted(() => {
    window.addEventListener('dragover', prevent)
    window.addEventListener('drop', prevent)
  })

  onUnmounted(() => {
    window.removeEventListener('dragover', prevent)
    window.removeEventListener('drop', prevent)
  })
}
