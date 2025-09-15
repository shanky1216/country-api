import { createContext, useEffect, useState } from "react";

export const ThemeContext = createContext({
  dark: false,
  handleDarkMode: () => {},
});

export default function ThemeContextProvider({ children }) {
  const [isDark, setIsDark] = useState(() =>
    JSON.parse(localStorage.getItem("isDark"))
  );

  useEffect(() => {
    localStorage.setItem("isDark", isDark);
  }, [isDark]);

  function handleDarkMode() {
    setIsDark((prevState) => !prevState);
  }
  const themeCtx = {
    dark: isDark,
    handleDarkMode: handleDarkMode,
  };
  return (
    <ThemeContext.Provider value={themeCtx}>{children}</ThemeContext.Provider>
  );
}
