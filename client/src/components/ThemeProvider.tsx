import { createContext, useContext, useEffect, useState } from "react";

/**
 * Theme type definition supporting three distinct visual modes:
 * - light: High contrast white backgrounds with dark text for daylight viewing
 * - dark: Navy industrial color scheme for professional monitoring interfaces
 * - super-dark: Deep black interface with white elements for maximum contrast
 */
type Theme = "dark" | "light" | "super-dark";

/**
 * Context type for theme provider containing:
 * - theme: Current active theme state
 * - setTheme: Direct theme setter function
 * - toggleTheme: Cyclic theme switching function (light → dark → super-dark → light)
 */
type ThemeProviderContextType = {
  theme: Theme;
  setTheme: (theme: Theme) => void;
  toggleTheme: () => void;
};

/**
 * React context for theme management across the application
 * Provides theme state and switching functionality to all child components
 */
const ThemeProviderContext = createContext<ThemeProviderContextType | undefined>(undefined);

/**
 * ThemeProvider component that manages theme state and applies CSS classes
 * @param children - React child components that will receive theme context
 * @returns JSX provider component wrapping children with theme context
 */
export function ThemeProvider({ children }: { children: React.ReactNode }) {
  /**
   * Theme state initialization with localStorage persistence
   * Default fallback to "dark" theme if no stored preference exists
   */
  const [theme, setTheme] = useState<Theme>(() => {
    const stored = localStorage.getItem("theme");
    return (stored as Theme) || "dark";
  });

  /**
   * Effect hook for applying theme changes to DOM and localStorage
   * - Removes all existing theme classes from document root
   * - Applies new theme class to trigger CSS theme switching
   * - Persists theme choice to localStorage for next session
   */
  useEffect(() => {
    const root = window.document.documentElement;
    // Clear all theme classes to prevent conflicts
    root.classList.remove("light", "dark", "super-dark");
    // Apply current theme class to enable theme-specific CSS rules
    root.classList.add(theme);
    // Persist theme selection across browser sessions
    localStorage.setItem("theme", theme);
  }, [theme]);

  /**
   * Cyclic theme toggle function implementing the sequence:
   * Light Mode → Dark Mode → Super Dark Mode → Light Mode (repeat)
   * 
   * Theme progression logic:
   * - Light Mode: High contrast white interface for daylight use
   * - Dark Mode: Navy industrial theme for professional monitoring
   * - Super Dark Mode: Maximum contrast black interface for low-light environments
   */
  const toggleTheme = () => {
    setTheme(prevTheme => {
      if (prevTheme === "light") return "dark";     // Light → Dark transition
      if (prevTheme === "dark") return "super-dark"; // Dark → Super Dark transition
      return "light";                               // Super Dark → Light transition
    });
  };

  /**
   * Context value object providing theme state and control functions
   * Available to all components within the ThemeProvider tree
   */
  const value = {
    theme,      // Current active theme
    setTheme,   // Direct theme setter
    toggleTheme, // Cyclic theme switcher
  };

  return (
    <ThemeProviderContext.Provider value={value}>
      {children}
    </ThemeProviderContext.Provider>
  );
}

/**
 * Custom hook for accessing theme context
 * Provides type-safe access to theme state and controls
 * @returns Theme context value with current theme and control functions
 * @throws Error if used outside of ThemeProvider component tree
 */
export const useTheme = () => {
  const context = useContext(ThemeProviderContext);

  if (context === undefined)
    throw new Error("useTheme must be used within a ThemeProvider");

  return context;
};