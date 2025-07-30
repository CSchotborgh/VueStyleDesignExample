import { useQuery } from "@tanstack/react-query";
import { useState } from "react";
import { ChevronDown, ChevronRight, Eye, Maximize2, Minimize2, Settings, Thermometer, Fan, Activity, AlertTriangle, Power } from "lucide-react";
import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import HeaderNavigation from "../components/HeaderNavigation";
import StatusBanner from "../components/StatusBanner";
import LoginControl from "../components/LoginControl";
import type { CoolingUnitConfig, SensorData } from "@shared/schema";

interface DashboardData {
  coolingConfig?: CoolingUnitConfig;
  sensorData?: SensorData;
}

interface ExpandableSection {
  title: string;
  isExpanded: boolean;
}

export default function CoolingUnit() {
  const [, setLocation] = useLocation();
  const { data: dashboardData, isLoading } = useQuery<DashboardData>({
    queryKey: ["/api/dashboard"],
    refetchInterval: 5000,
  });

  const [sections, setSections] = useState<Record<string, boolean>>({
    states: true,
    control: true,
    temperatures: true,
    fans: true,
    other: true,
    alarms: true,
  });

  const [expandAll, setExpandAll] = useState(true);

  const toggleSection = (sectionKey: string) => {
    setSections(prev => ({
      ...prev,
      [sectionKey]: !prev[sectionKey]
    }));
  };

  const toggleExpandAll = () => {
    const newExpandState = !expandAll;
    setExpandAll(newExpandState);
    setSections({
      states: newExpandState,
      control: newExpandState,
      temperatures: newExpandState,
      fans: newExpandState,
      other: newExpandState,
      alarms: newExpandState,
    });
  };

  const formatTimestamp = (timestamp: Date | string | undefined) => {
    if (!timestamp) return "Never";
    const date = new Date(timestamp);
    return date.toLocaleString('en-US', {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: 'numeric',
      minute: '2-digit',
      second: '2-digit',
      hour12: true
    });
  };

  const getCurrentTimestamp = () => {
    const now = new Date();
    return now.toLocaleString('en-US', {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: 'numeric',
      minute: '2-digit',
      second: '2-digit',
      hour12: true
    });
  };

  const SectionHeader = ({ title, sectionKey, route, children }: { title: string; sectionKey: string; route: string; children: React.ReactNode }) => (
    <div className="mb-6">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-3">
          <button
            onClick={() => toggleSection(sectionKey)}
            className="w-8 h-8 bg-gray-600/40 hover:bg-gray-500/60 rounded flex items-center justify-center transition-all group"
            title={sections[sectionKey] ? 'Collapse' : 'Expand'}
          >
            {sections[sectionKey] ? (
              <Minimize2 className="w-4 h-4 text-gray-300 group-hover:text-white transition-all" />
            ) : (
              <Maximize2 className="w-4 h-4 text-gray-300 group-hover:text-white transition-all" />
            )}
          </button>
          <span className="text-lg font-semibold text-white">{title}:</span>
        </div>
        <button
          onClick={() => setLocation(route)}
          className="w-12 h-12 bg-green-500/30 hover:bg-green-500/50 rounded-lg flex items-center justify-center transition-all group"
          title="View Details"
        >
          <Eye className="w-6 h-6 text-green-300 group-hover:text-green-200 group-hover:scale-110 transition-all" />
        </button>
      </div>
      {sections[sectionKey] && (
        <div className="ml-11">
          {children}
        </div>
      )}
    </div>
  );

  const MetricCard = ({ label, value, unit = "" }: { label: string; value: string | number; unit?: string }) => (
    <div className="bg-navy-700 rounded-lg p-4 border border-navy-600">
      <div className="text-xs font-medium text-gray-400 mb-1 uppercase">{label}:</div>
      <div className="text-2xl font-bold text-white">{value}{unit}</div>
    </div>
  );

  if (isLoading) {
    return (
      <div className="min-h-screen bg-navy-900 text-white">
        <HeaderNavigation />
        <StatusBanner deviceId="WES2-92-3#14#2-FMT" />
        <div className="max-w-7xl mx-auto px-6 py-8">
          <div className="text-center">Loading cooling unit data...</div>
        </div>
      </div>
    );
  }

  const { coolingConfig, sensorData } = dashboardData || {};

  return (
    <div className="min-h-screen bg-navy-900 text-white font-lato">
      <HeaderNavigation />
      <StatusBanner deviceId="WES2-92-3#14#2-FMT" />
      
      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Login Control */}
        <div className="mb-6">
          <LoginControl />
        </div>
        
        <div className="bg-navy-800 rounded-lg border border-navy-600 p-6">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center space-x-4">
              <h1 
                className="text-2xl font-bold"
                style={{
                  outline: 'none',
                  border: 'none',
                  boxShadow: 'none',
                  background: 'transparent',
                  padding: 0,
                  margin: 0
                }}
              >
                Cooling Unit Readings:
              </h1>
              <button
                onClick={toggleExpandAll}
                className="w-12 h-12 bg-gray-600/40 hover:bg-gray-500/60 rounded-lg flex items-center justify-center transition-all group"
                title={expandAll ? 'Collapse All' : 'Expand All'}
              >
                {expandAll ? (
                  <Minimize2 className="w-6 h-6 text-gray-300 group-hover:text-white group-hover:scale-110 transition-all" />
                ) : (
                  <Maximize2 className="w-6 h-6 text-gray-300 group-hover:text-white group-hover:scale-110 transition-all" />
                )}
              </button>
            </div>
            <button
              onClick={() => setLocation("/")}
              className="bg-navy-700 hover:bg-navy-600 border border-navy-600 hover:border-navy-500 rounded-lg px-4 py-2 text-white transition-all"
            >
              Back to Dashboard
            </button>
          </div>

          <div className="mb-6">
            <div className="text-sm text-gray-400">
              <span className="font-medium">Last updated:</span>
            </div>
            <div className="text-lg font-semibold text-white">
              {getCurrentTimestamp()}
            </div>
          </div>

          {/* Expandable Sections */}
          <div className="space-y-6">
            
            {/* States Section */}
            <div className="bg-navy-700 rounded-lg border border-navy-600">
              <div className="flex items-center justify-between p-6">
                <div className="flex items-center space-x-3">
                  <button
                    onClick={() => toggleSection('states')}
                    className="w-8 h-8 bg-gray-600/40 hover:bg-gray-500/60 rounded flex items-center justify-center transition-all"
                  >
                    {sections.states ? (
                      <Minimize2 className="w-4 h-4 text-gray-300" />
                    ) : (
                      <Maximize2 className="w-4 h-4 text-gray-300" />
                    )}
                  </button>
                  <Power className="w-8 h-8 text-green-400" />
                  <h3 className="text-xl font-bold text-white">States</h3>
                </div>
                <button
                  onClick={() => setLocation("/states")}
                  className="w-12 h-12 bg-green-500/30 hover:bg-green-500/50 rounded-lg flex items-center justify-center transition-all"
                >
                  <Eye className="w-6 h-6 text-green-300" />
                </button>
              </div>
              
              {sections.states && (
                <div className="px-6 pb-6">
                  <div className="flex flex-wrap gap-3">
                    {/* Machine */}
                    <div className={`flex items-center rounded-full px-4 py-2 ${
                      coolingConfig?.powerState ? 'bg-green-600' : 'bg-gray-600'
                    }`}>
                      <span className="text-white text-sm font-medium mr-2">MACHINE:</span>
                      <span className="text-white text-sm font-bold">
                        {coolingConfig?.powerState ? "ON" : "OFF"}
                      </span>
                    </div>

                    {/* Self-Check */}
                    <div className="flex items-center rounded-full px-4 py-2 bg-gray-600">
                      <span className="text-white text-sm font-medium mr-2">SELF-CHECK:</span>
                      <span className="text-white text-sm font-bold">OFF</span>
                    </div>

                    {/* Cooling */}
                    <div className={`flex items-center rounded-full px-4 py-2 ${
                      coolingConfig?.powerState ? 'bg-green-600' : 'bg-gray-600'
                    }`}>
                      <span className="text-white text-sm font-medium mr-2">COOLING:</span>
                      <span className="text-white text-sm font-bold">
                        {coolingConfig?.powerState ? "ON" : "OFF"}
                      </span>
                    </div>

                    {/* Heating */}
                    <div className="flex items-center rounded-full px-4 py-2 bg-gray-600">
                      <span className="text-white text-sm font-medium mr-2">HEATING:</span>
                      <span className="text-white text-sm font-bold">OFF</span>
                    </div>

                    {/* Dehumidifier */}
                    <div className="flex items-center rounded-full px-4 py-2 bg-gray-600">
                      <span className="text-white text-sm font-medium mr-2">DEHUMIDIFIER:</span>
                      <span className="text-white text-sm font-bold">OFF</span>
                    </div>

                    {/* Humidifier */}
                    <div className="flex items-center rounded-full px-4 py-2 bg-gray-600">
                      <span className="text-white text-sm font-medium mr-2">HUMIDIFIER:</span>
                      <span className="text-white text-sm font-bold">OFF</span>
                    </div>

                    {/* Alarm Active */}
                    <div className="flex items-center rounded-full px-4 py-2 bg-gray-600">
                      <span className="text-white text-sm font-medium mr-2">ALARM ACTIVE:</span>
                      <span className="text-white text-sm font-bold">NO</span>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Control Section */}
            <div className="bg-navy-700 rounded-lg border border-navy-600">
              <div className="flex items-center justify-between p-6">
                <div className="flex items-center space-x-3">
                  <button
                    onClick={() => toggleSection('control')}
                    className="w-8 h-8 bg-gray-600/40 hover:bg-gray-500/60 rounded flex items-center justify-center transition-all"
                  >
                    {sections.control ? (
                      <Minimize2 className="w-4 h-4 text-gray-300" />
                    ) : (
                      <Maximize2 className="w-4 h-4 text-gray-300" />
                    )}
                  </button>
                  <Settings className="w-8 h-8 text-blue-400" />
                  <h3 className="text-xl font-bold text-white">Control</h3>
                </div>
                <button
                  onClick={() => setLocation("/control")}
                  className="w-12 h-12 bg-blue-500/30 hover:bg-blue-500/50 rounded-lg flex items-center justify-center transition-all"
                >
                  <Eye className="w-6 h-6 text-blue-300" />
                </button>
              </div>
              
              {sections.control && (
                <div className="px-6 pb-6">
                  <div className="flex flex-wrap gap-3 mb-4">
                    {/* Machine */}
                    <div className={`flex items-center rounded-full px-4 py-2 ${
                      coolingConfig?.powerState ? 'bg-green-600' : 'bg-gray-600'
                    }`}>
                      <span className="text-white text-sm font-medium mr-2">MACHINE:</span>
                      <span className="text-white text-sm font-bold">
                        {coolingConfig?.powerState ? "ON" : "OFF"}
                      </span>
                    </div>

                    {/* Control Mode */}
                    <div className="flex items-center rounded-full px-4 py-2 bg-blue-600">
                      <span className="text-white text-sm font-medium mr-2">CONTROL MODE:</span>
                      <span className="text-white text-sm font-bold">
                        {coolingConfig?.controlMode?.toUpperCase().replace('-', ' ') || "SUPPLY AIR"}
                      </span>
                    </div>

                    {/* Target Temperature */}
                    <div className="flex items-center rounded-full px-4 py-2 bg-[transparent]">
                      <span className="text-white text-sm font-medium mr-2">TARGET TEMP:</span>
                      <span className="text-white text-sm font-bold">
                        {coolingConfig?.targetTemp?.toFixed(1) || "60.1"}°F
                      </span>
                    </div>
                  </div>
                  <div className="text-center">
                    <span className="text-orange-400 text-sm font-medium">Log in to modify controls</span>
                  </div>
                </div>
              )}
            </div>

            {/* Temperatures / Humidity Section */}
            <div className="bg-navy-700 rounded-lg border border-navy-600">
              <div className="flex items-center justify-between p-6">
                <div className="flex items-center space-x-3">
                  <button
                    onClick={() => toggleSection('temperatures')}
                    className="w-8 h-8 bg-gray-600/40 hover:bg-gray-500/60 rounded flex items-center justify-center transition-all"
                  >
                    {sections.temperatures ? (
                      <Minimize2 className="w-4 h-4 text-gray-300" />
                    ) : (
                      <Maximize2 className="w-4 h-4 text-gray-300" />
                    )}
                  </button>
                  <Thermometer className="w-8 h-8 text-orange-400" />
                  <h3 className="text-xl font-bold text-white">Temperatures / Humidity</h3>
                </div>
                <button
                  onClick={() => setLocation("/temperatures-humidity")}
                  className="w-12 h-12 bg-orange-500/30 hover:bg-orange-500/50 rounded-lg flex items-center justify-center transition-all"
                >
                  <Eye className="w-6 h-6 text-orange-300" />
                </button>
              </div>
              
              {sections.temperatures && (
                <div className="px-6 pb-6">
                  <div className="flex flex-wrap gap-3">
                    {/* Return Air Temperature */}
                    <div className="flex items-center rounded-full px-4 py-2 bg-orange-600">
                      <span className="text-white text-sm font-medium mr-2">RETURN AIR TEMP:</span>
                      <span className="text-white text-sm font-bold">
                        {sensorData?.returnAirTemp?.toFixed(1) || "62.4"}°F
                      </span>
                    </div>

                    {/* Return Air Humidity */}
                    <div className="flex items-center rounded-full px-4 py-2 bg-orange-600">
                      <span className="text-white text-sm font-medium mr-2">RETURN AIR HUMIDITY:</span>
                      <span className="text-white text-sm font-bold">
                        {sensorData?.returnAirHumidity || "20"}%
                      </span>
                    </div>

                    {/* Supply Air Temperature */}
                    <div className="flex items-center rounded-full px-4 py-2 bg-orange-600">
                      <span className="text-white text-sm font-medium mr-2">SUPPLY AIR TEMP:</span>
                      <span className="text-white text-sm font-bold">
                        {sensorData?.supplyAirTemp?.toFixed(1) || "63.0"}°F
                      </span>
                    </div>

                    {/* Supply Air Humidity */}
                    <div className="flex items-center rounded-full px-4 py-2 bg-gray-600">
                      <span className="text-white text-sm font-medium mr-2">SUPPLY AIR HUMIDITY:</span>
                      <span className="text-white text-sm font-bold">-%</span>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Fans / Motors Section */}
            <div className="bg-navy-700 rounded-lg border border-navy-600">
              <div className="flex items-center justify-between p-6">
                <div className="flex items-center space-x-3">
                  <button
                    onClick={() => toggleSection('fans')}
                    className="w-8 h-8 bg-gray-600/40 hover:bg-gray-500/60 rounded flex items-center justify-center transition-all"
                  >
                    {sections.fans ? (
                      <Minimize2 className="w-4 h-4 text-gray-300" />
                    ) : (
                      <Maximize2 className="w-4 h-4 text-gray-300" />
                    )}
                  </button>
                  <Fan className="w-8 h-8 text-purple-400" />
                  <h3 className="text-xl font-bold text-white">Fans / Motors</h3>
                </div>
                <button
                  onClick={() => setLocation("/fans-motors")}
                  className="w-12 h-12 bg-purple-500/30 hover:bg-purple-500/50 rounded-lg flex items-center justify-center transition-all"
                >
                  <Eye className="w-6 h-6 text-purple-300" />
                </button>
              </div>
              
              {sections.fans && (
                <div className="px-6 pb-6">
                  <div className="flex flex-wrap gap-3">
                    {/* Internal Fan */}
                    <div className="flex items-center rounded-full px-4 py-2 bg-purple-600">
                      <span className="text-white text-sm font-medium mr-2">INTERNAL FAN:</span>
                      <span className="text-white text-sm font-bold">
                        {sensorData?.internalFanRPM || "1,683"} RPM
                      </span>
                    </div>

                    {/* External Fan */}
                    <div className="flex items-center rounded-full px-4 py-2 bg-purple-600">
                      <span className="text-white text-sm font-medium mr-2">EXTERNAL FAN:</span>
                      <span className="text-white text-sm font-bold">1,451 RPM</span>
                    </div>

                    {/* Condenser Motor */}
                    <div className="flex items-center rounded-full px-4 py-2 bg-purple-600">
                      <span className="text-white text-sm font-medium mr-2">CONDENSER MOTOR:</span>
                      <span className="text-white text-sm font-bold">2,868 RPM</span>
                    </div>

                    {/* Internal Fan Status */}
                    <div className="flex items-center rounded-full px-4 py-2 bg-green-600">
                      <span className="text-white text-sm font-medium mr-2">INTERNAL STATUS:</span>
                      <span className="text-white text-sm font-bold">RUNNING</span>
                    </div>

                    {/* External Fan Status */}
                    <div className="flex items-center rounded-full px-4 py-2 bg-green-600">
                      <span className="text-white text-sm font-medium mr-2">EXTERNAL STATUS:</span>
                      <span className="text-white text-sm font-bold">RUNNING</span>
                    </div>

                    {/* Condenser Motor Status */}
                    <div className="flex items-center rounded-full px-4 py-2 bg-green-600">
                      <span className="text-white text-sm font-medium mr-2">CONDENSER STATUS:</span>
                      <span className="text-white text-sm font-bold">RUNNING</span>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Other Metrics Section */}
            <div className="bg-navy-700 rounded-lg border border-navy-600">
              <div className="flex items-center justify-between p-6">
                <div className="flex items-center space-x-3">
                  <button
                    onClick={() => toggleSection('other')}
                    className="w-8 h-8 bg-gray-600/40 hover:bg-gray-500/60 rounded flex items-center justify-center transition-all"
                  >
                    {sections.other ? (
                      <Minimize2 className="w-4 h-4 text-gray-300" />
                    ) : (
                      <Maximize2 className="w-4 h-4 text-gray-300" />
                    )}
                  </button>
                  <Activity className="w-8 h-8 text-cyan-400" />
                  <h3 className="text-xl font-bold text-white">Other Metrics</h3>
                </div>
                <button
                  onClick={() => setLocation("/other-metrics")}
                  className="w-12 h-12 bg-cyan-500/30 hover:bg-cyan-500/50 rounded-lg flex items-center justify-center transition-all"
                >
                  <Eye className="w-6 h-6 text-cyan-300" />
                </button>
              </div>
              
              {sections.other && (
                <div className="px-6 pb-6">
                  <div className="flex flex-wrap gap-3">
                    {/* AC Voltage */}
                    <div className="flex items-center rounded-full px-4 py-2 bg-cyan-600">
                      <span className="text-white text-sm font-medium mr-2">AC VOLTAGE:</span>
                      <span className="text-white text-sm font-bold">207 VAC</span>
                    </div>

                    {/* Compressor Heater */}
                    <div className="flex items-center rounded-full px-4 py-2 bg-gray-600">
                      <span className="text-white text-sm font-medium mr-2">COMPRESSOR HEATER:</span>
                      <span className="text-white text-sm font-bold">0 A</span>
                    </div>

                    {/* EEV Position */}
                    <div className="flex items-center rounded-full px-4 py-2 bg-cyan-600">
                      <span className="text-white text-sm font-medium mr-2">EEV POSITION:</span>
                      <span className="text-white text-sm font-bold">300</span>
                    </div>

                    {/* Low Pressure */}
                    <div className="flex items-center rounded-full px-4 py-2 bg-cyan-600">
                      <span className="text-white text-sm font-medium mr-2">LOW PRESSURE:</span>
                      <span className="text-white text-sm font-bold">15.4 Bar</span>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Alarm Logs Section */}
            <div className="bg-navy-700 rounded-lg border border-navy-600">
              <div className="flex items-center justify-between p-6">
                <div className="flex items-center space-x-3">
                  <button
                    onClick={() => toggleSection('alarms')}
                    className="w-8 h-8 bg-gray-600/40 hover:bg-gray-500/60 rounded flex items-center justify-center transition-all"
                  >
                    {sections.alarms ? (
                      <Minimize2 className="w-4 h-4 text-gray-300" />
                    ) : (
                      <Maximize2 className="w-4 h-4 text-gray-300" />
                    )}
                  </button>
                  <AlertTriangle className="w-8 h-8 text-yellow-400" />
                  <h3 className="text-xl font-bold text-white">Alarm Logs</h3>
                </div>
                <button
                  onClick={() => setLocation("/alarm-logs")}
                  className="w-12 h-12 bg-yellow-500/30 hover:bg-yellow-500/50 rounded-lg flex items-center justify-center transition-all"
                >
                  <Eye className="w-6 h-6 text-yellow-300" />
                </button>
              </div>
              
              {sections.alarms && (
                <div className="px-6 pb-6">
                  <div className="flex flex-wrap gap-3 mb-4">
                    {/* Alarm Entries */}
                    <div className="flex items-center rounded-full px-4 py-2 bg-yellow-600">
                      <span className="text-white text-sm font-medium mr-2">ALARM ENTRIES:</span>
                      <span className="text-white text-sm font-bold">67 (+1)</span>
                    </div>

                    {/* Latest Alarm */}
                    <div className="flex items-center rounded-full px-4 py-2 bg-yellow-600">
                      <span className="text-white text-sm font-medium mr-2">LATEST:</span>
                      <span className="text-white text-sm font-bold">DOOR OPEN</span>
                    </div>

                    {/* Status */}
                    <div className="flex items-center rounded-full px-4 py-2 bg-red-600">
                      <span className="text-white text-sm font-medium mr-2">STATUS:</span>
                      <span className="text-white text-sm font-bold">ONGOING</span>
                    </div>
                  </div>
                  <div className="text-center">
                    <span className="text-yellow-400 text-sm font-medium">2025-07-21 10:57:02</span>
                  </div>
                </div>
              )}
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}