import { 
  events, 
  sensorData, 
  coolingUnitConfig, 
  sensorSignals,
  type Event,
  type InsertEvent,
  type SensorData,
  type InsertSensorData,
  type CoolingUnitConfig,
  type InsertCoolingUnitConfig,
  type SensorSignals,
  type InsertSensorSignals
} from "@shared/schema";

export interface IStorage {
  // Events
  createEvent(event: InsertEvent): Promise<Event>;
  getEvents(limit?: number): Promise<Event[]>;
  getEventsCount(): Promise<number>;

  // Sensor Data
  createSensorData(data: InsertSensorData): Promise<SensorData>;
  getLatestSensorData(): Promise<SensorData | undefined>;

  // Cooling Unit Config
  getCoolingUnitConfig(): Promise<CoolingUnitConfig | undefined>;
  updateCoolingUnitConfig(config: Partial<InsertCoolingUnitConfig>): Promise<CoolingUnitConfig>;

  // Sensor Signals
  getSensorSignals(): Promise<SensorSignals | undefined>;
  updateSensorSignals(signals: Partial<InsertSensorSignals>): Promise<SensorSignals>;
}

export class MemStorage implements IStorage {
  private events: Map<number, Event>;
  private sensorDataMap: Map<number, SensorData>;
  private coolingUnitConfigMap: Map<number, CoolingUnitConfig>;
  private sensorSignalsMap: Map<number, SensorSignals>;
  private currentEventId: number;
  private currentSensorDataId: number;
  private currentCoolingUnitConfigId: number;
  private currentSensorSignalsId: number;

  constructor() {
    this.events = new Map();
    this.sensorDataMap = new Map();
    this.coolingUnitConfigMap = new Map();
    this.sensorSignalsMap = new Map();
    this.currentEventId = 1;
    this.currentSensorDataId = 1;
    this.currentCoolingUnitConfigId = 1;
    this.currentSensorSignalsId = 1;

    // Initialize with default data
    this.initializeDefaultData();
  }

  private initializeDefaultData() {
    // Initialize default cooling unit config
    const defaultConfig: CoolingUnitConfig = {
      id: this.currentCoolingUnitConfigId++,
      powerState: true,
      controlMode: "supply-air",
      targetTemp: 60.1,
      lastUpdated: new Date(),
    };
    this.coolingUnitConfigMap.set(defaultConfig.id, defaultConfig);

    // Initialize default sensor signals
    const defaultSignals: SensorSignals = {
      id: this.currentSensorSignalsId++,
      alarmActivated: false,
      doorSensor: "CLOSED",
      waterSensor: "OK",
      smokeSensor: "OK",
      lastUpdated: new Date(),
    };
    this.sensorSignalsMap.set(defaultSignals.id, defaultSignals);

    // Initialize some default events
    const defaultEvents: InsertEvent[] = [
      {
        requester: "Display",
        target: "Display",
        type: "State",
        description: "Screen Awakened from SCREENSAVER by MOTION"
      },
      {
        requester: "Display",
        target: "Display",
        type: "State",
        description: "Screen Awakened from SCREENSAVER by MOTION"
      },
      {
        requester: "RCU",
        target: "RCU",
        type: "State",
        description: "Machine status set to ON"
      },
      {
        requester: "Website",
        target: "RCU",
        type: "Config",
        description: "Modified (rcu.remote.on/off)"
      },
      {
        requester: "RCU",
        target: "RCU",
        type: "State",
        description: "Machine status set to OFF"
      }
    ];

    defaultEvents.forEach(event => {
      this.createEvent(event);
    });

    // Initialize default sensor data
    const defaultSensorData: InsertSensorData = {
      returnAirTemp: 62.4,
      returnAirHumidity: 35,
      supplyAirTemp: 63.1,
      supplyAirHumidity: null,
      internalFanRPM: 1690,
      externalFanRPM: 1450,
      condenserMotorRPM: 2850,
    };
    this.createSensorData(defaultSensorData);
  }

  async createEvent(insertEvent: InsertEvent): Promise<Event> {
    const event: Event = {
      ...insertEvent,
      id: this.currentEventId++,
      timestamp: new Date(),
    };
    this.events.set(event.id, event);
    return event;
  }

  async getEvents(limit: number = 50): Promise<Event[]> {
    const allEvents = Array.from(this.events.values());
    return allEvents
      .sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime())
      .slice(0, limit);
  }

  async getEventsCount(): Promise<number> {
    return this.events.size;
  }

  async createSensorData(insertData: InsertSensorData): Promise<SensorData> {
    const data: SensorData = {
      ...insertData,
      supplyAirHumidity: insertData.supplyAirHumidity ?? null,
      id: this.currentSensorDataId++,
      timestamp: new Date(),
    };
    this.sensorDataMap.set(data.id, data);
    return data;
  }

  async getLatestSensorData(): Promise<SensorData | undefined> {
    const allData = Array.from(this.sensorDataMap.values());
    return allData.sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime())[0];
  }

  async getCoolingUnitConfig(): Promise<CoolingUnitConfig | undefined> {
    return Array.from(this.coolingUnitConfigMap.values())[0];
  }

  async updateCoolingUnitConfig(config: Partial<InsertCoolingUnitConfig>): Promise<CoolingUnitConfig> {
    const existingConfig = await this.getCoolingUnitConfig();
    const updatedConfig: CoolingUnitConfig = {
      ...existingConfig!,
      ...config,
      lastUpdated: new Date(),
    };
    this.coolingUnitConfigMap.set(updatedConfig.id, updatedConfig);
    return updatedConfig;
  }

  async getSensorSignals(): Promise<SensorSignals | undefined> {
    return Array.from(this.sensorSignalsMap.values())[0];
  }

  async updateSensorSignals(signals: Partial<InsertSensorSignals>): Promise<SensorSignals> {
    const existingSignals = await this.getSensorSignals();
    const updatedSignals: SensorSignals = {
      ...existingSignals!,
      ...signals,
      lastUpdated: new Date(),
    };
    this.sensorSignalsMap.set(updatedSignals.id, updatedSignals);
    return updatedSignals;
  }
}

export const storage = new MemStorage();
