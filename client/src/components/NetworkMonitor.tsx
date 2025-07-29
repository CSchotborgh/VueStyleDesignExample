import { Network, CheckCircle, XCircle, Wifi, ChevronDown, ChevronUp } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import type { NetworkConfig } from "@shared/schema";

interface NetworkMonitorProps {
  networkConfig?: NetworkConfig;
}

export default function NetworkMonitor({ networkConfig }: NetworkMonitorProps) {
  const [isExpanded, setIsExpanded] = useState(true);

  /**
   * Network status icon selector for visual connectivity indicators
   * 
   * Returns appropriate Lucide React icons based on network link status:
   * - CheckCircle (green): Network link is operational and healthy
   * - XCircle (red): Network link is down or experiencing connectivity issues
   * 
   * Icons use consistent 20px size (w-5 h-5) and theme-appropriate colors.
   * Critical for quickly identifying network connectivity problems in industrial environments.
   * 
   * @param status - Network link status string ("up" or "down")
   * @returns JSX icon element with appropriate color and state
   */
  const getStatusIcon = (status: string) => {
    return status === "up" ? (
      <CheckCircle className="w-5 h-5 text-green-400" />
    ) : (
      <XCircle className="w-5 h-5 text-red-400" />
    );
  };

  /**
   * Dynamic color class generator for network status text display
   * 
   * Provides consistent color coding for network status across different data types:
   * - Green (text-green-400): Operational/Connected/Up status
   * - Red (text-red-400): Down/Disconnected/Error status
   * 
   * Supports both string status values ("up"/"down") and boolean connectivity states.
   * Essential for immediate visual assessment of network health in monitoring dashboards.
   * 
   * @param status - Network status as string or boolean value
   * @returns CSS class string for appropriate status color
   */
  const getStatusColor = (status: string | boolean) => {
    if (typeof status === 'boolean') {
      return status ? 'text-green-400' : 'text-red-400';
    }
    return status === "up" ? 'text-green-400' : 'text-red-400';
  };

  return (
    <div className="bg-navy-800 rounded-lg border border-navy-600 p-6">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-3">
          <Network className="w-6 h-6 text-blue-400" />
          <h2 className="text-xl font-bold text-white">Networking</h2>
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
      {isExpanded && networkConfig && (
        <div className="space-y-6">
          {/* Primary Network */}
          <div className="bg-navy-700 rounded-lg p-5 border border-navy-600">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-semibold text-gray-300 uppercase tracking-wide">
                Primary Link
              </h3>
              <div className="flex items-center space-x-2">
                {getStatusIcon(networkConfig.primaryLinkStatus)}
                <span className={`text-sm font-medium ${getStatusColor(networkConfig.primaryLinkStatus)}`}>
                  {networkConfig.primaryLinkStatus.toUpperCase()}
                </span>
              </div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <div className="text-xs font-medium text-gray-400 mb-1">IPv4 ADDRESS:</div>
                <div className="text-sm font-extralight text-[#88d974]">{networkConfig.primaryIpv4Address}</div>
              </div>
              <div>
                <div className="text-xs font-medium text-gray-400 mb-1">GATEWAY:</div>
                <div className="text-sm font-bold text-white">{networkConfig.primaryGateway || "—"}</div>
              </div>
              <div className="md:col-span-2">
                <div className="text-xs font-medium text-gray-400 mb-1">NETMASK:</div>
                <div className="text-sm font-extralight text-[#80d96f]">{networkConfig.primaryNetmask}</div>
              </div>
            </div>
          </div>

          {/* Secondary Network */}
          <div className="bg-navy-700 rounded-lg p-5 border border-navy-600">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-semibold text-gray-300 uppercase tracking-wide">
                Secondary Link
              </h3>
              <div className="flex items-center space-x-2">
                {getStatusIcon(networkConfig.secondaryLinkStatus)}
                <span className={`text-sm font-medium ${getStatusColor(networkConfig.secondaryLinkStatus)}`}>
                  {networkConfig.secondaryLinkStatus.toUpperCase()}
                </span>
              </div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <div className="text-xs font-medium text-gray-400 mb-1">IPv4 ADDRESS:</div>
                <div className="text-sm text-[#77d96a] font-extralight">{networkConfig.secondaryIpv4Address}</div>
              </div>
              <div>
                <div className="text-xs font-medium text-gray-400 mb-1">GATEWAY:</div>
                <div className="text-sm font-extralight text-[#2a2c37]">{networkConfig.secondaryGateway}</div>
              </div>
              <div className="md:col-span-2">
                <div className="text-xs font-medium text-gray-400 mb-1">NETMASK:</div>
                <div className="text-sm text-[#77d96a] font-extralight">{networkConfig.secondaryNetmask}</div>
              </div>
            </div>
          </div>

          {/* NTP Status */}
          <div className="bg-navy-700 rounded-lg p-5 border border-navy-600">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-semibold text-gray-300 uppercase tracking-wide flex items-center space-x-2">
                <Wifi className="w-4 h-4" />
                <span>NTP Synchronized</span>
              </h3>
              <div className="flex items-center space-x-2">
                {networkConfig.ntpSynchronized ? (
                  <CheckCircle className="w-5 h-5 text-green-400" />
                ) : (
                  <XCircle className="w-5 h-5 text-red-400" />
                )}
                <span className={`text-sm font-medium ${getStatusColor(networkConfig.ntpSynchronized)}`}>
                  {networkConfig.ntpSynchronized ? "YES" : "NO"}
                </span>
              </div>
            </div>
            
            <div>
              <div className="text-xs font-medium text-gray-400 mb-1">NTP SERVER:</div>
              <div className="text-sm text-[#77d96a] font-extralight">{networkConfig.ntpServer}</div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}