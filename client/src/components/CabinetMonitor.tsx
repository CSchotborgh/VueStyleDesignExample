import { Button } from "@/components/ui/button";
import { Download } from "lucide-react";
import type { SensorSignals, Event } from "@shared/schema";

interface CabinetMonitorProps {
  sensorSignals?: SensorSignals;
  events: Event[];
  eventsCount: number;
}

export default function CabinetMonitor({ sensorSignals, events, eventsCount }: CabinetMonitorProps) {
  /**
   * Timestamp formatting utility for consistent date-time display
   * 
   * Converts Date objects or ISO strings to standardized format for the dashboard.
   * Uses ISO string parsing with space separator for improved readability.
   * 
   * Format: YYYY-MM-DD HH:MM:SS (24-hour format)
   * Example: "2025-01-29 21:45:32"
   * 
   * Critical for maintaining consistent time display across events log,
   * system status updates, and configuration timestamps.
   * 
   * @param timestamp - Date object or ISO string to format
   * @returns Formatted timestamp string in YYYY-MM-DD HH:MM:SS format
   */
  const formatTimestamp = (timestamp: Date | string) => {
    const date = new Date(timestamp);
    return date.toISOString().slice(0, 19).replace('T', ' ');
  };

  /**
   * Text file export function for events log data
   * 
   * Creates a professionally formatted plain text file with:
   * - System branding header (ENCONNEX EDGERACK)
   * - Export timestamp for audit trail
   * - Visual separators for readability
   * - Structured event data with consistent formatting
   * - Automatic filename with current date
   * 
   * Uses Blob API and programmatic download for client-side file generation.
   * No server interaction required, ensuring fast export capability.
   * 
   * File format includes:
   * - 80-character separator lines
   * - 40-character event dividers
   * - Complete event metadata (timestamp, requester, target, type, description)
   */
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

  /**
   * CSV file export function for events log data
   * 
   * Generates comma-separated values file compatible with Excel, Google Sheets,
   * and other data analysis tools. Includes proper CSV formatting:
   * - Header row with column names
   * - Quoted field values to handle commas in content
   * - Standardized timestamp formatting
   * - Automatic filename with current date
   * 
   * Ideal for:
   * - Data analysis and reporting
   * - Import into spreadsheet applications
   * - Long-term archival storage
   * - Integration with external monitoring systems
   * 
   * Uses proper MIME type (text/csv) for browser compatibility.
   */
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

  /**
   * Sensor status color classification for safety monitoring
   * 
   * Determines appropriate warning level colors for sensor readings.
   * Industrial safety systems use inverted logic where sensors typically
   * show "OK" or "CLOSED" for normal states.
   * 
   * Color Logic:
   * - Success (Green): Normal operational state - sensors showing safe values
   * - Warning (Yellow/Orange): Alert condition - sensors detecting potential issues
   * 
   * Boolean Sensor Logic:
   * - true: Sensor activated (potential alarm condition) → Warning color
   * - false: Sensor normal (safe condition) → Success color
   * 
   * String Sensor Logic:
   * - "OK" or "CLOSED": Normal operational state → Success color
   * - Any other value: Potential issue detected → Warning color
   * 
   * @param value - Sensor reading as boolean or string
   * @returns CSS class string for appropriate status color
   */
  const getSensorStatus = (value: string | boolean) => {
    if (typeof value === 'boolean') {
      return value ? 'text-warning' : 'text-success';
    }
    return value === 'OK' || value === 'CLOSED' ? 'text-success' : 'text-warning';
  };

  /**
   * Sensor value formatting for consistent display across sensor types
   * 
   * Standardizes sensor value presentation based on sensor type and data format.
   * Handles different sensor data types with appropriate human-readable formats.
   * 
   * Formatting Rules:
   * - alarmActivated: Boolean → "Yes"/"No" for clear alarm status indication
   * - doorSensor/waterSensor/smokeSensor: Pass-through for status strings ("OK", "CLOSED", etc.)
   * - Default: Pass-through for any unspecified sensor types
   * 
   * Ensures consistent user experience across all sensor displays while
   * maintaining flexibility for future sensor types.
   * 
   * @param key - Sensor identifier string
   * @param value - Raw sensor value (boolean, string, or other)
   * @returns Formatted display value appropriate for the sensor type
   */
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
                <div className="text-lg font-extralight text-[#77d96a]">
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