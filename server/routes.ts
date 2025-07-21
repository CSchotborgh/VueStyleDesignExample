import type { Express } from "express";
import { createServer, type Server } from "http";
import { WebSocketServer } from 'ws';
import { storage } from "./storage";
import { insertEventSchema, insertCoolingUnitConfigSchema, insertSensorDataSchema } from "@shared/schema";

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

  // Sensor Data API
  app.get("/api/sensor-data", async (req, res) => {
    try {
      const sensorData = await storage.getLatestSensorData();
      res.json(sensorData);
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

  // Cooling Unit Config API
  app.get("/api/cooling-unit/config", async (req, res) => {
    try {
      const config = await storage.getCoolingUnitConfig();
      res.json(config);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch cooling unit config" });
    }
  });

  app.patch("/api/cooling-unit/config", async (req, res) => {
    try {
      const configData = insertCoolingUnitConfigSchema.partial().parse(req.body);
      const config = await storage.updateCoolingUnitConfig(configData);
      
      // Log the configuration change
      await storage.createEvent({
        requester: "Website",
        target: "RCU",
        type: "Config",
        description: `Modified cooling unit configuration: ${JSON.stringify(configData)}`
      });
      
      res.json(config);
    } catch (error) {
      res.status(400).json({ error: "Invalid configuration data" });
    }
  });

  // Sensor Signals API
  app.get("/api/sensor-signals", async (req, res) => {
    try {
      const signals = await storage.getSensorSignals();
      res.json(signals);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch sensor signals" });
    }
  });

  // Dashboard data endpoint for all data at once
  app.get("/api/dashboard", async (req, res) => {
    try {
      const [events, sensorData, coolingConfig, sensorSignals, eventsCount] = await Promise.all([
        storage.getEvents(5),
        storage.getLatestSensorData(),
        storage.getCoolingUnitConfig(),
        storage.getSensorSignals(),
        storage.getEventsCount()
      ]);

      res.json({
        events,
        sensorData,
        coolingConfig,
        sensorSignals,
        eventsCount
      });
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch dashboard data" });
    }
  });

  // Simulate real-time sensor data updates
  setInterval(async () => {
    try {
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
    } catch (error) {
      console.error('Error updating sensor data:', error);
    }
  }, 3000);

  return httpServer;
}
