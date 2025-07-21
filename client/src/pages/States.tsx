import { useQuery } from "@tanstack/react-query";
import { ArrowLeft, User } from "lucide-react";
import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import type { CoolingUnitConfig } from "@shared/schema";

interface DashboardData {
  coolingConfig?: CoolingUnitConfig;
}

export default function States() {
  const [, setLocation] = useLocation();
  const { data: dashboardData, isLoading } = useQuery<DashboardData>({
    queryKey: ["/api/dashboard"],
    refetchInterval: 5000,
  });

  const { coolingConfig } = dashboardData || {};

  if (isLoading) {
    return (
      <div className="min-h-screen bg-navy-900 text-white">
        <div className="text-center pt-20">Loading states...</div>
      </div>
    );
  }

  const states = [
    { label: "Machine", value: coolingConfig?.powerState ? "ON" : "OFF", isActive: coolingConfig?.powerState },
    { label: "Self-Check", value: "OFF", isActive: false },
    { label: "Cooling", value: coolingConfig?.powerState ? "ACTIVE" : "OFF", isActive: coolingConfig?.powerState },
    { label: "Heating", value: "OFF", isActive: false },
    { label: "Dehumidifier", value: "OFF", isActive: false },
    { label: "Humidifier", value: "OFF", isActive: false },
    { label: "Dry Contact Alarming", value: "OFF", isActive: false },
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
              <h1 className="text-2xl font-bold">States</h1>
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
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-7 gap-4">
          {states.map((state, index) => (
            <div 
              key={index}
              className="bg-navy-800 rounded-lg border border-navy-600 p-4 text-center hover:border-navy-500 transition-colors"
            >
              <div className="mb-2">
                <h3 className="text-sm font-medium text-gray-300 mb-1 uppercase">{state.label}</h3>
                <div className={`text-lg font-bold mb-2 ${
                  state.isActive ? 'text-success' : 'text-gray-400'
                }`}>
                  {state.value}
                </div>
              </div>
              
              <div className={`w-3 h-3 rounded-full mx-auto mb-2 ${
                state.isActive ? 'bg-success animate-pulse' : 'bg-gray-600'
              }`}></div>
              
              {state.label === "Machine" && (
                <div className="mt-2">
                  <Button
                    size="sm"
                    className={`px-2 py-1 rounded text-xs font-medium transition-colors w-full ${
                      state.isActive 
                        ? 'bg-red-600 hover:bg-red-700 text-white' 
                        : 'bg-success hover:bg-green-600 text-white'
                    }`}
                  >
                    {state.isActive ? 'Power Off' : 'Power On'}
                  </Button>
                  <div className="text-xs text-blue-400 mt-1">Login to toggle</div>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Navigation Buttons */}
        <div className="flex justify-center space-x-4 mt-12">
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
        </div>
      </div>
    </div>
  );
}