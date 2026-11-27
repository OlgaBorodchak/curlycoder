export function switchTheme() {
  const themeToggle = document.querySelector('#theme-toggle')
  if (!themeToggle) return

  const root = document.documentElement

  themeToggle.checked = root.dataset.theme === 'light'

  themeToggle.addEventListener('change', () => {
    const theme = themeToggle.checked ? 'light' : 'dark'
    root.dataset.theme = theme

    try {
      localStorage.setItem('theme', theme)
    } catch {
      // Storage unavailable: the theme still applies for this visit
    }
  })
}
