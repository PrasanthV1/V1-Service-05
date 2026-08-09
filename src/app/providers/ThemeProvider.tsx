import { useEffect, type PropsWithChildren } from 'react'
import { useUIStore } from '@store'

export function ThemeProvider({ children }: PropsWithChildren) {
  const theme = useUIStore((state) => state.theme)

  useEffect(() => {
    const root = document.documentElement
    const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches
    const resolvedIsDark = theme === 'dark' || (theme === 'system' && systemPrefersDark)

    root.classList.toggle('dark', resolvedIsDark)

    if (theme !== 'system') return

    const media = window.matchMedia('(prefers-color-scheme: dark)')
    const handleChange = (event: MediaQueryListEvent) => {
      root.classList.toggle('dark', event.matches)
    }
    media.addEventListener('change', handleChange)
    return () => media.removeEventListener('change', handleChange)
  }, [theme])

  return children
}
