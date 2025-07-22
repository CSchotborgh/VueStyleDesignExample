import { Monitor, Cpu, HardDrive, MemoryStick, Gauge, ChevronDown, ChevronUp, FileText } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import { useTheme } from "./ThemeProvider";
import type { SystemStatus } from "@shared/schema";

interface SystemMonitorProps {
  systemStatus?: SystemStatus;
}

export default function SystemMonitor({ systemStatus }: SystemMonitorProps) {
  const [isExpanded, setIsExpanded] = useState(true);
  const { theme } = useTheme();

  const getUsageColor = (percentage: number) => {
    if (percentage >= 80) return 'text-red-400 dark:text-red-400 light:text-red-600 super-dark:text-red-400';
    if (percentage >= 60) return 'text-yellow-400 dark:text-yellow-400 light:text-yellow-600 super-dark:text-yellow-400';
    return 'text-green-400 dark:text-green-400 light:text-green-600 super-dark:text-green-400';
  };

  const getWearLevelColor = (level: number) => {
    if (level <= 10) return 'text-green-400 dark:text-green-400 light:text-green-600 super-dark:text-green-400';
    if (level <= 30) return 'text-yellow-400 dark:text-yellow-400 light:text-yellow-600 super-dark:text-yellow-400';
    return 'text-red-400 dark:text-red-400 light:text-red-600 super-dark:text-red-400';
  };

  const getLoadAverageColor = (loadAvg: number) => {
    if (loadAvg >= 2.5) return 'text-red-400 dark:text-red-400 light:text-red-600 super-dark:text-red-400';
    if (loadAvg >= 1.5) return 'text-yellow-400 dark:text-yellow-400 light:text-yellow-600 super-dark:text-yellow-400';
    return 'text-green-400 dark:text-green-400 light:text-green-600 super-dark:text-green-400';
  };

  const formatBytes = (mb: number) => {
    if (mb >= 1024) {
      return `${(mb / 1024).toFixed(1)}GB`;
    }
    return `${mb}MB`;
  };

  return (
    <div className="bg-navy-800 rounded-lg border border-navy-600 p-6">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-3">
          <Monitor className="w-6 h-6 text-blue-400" />
          <h2 className="text-xl font-bold text-white">System</h2>
        </div>
        <Button 
          variant="ghost" 
          size="sm" 
          className="text-gray-400 hover:text-white p-1"
          onClick={() => setIsExpanded(!isExpanded)}
          title={isExpanded ? "Collapse section" : "Expand section"}
        >
          {isExpanded ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
        </Button>
      </div>
      
      {isExpanded && systemStatus && (
        <div className="space-y-6">
          {/* CPU and Load Averages in a grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* CPU Usage */}
            <div className="bg-navy-700 rounded-lg p-5 border border-navy-600">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-sm font-semibold text-gray-300 uppercase tracking-wide flex items-center space-x-2">
                  <Cpu className="w-4 h-4" />
                  <span>CPU Usage</span>
                </h3>
                <div className="flex items-center space-x-2">
                  <span className={`text-lg font-bold ${getUsageColor(systemStatus.cpuUsage)}`}>
                    {systemStatus.cpuUsage}%
                  </span>
                </div>
              </div>
            </div>

            {/* Load Averages */}
            <div className="bg-navy-700 rounded-lg p-5 border border-navy-600">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-sm font-semibold text-gray-300 uppercase tracking-wide flex items-center space-x-2">
                  <Gauge className="w-4 h-4" />
                  <span>Load Averages</span>
                </h3>
                <div className="flex items-center space-x-2">
                  <span className="text-lg font-bold">
                    <span className={getLoadAverageColor(systemStatus.loadAverage1)}>
                      {systemStatus.loadAverage1.toFixed(2)}
                    </span>
                    {" "}
                    <span className={getLoadAverageColor(systemStatus.loadAverage5)}>
                      {systemStatus.loadAverage5.toFixed(2)}
                    </span>
                    {" "}
                    <span className={getLoadAverageColor(systemStatus.loadAverage15)}>
                      {systemStatus.loadAverage15.toFixed(2)}
                    </span>
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Memory Usage */}
          <div className="bg-navy-700 rounded-lg p-5 border border-navy-600">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-semibold text-gray-300 uppercase tracking-wide flex items-center space-x-2">
                <MemoryStick className="w-4 h-4" />
                <span>Memory Usage</span>
              </h3>
              <div className="flex items-center space-x-2">
                <span className={`text-lg font-bold ${getUsageColor(Math.round((systemStatus.memoryUsedMB / systemStatus.memoryTotalMB) * 100))}`}>
                  {formatBytes(systemStatus.memoryUsedMB)} / {formatBytes(systemStatus.memoryTotalMB)}
                </span>
              </div>
            </div>
            
            <div className="w-full bg-navy-600 dark:bg-gray-700 light:bg-gray-300 super-dark:bg-black rounded-full h-2">
              <div 
                className={`h-2 rounded-full transition-all duration-300 ${
                  Math.round((systemStatus.memoryUsedMB / systemStatus.memoryTotalMB) * 100) >= 80 
                    ? 'bg-red-500 dark:bg-red-400 light:bg-red-600 super-dark:bg-red-400' 
                    : Math.round((systemStatus.memoryUsedMB / systemStatus.memoryTotalMB) * 100) >= 60 
                    ? 'bg-yellow-500 dark:bg-yellow-400 light:bg-yellow-600 super-dark:bg-yellow-400' 
                    : theme === 'super-dark' 
                    ? '' 
                    : 'bg-green-500 dark:bg-green-400 light:bg-green-600'
                }`}
                style={{ 
                  width: `${Math.round((systemStatus.memoryUsedMB / systemStatus.memoryTotalMB) * 100)}%`,
                  backgroundColor: Math.round((systemStatus.memoryUsedMB / systemStatus.memoryTotalMB) * 100) < 60 && theme === 'super-dark' ? '#66ff99' : undefined
                }}
              />
            </div>
          </div>

          {/* Storage Usage */}
          <div className="bg-navy-700 rounded-lg p-5 border border-navy-600">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-semibold text-gray-300 uppercase tracking-wide flex items-center space-x-2">
                <HardDrive className="w-4 h-4" />
                <span>Storage Usage</span>
              </h3>
              <div className="flex items-center space-x-2">
                <span className={`text-lg font-bold ${getUsageColor(Math.round((systemStatus.storageUsedMB / systemStatus.storageTotalMB) * 100))}`}>
                  {formatBytes(systemStatus.storageUsedMB)} / {formatBytes(systemStatus.storageTotalMB)}
                </span>
              </div>
            </div>
            
            <div className="w-full bg-navy-600 dark:bg-gray-700 light:bg-gray-300 super-dark:bg-black rounded-full h-2">
              <div 
                className={`h-2 rounded-full transition-all duration-300 ${
                  Math.round((systemStatus.storageUsedMB / systemStatus.storageTotalMB) * 100) >= 80 
                    ? 'bg-red-500 dark:bg-red-400 light:bg-red-600 super-dark:bg-red-400' 
                    : Math.round((systemStatus.storageUsedMB / systemStatus.storageTotalMB) * 100) >= 60 
                    ? 'bg-yellow-500 dark:bg-yellow-400 light:bg-yellow-600 super-dark:bg-yellow-400' 
                    : 'bg-green-500 dark:bg-green-400 light:bg-green-600 super-dark:bg-green-400'
                }`}
                style={{ width: `${Math.round((systemStatus.storageUsedMB / systemStatus.storageTotalMB) * 100)}%` }}
              />
            </div>
          </div>

          {/* Flash Wear Level and Description in a grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Flash Wear Level */}
            <div className="bg-navy-700 rounded-lg p-5 border border-navy-600">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-sm font-semibold text-gray-300 uppercase tracking-wide flex items-center space-x-2">
                  <Gauge className="w-4 h-4" />
                  <span>Flash Wear Level</span>
                </h3>
                <div className="flex items-center space-x-2">
                  <span className={`text-lg font-bold ${getWearLevelColor(systemStatus.flashWearLevel)}`}>
                    {systemStatus.flashWearLevel}
                  </span>
                </div>
              </div>
            </div>

            {/* Wear Level Description */}
            <div className="bg-navy-700 rounded-lg p-5 border border-navy-600">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-sm font-semibold text-gray-300 uppercase tracking-wide flex items-center space-x-2">
                  <FileText className="w-4 h-4" />
                  <span>Wear Level Description</span>
                </h3>
                <div className="flex items-center space-x-2">
                  <span className={`text-lg font-bold ${getWearLevelColor(systemStatus.flashWearLevel)}`}>
                    {systemStatus.wearLevelDescription}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}