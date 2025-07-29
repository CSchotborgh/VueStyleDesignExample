import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

/**
 * Utility function for intelligent CSS class merging and conflict resolution
 * 
 * Combines clsx (conditional classes) with tailwind-merge (conflict resolution)
 * to create a powerful class composition utility. Essential for component libraries
 * where multiple class sources need to be merged without Tailwind conflicts.
 * 
 * Key Features:
 * - Conditional class application via clsx (supports objects, arrays, strings)
 * - Tailwind class conflict resolution via tailwind-merge
 * - Type-safe with ClassValue union type support
 * - Handles undefined/null values gracefully
 * 
 * Conflict Resolution Examples:
 * - cn("bg-red-500", "bg-blue-500") → "bg-blue-500" (last wins)
 * - cn("px-4 py-2", "px-6") → "px-6 py-2" (conflicting padding-x resolved)
 * - cn("text-lg", "text-sm") → "text-sm" (conflicting font sizes resolved)
 * 
 * Usage Patterns:
 * - Component variants: cn(baseStyles, variantStyles, userStyles)
 * - Conditional styling: cn("base-class", { "active": isActive }, className)
 * - Array composition: cn(["class1", "class2"], conditionalClass)
 * 
 * Critical for maintaining consistent styling across the three-theme system
 * where theme-specific classes may conflict with base classes.
 * 
 * @param inputs - Variable arguments of class values (strings, objects, arrays, etc.)
 * @returns Merged and conflict-resolved CSS class string
 */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}
