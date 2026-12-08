import { createContext, useCallback, useContext, useEffect, useState } from 'react'

const ThemeContext = createContext(null)

export function ThemeProvider({ children }) {
  const [isLight, setIsLight] = useState(true)

  useEffect(() => {
    document.body.classList.toggle('light-theme', isLight)
  }, [isLight])

  const toggleTheme = useCallback(() => setIsLight((value) => !value), [])

  return <ThemeContext.Provider value={{ isLight, toggleTheme }}>{children}</ThemeContext.Provider>
}

export function useTheme() {
  const context = useContext(ThemeContext)
  if (!context) throw new Error('useTheme debe usarse dentro de ThemeProvider')
  return context
}
