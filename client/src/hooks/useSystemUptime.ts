import { useState, useEffect } from "react";

// Create a singleton to share system start time across components
const SYSTEM_START_TIME = new Date();

export function useSystemUptime() {
  const [uptime, setUptime] = useState("");
  const [formattedUptime, setFormattedUptime] = useState("");

  useEffect(() => {
    const updateUptime = () => {
      const now = new Date();
      const diff = now.getTime() - SYSTEM_START_TIME.getTime();
      
      const hours = Math.floor(diff / (1000 * 60 * 60));
      const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((diff % (1000 * 60)) / 1000);
      
      // Full uptime for dashboard footer
      setUptime(`${hours} hours, ${minutes} minutes, ${seconds} seconds`);
      
      // Short format for status banner (LIVE X:XXH or X:XXM)
      if (hours > 0) {
        setFormattedUptime(`LIVE ${hours}:${minutes.toString().padStart(2, '0')}H`);
      } else {
        setFormattedUptime(`LIVE ${minutes}:${seconds.toString().padStart(2, '0')}M`);
      }
    };

    updateUptime();
    const interval = setInterval(updateUptime, 1000);
    return () => clearInterval(interval);
  }, []);

  return {
    uptime,
    formattedUptime,
    systemStartTime: SYSTEM_START_TIME
  };
}