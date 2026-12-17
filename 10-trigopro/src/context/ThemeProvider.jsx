import { createContext, useState } from "react";

const ThemeContext = createContext();

export default function ThemeProvider({ children }) {
    const [darkMode, setDarkMode] = useState("light");

    const toggleButton = () => {
        setDarkMode((prev) => !prev);
    }
  return <ThemeContext.Provider value={{darkMode, toggleButton}}>{children}</ThemeContext.Provider>;
}

export {ThemeContext}