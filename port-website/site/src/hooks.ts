import { useEffect, useState } from 'react'

/** Whether the page has scrolled past the top. The menu bar sticks and the popover closes then. */
export function useScrolled(threshold = 12) {
  const [scrolled, setScrolled] = useState(false)
  useEffect(() => {
    const update = () => setScrolled(window.scrollY > threshold)
    update()
    window.addEventListener('scroll', update, { passive: true })
    return () => window.removeEventListener('scroll', update)
  }, [threshold])
  return scrolled
}

export type Theme = 'light' | 'system' | 'dark'

const key = 'port-theme'
const isTheme = (value: unknown): value is Theme => value === 'light' || value === 'system' || value === 'dark'

/** The visitor's theme. It lives on <html data-theme>, set before first paint by index.html, so the
 * server-rendered page and the first client render agree: both start on "system" and the saved
 * choice is read after hydration. */
export function useTheme() {
  const [theme, setThemeState] = useState<Theme>('system')

  useEffect(() => {
    const saved = document.documentElement.dataset.theme
    if (isTheme(saved)) setThemeState(saved)
  }, [])

  const setTheme = (next: Theme) => {
    setThemeState(next)
    document.documentElement.dataset.theme = next
    try {
      localStorage.setItem(key, next)
    } catch {
      // Private windows can refuse storage; the choice still holds for this visit.
    }
  }

  return [theme, setTheme] as const
}
