import { useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { ChevronRight, Settings, ChevronDown, ChevronUp, Power, Zap } from "lucide-react";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import LoginControl from "./LoginControl";
import type { CoolingUnitConfig, SensorData } from "@shared/schema";

interface CoolingUnitControlProps {
  coolingConfig?: CoolingUnitConfig;
  sensorData?: SensorData;
}

export default function CoolingUnitControl({ coolingConfig, sensorData }: CoolingUnitControlProps) {
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const [isModifyingTarget, setIsModifyingTarget] = useState(false);
  const [newTarget, setNewTarget] = useState(coolingConfig?.targetTemp || 60.1);
  const [isExpanded, setIsExpanded] = useState(true);
  const [machineControlEnabled, setMachineControlEnabled] = useState(false);
  const [powerControlEnabled, setPowerControlEnabled] = useState(false);

  const updateConfigMutation = useMutation({
    mutationFn: async (updates: Partial<CoolingUnitConfig>) => {
      const response = await apiRequest("PATCH", "/api/cooling-unit/config", updates);
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/dashboard"] });
      toast({
        title: "Configuration Updated",
        description: "Cooling unit configuration has been successfully updated.",
      });
    },
    onError: () => {
      toast({
        title: "Update Failed",
        description: "Failed to update cooling unit configuration.",
        variant: "destructive",
      });
    },
  });

  const handlePowerToggle = (checked: boolean) => {
    updateConfigMutation.mutate({ powerState: checked });
  };

  const handleControlModeChange = (value: string) => {
    updateConfigMutation.mutate({ controlMode: value });
  };

  const handleTargetModify = () => {
    updateConfigMutation.mutate({ targetTemp: newTarget });
    setIsModifyingTarget(false);
  };

  const formatTimestamp = (timestamp: Date | string) => {
    const date = new Date(timestamp);
    return date.toISOString().slice(0, 19).replace('T', ' ');
  };

  const realTimeMetrics = [
    { label: "RETURN AIR TEMP (°F)", value: sensorData?.returnAirTemp?.toFixed(1) || "0.0" },
    { label: "RETURN AIR HUMIDITY", value: sensorData?.returnAirHumidity ? `${sensorData.returnAirHumidity}%` : "0%" },
    { label: "SUPPLY AIR TEMP (°F)", value: sensorData?.supplyAirTemp?.toFixed(1) || "0.0" },
    { label: "SUPPLY AIR HUMIDITY", value: sensorData?.supplyAirHumidity ? `${sensorData.supplyAirHumidity}%` : "-%"},
    { label: "INTERNAL FAN (RPM)", value: sensorData?.internalFanRPM?.toString() || "0" },
  ];

  const additionalMetrics = [
    { label: "EXTERNAL FAN (RPM)", value: sensorData?.externalFanRPM?.toString() || "0" },
    { label: "CONDENSER MOTOR (RPM)", value: sensorData?.condenserMotorRPM?.toString() || "0" },
  ];

  return (
    <div className="bg-navy-800 rounded-lg border border-navy-600 p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-bold">Cooling Unit</h2>
        <div className="flex items-center space-x-2">
          <span className={`px-2 py-1 text-white text-xs font-bold rounded ${
            coolingConfig?.powerState ? 'bg-success' : 'bg-gray-600'
          }`}>
            {coolingConfig?.powerState ? 'ON' : 'OFF'}
          </span>
          <span className="px-2 py-1 bg-info text-white text-xs font-bold rounded capitalize">
            {coolingConfig?.controlMode?.replace('-', ' ') || 'Supply Air'}
          </span>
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
      </div>

      {isExpanded && (
        <>
          <div className="text-center mb-6">
            <div className="text-sm text-gray-400 mb-1">
              LAST UPDATED: <span>{coolingConfig?.lastUpdated ? formatTimestamp(coolingConfig.lastUpdated) : 'Never'}</span>
            </div>
            <div className="text-sm text-success font-medium">MODBUS: Connected</div>
          </div>

          {/* Controls */}
          <div className="mb-8">
            <h3 className="text-sm font-semibold text-gray-300 mb-4 uppercase tracking-wide">
              CONTROLS
            </h3>
            <div className="grid grid-cols-2 xl:grid-cols-3 gap-6">
              <div>
                <label className="block text-xs font-medium text-gray-400 mb-2 uppercase">
                  POWER:
                </label>
                <div className="flex items-center space-x-2">
                  <Switch
                    checked={coolingConfig?.powerState || false}
                    onCheckedChange={handlePowerToggle}
                    disabled={updateConfigMutation.isPending}
                    className="data-[state=checked]:bg-success"
                  />
                  <span className={`text-sm font-medium ${
                    coolingConfig?.powerState ? 'text-success' : 'text-gray-400'
                  }`}>
                    {coolingConfig?.powerState ? 'ON' : 'OFF'}
                  </span>
                </div>
              </div>
              
              <div>
                <label className="block text-xs font-medium text-gray-400 mb-2 uppercase">
                  CONTROL MODE:
                </label>
                <Select
                  value={coolingConfig?.controlMode || "supply-air"}
                  onValueChange={handleControlModeChange}
                  disabled={updateConfigMutation.isPending}
                >
                  <SelectTrigger className="bg-navy-700 border-navy-600 text-white">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent className="bg-navy-700 border-navy-600">
                    <SelectItem value="supply-air">Supply Air</SelectItem>
                    <SelectItem value="return-air">Return Air</SelectItem>
                    <SelectItem value="mixed-air">Mixed Air</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <label className="block text-xs font-medium text-gray-400 mb-2 uppercase">
                  SUPPLY AIR TARGET (°F):
                </label>
                <div className="flex items-center space-x-2">
                  {isModifyingTarget ? (
                    <div className="flex items-center space-x-2">
                      <input
                        type="number"
                        value={newTarget}
                        onChange={(e) => setNewTarget(parseFloat(e.target.value))}
                        className="w-16 bg-navy-700 border border-navy-600 text-white rounded px-2 py-1 text-sm"
                        step="0.1"
                      />
                      <Button
                        size="sm"
                        onClick={handleTargetModify}
                        disabled={updateConfigMutation.isPending}
                        className="bg-success hover:bg-green-600 text-white text-xs"
                      >
                        Set
                      </Button>
                      <Button
                        size="sm"
                        variant="ghost"
                        onClick={() => setIsModifyingTarget(false)}
                        className="text-gray-400 text-xs"
                      >
                        Cancel
                      </Button>
                    </div>
                  ) : (
                    <>
                      <span className="text-2xl font-bold text-white">
                        {coolingConfig?.targetTemp?.toFixed(1) || '60.1'}
                      </span>
                      <Button
                        size="sm"
                        onClick={() => setIsModifyingTarget(true)}
                        className="bg-info text-white px-3 py-1 rounded text-xs font-medium hover:bg-blue-600 transition-colors"
                      >
                        <Settings className="w-3 h-3 mr-1" />
                        Modify
                      </Button>
                    </>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Actively Controlling */}
          <div className="mb-8">
            <h3 className="text-sm font-semibold text-gray-300 mb-4 uppercase tracking-wide">
              ACTIVELY CONTROLLING
            </h3>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Machine Control */}
              <div>
                <label className="block text-xs font-medium text-gray-400 mb-2 uppercase">
                  MACHINE:
                </label>
                <div className="flex items-center space-x-2">
                  <Switch
                    checked={machineControlEnabled}
                    onCheckedChange={setMachineControlEnabled}
                    className="data-[state=checked]:bg-success"
                  />
                  <div className="flex items-center space-x-1">
                    <Power className={`w-4 h-4 ${machineControlEnabled ? 'text-success' : 'text-gray-400'}`} />
                    <span className={`text-sm font-medium ${
                      machineControlEnabled ? 'text-success' : 'text-gray-400'
                    }`}>
                      {machineControlEnabled ? 'ON' : 'OFF'}
                    </span>
                  </div>
                </div>
              </div>

              {/* Power Control */}
              <div>
                <label className="block text-xs font-medium text-gray-400 mb-2 uppercase">
                  POWER:
                </label>
                <div className="flex items-center space-x-2">
                  <Switch
                    checked={powerControlEnabled}
                    onCheckedChange={setPowerControlEnabled}
                    className="data-[state=checked]:bg-success"
                  />
                  <div className="flex items-center space-x-1">
                    <Zap className={`w-4 h-4 ${powerControlEnabled ? 'text-success' : 'text-gray-400'}`} />
                    <span className={`text-sm font-medium ${
                      powerControlEnabled ? 'text-success' : 'text-gray-400'
                    }`}>
                      {powerControlEnabled ? 'ON' : 'OFF'}
                    </span>
                  </div>
                </div>
              </div>

              {/* Login Control */}
              <LoginControl />
            </div>
          </div>

          {/* Real Time Data */}
          <div>
            <h3 className="text-sm font-semibold text-gray-300 mb-4 uppercase tracking-wide">
              REAL TIME DATA
            </h3>
            <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 mb-4">
              {realTimeMetrics.map((metric) => (
                <div 
                  key={metric.label} 
                  className="bg-navy-700 rounded-lg p-4 border border-navy-600 text-center"
                >
                  <div className="text-xs font-medium text-gray-400 mb-1 uppercase">
                    {metric.label}
                  </div>
                  <div className="text-3xl font-bold text-white">
                    {metric.value}
                  </div>
                </div>
              ))}
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              {additionalMetrics.map((metric) => (
                <div 
                  key={metric.label} 
                  className="bg-navy-700 rounded-lg p-4 border border-navy-600 text-center"
                >
                  <div className="text-xs font-medium text-gray-400 mb-1 uppercase">
                    {metric.label}
                  </div>
                  <div className="text-3xl font-bold text-white">
                    {metric.value}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </>
      )}
    </div>
  );
}