const STORAGE_KEY = 'analytics-consent'

export function initConsent() {
  const banner = document.getElementById('cookie-banner')
  if (!banner) return

  let saved = null
  try {
    saved = localStorage.getItem(STORAGE_KEY)
  } catch {}

  if (saved === 'granted' || saved === 'denied') return

  banner.hidden = false

  banner.addEventListener('click', (event) => {
    const button = event.target.closest('[data-consent]')
    if (!button) return

    const choice = button.dataset.consent

    if (typeof window.gtag === 'function') {
      window.gtag('consent', 'update', { analytics_storage: choice })
    }

    try {
      localStorage.setItem(STORAGE_KEY, choice)
    } catch {}

    banner.hidden = true
  })
}
