import { useLayoutEffect, useState, useSyncExternalStore } from 'react'

type Theme = 'light' | 'dark'
const storageKey = 'ascii-art:theme'
const query = '(prefers-color-scheme: dark)'

function readTheme(): Theme | null {
  try {
    const saved = localStorage.getItem(storageKey)
    return saved === 'dark' || saved === 'light' ? saved : null
  } catch {
    return null
  }
}

function subscribe(onChange: () => void) {
  const media = window.matchMedia(query)
  media.addEventListener('change', onChange)
  return () => media.removeEventListener('change', onChange)
}

function prefersDark() {
  return window.matchMedia(query).matches
}

export function useTheme() {
  const [preference, setPreference] = useState(readTheme)
  const dark = useSyncExternalStore(subscribe, prefersDark, () => false)
  const theme = preference ?? (dark ? 'dark' : 'light')

  useLayoutEffect(() => {
    document.documentElement.dataset.theme = theme
  }, [theme])

  function toggleTheme() {
    const next = theme === 'dark' ? 'light' : 'dark'
    setPreference(next)
    try {
      localStorage.setItem(storageKey, next)
    } catch {
      // Keep the choice for this visit when browser storage is blocked.
    }
  }

  return { theme, toggleTheme }
}
