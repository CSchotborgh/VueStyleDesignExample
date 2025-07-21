import { useQuery } from "@tanstack/react-query";
import { ArrowLeft, Minimize2, RefreshCw } from "lucide-react";
import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import HeaderNavigation from "../components/HeaderNavigation";
import StatusBanner from "../components/StatusBanner";
import { useState } from "react";

interface AlarmEntry {
  timestamp: string;
  description: string;
  duration: string;
  status?: 'ongoing' | 'closed' | 'active';
}

export default function AlarmLogs() {
  const [, setLocation] = useLocation();
  const [isExpanded, setIsExpanded] = useState(true);

  const { data: dashboardData, isLoading, refetch } = useQuery({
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

  // Mock alarm data based on the attached file
  const alarmEntries: AlarmEntry[] = [
    { timestamp: "2025-07-21 10:57:02", description: "Door Open Alarm", duration: "", status: "ongoing" },
    { timestamp: "2025-07-21 10:46:23", description: "Door Open Alarm", duration: "10 min 38 sec", status: "closed" },
    { timestamp: "2025-07-21 10:28:21", description: "Door Open Alarm", duration: "16 sec" },
    { timestamp: "2025-07-21 10:21:32", description: "Door Open Alarm", duration: "5 min 23 sec", status: "closed" },
    { timestamp: "2025-07-21 10:01:35", description: "Door Open Alarm", duration: "19 min 56 sec", status: "closed" },
    { timestamp: "2025-07-21 09:42:46", description: "Door Open Alarm", duration: "18 min 48 sec", status: "closed" },
    { timestamp: "2025-07-21 08:12:48", description: "Door Open Alarm", duration: "1 min 13 sec" },
    { timestamp: "2025-07-16 15:57:20", description: "Door Open Alarm", duration: "11 sec" },
    { timestamp: "2025-07-16 15:56:18", description: "Door Open Alarm", duration: "12 sec" },
    { timestamp: "2025-07-16 15:55:23", description: "Door Open Alarm", duration: "23 sec" },
    { timestamp: "2025-07-08 09:20:47", description: "Door Open Alarm", duration: "27 sec" },
    { timestamp: "2025-07-08 09:01:44", description: "Door Open Alarm", duration: "13 sec" },
    { timestamp: "2025-07-08 08:41:55", description: "Door Open Alarm", duration: "14 sec" },
    { timestamp: "2025-05-28 09:33:55", description: "Door Open Alarm", duration: "9 min 25 sec", status: "closed" },
    { timestamp: "2025-05-28 09:30:58", description: "Door Open Alarm", duration: "2 min 56 sec", status: "closed" },
    { timestamp: "2025-05-28 09:30:02", description: "Door Open Alarm", duration: "55 sec", status: "closed" },
    { timestamp: "2025-05-28 09:28:57", description: "Door Open Alarm", duration: "1 min 4 sec", status: "closed" },
    { timestamp: "2025-05-28 09:28:22", description: "Door Open Alarm", duration: "34 sec", status: "closed" },
    { timestamp: "2025-05-28 09:24:15", description: "Door Open Alarm", duration: "2 min 46 sec" },
    { timestamp: "2025-05-27 14:13:35", description: "Door Open Alarm", duration: "24 sec" },
    { timestamp: "2025-05-21 14:48:52", description: "Door Open Alarm", duration: "3 min 49 sec" },
    { timestamp: "2025-04-24 10:37:44", description: "Door Open Alarm", duration: "652 hr 11 min 7 sec", status: "closed" },
    { timestamp: "2025-04-24 10:32:33", description: "Door Open Alarm", duration: "4 min 14 sec" },
    { timestamp: "2025-04-24 10:18:46", description: "Door Open Alarm", duration: "13 min 12 sec" },
    { timestamp: "2025-04-17 20:23:32", description: "Low Return Air Humidity Alarm", duration: "60 hr 45 min 4 sec" },
    { timestamp: "2025-04-13 19:24:40", description: "Low Return Air Humidity Alarm", duration: "17 hr 45 min 46 sec" },
    { timestamp: "2025-03-26 12:30:25", description: "Door Open Alarm", duration: "12 sec" },
    { timestamp: "2025-03-19 15:12:07", description: "Door Open Alarm", duration: "39 sec" },
    { timestamp: "2025-03-18 13:12:12", description: "Door Open Alarm", duration: "25 hr 55 min 21 sec" },
    { timestamp: "2025-03-17 14:33:50", description: "Door Open Alarm", duration: "1 hr 5 min 16 sec", status: "closed" },
    { timestamp: "2025-03-17 14:23:37", description: "Door Open Alarm", duration: "22 sec" },
    { timestamp: "2025-03-17 11:00:48", description: "Door Open Alarm", duration: "15 sec" },
    { timestamp: "2025-03-17 10:16:39", description: "Door Open Alarm", duration: "33 min 43 sec", status: "closed" },
    { timestamp: "2025-03-17 10:14:13", description: "Door Open Alarm", duration: "11 sec" },
    { timestamp: "2025-03-11 12:59:32", description: "Door Open Alarm", duration: "59 min 55 sec", status: "closed" },
    { timestamp: "2025-02-18 11:57:34", description: "Door Open Alarm", duration: "3 min 28 sec" },
    { timestamp: "2025-02-18 10:50:33", description: "Door Open Alarm", duration: "36 min 27 sec" },
    { timestamp: "2025-02-18 10:42:56", description: "Door Open Alarm", duration: "41 sec" },
    { timestamp: "2025-02-11 12:48:17", description: "Door Open Alarm", duration: "24 sec" },
    { timestamp: "2025-02-11 12:14:06", description: "Door Open Alarm", duration: "", status: "closed" },
    { timestamp: "2025-02-11 12:10:43", description: "Door Open Alarm", duration: "3 min 23 sec", status: "closed" },
    { timestamp: "2025-02-11 12:07:03", description: "Door Open Alarm", duration: "3 min 38 sec", status: "closed" },
    { timestamp: "2025-02-11 12:02:19", description: "Door Open Alarm", duration: "4 min 43 sec", status: "closed" },
    { timestamp: "2025-02-11 11:50:40", description: "Door Open Alarm", duration: "11 min 39 sec", status: "closed" },
    { timestamp: "2025-02-11 11:25:10", description: "Door Open Alarm", duration: "48 min 49 sec", status: "closed" },
    { timestamp: "2025-02-11 11:14:00", description: "Door Open Alarm", duration: "36 min 39 sec", status: "closed" },
    { timestamp: "2025-02-10 17:42:57", description: "Door Open Alarm", duration: "12 sec" },
    { timestamp: "2025-02-10 17:35:01", description: "Door Open Alarm", duration: "3 min 17 sec" },
    { timestamp: "2025-02-10 17:21:03", description: "Door Open Alarm", duration: "14 sec" },
    { timestamp: "2025-02-10 17:07:25", description: "Door Open Alarm", duration: "5 min 2 sec" },
    { timestamp: "2025-02-10 17:06:14", description: "Inverter Compressor Fault", duration: "5 min 2 sec" },
    { timestamp: "2025-02-10 17:01:32", description: "Door Open Alarm", duration: "12 sec" },
    { timestamp: "2025-02-07 11:10:49", description: "Inverter Compressor Fault", duration: "5 min 1 sec" },
    { timestamp: "2025-02-07 08:56:09", description: "Inverter Compressor Fault", duration: "5 min 2 sec" },
    { timestamp: "2025-02-07 07:31:31", description: "Inverter Compressor Fault", duration: "1 hr 19 min 51 sec" },
    { timestamp: "2025-02-07 07:22:52", description: "Inverter Compressor Fault", duration: "5 min 1 sec" },
    { timestamp: "2025-02-07 07:14:12", description: "Inverter Compressor Fault", duration: "5 min 1 sec" },
    { timestamp: "2025-02-06 09:17:49", description: "Inverter Compressor Fault", duration: "21 hr 53 min 4 sec" },
    { timestamp: "2025-02-06 09:09:09", description: "Inverter Compressor Fault", duration: "5 min 1 sec" },
    { timestamp: "2025-02-06 09:00:28", description: "Inverter Compressor Fault", duration: "5 min 2 sec" },
    { timestamp: "2025-02-06 08:55:26", description: "Door Open Alarm", duration: "1 min 1 sec" },
    { timestamp: "2025-02-05 12:03:25", description: "Inverter Compressor Fault", duration: "20 hr 53 min 45 sec" },
    { timestamp: "2025-02-05 11:31:29", description: "Inverter Compressor Fault", duration: "31 min 56 sec", status: "closed" },
    { timestamp: "2025-02-05 08:48:14", description: "Inverter Compressor Fault", duration: "2 hr 43 min 15 sec", status: "closed" },
    { timestamp: "2025-02-05 08:04:06", description: "Inverter Compressor Fault", duration: "43 min 17 sec", status: "closed" },
    { timestamp: "2025-02-05 07:55:26", description: "Inverter Compressor Fault", duration: "5 min 1 sec" },
    { timestamp: "2025-02-05 07:46:48", description: "Inverter Compressor Fault", duration: "4 min 59 sec" }
  ];

  const getStatusColor = (description: string, status?: string) => {
    if (status === 'ongoing') return 'text-red-400';
    if (status === 'closed') return 'text-gray-400';
    if (description.includes('Door Open')) return 'text-yellow-400';
    if (description.includes('Compressor Fault')) return 'text-orange-400';
    if (description.includes('Humidity')) return 'text-blue-400';
    return 'text-yellow-400';
  };

  const getStatusText = (status?: string) => {
    if (status === 'ongoing') return ' (ongoing)';
    if (status === 'closed') return ' (closed)';
    return '';
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-navy-900 text-white">
        <HeaderNavigation />
        <StatusBanner deviceId="WES2-92-3#14#2-FMT" />
        <div className="max-w-7xl mx-auto px-6 py-8">
          <div className="text-center">Loading alarm logs...</div>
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

          {/* Alarm Logs Section */}
          <div className="mb-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-semibold">Alarm Logs</h2>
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

                {/* Alarm Summary */}
                <div className="bg-navy-700 rounded-lg p-6 border border-navy-600 mb-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="text-lg font-semibold text-yellow-400 mb-2">Alarm Entries: 67</h3>
                      <div className="text-red-400 font-medium">(+2)</div>
                    </div>
                    <Button
                      onClick={() => refetch()}
                      variant="outline"
                      size="sm"
                      className="flex items-center space-x-2"
                    >
                      <RefreshCw className="w-4 h-4" />
                      <span>Refresh Log</span>
                    </Button>
                  </div>
                </div>

                {/* Alarm Table */}
                <div className="bg-navy-700 rounded-lg border border-navy-600 overflow-hidden">
                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead className="bg-navy-600">
                        <tr>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">
                            Start Timestamp
                          </th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">
                            Description
                          </th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">
                            Duration
                          </th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-navy-600">
                        {alarmEntries.map((entry, index) => (
                          <tr key={index} className="hover:bg-navy-600/50 transition-colors">
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-300">
                              {entry.timestamp}
                            </td>
                            <td className={`px-6 py-4 whitespace-nowrap text-sm font-medium ${getStatusColor(entry.description, entry.status)}`}>
                              {entry.description}{getStatusText(entry.status)}
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-300">
                              {entry.duration || '-'}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>

                {/* Alarm Statistics */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
                  <div className="bg-navy-700 rounded-lg p-4 border border-navy-600">
                    <h4 className="text-sm font-semibold text-red-400 mb-2">Active Alarms</h4>
                    <div className="text-2xl font-bold text-white">1</div>
                    <div className="text-xs text-gray-400">Door Open (ongoing)</div>
                  </div>
                  <div className="bg-navy-700 rounded-lg p-4 border border-navy-600">
                    <h4 className="text-sm font-semibold text-yellow-400 mb-2">Total Entries</h4>
                    <div className="text-2xl font-bold text-white">67</div>
                    <div className="text-xs text-gray-400">Historical alarms</div>
                  </div>
                  <div className="bg-navy-700 rounded-lg p-4 border border-navy-600">
                    <h4 className="text-sm font-semibold text-blue-400 mb-2">Most Common</h4>
                    <div className="text-2xl font-bold text-white">Door Open</div>
                    <div className="text-xs text-gray-400">Alarm type</div>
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