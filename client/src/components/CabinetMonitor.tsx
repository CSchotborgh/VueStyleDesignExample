import { Button } from "@/components/ui/button";
import { Download } from "lucide-react";
import type { SensorSignals, Event } from "@shared/schema";

interface CabinetMonitorProps {
  sensorSignals?: SensorSignals;
  events: Event[];
  eventsCount: number;
}

export default function CabinetMonitor({ sensorSignals, events, eventsCount }: CabinetMonitorProps) {
  const formatTimestamp = (timestamp: Date | string) => {
    const date = new Date(timestamp);
    return date.toISOString().slice(0, 19).replace('T', ' ');
  };

  const downloadAsText = () => {
    const header = "ENCONNEX EDGERACK - Events Log Export\n";
    const exportTime = `Export Time: ${formatTimestamp(new Date())}\n`;
    const separator = "=".repeat(80) + "\n";
    
    const content = events.map(event => 
      `Timestamp: ${formatTimestamp(event.timestamp)}\n` +
      `Requester: ${event.requester}\n` +
      `Target: ${event.target}\n` +
      `Type: ${event.type}\n` +
      `Event: ${event.description}\n` +
      "-".repeat(40)
    ).join("\n");

    const fullContent = header + exportTime + separator + content;
    
    const blob = new Blob([fullContent], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `events-log-${new Date().toISOString().slice(0, 10)}.txt`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const downloadAsCSV = () => {
    const headers = ['Timestamp', 'Requester', 'Target', 'Type', 'Event'];
    const csvContent = [
      headers.join(','),
      ...events.map(event => [
        `"${formatTimestamp(event.timestamp)}"`,
        `"${event.requester}"`,
        `"${event.target}"`,
        `"${event.type}"`,
        `"${event.description}"`
      ].join(','))
    ].join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `events-log-${new Date().toISOString().slice(0, 10)}.csv`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const getSensorStatus = (value: string | boolean) => {
    if (typeof value === 'boolean') {
      return value ? 'text-warning' : 'text-success';
    }
    return value === 'OK' || value === 'CLOSED' ? 'text-success' : 'text-warning';
  };

  const formatSensorValue = (key: string, value: any) => {
    switch (key) {
      case 'alarmActivated':
        return value ? 'Yes' : 'No';
      case 'doorSensor':
      case 'waterSensor':
      case 'smokeSensor':
        return value;
      default:
        return value;
    }
  };

  const sensorLabels = {
    alarmActivated: 'ALARM ACTIVATED:',
    doorSensor: 'DOOR SENSOR:',
    waterSensor: 'WATER SENSOR:',
    smokeSensor: 'SMOKE SENSOR:'
  };

  return (
    <div className="bg-navy-800 rounded-lg border border-navy-600 p-6">
      <h2 className="text-xl font-bold mb-6">Cabinet</h2>
      {/* Signals from Cooling Unit */}
      <div className="mb-8">
        <h3 className="text-sm font-semibold text-gray-300 mb-4 uppercase tracking-wide">
          SIGNALS FROM COOLING UNIT
        </h3>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {sensorSignals && Object.entries(sensorSignals).map(([key, value]) => {
            if (key === 'id' || key === 'lastUpdated') return null;
            
            return (
              <div key={key} className="bg-navy-700 rounded-lg p-4 border border-navy-600">
                <div className="text-xs font-medium text-gray-400 mb-1 uppercase">
                  {sensorLabels[key as keyof typeof sensorLabels]}
                </div>
                <div className={`text-lg font-bold ${getSensorStatus(value as string | boolean)}`}>
                  {formatSensorValue(key, value)}
                </div>
              </div>
            );
          })}
        </div>
      </div>
      {/* Events Log */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-sm font-semibold text-gray-300 uppercase tracking-wide">
            EVENTS LOG
          </h3>
          <div className="flex items-center space-x-4 text-sm text-gray-400">
            <span className="text-blue-400 font-medium" style={{
              outline: 'none',
              border: 'none',
              boxShadow: 'none',
              background: 'transparent',
              padding: 0,
              margin: 0
            }}>
              Log Entries: {eventsCount}
            </span>
            <div className="flex space-x-2">
              <Button 
                size="sm" 
                onClick={downloadAsText}
                className="bg-info text-white px-3 py-1 rounded text-xs font-medium hover:bg-blue-600 transition-colors"
              >
                <Download className="w-3 h-3 mr-1" />
                TXT
              </Button>
              <Button 
                size="sm" 
                onClick={downloadAsCSV}
                className="bg-success text-white px-3 py-1 rounded text-xs font-medium hover:bg-green-600 transition-colors"
              >
                <Download className="w-3 h-3 mr-1" />
                CSV
              </Button>
            </div>
          </div>
        </div>
        
        <div className="bg-navy-700 rounded-lg overflow-hidden border border-navy-600">
          <div className="grid grid-cols-6 gap-4 p-3 bg-navy-600 text-xs font-semibold text-gray-300 uppercase tracking-wide">
            <div className="text-[#f8fafc]">TIMESTAMP</div>
            <div className="text-[#f8fafc]">REQUESTER</div>
            <div className="text-[#f8fafc]">TARGET</div>
            <div className="text-[#f8fafc]">TYPE</div>
            <div className="col-span-2 text-[#f8fafc]">EVENT</div>
          </div>
          
          <div className="max-h-96 overflow-y-auto">
            {events.map((event) => (
              <div 
                key={event.id} 
                className="grid grid-cols-6 gap-4 p-3 border-b border-navy-600 last:border-b-0 text-sm transition-colors"
              >
                <div className="text-gray-300">{formatTimestamp(event.timestamp)}</div>
                <div className="text-white">{event.requester}</div>
                <div className="text-white">{event.target}</div>
                <div className="text-white">{event.type}</div>
                <div className="col-span-2 text-white">{event.description}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}