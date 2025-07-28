import { useQuery } from "@tanstack/react-query";
import HeaderNavigation from "../components/HeaderNavigation";
import StatusBanner from "../components/StatusBanner";
import CabinetMonitor from "../components/CabinetMonitor";
import CoolingUnitControl from "../components/CoolingUnitControl";
import NetworkMonitor from "../components/NetworkMonitor";
import SystemMonitor from "../components/SystemMonitor";
import LoginControl from "../components/LoginControl";
import { useWebSocket } from "../hooks/useWebSocket";
import { useSystemUptime } from "../hooks/useSystemUptime";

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
  const { data: dashboardData, isLoading, error } = useQuery<DashboardData>({
    queryKey: ["/api/dashboard"],
    refetchInterval: 5000, // Refetch every 5 seconds as fallback
    retry: 2,
    retryDelay: 1000,
  });

  // Log any errors for debugging
  if (error) {
    console.error("Dashboard query error:", error);
  }

  // System uptime tracking
  const { uptime } = useSystemUptime();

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
        {/* Login Control */}
        <div className="mb-6">
          <LoginControl />
        </div>
        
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
                  System Uptime: <span className="text-[#20d43a] bg-[transparent] font-extralight">0 hours, 9 minutes, 43 seconds</span>
                </span>
              </div>
            </div>
            <div className="flex items-center justify-center">
              <div className="bg-navy-700 rounded-lg px-4 py-2 border border-navy-600">
                <span className="text-sm font-mono text-gray-300">
                  Version: <span className="text-[#20d43a] font-extralight">1.0.1</span> - 
                  Build: <span className="text-[#20d43a] font-extralight">20250528-184708</span> - 
                  Release: <span className="text-[#20d43a] font-extralight">stable</span>
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
