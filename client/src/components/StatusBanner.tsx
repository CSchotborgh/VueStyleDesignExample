import { useState, useEffect } from "react";

interface StatusBannerProps {
  deviceId: string;
}

export default function StatusBanner({ deviceId }: StatusBannerProps) {
  const [currentTime, setCurrentTime] = useState(new Date());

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

  const formatUptime = (date: Date) => {
    const now = new Date();
    const diff = Math.floor((now.getTime() - date.getTime()) / 1000 / 60); // minutes
    if (diff < 60) {
      return `LIVE ${diff}:${(diff % 60).toString().padStart(2, '0')}M`;
    }
    const hours = Math.floor(diff / 60);
    const minutes = diff % 60;
    return `LIVE ${hours}:${minutes.toString().padStart(2, '0')}H`;
  };

  // Simulate system start time (you can make this dynamic based on actual system uptime)
  const systemStartTime = new Date(Date.now() - (9 * 60 + 47) * 60 * 1000); // Started 9:47 ago

  return (
    <div className="bg-navy-700 border-b border-navy-600">
      <div className="max-w-7xl mx-auto px-6 py-3">
        <div className="flex items-center justify-center space-x-4">
          <span className="text-lg font-semibold">{deviceId}</span>
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-success rounded-full animate-pulse"></div>
              <span className="text-sm text-success font-medium">{formatUptime(systemStartTime)}</span>
            </div>
            <span className="text-sm text-gray-300">{formatTime(currentTime)}</span>
          </div>
        </div>
      </div>
    </div>
  );
}