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

  /**
   * Dynamic color function for system usage percentage indicators
   * 
   * Three-tier color coding system for system resource monitoring:
   * - Green (0-59%): Normal operation - safe resource utilization
   * - Yellow (60-79%): Moderate load - attention required but operational
   * - Red (80-100%): High usage - critical resource constraint warning
   * 
   * Theme-specific color variations:
   * Light Mode: Darker colors for better contrast on white backgrounds
   * Dark Mode: Standard bright colors for industrial monitoring
   * Super Dark Mode: Same as dark for consistency in high-contrast environment
   * 
   * @param percentage - Resource usage percentage (0-100)
   * @returns CSS class string with theme-aware color styling
   */
  const getUsageColor = (percentage: number) => {
    if (percentage >= 80) return 'text-red-400 dark:text-red-400 light:text-red-600 super-dark:text-red-400';
    if (percentage >= 60) return 'text-yellow-400 dark:text-yellow-400 light:text-yellow-600 super-dark:text-yellow-400';
    return 'text-green-400 dark:text-green-400 light:text-green-600 super-dark:text-green-400';
  };

  /**
   * Flash memory wear level color coding function for storage health monitoring
   * 
   * Industrial storage wear level thresholds:
   * - Green (0-10%): New/Excellent - minimal wear, optimal performance
   * - Yellow (11-30%): Moderate - normal wear, monitoring recommended  
   * - Red (31-100%): High wear - replacement planning required
   * 
   * Critical for industrial systems where storage failure impacts operations.
   * Uses same color theming as usage indicators for visual consistency.
   * 
   * @param level - Wear level percentage (0-100)
   * @returns CSS class string with appropriate warning color
   */
  const getWearLevelColor = (level: number) => {
    if (level <= 10) return 'text-green-400 dark:text-green-400 light:text-green-600 super-dark:text-green-400';
    if (level <= 30) return 'text-yellow-400 dark:text-yellow-400 light:text-yellow-600 super-dark:text-yellow-400';
    return 'text-red-400 dark:text-red-400 light:text-red-600 super-dark:text-red-400';
  };

  /**
   * Progress bar color generator for visual resource usage representation
   * 
   * Returns hex color values for progress bar fill based on usage thresholds.
   * Matches text color indicators but provides solid colors for bar styling.
   * 
   * Color specifications by theme:
   * Light Mode: Darker variants for visibility on light backgrounds
   * - Red: #dc2626 (darker red for high visibility)
   * - Yellow: #ca8a04 (amber for moderate usage)  
   * - Green: #16a34a (darker green for safe levels)
   * 
   * Dark/Super Dark Modes: Bright variants for dark backgrounds
   * - Red: #f87171 (bright coral red for alerts)
   * - Yellow: #facc15 (bright yellow for warnings)
   * - Green: #4ade80 (bright green for normal operation)
   * 
   * @param percentage - Usage percentage determining color threshold
   * @returns Hex color string for progress bar styling
   */
  const getProgressBarColor = (percentage: number) => {
    if (percentage >= 80) {
      return theme === 'light' ? '#dc2626' : theme === 'super-dark' ? '#f87171' : '#f87171';
    }
    if (percentage >= 60) {
      return theme === 'light' ? '#ca8a04' : theme === 'super-dark' ? '#facc15' : '#facc15';
    }
    return theme === 'light' ? '#16a34a' : theme === 'super-dark' ? '#4ade80' : '#4ade80';
  };

  /**
   * System load average color coding for CPU and process monitoring
   * 
   * Load average represents average CPU utilization over time periods.
   * Industrial thresholds optimized for monitoring system performance:
   * 
   * - Green (0.0-1.4): Excellent - system operating well below capacity
   * - Yellow (1.5-2.4): Moderate - system approaching capacity limits
   * - Red (2.5+): High load - system potentially overloaded, investigation needed
   * 
   * Load averages above 2.0 indicate the system may be struggling to keep up
   * with demand, which is critical information for industrial control systems.
   * 
   * @param loadAvg - Load average value (typically 0.0-4.0+ range)
   * @returns CSS class string with load-appropriate color coding
   */
  const getLoadAverageColor = (loadAvg: number) => {
    if (loadAvg >= 2.5) return 'text-red-400 dark:text-red-400 light:text-red-600 super-dark:text-red-400';
    if (loadAvg >= 1.5) return 'text-yellow-400 dark:text-yellow-400 light:text-yellow-600 super-dark:text-yellow-400';
    return 'text-green-400 dark:text-green-400 light:text-green-600 super-dark:text-green-400';
  };

  /**
   * Memory and storage size formatting utility function
   * 
   * Converts megabyte values to human-readable format with appropriate units.
   * Uses 1024 as conversion factor for binary storage calculations.
   * 
   * Output formats:
   * - Input < 1024 MB: Displays as "XXX MB" with no decimal places
   * - Input >= 1024 MB: Displays as "X.X GB" with 1 decimal place precision
   * 
   * Examples:
   * - formatBytes(512) → "512MB"
   * - formatBytes(1536) → "1.5GB" 
   * - formatBytes(8192) → "8.0GB"
   * 
   * @param mb - Memory size in megabytes
   * @returns Formatted string with appropriate unit suffix
   */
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
                  <span className="text-lg font-bold dark:text-green-400 light:text-green-600 super-dark:text-green-400 text-[#77d96a]">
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
                    <span className="text-yellow-400 dark:text-yellow-400 light:text-yellow-600 super-dark:text-yellow-400 font-extralight">
                      {systemStatus.loadAverage1.toFixed(2)}
                    </span>
                    {" "}
                    <span className="text-green-400 dark:text-green-400 light:text-green-600 super-dark:text-green-400 font-extralight">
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
                <span className="text-lg dark:text-green-400 light:text-green-600 super-dark:text-green-400 text-[#77d96a] font-extralight">
                  {formatBytes(systemStatus.memoryUsedMB)} / {formatBytes(systemStatus.memoryTotalMB)}
                </span>
              </div>
            </div>
            
            <div className="w-full bg-navy-600 dark:bg-gray-700 light:bg-gray-300 super-dark:bg-black rounded-full h-2">
              <div 
                className="h-2 rounded-full transition-all duration-300 bg-[#77d96a]"
                style={{ 
                  width: `${Math.round((systemStatus.memoryUsedMB / systemStatus.memoryTotalMB) * 100)}%`,
                  backgroundColor: getProgressBarColor(Math.round((systemStatus.memoryUsedMB / systemStatus.memoryTotalMB) * 100))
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
                <span className="text-lg dark:text-green-400 light:text-green-600 super-dark:text-green-400 text-[#77d96a] font-extralight">
                  {formatBytes(systemStatus.storageUsedMB)} / {formatBytes(systemStatus.storageTotalMB)}
                </span>
              </div>
            </div>
            
            <div className="w-full bg-navy-600 dark:bg-gray-700 light:bg-gray-300 super-dark:bg-black rounded-full h-2">
              <div 
                className="h-2 rounded-full transition-all duration-300"
                style={{ 
                  width: `${Math.round((systemStatus.storageUsedMB / systemStatus.storageTotalMB) * 100)}%`,
                  backgroundColor: getProgressBarColor(Math.round((systemStatus.storageUsedMB / systemStatus.storageTotalMB) * 100))
                }}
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
                  <span className="text-lg text-green-400 dark:text-green-400 light:text-green-600 super-dark:text-green-400 font-extralight">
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
                  <span className="text-lg text-green-400 dark:text-green-400 light:text-green-600 super-dark:text-green-400 font-extralight">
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