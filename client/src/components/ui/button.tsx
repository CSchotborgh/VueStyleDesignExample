import * as React from "react"
import { Slot } from "@radix-ui/react-slot"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

/**
 * Button component style variants using Class Variance Authority (CVA)
 * 
 * Comprehensive button styling system supporting multiple variants and sizes
 * for the industrial control dashboard interface. All buttons include:
 * 
 * Base Styles Applied to All Buttons:
 * - inline-flex: Flexbox display with inline behavior for proper alignment
 * - items-center justify-center: Perfect centering of content horizontally and vertically
 * - gap-2: 8px space between child elements (icons + text)
 * - whitespace-nowrap: Prevents text wrapping within buttons
 * - rounded-md: Medium border radius (6px) for modern appearance
 * - text-sm font-medium: 14px text size with medium font weight
 * - ring-offset-background: Focus ring offset using CSS custom property
 * - transition-colors: Smooth color transitions on hover/focus (0.15s default)
 * - focus-visible:outline-none: Removes default browser focus outline
 * - focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2: 
 *   Custom focus ring with 2px width and offset for accessibility
 * - disabled:pointer-events-none disabled:opacity-50: Proper disabled state styling
 * - [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0: 
 *   SVG icon styling - 16px size, no pointer events, no shrinking
 */
const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        /**
         * Default Variant: Primary action buttons
         * Uses primary theme colors with 90% opacity hover effect
         * Ideal for: Main action buttons, submit buttons, primary CTAs
         */
        default: "bg-primary text-primary-foreground hover:bg-primary/90",
        
        /**
         * Destructive Variant: Dangerous or delete actions  
         * Red color scheme with hover opacity for warning actions
         * Ideal for: Delete buttons, destructive actions, critical warnings
         */
        destructive:
          "bg-destructive text-destructive-foreground hover:bg-destructive/90",
        
        /**
         * Outline Variant: Secondary actions with border
         * Background matches page background with accent hover
         * Ideal for: Secondary actions, cancel buttons, alternative options
         */
        outline:
          "border border-input bg-background hover:bg-accent hover:text-accent-foreground",
        
        /**
         * Secondary Variant: Less prominent actions
         * Muted colors with 80% opacity hover for subtle emphasis
         * Ideal for: Supporting actions, tertiary buttons, utility functions
         */
        secondary:
          "bg-secondary text-secondary-foreground hover:bg-secondary/80",
        
        /**
         * Ghost Variant: Minimal styling with hover effects
         * Transparent background with accent hover for subtle interactions
         * Ideal for: Icon buttons, menu items, non-intrusive actions
         */
        ghost: "hover:bg-accent hover:text-accent-foreground",
        
        /**
         * Link Variant: Text-like appearance with underline
         * Primary color text with underline hover effect
         * Ideal for: Navigation links, in-line actions, text-based CTAs
         */
        link: "text-primary underline-offset-4 hover:underline",
      },
      size: {
        /**
         * Default Size: Standard button dimensions
         * 40px height with balanced horizontal padding
         * Ideal for: Most interface buttons, form submissions, primary actions
         */
        default: "h-10 px-4 py-2",
        
        /**
         * Small Size: Compact button for dense interfaces
         * 36px height with reduced padding for space-constrained areas
         * Ideal for: Toolbar buttons, inline actions, secondary controls
         */
        sm: "h-9 rounded-md px-3",
        
        /**
         * Large Size: Prominent button for important actions
         * 44px height with expanded padding for emphasis
         * Ideal for: Hero CTAs, primary form submissions, main navigation
         */
        lg: "h-11 rounded-md px-8",
        
        /**
         * Icon Size: Square button optimized for icons only
         * 40px x 40px square dimensions with no horizontal padding
         * Ideal for: Icon-only buttons, toolbar controls, compact actions
         */
        icon: "h-10 w-10",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

/**
 * ButtonProps interface extending HTML button attributes with variant system
 * 
 * Combines native button functionality with CVA variant styling system:
 * - React.ButtonHTMLAttributes: All standard HTML button props (onClick, disabled, etc.)
 * - VariantProps: Type-safe variant and size options from CVA configuration
 * - asChild: Optional Radix UI Slot API for polymorphic rendering
 */
export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean
}

/**
 * Button component with comprehensive styling and accessibility features
 * 
 * Built with React.forwardRef for proper ref forwarding to DOM elements.
 * Supports polymorphic rendering through Radix UI Slot when asChild=true.
 * 
 * Key Features:
 * - Theme-aware styling using CSS custom properties
 * - Full keyboard navigation and screen reader support
 * - Automatic focus management with visible focus indicators
 * - Consistent sizing and spacing across all variants
 * - Icon support with proper sizing and positioning
 * - Disabled state handling with visual feedback
 * 
 * Styling Integration:
 * - Uses cn() utility for conditional class merging
 * - Supports custom className props for additional styling
 * - Inherits theme colors from CSS custom properties
 * - Responsive to light/dark/super-dark theme variations
 * 
 * @param className - Additional CSS classes to merge with variant styles
 * @param variant - Visual style variant (default, destructive, outline, secondary, ghost, link)
 * @param size - Button size preset (default, sm, lg, icon)
 * @param asChild - When true, renders as Radix Slot for polymorphic behavior
 * @param props - All other HTML button attributes passed through
 * @param ref - Forwarded ref to the button DOM element
 * @returns Styled button element with comprehensive functionality
 */
const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button"
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    )
  }
)
Button.displayName = "Button"

export { Button, buttonVariants }
