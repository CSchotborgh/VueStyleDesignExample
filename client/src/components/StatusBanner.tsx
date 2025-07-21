import { useState, useEffect } from "react";
import { Server, ServerOff } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import { useSystemUptime } from "../hooks/useSystemUptime";

interface StatusBannerProps {
  deviceId: string;
}

export default function StatusBanner({ deviceId }: StatusBannerProps) {
  const [currentTime, setCurrentTime] = useState(new Date());
  const { formattedUptime } = useSystemUptime();

  // Check dashboard data to get API connection status
  const { data: dashboardData } = useQuery({
    queryKey: ["/api/dashboard"],
    refetchInterval: 5000
  });

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString('en-US', {
      hour: 'numeric',
      minute: '2-digit',
      hour12: true
    });
  };

  // Determine if external API is connected (in real environment, this would be true when connected)
  const isExternalApiConnected = false; // Will be true when actual cooling unit API is accessible

  return (
    <div className="bg-navy-700 border-b border-navy-600">
      <div className="max-w-7xl mx-auto px-6 py-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <span className="text-lg font-semibold">{deviceId}</span>
            <div className="flex items-center space-x-2">
              {isExternalApiConnected ? (
                <>
                  <Server className="w-4 h-4 text-success" />
                  <span className="text-xs text-success font-medium">COOLING UNIT CONNECTED</span>
                </>
              ) : (
                <>
                  <ServerOff className="w-4 h-4 text-warning" />
                  <span className="text-xs text-warning font-medium">LOCAL MODE</span>
                </>
              )}
            </div>
          </div>
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-success rounded-full animate-pulse"></div>
              <span className="text-sm text-success font-medium">{formattedUptime}</span>
            </div>
            <span className="text-sm text-gray-300">{formatTime(currentTime)}</span>
          </div>
        </div>
      </div>
    </div>
  );
}