import { useQuery } from "@tanstack/react-query";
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
      </div>
    </div>
  );
}
