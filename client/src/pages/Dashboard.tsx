import { useQuery } from "@tanstack/react-query";
import { useState, useEffect } from "react";
import HeaderNavigation from "../components/HeaderNavigation";
import StatusBanner from "../components/StatusBanner";
import CabinetMonitor from "../components/CabinetMonitor";
import CoolingUnitControl from "../components/CoolingUnitControl";
import NetworkMonitor from "../components/NetworkMonitor";
import SystemMonitor from "../components/SystemMonitor";
import { useWebSocket } from "../hooks/useWebSocket";

interface DashboardData {
  sensorSignals?: any;
  events?: any[];
  eventsCount?: number;
  coolingConfig?: any;
  sensorData?: any;
  networkConfig?: any;
  systemStatus?: any;
}

export default function Dashboard() {
  const { data: dashboardData, isLoading } = useQuery<DashboardData>({
    queryKey: ["/api/dashboard"],
    refetchInterval: 5000, // Refetch every 5 seconds as fallback
  });

  // System uptime tracking
  const [systemStartTime] = useState(new Date());
  const [uptime, setUptime] = useState("");

  // Calculate uptime
  useEffect(() => {
    const updateUptime = () => {
      const now = new Date();
      const diff = now.getTime() - systemStartTime.getTime();
      
      const hours = Math.floor(diff / (1000 * 60 * 60));
      const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((diff % (1000 * 60)) / 1000);
      
      setUptime(`${hours} hours, ${minutes} minutes, ${seconds} seconds`);
    };

    updateUptime();
    const interval = setInterval(updateUptime, 1000);
    return () => clearInterval(interval);
  }, [systemStartTime]);

  const sensorSignals = dashboardData?.sensorSignals;
  const events = dashboardData?.events || [];
  const eventsCount = dashboardData?.eventsCount || 0;
  const coolingConfig = dashboardData?.coolingConfig;
  const sensorData = dashboardData?.sensorData;
  const networkConfig = dashboardData?.networkConfig;
  const systemStatus = dashboardData?.systemStatus;

  // WebSocket for real-time updates (temporarily disabled)
  // useWebSocket();

  if (isLoading) {
    return (
      <div className="min-h-screen bg-navy-900 text-white">
        <HeaderNavigation />
        <StatusBanner deviceId="WES2-92-3#14#2-FMT" />
        <div className="max-w-7xl mx-auto px-6 py-8">
          <div className="text-center">Loading dashboard...</div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-navy-900 text-white font-lato">
      <HeaderNavigation />
      <StatusBanner 
        deviceId="WES2-92-3#14#2-FMT" 
      />
      
      <div className="max-w-7xl mx-auto px-6 py-8">
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
          <CabinetMonitor 
            sensorSignals={sensorSignals}
            events={events}
            eventsCount={eventsCount}
          />
          <CoolingUnitControl 
            coolingConfig={coolingConfig}
            sensorData={sensorData}
          />
        </div>
        
        {/* Networking Section */}
        <div className="mt-8">
          <NetworkMonitor networkConfig={networkConfig} />
        </div>
        
        {/* System Section */}
        <div className="mt-8">
          <SystemMonitor systemStatus={systemStatus} />
        </div>
        
        {/* System Information Footer */}
        <div className="mt-8 bg-navy-800 rounded-lg border border-navy-600 p-4">
          <div className="space-y-3">
            <div className="flex items-center justify-center">
              <div className="bg-navy-700 rounded-lg px-4 py-2 border border-navy-600">
                <span className="text-sm font-mono text-gray-300">
                  System Uptime: <span className="text-white font-semibold">{uptime}</span>
                </span>
              </div>
            </div>
            <div className="flex items-center justify-center">
              <div className="bg-navy-700 rounded-lg px-4 py-2 border border-navy-600">
                <span className="text-sm font-mono text-gray-300">
                  Version: <span className="text-white font-semibold">1.0.1</span> - 
                  Build: <span className="text-white font-semibold">20250528-184708</span> - 
                  Release: <span className="text-green-400 font-semibold">stable</span>
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
