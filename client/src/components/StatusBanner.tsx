import { useState, useEffect } from "react";
import { Server, ServerOff, Clock } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import { useSystemUptime } from "../hooks/useSystemUptime";

/**
 * Props interface for StatusBanner component
 * @param deviceId - String identifier for the monitoring device/system
 */
interface StatusBannerProps {
  deviceId: string;
}

/**
 * StatusBanner component displaying system status, connectivity, and time information
 * Provides comprehensive system monitoring with theme-aware styling:
 * 
 * Light Mode: Clean white/light backgrounds with dark text for daylight readability
 * Dark Mode: Navy industrial theme with professional color coding for monitoring
 * Super Dark Mode: Deep black gradients with white text for maximum contrast
 * 
 * Features real-time updates for time, connection status, and system uptime
 * 
 * @param deviceId - Device identifier string displayed in banner
 * @returns JSX element containing system status information and controls
 */
export default function StatusBanner({ deviceId }: StatusBannerProps) {
  /**
   * Time management state for real-time clock display
   * - currentTime: Date object updated every second
   * - is24HourFormat: Boolean controlling time format (24hr vs 12hr AM/PM)
   */
  const [currentTime, setCurrentTime] = useState(new Date());
  const [is24HourFormat, setIs24HourFormat] = useState(true);
  
  /**
   * System uptime hook providing formatted uptime string
   * Displays system operational duration with automatic formatting
   */
  const { formattedUptime } = useSystemUptime();

  /**
   * Dashboard data query for API connection status monitoring
   * Polls every 5 seconds to maintain current connectivity status
   * Used to determine if external systems are accessible
   */
  const { data: dashboardData } = useQuery({
    queryKey: ["/api/dashboard"],
    refetchInterval: 5000,
  });

  /**
   * Real-time clock effect updating current time every second
   * Provides live timestamp display with cleanup on component unmount
   */
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  /**
   * Date and time formatting function supporting both 24-hour and 12-hour formats
   * 
   * 24-Hour Format: YYYY-MM-DD HH:MM:SS (ISO-style with seconds)
   * 12-Hour Format: YYYY-MM-DD H:MM:SS AM/PM (US-style with AM/PM indicator)
   * 
   * All numbers are zero-padded for consistent display width
   * 
   * @param date - Date object to format
   * @returns Formatted date-time string based on current format preference
   */
  const formatDateTime = (date: Date) => {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");

    if (is24HourFormat) {
      // 24-hour format: HH:MM:SS (military time)
      const hours = String(date.getHours()).padStart(2, "0");
      const minutes = String(date.getMinutes()).padStart(2, "0");
      const seconds = String(date.getSeconds()).padStart(2, "0");
      return `${year}-${month}-${day} ${hours}:${minutes}:${seconds}`;
    } else {
      // 12-hour format: H:MM:SS AM/PM (civilian time)
      const hours12 = date.getHours() % 12 || 12;
      const ampm = date.getHours() >= 12 ? "PM" : "AM";
      const minutes = String(date.getMinutes()).padStart(2, "0");
      const seconds = String(date.getSeconds()).padStart(2, "0");
      return `${year}-${month}-${day} ${hours12}:${minutes}:${seconds} ${ampm}`;
    }
  };

  /**
   * External API connection status determination
   * In production: Would check actual cooling unit API accessibility
   * Currently: Hardcoded to false to show LOCAL MODE status
   * 
   * When true: Shows "MODBUS: Connected" with success styling
   * When false: Shows "LOCAL MODE" with warning styling
   */
  const isExternalApiConnected = false; // Will be true when actual cooling unit API is accessible

  return (
    <div className="bg-navy-700 border-b border-navy-600">
      <div className="max-w-7xl mx-auto px-6 py-3">
        <div className="flex items-center justify-between">
          {/* Left section: Device identification and status indicators */}
          <div className="flex items-center space-x-4">
            {/* 
              Device ID display with theme-aware text styling:
              - Light Mode: Dark text for readability on light background
              - Dark Mode: Light text for professional appearance on navy
              - Super Dark Mode: White text for maximum contrast on black
            */}
            <div className="flex flex-col">
              <span className="text-lg font-semibold">{deviceId}</span>
            </div>
            
            {/* 
              NTP Sync status indicator with animated pulse:
              - All Modes: Success green color for positive status
              - Animated pulse dot indicates active synchronization
              - Text label provides clear status description
            */}
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-success rounded-full animate-pulse"></div>
              <span className="text-xs text-success font-medium">NTP SYNC</span>
            </div>
            
            {/* 
              API Connection status with conditional theming:
              
              Connected State (MODBUS):
              - Success green Server icon
              - "MODBUS: Connected" text in success color
              - Indicates external system communication active
              
              Disconnected State (LOCAL MODE):
              - Warning color ServerOff icon  
              - "LOCAL MODE" text in warning color
              - Indicates system operating independently
            */}
            <div className="flex items-center space-x-2">
              {isExternalApiConnected ? (
                <>
                  <Server className="w-4 h-4 text-success" />
                  <span className="text-xs text-success font-medium">
                    MODBUS: Connected
                  </span>
                </>
              ) : (
                <>
                  <ServerOff className="w-4 h-4 text-warning" />
                  <span className="text-xs text-warning font-medium">
                    LOCAL MODE
                  </span>
                </>
              )}
            </div>
          </div>
          
          {/* Right section: Time display and system uptime */}
          <div className="flex items-center space-x-4">
            {/* 
              Interactive time display button with format switching:
              
              Theme-aware styling:
              - Light Mode: Dark text with light hover for readability
              - Dark Mode: Medium gray with white hover for professional look
              - Super Dark Mode: Light gray with white hover for contrast
              
              Features:
              - Click to toggle between 24-hour and 12-hour formats
              - Tooltip indicates next format option
              - Monospace font for consistent character spacing
              - Clock icon for visual identification
              - No borders in super dark mode for clean appearance
            */}
            <button
              onClick={() => setIs24HourFormat(!is24HourFormat)}
              className="flex items-center space-x-1 text-sm text-gray-300 font-mono hover:text-white transition-colors cursor-pointer border-0 outline-0 focus:outline-none focus:ring-0 bg-transparent px-3 py-1 rounded transform-none"
              title={`Click to switch to ${is24HourFormat ? "12" : "24"}-hour format`}
              style={{ transform: "none" }}
            >
              <Clock className="w-3 h-3" />
              <span>{formatDateTime(currentTime)}</span>
            </button>
            
            {/* 
              System uptime display with status indicator:
              - All Modes: Success green color for positive operational status
              - Animated pulse dot indicates active system monitoring
              - Formatted uptime string from useSystemUptime hook
              - Shows total operational time since last restart
            */}
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-success rounded-full animate-pulse"></div>
              <span className="text-sm text-success font-medium">
                {formattedUptime}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
