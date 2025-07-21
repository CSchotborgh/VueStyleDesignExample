import type { Express } from "express";
import { createServer, type Server } from "http";
import { WebSocketServer } from 'ws';
import { storage } from "./storage";
import { insertEventSchema, insertCoolingUnitConfigSchema, insertSensorDataSchema } from "@shared/schema";

// External API configuration
const COOLING_API_BASE_URL = 'https://10.36.9.235/cooling';
const PRIMARY_API_BASE_URL = 'https://192.168.222.184';
const SECONDARY_API_BASE_URL = 'https://10.36.9.235';

// Function to fetch data from external cooling unit API
async function fetchCoolingUnitData(endpoint: string) {
  try {
    const response = await fetch(`${COOLING_API_BASE_URL}${endpoint}`, {
      method: 'GET',
      headers: {
        'Accept': 'application/json',
        'Content-Type': 'application/json',
      },
      // Add timeout and other options as needed
      signal: AbortSignal.timeout(5000) // 5 second timeout
    });
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    
    return await response.json();
  } catch (error) {
    console.error(`Error fetching from cooling unit API (${endpoint}):`, error);
    throw error;
  }
}

// Function to fetch system status from external APIs with fallback
async function fetchSystemStatus() {
  // Try primary API first (192.168.222.184)
  try {
    const response = await fetch(`${PRIMARY_API_BASE_URL}/system/status`, {
      method: 'GET',
      headers: {
        'Accept': 'application/json',
        'Content-Type': 'application/json',
      },
      signal: AbortSignal.timeout(3000) // 3 second timeout
    });
    
    if (response.ok) {
      return await response.json();
    }
  } catch (error) {
    console.log(`Primary API unavailable, trying secondary...`);
  }

  // Try secondary API (10.36.9.235)
  try {
    const response = await fetch(`${SECONDARY_API_BASE_URL}/system/status`, {
      method: 'GET',
      headers: {
        'Accept': 'application/json',
        'Content-Type': 'application/json',
      },
      signal: AbortSignal.timeout(3000) // 3 second timeout
    });
    
    if (response.ok) {
      return await response.json();
    }
  } catch (error) {
    console.error(`Error fetching system status from external APIs:`, error);
    throw error;
  }

  throw new Error('Both external APIs unavailable for system status');
}

// Function to fetch network status from external APIs with fallback
async function fetchNetworkStatus() {
  let primaryStatus = null;
  let secondaryStatus = null;
  let primaryLinkUp = false;
  let secondaryLinkUp = false;

  // Check primary network status (192.168.222.184) - ping any endpoint to test connectivity
  try {
    const response = await fetch(`${PRIMARY_API_BASE_URL}/ping`, {
      method: 'GET',
      headers: {
        'Accept': 'application/json',
        'Content-Type': 'application/json',
      },
      signal: AbortSignal.timeout(2000) // 2 second timeout
    });
    
    if (response.ok) {
      primaryLinkUp = true;
      // Try to get detailed network info
      try {
        const netResponse = await fetch(`${PRIMARY_API_BASE_URL}/network/status`, {
          method: 'GET',
          headers: { 'Accept': 'application/json', 'Content-Type': 'application/json' },
          signal: AbortSignal.timeout(2000)
        });
        if (netResponse.ok) {
          primaryStatus = await netResponse.json();
        }
      } catch (e) {
        // Still consider link up even if detailed info unavailable
      }
    }
  } catch (error) {
    // Primary link is down
    primaryLinkUp = false;
  }

  // Check secondary network status (10.36.9.235)
  try {
    const response = await fetch(`${SECONDARY_API_BASE_URL}/ping`, {
      method: 'GET', 
      headers: {
        'Accept': 'application/json',
        'Content-Type': 'application/json',
      },
      signal: AbortSignal.timeout(2000) // 2 second timeout
    });
    
    if (response.ok) {
      secondaryLinkUp = true;
      // Try to get detailed network info
      try {
        const netResponse = await fetch(`${SECONDARY_API_BASE_URL}/network/status`, {
          method: 'GET',
          headers: { 'Accept': 'application/json', 'Content-Type': 'application/json' },
          signal: AbortSignal.timeout(2000)
        });
        if (netResponse.ok) {
          secondaryStatus = await netResponse.json();
        }
      } catch (e) {
        // Still consider link up even if detailed info unavailable
      }
    }
  } catch (error) {
    // Secondary link is down
    secondaryLinkUp = false;
  }

  // Return combined network status
  return {
    primaryLinkStatus: primaryLinkUp ? 'up' : 'down',
    primaryIpv4Address: primaryStatus?.ipv4Address || '192.168.222.184',
    primaryGateway: primaryStatus?.gateway || '',
    primaryNetmask: primaryStatus?.netmask || '255.255.255.0',
    secondaryLinkStatus: secondaryLinkUp ? 'up' : 'down', 
    secondaryIpv4Address: secondaryStatus?.ipv4Address || '10.36.9.235',
    secondaryGateway: secondaryStatus?.gateway || '10.36.0.1',
    secondaryNetmask: secondaryStatus?.netmask || '255.255.224.0',
    ntpSynchronized: primaryLinkUp || secondaryLinkUp ? true : false,
    ntpServer: primaryStatus?.ntpServer || secondaryStatus?.ntpServer || '83.147.242.172'
  };
}

