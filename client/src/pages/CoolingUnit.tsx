import { useQuery } from "@tanstack/react-query";
import { useState } from "react";
import { ChevronDown, ChevronRight, Eye, Maximize2, Minimize2 } from "lucide-react";
import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import HeaderNavigation from "../components/HeaderNavigation";
import StatusBanner from "../components/StatusBanner";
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
    states: false,
    temperatures: false,
    fans: false,
    other: false,
  });

  const [expandAll, setExpandAll] = useState(false);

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
      temperatures: newExpandState,
      fans: newExpandState,
      other: newExpandState,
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
        <div className="bg-navy-800 rounded-lg border border-navy-600 p-6">
          <div className="flex items-center justify-between mb-6">
            <h1 className="text-2xl font-bold">Cooling Unit Readings:</h1>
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

          <div className="mb-6">
            <div className="text-sm text-gray-400">
              <span className="font-medium">Last updated:</span>
            </div>
            <div className="text-lg font-semibold text-white">
              {getCurrentTimestamp()}
            </div>
          </div>

          {/* States Section */}
          <SectionHeader title="States" sectionKey="states" route="/states">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <MetricCard label="Machine" value={coolingConfig?.powerState ? "ON" : "OFF"} />
              <MetricCard label="Self-Check" value="OFF" />
              <MetricCard label="Cooling" value={coolingConfig?.powerState ? "ON" : "OFF"} />
              <MetricCard label="Heating" value="OFF" />
              <MetricCard label="Dehumidifier" value="OFF" />
              <MetricCard label="Humidifier" value="OFF" />
              <MetricCard label="Dry Contact Alarming" value="OFF" />
            </div>
          </SectionHeader>

          {/* Temperatures / Humidity Section */}
          <SectionHeader title="Temperatures / Humidity" sectionKey="temperatures" route="/temperatures-humidity">
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              <MetricCard 
                label="Return Air Temp" 
                value={sensorData?.returnAirTemp?.toFixed(1) || "0.0"} 
                unit="°F" 
              />
              <MetricCard 
                label="Return Air Humidity" 
                value={sensorData?.returnAirHumidity || "0"} 
                unit="%" 
              />
              <MetricCard 
                label="Supply Air Temp" 
                value={sensorData?.supplyAirTemp?.toFixed(1) || "0.0"} 
                unit="°F" 
              />
              <MetricCard 
                label="Supply Air Humidity" 
                value={sensorData?.supplyAirHumidity || "0"} 
                unit="%" 
              />
              <MetricCard label="Discharge Temp" value="0.0" unit="°F" />
              <MetricCard label="Suction Temp" value="0.0" unit="°F" />
              <MetricCard label="Evaporator Temp" value="0.0" unit="°F" />
              <MetricCard label="Condenser Temp" value="0.0" unit="°F" />
              <MetricCard label="Outdoor Temp" value="0.0" unit="°F" />
            </div>
          </SectionHeader>

          {/* Fans / Motors Section */}
          <SectionHeader title="Fans / Motors" sectionKey="fans" route="/fans-motors">
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              <MetricCard 
                label="Internal Fan (RPM)" 
                value={sensorData?.internalFanRPM || "0"} 
              />
              <MetricCard 
                label="External Fan (RPM)" 
                value={sensorData?.externalFanRPM || "0"} 
              />
              <MetricCard 
                label="Condenser Motor (RPM)" 
                value={sensorData?.condenserMotorRPM || "0"} 
              />
            </div>
          </SectionHeader>

          {/* Other Metrics Section */}
          <SectionHeader title="Other Metrics" sectionKey="other" route="/other-metrics">
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              <MetricCard label="AC Voltage (VAC)" value="0.0" />
              <MetricCard label="Compressor Heater Current (A)" value="0.00" />
              <MetricCard label="EEV Position" value="0" />
            </div>
          </SectionHeader>
        </div>
      </div>
    </div>
  );
}