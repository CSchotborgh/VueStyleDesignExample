import { useState } from "react";
import { Switch } from "@/components/ui/switch";
import { Lock, Unlock } from "lucide-react";
import LoginModal from "./LoginModal";

interface LoginControlProps {
  className?: string;
}

export default function LoginControl({ className = "" }: LoginControlProps) {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [showLoginModal, setShowLoginModal] = useState(false);

  const handleToggleLogin = (checked: boolean) => {
    if (checked && !isLoggedIn) {
      // Show login modal when trying to enable controls
      setShowLoginModal(true);
    } else if (!checked && isLoggedIn) {
      // Log out when toggling off
      setIsLoggedIn(false);
    }
  };

  const handleLoginSuccess = () => {
    setIsLoggedIn(true);
    setShowLoginModal(false);
  };

  const handleLoginClose = () => {
    setShowLoginModal(false);
  };

  return (
    <>
      <div className={`${className}`}>
        <label className="block text-xs font-medium text-gray-400 mb-2 uppercase">
          LOG IN TO MODIFY CONTROLS:
        </label>
        <div className="flex items-center space-x-2">
          <Switch
            checked={isLoggedIn}
            onCheckedChange={handleToggleLogin}
            className="data-[state=checked]:bg-success"
          />
          <div className="flex items-center space-x-1">
            {isLoggedIn ? (
              <Unlock className="w-4 h-4 text-success" />
            ) : (
              <Lock className="w-4 h-4 text-gray-400" />
            )}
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

      <LoginModal
        isOpen={showLoginModal}
        onClose={handleLoginClose}
        onLoginSuccess={handleLoginSuccess}
      />
    </>
  );
}
