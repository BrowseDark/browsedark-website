// Site color theme: follows the system setting until the visitor picks Light or Dark.
// Loaded in <head> without defer so the page never flashes the wrong theme.
;(() => {
  const key = 'browsedark-site-theme'
  const root = document.documentElement
  const media = matchMedia('(prefers-color-scheme: dark)')
  let choice = 'system'
  try {
    const saved = localStorage.getItem(key)
    if (saved === 'light' || saved === 'dark') choice = saved
  } catch {}

  function apply() {
    const theme = choice === 'system' ? (media.matches ? 'dark' : 'light') : choice
    root.dataset.theme = theme
    root.dataset.themeChoice = choice
    for (const meta of document.querySelectorAll('meta[name="theme-color"]')) {
      meta.content = theme === 'dark' ? '#080d13' : '#f4f7f9'
    }
    for (const button of document.querySelectorAll('[data-theme-set]')) {
      button.setAttribute('aria-pressed', String(button.dataset.themeSet === choice))
    }
  }

  apply()
  media.addEventListener('change', () => { if (choice === 'system') apply() })
  document.addEventListener('DOMContentLoaded', () => {
    apply()
    for (const button of document.querySelectorAll('[data-theme-set]')) {
      button.addEventListener('click', () => {
        choice = button.dataset.themeSet
        try {
          if (choice === 'system') localStorage.removeItem(key)
          else localStorage.setItem(key, choice)
        } catch {}
        apply()
      })
    }
  })
})()
