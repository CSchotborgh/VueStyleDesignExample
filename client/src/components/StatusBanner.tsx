import { useState, useEffect } from "react";
import { Server, ServerOff, Clock } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import { useSystemUptime } from "../hooks/useSystemUptime";

interface StatusBannerProps {
  deviceId: string;
}

export default function StatusBanner({ deviceId }: StatusBannerProps) {
  const [currentTime, setCurrentTime] = useState(new Date());
  const [is24HourFormat, setIs24HourFormat] = useState(true);
  const { formattedUptime } = useSystemUptime();

  // Check dashboard data to get API connection status
  const { data: dashboardData } = useQuery({
    queryKey: ["/api/dashboard"],
    refetchInterval: 5000,
  });

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const formatDateTime = (date: Date) => {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");

    if (is24HourFormat) {
      const hours = String(date.getHours()).padStart(2, "0");
      const minutes = String(date.getMinutes()).padStart(2, "0");
      const seconds = String(date.getSeconds()).padStart(2, "0");
      return `${year}-${month}-${day} ${hours}:${minutes}:${seconds}`;
    } else {
      const hours12 = date.getHours() % 12 || 12;
      const ampm = date.getHours() >= 12 ? "PM" : "AM";
      const minutes = String(date.getMinutes()).padStart(2, "0");
      const seconds = String(date.getSeconds()).padStart(2, "0");
      return `${year}-${month}-${day} ${hours12}:${minutes}:${seconds} ${ampm}`;
    }
  };

  // Determine if external API is connected (in real environment, this would be true when connected)
  const isExternalApiConnected = false; // Will be true when actual cooling unit API is accessible

  return (
    <div className="bg-navy-700 border-b border-navy-600">
      <div className="max-w-7xl mx-auto px-6 py-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <div className="flex flex-col">
              <span className="text-lg font-semibold">{deviceId}</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-success rounded-full animate-pulse"></div>
              <span className="text-xs text-success font-medium">NTP SYNC</span>
            </div>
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
          <div className="flex items-center space-x-4">
            <button
              onClick={() => setIs24HourFormat(!is24HourFormat)}
              className="flex items-center space-x-1 text-sm text-gray-300 font-mono hover:text-white transition-colors cursor-pointer border-0 outline-0 focus:outline-none focus:ring-0 bg-transparent px-3 py-1 rounded transform-none"
              title={`Click to switch to ${is24HourFormat ? "12" : "24"}-hour format`}
              style={{ transform: "none" }}
            >
              <Clock className="w-3 h-3" />
              <span>{formatDateTime(currentTime)}</span>
            </button>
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
