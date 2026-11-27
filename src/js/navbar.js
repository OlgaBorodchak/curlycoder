export function initNavbar() {
  let resizeTimer
  window.addEventListener('resize', () => {
    document.body.classList.add('no-transition')
    clearTimeout(resizeTimer)
    resizeTimer = setTimeout(
      () => document.body.classList.remove('no-transition'),
      100,
    )
  })

  const toggle = document.querySelector('.nav-toggle')
  const navList = document.querySelector('.nav-list')
  if (!toggle || !navList) return

  const setOpen = (isOpen) => {
    navList.classList.toggle('is-open', isOpen)
    toggle.setAttribute('aria-expanded', isOpen)
  }

  toggle.addEventListener('click', () => {
    setOpen(!navList.classList.contains('is-open'))
  })

  // Close after choosing a section (the theme switch keeps the menu open)
  navList.querySelectorAll('.nav-link').forEach((link) => {
    link.addEventListener('click', () => setOpen(false))
  })

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && navList.classList.contains('is-open')) {
      setOpen(false)
      toggle.focus()
    }
  })
}
