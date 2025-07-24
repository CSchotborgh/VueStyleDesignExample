import { useState } from "react";
import { Switch } from "@/components/ui/switch";
import { Lock, Unlock } from "lucide-react";
import LoginModal from "./LoginModal";

/**
 * Props interface for LoginControl component
 * @param className - Optional CSS class string for styling customization
 */
interface LoginControlProps {
  className?: string;
}

/**
 * LoginControl component managing authentication state for system controls
 * Provides visual login interface with theme-aware styling across all three modes:
 * 
 * Light Mode: Dark text on light backgrounds with standard color indicators
 * Dark Mode: Light text on navy backgrounds with professional color scheme
 * Super Dark Mode: White text on black gradients with high contrast indicators
 * 
 * @param className - Optional CSS classes for container styling
 * @returns JSX element containing login switch, status indicators, and modal
 */
export default function LoginControl({ className = "" }: LoginControlProps) {
  /**
   * Authentication state management
   * - isLoggedIn: Boolean indicating current login status
   * - showLoginModal: Boolean controlling modal visibility
   */
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [showLoginModal, setShowLoginModal] = useState(false);

  /**
   * Switch toggle handler managing login state transitions
   * Implements secure login flow:
   * 
   * Enabling Controls (checked=true):
   * - If not logged in: Opens login modal for authentication
   * - If already logged in: No action (maintains current state)
   * 
   * Disabling Controls (checked=false):
   * - If logged in: Immediately logs out and disables controls
   * - If not logged in: No action (already disabled)
   * 
   * @param checked - Boolean indicating desired switch state
   */
  const handleToggleLogin = (checked: boolean) => {
    if (checked && !isLoggedIn) {
      // Show login modal when trying to enable controls
      setShowLoginModal(true);
    } else if (!checked && isLoggedIn) {
      // Log out when toggling off
      setIsLoggedIn(false);
    }
  };

  /**
   * Login success handler called after successful authentication
   * Updates both login state and modal visibility atomically
   * Enables control access across all system components
   */
  const handleLoginSuccess = () => {
    setIsLoggedIn(true);
    setShowLoginModal(false);
  };

  /**
   * Modal close handler for user-initiated dismissal
   * Maintains current login state while hiding authentication interface
   * Allows users to cancel login attempt without affecting current session
   */
  const handleLoginClose = () => {
    setShowLoginModal(false);
  };

  return (
    <>
      <div className={`${className}`}>
        {/* 
          Login instruction label with theme-aware styling:
          - Light Mode: Dark gray text for readability on light backgrounds
          - Dark Mode: Light gray text for professional appearance on navy
          - Super Dark Mode: White text for maximum contrast on black gradients
        */}
        <label className="block text-xs font-medium text-gray-400 mb-2 uppercase">
          LOG IN TO MODIFY CONTROLS:
        </label>
        
        <div className="flex items-center space-x-2">
          {/* 
            Authentication switch component with success color theming:
            - All Modes: Green (success) color when checked/logged in
            - Theme-aware background colors applied via CSS variables
            - Smooth transition animations for state changes
          */}
          <Switch
            checked={isLoggedIn}
            onCheckedChange={handleToggleLogin}
            className="data-[state=checked]:bg-success"
          />
          
          <div className="flex items-center space-x-1">
            {/* 
              Status icon indicator with conditional theming:
              
              Logged In State (Unlock icon):
              - All Modes: Success green color (hsl(142, 76%, 36%))
              - Indicates active authentication and enabled controls
              
              Logged Out State (Lock icon):  
              - Light Mode: Dark gray for visibility on light background
              - Dark Mode: Medium gray for professional appearance
              - Super Dark Mode: Light gray for contrast on black background
            */}
            {isLoggedIn ? (
              <Unlock className="w-4 h-4 text-success" />
            ) : (
              <Lock className="w-4 h-4 text-gray-400" />
            )}
            
            {/* 
              Status text with conditional styling matching icon theming:
              
              "ENABLED" state (logged in):
              - All Modes: Success green for positive status indication
              
              "DISABLED" state (logged out):
              - Light Mode: Dark gray (readable on light background)
              - Dark Mode: Medium gray (professional on navy)  
              - Super Dark Mode: Light gray (high contrast on black)
            */}
            <span
              className={`text-sm font-medium ${
                isLoggedIn ? "text-success" : "text-gray-400"
              }`}
            >
              {isLoggedIn ? "ENABLED" : "DISABLED"}
            </span>
          </div>
        </div>
      </div>

      {/* 
        Login modal component with theme-aware rendering:
        - Light Mode: Dark modal on light overlay for professional appearance
        - Dark Mode: Navy modal maintaining industrial theme consistency
        - Super Dark Mode: Black gradient modal with white borders for maximum contrast
        
        Modal visibility controlled by showLoginModal state
        Success and close handlers manage authentication flow
      */}
      <LoginModal
        isOpen={showLoginModal}
        onClose={handleLoginClose}
        onLoginSuccess={handleLoginSuccess}
      />
    </>
  );
}
