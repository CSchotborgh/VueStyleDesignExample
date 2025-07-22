import { Sun, Moon } from "lucide-react";
import { useTheme } from "./ThemeProvider";
import { Button } from "@/components/ui/button";

export function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();

  return (
    <Button
      variant="ghost"
      size="sm"
      onClick={toggleTheme}
      className="w-10 h-10 rounded-full bg-gray-600/40 hover:bg-gray-500/60 dark:bg-gray-600/40 dark:hover:bg-gray-500/60 transition-all"
      title={theme === "dark" ? "Switch to Light Mode" : "Switch to Dark Mode"}
    >
      {theme === "dark" ? (
        <Sun className="h-5 w-5 text-yellow-300 hover:text-yellow-200 transition-colors" />
      ) : (
        <Moon className="h-5 w-5 text-slate-600 hover:text-slate-700 transition-colors" />
      )}
    </Button>
  );
}