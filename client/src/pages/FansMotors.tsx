import { useQuery } from "@tanstack/react-query";
import { ArrowLeft, User, Fan } from "lucide-react";
import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import type { SensorData } from "@shared/schema";

interface DashboardData {
  sensorData?: SensorData;
}

export default function FansMotors() {
  const [, setLocation] = useLocation();
  const { data: dashboardData, isLoading } = useQuery<DashboardData>({
    queryKey: ["/api/dashboard"],
    refetchInterval: 5000,
  });

  const { sensorData } = dashboardData || {};

  if (isLoading) {
    return (
      <div className="min-h-screen bg-navy-900 text-white">
        <div className="text-center pt-20">Loading fan data...</div>
      </div>
    );
  }

  const fansMotors = [
    {
      label: "Internal Fan",
      value: sensorData?.internalFanRPM || 0,
      unit: "RPM",
      isActive: (sensorData?.internalFanRPM || 0) > 0
    },
    {
      label: "External Fan",
      value: sensorData?.externalFanRPM || 0,
      unit: "RPM",
      isActive: (sensorData?.externalFanRPM || 0) > 0
    },
    {
      label: "Condenser Motor",
      value: sensorData?.condenserMotorRPM || 0,
      unit: "RPM",
      isActive: (sensorData?.condenserMotorRPM || 0) > 0
    }
  ];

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
              <h1 className="text-2xl font-bold">Fans / Motors</h1>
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

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-6 py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          {fansMotors.map((item, index) => (
            <div 
              key={index}
              className="bg-navy-800 rounded-lg border-2 border-navy-600 p-8 text-center hover:border-navy-500 transition-colors"
            >
              <div className="mb-6">
                <div className="flex justify-center mb-4">
                  <Fan className={`w-12 h-12 ${
                    item.isActive ? 'text-success animate-spin' : 'text-gray-400'
                  }`} />
                </div>
                <h3 className="text-xl font-medium text-gray-300 mb-4">{item.label}</h3>
                <div className={`text-6xl font-bold mb-2 ${
                  item.isActive ? 'text-success' : 'text-gray-400'
                }`}>
                  {item.value.toLocaleString()}
                </div>
                <div className="text-2xl font-medium text-gray-300">{item.unit}</div>
              </div>
              
              <div className={`w-4 h-4 rounded-full mx-auto mb-4 ${
                item.isActive ? 'bg-success animate-pulse' : 'bg-gray-600'
              }`}></div>
              
              <div className="text-sm text-gray-400">
                Status: {item.isActive ? 'Running' : 'Stopped'}
              </div>
            </div>
          ))}
        </div>

        {/* Performance Chart Placeholder */}
        <div className="bg-navy-800 rounded-lg border-2 border-navy-600 p-8 mb-8">
          <h3 className="text-xl font-medium text-gray-300 mb-6">Performance Overview</h3>
          <div className="h-64 flex items-center justify-center border-2 border-dashed border-navy-600 rounded">
            <div className="text-center">
              <Fan className="w-16 h-16 text-gray-400 mx-auto mb-4" />
              <p className="text-gray-400">Performance chart will display here</p>
              <p className="text-sm text-gray-500">Real-time RPM and efficiency metrics</p>
            </div>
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