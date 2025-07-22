import { Sun, Moon, Circle } from "lucide-react";
import { useTheme } from "./ThemeProvider";
import { Button } from "@/components/ui/button";

export function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();

  const getIcon = () => {
    switch (theme) {
      case "light":
        return <Sun className="h-4 w-4 text-yellow-500 hover:text-yellow-400 transition-colors stroke-1" />;
      case "dark":
        return <Moon className="h-4 w-4 text-blue-400 hover:text-blue-300 transition-colors stroke-1" />;
      case "super-dark":
        return <Circle className="h-4 w-4 text-purple-400 hover:text-purple-300 transition-colors stroke-1" />;
      default:
        return <Moon className="h-4 w-4 text-blue-400 hover:text-blue-300 transition-colors stroke-1" />;
    }
  };

  const getTitle = () => {
    switch (theme) {
      case "light":
        return "Switch to Dark Mode";
      case "dark":
        return "Switch to Super Dark Mode";
      case "super-dark":
        return "Switch to Light Mode";
      default:
        return "Switch Theme";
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