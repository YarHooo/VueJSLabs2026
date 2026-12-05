
import { ref, watch } from 'vue'

const savedTheme = localStorage.getItem('theme') || 'dark'

export const currentTheme = ref(savedTheme)

watch(
  currentTheme,
  (theme) => {
    document.documentElement.setAttribute('data-theme', theme)
    localStorage.setItem('theme', theme)
  },
  { immediate: true }
)

export function toggleTheme() {
  currentTheme.value =
    currentTheme.value === 'dark' ? 'light' : 'dark'
}
