import { createContext, useContext, useEffect, useMemo, useState } from 'react'

const ThemeContext = createContext()

export const ThemeProvider = ({ children }) => {
  const [theme, setTheme] = useState(() => localStorage.getItem('devlaunch-theme') || 'dark')

  useEffect(() => {
    localStorage.setItem('devlaunch-theme', theme)
    document.documentElement.classList.toggle('dark', theme === 'dark')
  }, [theme])

  const resetTheme = () => {
    setTheme('dark')
  }

  const value = useMemo(() => ({ theme, setTheme, resetTheme }), [theme])

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
}

export const useTheme = () => useContext(ThemeContext)
