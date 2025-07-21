import { useQuery } from "@tanstack/react-query";
import { ArrowLeft, User } from "lucide-react";
import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import type { SensorData } from "@shared/schema";

interface DashboardData {
  sensorData?: SensorData;
}

export default function TemperaturesHumidity() {
  const [, setLocation] = useLocation();
  const { data: dashboardData, isLoading } = useQuery<DashboardData>({
    queryKey: ["/api/dashboard"],
    refetchInterval: 5000,
  });

  const { sensorData } = dashboardData || {};

  if (isLoading) {
    return (
      <div className="min-h-screen bg-navy-900 text-white">
        <div className="text-center pt-20">Loading temperature data...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-navy-900 text-white font-lato">
      {/* Header */}
      <header className="bg-navy-800 border-b border-navy-600">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <button
                onClick={() => setLocation("/cooling-unit")}
                className="text-white hover:text-success transition-colors"
              >
                <ArrowLeft className="w-6 h-6" />
              </button>
              <div className="text-xl font-bold text-white">
                <span className="text-white">EDGERACK</span>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <h1 className="text-2xl font-bold">Cooling</h1>
              <div className="flex items-center space-x-2">
                <User className="w-5 h-5 text-white" />
                <span className="w-2 h-2 bg-red-500 rounded-full"></span>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Status Banner */}
      <div className="bg-navy-700 border-b border-navy-600 py-3">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <span className="text-lg font-semibold text-white">ACTIVELY CONTROLLING</span>
        </div>
      </div>

      {/* Main Temperature Display */}
      <div className="max-w-7xl mx-auto px-6 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          {/* Return Air */}
          <div className="bg-navy-800 rounded-lg border-2 border-navy-600 p-8">
            <div className="text-center">
              <h3 className="text-xl font-medium text-gray-300 mb-4">Return Air</h3>
              <div className="text-8xl font-bold text-white mb-6">
                {sensorData?.returnAirTemp?.toFixed(1) || "73.8"}°F
              </div>
              <div className="flex justify-between items-center">
                <div className="text-left">
                  <div className="text-gray-300 text-sm">Humidity</div>
                  <div className="text-3xl font-bold text-white">
                    {sensorData?.returnAirHumidity || "20"}%
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-gray-300 text-sm">Target:</div>
                  <div className="text-3xl font-bold text-white">65.8°F</div>
                  <div className="text-blue-400 text-sm">Login to modify</div>
                </div>
              </div>
            </div>
          </div>

          {/* Supply Air */}
          <div className="bg-navy-800 rounded-lg border-2 border-navy-600 p-8">
            <div className="text-center">
              <h3 className="text-xl font-medium text-gray-300 mb-4">Supply Air</h3>
              <div className="text-8xl font-bold text-white mb-6">
                {sensorData?.supplyAirTemp?.toFixed(1) || "69.6"}°F
              </div>
              <div className="flex justify-center">
                <div className="text-center">
                  <div className="text-gray-300 text-sm">Humidity</div>
                  <div className="text-3xl font-bold text-white">
                    {sensorData?.supplyAirHumidity || "34"}%
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Additional Temperature Readings */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12">
          <div className="bg-navy-800 rounded-lg border-2 border-navy-600 p-6 text-center">
            <h4 className="text-sm font-medium text-gray-300 mb-2">Discharge Temp</h4>
            <div className="text-4xl font-bold text-white">0.0°F</div>
          </div>
          <div className="bg-navy-800 rounded-lg border-2 border-navy-600 p-6 text-center">
            <h4 className="text-sm font-medium text-gray-300 mb-2">Suction Temp</h4>
            <div className="text-4xl font-bold text-white">0.0°F</div>
          </div>
          <div className="bg-navy-800 rounded-lg border-2 border-navy-600 p-6 text-center">
            <h4 className="text-sm font-medium text-gray-300 mb-2">Evaporator Temp</h4>
            <div className="text-4xl font-bold text-white">0.0°F</div>
          </div>
          <div className="bg-navy-800 rounded-lg border-2 border-navy-600 p-6 text-center">
            <h4 className="text-sm font-medium text-gray-300 mb-2">Condenser Temp</h4>
            <div className="text-4xl font-bold text-white">0.0°F</div>
          </div>
        </div>

        {/* Status Message */}
        <div className="text-center mb-8">
          <p className="text-gray-300 text-lg">Startup in Progress...</p>
        </div>

        {/* Navigation Buttons */}
        <div className="flex justify-center space-x-4">
          <Button
            onClick={() => setLocation("/cooling-unit")}
            className="bg-navy-700 border-2 border-navy-600 text-white px-8 py-3 rounded-full hover:border-navy-500 transition-colors"
          >
            Back to Overview
          </Button>
          <Button className="bg-navy-700 border-2 border-navy-600 text-white px-8 py-3 rounded-full hover:border-navy-500 transition-colors">
            Real Time Data
          </Button>
          <Button className="bg-navy-700 border-2 border-navy-600 text-white px-8 py-3 rounded-full hover:border-navy-500 transition-colors">
            Alarms
          </Button>
          <Button className="bg-success hover:bg-green-600 text-white px-8 py-3 rounded-full transition-colors">
            Power
            <div className="text-xs">Login to toggle</div>
          </Button>
        </div>
      </div>
    </div>
  );
}