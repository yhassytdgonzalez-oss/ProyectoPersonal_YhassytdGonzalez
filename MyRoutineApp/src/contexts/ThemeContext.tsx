import { createContext, useContext, useState } from "react";
import { darkColors, lightColors } from "../theme/colors";

export type ThemeColors = typeof lightColors;
type ThemeContextType = { isDark: boolean; colors: ThemeColors; toggleTheme: () => void; };
const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [isDark, setIsDark] = useState(false);
  const colors = isDark ? darkColors : lightColors;
  const toggleTheme = () => setIsDark((prev) => !prev);

  return (
    <ThemeContext.Provider value={{ isDark, colors, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) throw new Error("useTheme debe usarse dentro ThemeProvider");
  return context;
}