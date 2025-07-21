import { useState } from "react";

export default function HeaderNavigation() {
  const [activeRoute, setActiveRoute] = useState("home");

  const navigationItems = [
    { key: "home", label: "Home", href: "#" },
    { key: "cooling", label: "Cooling Unit", href: "#" },
    { key: "config", label: "Config", href: "#" },
    { key: "upgrade", label: "Upgrade", href: "#" },
    { key: "logout", label: "Log Out", href: "#" },
  ];

  return (
    <header className="bg-navy-800 border-b border-navy-600">
      <div className="max-w-7xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <div className="text-xl font-bold text-white">
              <span className="text-white">∞ ENCONNEX</span>
              <span className="text-gray-400 mx-2">|</span>
              <span className="text-white">EDGERACK</span>
            </div>
          </div>
          <nav className="flex items-center space-x-6">
            <span className="text-sm text-gray-300">Hi admin!</span>
            {navigationItems.map((item) => (
              <a
                key={item.key}
                href={item.href}
                className={`text-sm transition-colors ${
                  activeRoute === item.key
                    ? "text-success"
                    : "text-white hover:text-success"
                }`}
                onClick={() => setActiveRoute(item.key)}
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>
      </div>
    </header>
  );
}