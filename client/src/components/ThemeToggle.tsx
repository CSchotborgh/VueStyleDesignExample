import { Sun, Moon, Zap } from "lucide-react";
import { useTheme } from "./ThemeProvider";
import { Button } from "@/components/ui/button";

/**
 * ThemeToggle component providing visual theme switching interface
 * Displays contextual icons and tooltips for the three-theme system:
 * - Light Mode: Sun icon (yellow) - indicates daylight-optimized interface
 * - Dark Mode: Moon icon (blue) - indicates standard monitoring interface  
 * - Super Dark Mode: Zap icon (purple) - indicates maximum contrast interface
 */
export function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();

  /**
   * Icon selector function returning theme-appropriate Lucide React icons
   * Each icon uses specific colors to indicate the current mode:
   * 
   * Light Mode: Sun icon with yellow colors
   * - Base: text-yellow-500 (warm yellow for daylight association)
   * - Hover: text-yellow-400 (brighter yellow for interaction feedback)
   * 
   * Dark Mode: Moon icon with blue colors  
   * - Base: text-blue-400 (cool blue for night/professional association)
   * - Hover: text-blue-300 (lighter blue for interaction feedback)
   * 
   * Super Dark Mode: Zap icon with purple colors
   * - Base: text-purple-400 (distinctive purple for high-contrast mode)
   * - Hover: text-purple-300 (lighter purple for interaction feedback)
   * 
   * @returns JSX icon element with theme-specific styling
   */
  const getIcon = () => {
    switch (theme) {
      case "light":
        // Sun icon for Light Mode - warm yellow colors suggesting daylight
        return <Sun className="h-4 w-4 text-yellow-500 hover:text-yellow-400 transition-colors stroke-1" />;
      case "dark":
        // Moon icon for Dark Mode - cool blue colors suggesting professional night interface
        return <Moon className="h-4 w-4 text-blue-400 hover:text-blue-300 transition-colors stroke-1" />;
      case "super-dark":
        // Zap icon for Super Dark Mode - distinctive purple suggesting high energy/contrast
        return <Zap className="h-4 w-4 text-purple-400 hover:text-purple-300 transition-colors stroke-1" />;
      default:
        // Fallback to Dark Mode icon if theme state is invalid
        return <Moon className="h-4 w-4 text-blue-400 hover:text-blue-300 transition-colors stroke-1" />;
    }
  };

  /**
   * Tooltip text generator indicating the NEXT theme in the cycle
   * Provides clear user guidance about what will happen on click:
   * 
   * Current Light Mode → Next: Dark Mode
   * Current Dark Mode → Next: Super Dark Mode  
   * Current Super Dark Mode → Next: Light Mode
   * 
   * @returns String describing the next theme transition
   */
  const getTitle = () => {
    switch (theme) {
      case "light":
        return "Switch to Dark Mode";        // Light → Dark transition
      case "dark":
        return "Switch to Super Dark Mode";  // Dark → Super Dark transition
      case "super-dark":
        return "Switch to Light Mode";       // Super Dark → Light transition
      default:
        return "Switch Theme";               // Fallback for invalid state
    }
  };

  return (
    <Button
      variant="ghost"
      size="sm"
      onClick={toggleTheme}
      className="w-8 h-8 rounded-full bg-gray-600/40 hover:bg-gray-500/60 transition-all"
      title={getTitle()}
    >
      {getIcon()}
    </Button>
  );
}