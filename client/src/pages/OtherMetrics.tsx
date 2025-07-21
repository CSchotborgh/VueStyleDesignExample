import { useQuery } from "@tanstack/react-query";
import { ArrowLeft, User, Zap, Gauge, Settings } from "lucide-react";
import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";

interface DashboardData {
  sensorData?: any;
}

export default function OtherMetrics() {
  const [, setLocation] = useLocation();
  const { data: dashboardData, isLoading } = useQuery<DashboardData>({
    queryKey: ["/api/dashboard"],
    refetchInterval: 5000,
  });

  if (isLoading) {
    return (
      <div className="min-h-screen bg-navy-900 text-white">
        <div className="text-center pt-20">Loading metrics...</div>
      </div>
    );
  }

  const metrics = [
    {
      label: "AC Voltage",
      value: "0.0",
      unit: "VAC",
      icon: Zap,
      color: "text-yellow-400",
      description: "Main power supply voltage"
    },
    {
      label: "Compressor Heater Current",
      value: "0.00",
      unit: "A",
      icon: Zap,
      color: "text-orange-400",
      description: "Current draw of compressor heater"
    },
    {
      label: "EEV Position",
      value: "0",
      unit: "",
      icon: Gauge,
      color: "text-blue-400",
      description: "Electronic Expansion Valve position"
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
              <h1 className="text-2xl font-bold">Other Metrics</h1>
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
          {metrics.map((metric, index) => {
            const IconComponent = metric.icon;
            return (
              <div 
                key={index}
                className="bg-navy-800 rounded-lg border-2 border-navy-600 p-8 text-center hover:border-navy-500 transition-colors"
              >
                <div className="mb-6">
                  <div className="flex justify-center mb-4">
                    <IconComponent className={`w-12 h-12 ${metric.color}`} />
                  </div>
                  <h3 className="text-xl font-medium text-gray-300 mb-2">{metric.label}</h3>
                  <p className="text-sm text-gray-400 mb-4">{metric.description}</p>
                  <div className="text-6xl font-bold text-white mb-2">
                    {metric.value}
                  </div>
                  {metric.unit && (
                    <div className="text-2xl font-medium text-gray-300">{metric.unit}</div>
                  )}
                </div>
                
                <div className="w-4 h-4 rounded-full mx-auto mb-4 bg-gray-600"></div>
                
                <div className="text-sm text-gray-400">
                  Status: Monitoring
                </div>
              </div>
            );
          })}
        </div>

        {/* Additional Metrics Grid */}
        <div className="bg-navy-800 rounded-lg border-2 border-navy-600 p-8 mb-8">
          <div className="flex items-center mb-6">
            <Settings className="w-6 h-6 text-gray-300 mr-2" />
            <h3 className="text-xl font-medium text-gray-300">System Parameters</h3>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="text-sm text-gray-400 mb-1">Operating Pressure</div>
              <div className="text-2xl font-bold text-white">0.0 PSI</div>
            </div>
            <div className="text-center">
              <div className="text-sm text-gray-400 mb-1">Refrigerant Level</div>
              <div className="text-2xl font-bold text-white">100%</div>
            </div>
            <div className="text-center">
              <div className="text-sm text-gray-400 mb-1">System Efficiency</div>
              <div className="text-2xl font-bold text-success">95.2%</div>
            </div>
            <div className="text-center">
              <div className="text-sm text-gray-400 mb-1">Runtime Hours</div>
              <div className="text-2xl font-bold text-white">1,247</div>
            </div>
          </div>
        </div>

        {/* Diagnostics Section */}
        <div className="bg-navy-800 rounded-lg border-2 border-navy-600 p-8 mb-8">
          <h3 className="text-xl font-medium text-gray-300 mb-6">System Diagnostics</h3>
          <div className="space-y-4">
            <div className="flex justify-between items-center p-4 bg-navy-700 rounded">
              <span className="text-gray-300">Power Supply Status</span>
              <span className="text-success">Normal</span>
            </div>
            <div className="flex justify-between items-center p-4 bg-navy-700 rounded">
              <span className="text-gray-300">Communication Status</span>
              <span className="text-success">Connected</span>
            </div>
            <div className="flex justify-between items-center p-4 bg-navy-700 rounded">
              <span className="text-gray-300">Sensor Calibration</span>
              <span className="text-warning">Pending</span>
            </div>
            <div className="flex justify-between items-center p-4 bg-navy-700 rounded">
              <span className="text-gray-300">Last Maintenance</span>
              <span className="text-gray-300">2024-01-15</span>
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