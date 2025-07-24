import { useState } from "react";
import { useLocation } from "wouter";
import { Lock } from "lucide-react";
import LoginModal from "./LoginModal";
import { ThemeToggle } from "./ThemeToggle";
import { useTheme } from "./ThemeProvider";

export default function HeaderNavigation() {
  const [location, setLocation] = useLocation();
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);
  const { theme } = useTheme();

  const navigationItems = [
    { key: "home", label: "Home", href: "/" },
    { key: "cooling", label: "Cooling Unit", href: "/cooling-unit" },
    { key: "config", label: "Config", href: "#" },
    { key: "upgrade", label: "Upgrade", href: "#" },
    { key: "login", label: "Sign In", href: "#login" },
    { key: "logout", label: "Log Out", href: "#" },
  ];

  const handleNavigation = (href: string) => {
    if (href === "#login") {
      setIsLoginModalOpen(true);
    } else if (href !== "#") {
      setLocation(href);
    }
  };

  return (
    <>
      <header className={`bg-navy-800 ${theme === 'dark' ? 'border-b border-navy-600' : ''}`}>
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div 
                className="text-xl font-bold text-white flex items-center"
                style={{
                  outline: 'none',
                  border: 'none',
                  boxShadow: 'none',
                  background: 'transparent',
                  padding: 0,
                  margin: 0
                }}
              >
                <svg width="28" height="28" viewBox="0 0 100 100" className="mr-2">
                  <path d="M20 30 Q20 20 30 20 L70 20 Q80 20 80 30 L80 50 Q80 60 70 60 L50 60 L50 40 Q50 30 60 30 L70 30 Q80 30 80 40 L80 50 Q80 60 70 60 L30 60 Q20 60 20 50 L20 30 Z M50 40 L30 40 Q20 40 20 50 L20 70 Q20 80 30 80 L70 80 Q80 80 80 70 L80 50" fill="white" fillRule="evenodd"/>
                </svg>
                <span className="text-white">∞ ENCONNEX</span>
                <span className="text-gray-400 mx-2">|</span>
                <span className="text-white">EDGERACK</span>
              </div>
            </div>
            <nav className="flex items-center space-x-6">
              <span className="text-sm text-gray-300">Hi admin!</span>
              {navigationItems.map((item) => (
                <button
                  key={item.key}
                  className={`text-sm transition-colors flex items-center space-x-1 border border-transparent outline-0 focus:outline-none focus:ring-0 bg-transparent ${
                    location === item.href
                      ? "text-success"
                      : "text-white hover:text-success"
                  }`}
                  onClick={() => handleNavigation(item.href)}
                >
                  {item.key === "login" && <Lock className="w-4 h-4" />}
                  <span>{item.label}</span>
                </button>
              ))}
              <ThemeToggle />
            </nav>
          </div>
        </div>
      </header>
      
      <LoginModal 
        isOpen={isLoginModalOpen} 
        onClose={() => setIsLoginModalOpen(false)} 
      />
    </>
  );
}