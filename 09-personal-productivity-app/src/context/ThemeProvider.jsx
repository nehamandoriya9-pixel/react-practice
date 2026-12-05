import React, { createContext, useState } from 'react'

const ThemeContext = createContext();

export default function ThemeProvider({children}) {
    const [darkMode, setDarkMode] = useState("light")

    const toggleTheme = () => {
       setDarkMode((prev) => !prev)
    }

  return (
    <ThemeContext.Provider value={{darkMode, toggleTheme}}>
        {children}
    </ThemeContext.Provider>
  )
}

export {ThemeContext}
