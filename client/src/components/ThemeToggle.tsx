import { Sun, Moon, Circle } from "lucide-react";
import { useTheme } from "./ThemeProvider";
import { Button } from "@/components/ui/button";

export function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();

  const getIcon = () => {
    switch (theme) {
      case "light":
        return <Sun className="h-5 w-5 text-yellow-500 hover:text-yellow-400 transition-colors" />;
      case "dark":
        return <Moon className="h-5 w-5 text-blue-400 hover:text-blue-300 transition-colors" />;
      case "super-dark":
        return <Circle className="h-5 w-5 text-gray-900 hover:text-gray-800 transition-colors fill-current" />;
      default:
        return <Moon className="h-5 w-5 text-blue-400 hover:text-blue-300 transition-colors" />;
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
      className="w-10 h-10 rounded-full bg-gray-600/40 hover:bg-gray-500/60 transition-all"
      title={getTitle()}
    >
      {getIcon()}
    </Button>
  );
}