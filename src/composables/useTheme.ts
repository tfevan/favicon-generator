import { ref, watchEffect } from 'vue'

const STORAGE_KEY = 'theme'

export function useTheme() {
  // index.html applies the saved theme before the first paint.
  const isDark = ref(document.documentElement.classList.contains('dark'))

  watchEffect(() => {
    document.documentElement.classList.toggle('dark', isDark.value)
  })

  function toggle(): void {
    isDark.value = !isDark.value

    try {
      localStorage.setItem(STORAGE_KEY, isDark.value ? 'dark' : 'light')
    } catch {
      // Storage can be blocked; the toggle still works for this visit.
    }
  }

  return { isDark, toggle }
}
