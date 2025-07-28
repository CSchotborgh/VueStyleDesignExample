import { useQuery } from "@tanstack/react-query";
import { ArrowLeft, Minimize2 } from "lucide-react";
import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import HeaderNavigation from "../components/HeaderNavigation";
import StatusBanner from "../components/StatusBanner";
import type { SensorData } from "@shared/schema";
import { useState } from "react";

interface DashboardData {
  sensorData?: SensorData;
}

export default function TemperaturesHumidity() {
  const [, setLocation] = useLocation();
  const [isExpanded, setIsExpanded] = useState(true);

  const { data: dashboardData, isLoading } = useQuery<DashboardData>({
    queryKey: ["/api/dashboard"],
    refetchInterval: 5000,
  });

  const formatTimestamp = () => {
    return new Date().toLocaleString('en-US', {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: 'numeric',
      minute: '2-digit',
      second: '2-digit',
      hour12: true
    });
  };

  const TempHumidityCard = ({ 
    title, 
    tempValue, 
    humidityValue, 
    showHumidity = true,
    colorClass = "text-orange-400"
  }: { 
    title: string; 
    tempValue: string; 
    humidityValue?: string; 
    showHumidity?: boolean;
    colorClass?: string;
  }) => (
    <div className="bg-navy-700 rounded-lg p-6 border border-navy-600">
      <h3 className={`text-lg font-semibold mb-4 ${colorClass}`}>{title}</h3>
      <div className="space-y-3">
        <div>
          <div className="text-xs font-medium text-gray-400 mb-1 uppercase">Temp (°F):</div>
          <div className="text-3xl font-bold text-white">{tempValue}</div>
        </div>
        {showHumidity && (
          <div>
            <div className="text-xs font-medium text-gray-400 mb-1 uppercase">Humidity:</div>
            <div className="text-3xl font-bold text-white">{humidityValue}</div>
          </div>
        )}
      </div>
    </div>
  );

  const SingleTempCard = ({ title, value, colorClass = "text-cyan-400" }: { title: string; value: string; colorClass?: string }) => (
    <div className="bg-navy-700 rounded-lg p-4 border border-navy-600">
      <h4 className={`text-sm font-semibold mb-2 ${colorClass}`}>{title}</h4>
      <div>
        <div className="text-xs font-medium text-gray-400 mb-1 uppercase">Temp (°F):</div>
        <div className="text-2xl font-bold text-white">{value}</div>
      </div>
    </div>
  );

  const { sensorData } = dashboardData || {};

  if (isLoading) {
    return (
      <div className="min-h-screen bg-navy-900 text-white">
        <HeaderNavigation />
        <StatusBanner deviceId="WES2-92-3#14#2-FMT" />
        <div className="max-w-7xl mx-auto px-6 py-8">
          <div className="text-center">Loading sensor data...</div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-navy-900 text-white font-lato">
      <HeaderNavigation />
      <StatusBanner deviceId="WES2-92-3#14#2-FMT" />
      
      <div className="max-w-7xl mx-auto px-6 py-8">
        <div className="bg-navy-800 rounded-lg border border-navy-600 p-6">
          
          {/* Header Section */}
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center space-x-4">
              <h1 className="text-2xl font-bold">Cooling Unit Readings:</h1>
              <Button
                onClick={() => setLocation("/cooling-unit")}
                variant="outline"
                size="sm"
                className="flex items-center space-x-2"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Back</span>
              </Button>
            </div>
          </div>

          {/* Temperatures / Humidity Section */}
          <div className="mb-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-semibold">Temperatures / Humidity</h2>
              <button
                onClick={() => setIsExpanded(!isExpanded)}
                className="w-8 h-8 bg-gray-600/40 hover:bg-gray-500/60 rounded-lg flex items-center justify-center transition-all group"
                title={isExpanded ? 'Collapse' : 'Expand'}
              >
                <Minimize2 className="w-4 h-4 text-gray-300 group-hover:text-white transition-all" />
              </button>
            </div>

            {isExpanded && (
              <div className="space-y-6">
                {/* Last Updated */}
                <div className="mb-4">
                  <div className="text-sm text-gray-400">
                    <span className="font-medium">Last updated:</span>
                  </div>
                  <div className="text-lg font-semibold text-white">
                    {formatTimestamp()}
                  </div>
                </div>

                {/* Main Air Readings */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                  <TempHumidityCard
                    title="Return Air"
                    tempValue={sensorData?.returnAirTemp?.toFixed(1) || "62.7"}
                    humidityValue={sensorData?.returnAirHumidity?.toString() + "%" || "25%"}
                    colorClass="text-orange-400"
                  />
                  <TempHumidityCard
                    title="Supply Air"
                    tempValue={sensorData?.supplyAirTemp?.toFixed(1) || "67.5"}
                    humidityValue="-%"
                    colorClass="text-green-400"
                  />
                </div>

                {/* Other Temperature Sensors */}
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
                  <SingleTempCard title="Discharge" value="-" colorClass="text-blue-400" />
                  <SingleTempCard title="Suction" value="66.2" colorClass="text-purple-400" />
                  <SingleTempCard title="Evaporator" value="34.9" colorClass="text-cyan-400" />
                  <SingleTempCard title="Condenser" value="98.6" colorClass="text-red-400" />
                  <SingleTempCard title="Outdoor" value="-" colorClass="text-gray-400" />
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}