// Function to send commands to external cooling unit API
async function sendCoolingUnitCommand(endpoint: string, data: any) {
  try {
    const response = await fetch(`${COOLING_API_BASE_URL}${endpoint}`, {
      method: 'POST',
      headers: {
        'Accept': 'application/json',
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(data),
      signal: AbortSignal.timeout(5000) // 5 second timeout
    });
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    
    return await response.json();
  } catch (error) {
    console.error(`Error sending command to cooling unit API (${endpoint}):`, error);
    throw error;
  }
}

export async function registerRoutes(app: Express): Promise<Server> {
  const httpServer = createServer(app);
  
  // Setup WebSocket server for real-time updates (temporarily disabled to avoid conflicts)
  // const wss = new WebSocketServer({ server: httpServer });
  
  // Store connected clients
  const clients = new Set<any>();
  
  // wss.on('connection', (ws) => {
  //   clients.add(ws);
  //   
  //   ws.on('close', () => {
  //     clients.delete(ws);
  //   });
  // });
  
  // Broadcast real-time data to all connected clients
  const broadcastSensorData = (data: any) => {
    const message = JSON.stringify({ type: 'sensorUpdate', data });
    clients.forEach(client => {
      if (client.readyState === 1) { // WebSocket.OPEN
        client.send(message);
      }
    });
  };

  // Events API
  app.get("/api/events", async (req, res) => {
    try {
      const limit = req.query.limit ? parseInt(req.query.limit as string) : 50;
      const events = await storage.getEvents(limit);
      const count = await storage.getEventsCount();
      res.json({ events, count });
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch events" });
    }
  });

  app.post("/api/events", async (req, res) => {
    try {
      const eventData = insertEventSchema.parse(req.body);
      const event = await storage.createEvent(eventData);
      res.json(event);
    } catch (error) {
      res.status(400).json({ error: "Invalid event data" });
    }
  });

  // Sensor Data API - fetch from external cooling unit
  app.get("/api/sensor-data", async (req, res) => {
    try {
      // Try to fetch from external API first
      try {
        const externalData = await fetchCoolingUnitData('/sensor-data');
        // Store the external data locally for backup
        if (externalData) {
          await storage.createSensorData(externalData);
        }
        res.json(externalData);
      } catch (externalError) {
        console.log('External API unavailable, using local data');
        // Fallback to local storage if external API is unavailable
        const sensorData = await storage.getLatestSensorData();
        res.json(sensorData);
      }
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch sensor data" });
    }
  });

  app.post("/api/sensor-data", async (req, res) => {
    try {
      const sensorData = insertSensorDataSchema.parse(req.body);
      const data = await storage.createSensorData(sensorData);
      broadcastSensorData(data);
      res.json(data);
    } catch (error) {
      res.status(400).json({ error: "Invalid sensor data" });
    }
  });

  // Cooling Unit Config API - integrate with external system
  app.get("/api/cooling-unit/config", async (req, res) => {
    try {
      // Try to fetch from external API first
      try {
        const externalConfig = await fetchCoolingUnitData('/config');
        // Update local storage with external data
        if (externalConfig) {
          await storage.updateCoolingUnitConfig(externalConfig);
        }
        res.json(externalConfig);
      } catch (externalError) {
        console.log('External API unavailable, using local config');
        // Fallback to local storage if external API is unavailable
        const config = await storage.getCoolingUnitConfig();
        res.json(config);
      }
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch cooling unit config" });
    }
  });

  app.patch("/api/cooling-unit/config", async (req, res) => {
    try {
      const configData = insertCoolingUnitConfigSchema.partial().parse(req.body);
      
      // Try to send to external API first
      try {
        const externalResponse = await sendCoolingUnitCommand('/config', configData);
        // Update local storage with the response
        const config = await storage.updateCoolingUnitConfig(configData);
        
        // Log the configuration change
        await storage.createEvent({
          requester: "Website",
          target: "RCU",
          type: "Config",
          description: `Modified cooling unit configuration: ${JSON.stringify(configData)}`
        });
        
        res.json(externalResponse || config);
      } catch (externalError) {
        console.log('External API unavailable, updating local config only');
        // Fallback to local update if external API is unavailable
        const config = await storage.updateCoolingUnitConfig(configData);
        
        // Log the configuration change
        await storage.createEvent({
          requester: "Website",
          target: "RCU",
          type: "Config",
          description: `Modified cooling unit configuration (local only): ${JSON.stringify(configData)}`
        });
        
        res.json(config);
      }
    } catch (error) {
      res.status(400).json({ error: "Invalid configuration data" });
    }
  });

  // Sensor Signals API - fetch from external cooling unit
  app.get("/api/sensor-signals", async (req, res) => {
    try {
      // Try to fetch from external API first
      try {
        const externalSignals = await fetchCoolingUnitData('/sensor-signals');
        // Update local storage with external data
        if (externalSignals) {
          await storage.updateSensorSignals(externalSignals);
        }
        res.json(externalSignals);
      } catch (externalError) {
        console.log('External API unavailable, using local sensor signals');
        // Fallback to local storage if external API is unavailable
        const signals = await storage.getSensorSignals();
        res.json(signals);
      }
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch sensor signals" });
    }
  });

  // Dashboard data endpoint for all data at once - integrated with external API
  app.get("/api/dashboard", async (req, res) => {
    try {
      // Fetch local events and counts
      const [events, eventsCount] = await Promise.all([
        storage.getEvents(5),
        storage.getEventsCount()
      ]);

      // Try to fetch real-time data from external API
      let sensorData, coolingConfig, sensorSignals;
      
      try {
        // Attempt to fetch from external cooling unit API
        const [externalSensorData, externalConfig, externalSignals] = await Promise.all([
          fetchCoolingUnitData('/sensor-data').catch(() => null),
          fetchCoolingUnitData('/config').catch(() => null),
          fetchCoolingUnitData('/sensor-signals').catch(() => null)
        ]);

        // Use external data if available, otherwise fallback to local
        sensorData = externalSensorData || await storage.getLatestSensorData();
        coolingConfig = externalConfig || await storage.getCoolingUnitConfig();
        sensorSignals = externalSignals || await storage.getSensorSignals();

        // Store external data locally if received
        if (externalSensorData) await storage.createSensorData(externalSensorData);
        if (externalConfig) await storage.updateCoolingUnitConfig(externalConfig);
        if (externalSignals) await storage.updateSensorSignals(externalSignals);

      } catch (externalError) {
        console.log('External API unavailable, using local data');
        // Fallback to local storage
        [sensorData, coolingConfig, sensorSignals] = await Promise.all([
          storage.getLatestSensorData(),
          storage.getCoolingUnitConfig(),
          storage.getSensorSignals()
        ]);
      }

      // Get network config and system status (with external API integration)
      let systemStatus;
      try {
        // Try to fetch system status from external APIs
        systemStatus = await fetchSystemStatus();
      } catch (error) {
        console.log('External system status APIs unavailable, using local data');
        systemStatus = await storage.getSystemStatus();
      }
      
      // Get network config (with external API integration)
      let networkConfig;
      try {
        // Try to fetch network status from external APIs
        const externalNetworkData = await fetchNetworkStatus();
        // Update local storage with external data
        networkConfig = await storage.updateNetworkConfig(externalNetworkData);
      } catch (error) {
        console.log('External network APIs unavailable, using local data');
        networkConfig = await storage.getNetworkConfig();
      }

      res.json({
        events,
        sensorData,
        coolingConfig,
        sensorSignals,
        eventsCount,
        networkConfig,
        systemStatus,
        isExternalApiConnected: true // You can modify this based on actual connection status
      });
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch dashboard data" });
    }
  });

  // Fetch real-time sensor data from external API periodically
  setInterval(async () => {
    try {
      // Try to fetch fresh data from external cooling unit API
      try {
        const externalData = await fetchCoolingUnitData('/sensor-data');
        if (externalData) {
          // Store the fresh external data
          const updatedData = await storage.createSensorData(externalData);
          broadcastSensorData(updatedData);
        }
      } catch (externalError) {
        // If external API fails, keep using local simulation for demo purposes
        const currentData = await storage.getLatestSensorData();
        if (currentData) {
          const newData = {
            returnAirTemp: Math.max(50, Math.min(80, currentData.returnAirTemp + (Math.random() - 0.5) * 0.2)),
            returnAirHumidity: Math.max(20, Math.min(60, currentData.returnAirHumidity + Math.floor((Math.random() - 0.5) * 2))),
            supplyAirTemp: Math.max(50, Math.min(80, currentData.supplyAirTemp + (Math.random() - 0.5) * 0.2)),
            supplyAirHumidity: currentData.supplyAirHumidity,
            internalFanRPM: Math.max(1500, Math.min(2000, currentData.internalFanRPM + Math.floor((Math.random() - 0.5) * 20))),
            externalFanRPM: Math.max(1200, Math.min(1800, currentData.externalFanRPM + Math.floor((Math.random() - 0.5) * 15))),
            condenserMotorRPM: Math.max(2500, Math.min(3200, currentData.condenserMotorRPM + Math.floor((Math.random() - 0.5) * 30))),
          };

          const updatedData = await storage.createSensorData(newData);
          broadcastSensorData(updatedData);
        }
      }
    } catch (error) {
      console.error('Error updating sensor data:', error);
    }
  }, 3000);

  // Fetch system status periodically from external APIs
  setInterval(async () => {
    try {
      const systemStatusData = await fetchSystemStatus();
      if (systemStatusData) {
        // Update local storage with fresh system status data
        await storage.updateSystemStatus(systemStatusData);
      }
    } catch (error) {
      // If external APIs fail, simulate some changes for demo purposes
      try {
        const currentStatus = await storage.getSystemStatus();
        if (currentStatus) {
          const newStatus = {
            cpuUsage: Math.max(30, Math.min(95, currentStatus.cpuUsage + Math.floor((Math.random() - 0.5) * 10))),
            memoryUsedMB: Math.max(100, Math.min(900, currentStatus.memoryUsedMB + Math.floor((Math.random() - 0.5) * 20))),
            storageUsedMB: Math.max(20, Math.min(100, currentStatus.storageUsedMB + Math.floor((Math.random() - 0.5) * 5))),
          };
          await storage.updateSystemStatus(newStatus);
        }
      } catch (localError) {
        console.error('Error updating system status:', localError);
      }
    }
  }, 5000); // Check every 5 seconds for system status

  // Fetch network status periodically from external APIs
  setInterval(async () => {
    try {
      const networkStatusData = await fetchNetworkStatus();
      if (networkStatusData) {
        // Update local storage with fresh network status data
        await storage.updateNetworkConfig(networkStatusData);
      }
    } catch (error) {
      // If external APIs fail, mark links as down
      try {
        await storage.updateNetworkConfig({
          primaryLinkStatus: 'down',
          secondaryLinkStatus: 'down'
        });
      } catch (localError) {
        console.error('Error updating network status:', localError);
      }
    }
  }, 8000); // Check every 8 seconds for network status

  return httpServer;
}
