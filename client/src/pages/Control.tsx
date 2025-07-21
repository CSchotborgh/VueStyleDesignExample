import { useQuery } from "@tanstack/react-query";
import { ArrowLeft, Minimize2 } from "lucide-react";
import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import HeaderNavigation from "../components/HeaderNavigation";
import StatusBanner from "../components/StatusBanner";
import type { CoolingUnitConfig } from "@shared/schema";
import { useState } from "react";

interface DashboardData {
  coolingConfig?: CoolingUnitConfig;
}

export default function Control() {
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

  const { coolingConfig } = dashboardData || {};

  if (isLoading) {
    return (
      <div className="min-h-screen bg-navy-900 text-white">
        <HeaderNavigation />
        <StatusBanner deviceId="WES2-92-3#14#2-FMT" />
        <div className="max-w-7xl mx-auto px-6 py-8">
          <div className="text-center">Loading control data...</div>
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

          {/* Control Section */}
          <div className="mb-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-semibold">Control</h2>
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

                {/* Login Required Message */}
                <div className="bg-orange-500/20 border border-orange-500/40 rounded-lg p-4 mb-6">
                  <div className="text-orange-400 font-medium text-center">
                    Log in to modify controls
                  </div>
                </div>

                {/* Control Settings Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  
                  {/* Machine Control */}
                  <div className="bg-navy-700 rounded-lg p-6 border border-navy-600">
                    <h3 className="text-lg font-semibold mb-4 text-green-400">Machine</h3>
                    <div>
                      <div className="text-xs font-medium text-gray-400 mb-1 uppercase">Status:</div>
                      <div className={`text-3xl font-bold ${coolingConfig?.powerState ? 'text-green-400' : 'text-red-400'}`}>
                        {coolingConfig?.powerState ? "ON" : "OFF"}
                      </div>
                    </div>
                  </div>

                  {/* Control Mode */}
                  <div className="bg-navy-700 rounded-lg p-6 border border-navy-600">
                    <h3 className="text-lg font-semibold mb-4 text-blue-400">Control Mode</h3>
                    <div>
                      <div className="text-xs font-medium text-gray-400 mb-1 uppercase">Mode:</div>
                      <div className="text-3xl font-bold text-blue-400">
                        {coolingConfig?.controlMode || "Supply Air"}
                      </div>
                    </div>
                  </div>

                  {/* Supply Air Target */}
                  <div className="bg-navy-700 rounded-lg p-6 border border-navy-600">
                    <h3 className="text-lg font-semibold mb-4 text-cyan-400">Supply Air Target</h3>
                    <div>
                      <div className="text-xs font-medium text-gray-400 mb-1 uppercase">Target (°F):</div>
                      <div className="text-3xl font-bold text-cyan-400">
                        {coolingConfig?.targetTemp?.toFixed(1) || "66.9"}
                      </div>
                    </div>
                  </div>

                </div>

                {/* Control Details */}
                <div className="bg-navy-700 rounded-lg p-6 border border-navy-600 mt-6">
                  <h3 className="text-lg font-semibold mb-4 text-purple-400">Control Details</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                    <div className="flex justify-between">
                      <span className="text-gray-400">Machine Status:</span>
                      <span className={`font-medium ${coolingConfig?.powerState ? 'text-green-400' : 'text-red-400'}`}>
                        {coolingConfig?.powerState ? "RUNNING" : "STOPPED"}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-400">Control Authority:</span>
                      <span className="text-orange-400 font-medium">LOGIN REQUIRED</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-400">Operating Mode:</span>
                      <span className="text-blue-400 font-medium">{coolingConfig?.controlMode || "Supply Air"}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-400">Target Temperature:</span>
                      <span className="text-cyan-400 font-medium">{coolingConfig?.targetTemp?.toFixed(1) || "66.9"}°F</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-400">Auto Mode:</span>
                      <span className="text-green-400 font-medium">ENABLED</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-400">Remote Control:</span>
                      <span className="text-blue-400 font-medium">AVAILABLE</span>
                    </div>
                  </div>
                </div>

              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}