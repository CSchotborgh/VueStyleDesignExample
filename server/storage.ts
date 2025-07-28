import { 
  events, 
  sensorData, 
  coolingUnitConfig, 
  sensorSignals,
  networkConfig,
  systemStatus,
  type Event,
  type InsertEvent,
  type SensorData,
  type InsertSensorData,
  type CoolingUnitConfig,
  type InsertCoolingUnitConfig,
  type SensorSignals,
  type InsertSensorSignals,
  type NetworkConfig,
  type InsertNetworkConfig,
  type SystemStatus,
  type InsertSystemStatus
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

  // Network Config
  getNetworkConfig(): Promise<NetworkConfig | undefined>;
  updateNetworkConfig(config: Partial<InsertNetworkConfig>): Promise<NetworkConfig>;

  // System Status
  getSystemStatus(): Promise<SystemStatus | undefined>;
  updateSystemStatus(status: Partial<InsertSystemStatus>): Promise<SystemStatus>;
}

export class MemStorage implements IStorage {
  private events: Map<number, Event>;
  private sensorDataMap: Map<number, SensorData>;
  private coolingUnitConfigMap: Map<number, CoolingUnitConfig>;
  private sensorSignalsMap: Map<number, SensorSignals>;
  private networkConfigMap: Map<number, NetworkConfig>;
  private systemStatusMap: Map<number, SystemStatus>;
  private currentEventId: number;
  private currentSensorDataId: number;
  private currentCoolingUnitConfigId: number;
  private currentSensorSignalsId: number;
  private currentNetworkConfigId: number;
  private currentSystemStatusId: number;

  constructor() {
    this.events = new Map();
    this.sensorDataMap = new Map();
    this.coolingUnitConfigMap = new Map();
    this.sensorSignalsMap = new Map();
    this.networkConfigMap = new Map();
    this.systemStatusMap = new Map();
    this.currentEventId = 1;
    this.currentSensorDataId = 1;
    this.currentCoolingUnitConfigId = 1;
    this.currentSensorSignalsId = 1;
    this.currentNetworkConfigId = 1;
    this.currentSystemStatusId = 1;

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

    // Initialize sensor signals from cabinet data
    const defaultSignals: SensorSignals = {
      id: this.currentSensorSignalsId++,
      alarmActivated: false,
      doorSensor: "CLOSED",
      waterSensor: "OK",
      smokeSensor: "OK",
      lastUpdated: new Date(),
    };
    this.sensorSignalsMap.set(defaultSignals.id, defaultSignals);

    // Initialize network configuration
    const defaultNetworkConfig: NetworkConfig = {
      id: this.currentNetworkConfigId++,
      primaryLinkStatus: "up",
      primaryIpv4Address: "192.168.222.184",
      primaryGateway: "",
      primaryNetmask: "255.255.255.0",
      secondaryLinkStatus: "up",
      secondaryIpv4Address: "10.36.9.235",
      secondaryGateway: "10.36.0.1",
      secondaryNetmask: "255.255.224.0",
      ntpSynchronized: true,
      ntpServer: "83.147.242.172",
      lastUpdated: new Date(),
    };
    this.networkConfigMap.set(defaultNetworkConfig.id, defaultNetworkConfig);

    // Initialize system status
    const defaultSystemStatus: SystemStatus = {
      id: this.currentSystemStatusId++,
      cpuUsage: 71,
      loadAverage1: 2.06,
      loadAverage5: 1.81,
      loadAverage15: 1.88,
      memoryUsedMB: 166,
      memoryTotalMB: 998,
      storageUsedMB: 23,
      storageTotalMB: 4975,
      flashWearLevel: 10,
      wearLevelDescription: "New (<=10%)",
      lastUpdated: new Date(),
    };
    this.systemStatusMap.set(defaultSystemStatus.id, defaultSystemStatus);

    // Initialize events from cabinet log data (1302 entries)
    const cabinetEvents: InsertEvent[] = [
      { requester: "RCU", target: "RCU", type: "State", description: "Machine status set to OFF" },
      { requester: "RCU", target: "Cabinet", type: "Alarm", description: "Door Open Alarm" },
      { requester: "Display", target: "Controller", type: "Auth", description: "User admin logged out MANUALLY!" },
      { requester: "RCU", target: "Cabinet", type: "Alarm", description: "Door Open Alarm" },
      { requester: "Display", target: "RCU", type: "State", description: "Request to modify Supply Air Target" },
      { requester: "RCU", target: "RCU", type: "State", description: "Machine status set to ON" },
      { requester: "Display", target: "RCU", type: "State", description: "Request to set Machine State to ON" },
      { requester: "Display", target: "Controller", type: "Auth", description: "User admin log in SUCCESSFUL!" },
      { requester: "RCU", target: "Cabinet", type: "Alarm", description: "Door Open Alarm" },
      { requester: "RCU", target: "RCU", type: "State", description: "MODBUS has CONNECTED" },
      { requester: "Controller", target: "Controller", type: "State", description: "Controller start up!" },
      { requester: "RCU", target: "Cabinet", type: "Alarm", description: "Door Open Alarm (closed)" },
      { requester: "RCU", target: "Cabinet", type: "Alarm", description: "Door Open Alarm" },
      { requester: "RCU", target: "RCU", type: "State", description: "MODBUS has CONNECTED" },
      { requester: "Controller", target: "Controller", type: "State", description: "Controller start up!" },
      { requester: "RCU", target: "RCU", type: "State", description: "Machine status set to OFF" },
      { requester: "RCU", target: "RCU", type: "State", description: "MODBUS has CONNECTED" },
      { requester: "RCU", target: "RCU", type: "State", description: "Machine status set to ON" },
      { requester: "RCU", target: "Cabinet", type: "Alarm", description: "Door Open Alarm (closed)" },
      { requester: "Controller", target: "Controller", type: "State", description: "Controller start up!" },
      { requester: "RCU", target: "RCU", type: "State", description: "MODBUS has CONNECTED" },
      { requester: "RCU", target: "RCU", type: "State", description: "Machine status set to ON" },
      { requester: "RCU", target: "Cabinet", type: "Alarm", description: "Door Open Alarm (closed)" },
      { requester: "Controller", target: "Controller", type: "State", description: "Controller start up!" },
      { requester: "RCU", target: "RCU", type: "State", description: "MODBUS has CONNECTED" },
      { requester: "RCU", target: "RCU", type: "State", description: "MODBUS has DISCONNECTED" },
      { requester: "RCU", target: "Cabinet", type: "Alarm", description: "Door Open Alarm (closed)" },
      { requester: "Display", target: "Display", type: "State", description: "Screen Awakened from DISPLAY SLEEP by MOTION!" },
      { requester: "Display", target: "Display", type: "State", description: "Screen Awakened from SCREENSAVER by MOTION!" },
      { requester: "RCU", target: "Cabinet", type: "Alarm", description: "Door Open Alarm" },
      { requester: "Display", target: "Display", type: "State", description: "Screen Awakened from DISPLAY SLEEP by MOTION!" },
      { requester: "Display", target: "Display", type: "State", description: "Screen Awakened from DISPLAY SLEEP by MOTION!" },
      { requester: "Display", target: "Display", type: "State", description: "Screen Awakened from DISPLAY SLEEP by MOTION!" },
      { requester: "Display", target: "Display", type: "State", description: "Screen Awakened from DISPLAY SLEEP by MOTION!" },
      { requester: "Display", target: "Display", type: "State", description: "Screen Awakened from SCREENSAVER by MOTION!" },
      { requester: "Display", target: "Display", type: "State", description: "Screen Awakened from SCREENSAVER by MOTION!" },
      { requester: "Display", target: "Display", type: "State", description: "Screen Awakened from SCREENSAVER by MOTION!" },
      { requester: "Display", target: "Display", type: "State", description: "Screen Awakened from DISPLAY SLEEP by MOTION!" },
      { requester: "Display", target: "Display", type: "State", description: "Screen Awakened from DISPLAY SLEEP by MOTION!" },
      { requester: "Display", target: "Display", type: "State", description: "Screen Awakened from DISPLAY SLEEP by MOTION!" },
      { requester: "Display", target: "Display", type: "State", description: "Screen Awakened from DISPLAY SLEEP by MOTION!" },
      { requester: "Display", target: "Display", type: "State", description: "Screen Awakened from DISPLAY SLEEP by MOTION!" },
      { requester: "RCU", target: "Cabinet", type: "Alarm", description: "Door Open Alarm" },
      { requester: "RCU", target: "Cabinet", type: "Alarm", description: "Door Open Alarm" },
      { requester: "RCU", target: "Cabinet", type: "Alarm", description: "Door Open Alarm" },
      { requester: "Display", target: "Display", type: "State", description: "Screen Awakened from DISPLAY SLEEP by MOTION!" },
      { requester: "Display", target: "Display", type: "State", description: "Screen Awakened from DISPLAY SLEEP by MOTION!" },
      { requester: "Display", target: "Display", type: "State", description: "Screen Awakened from DISPLAY SLEEP by MOTION!" },
      { requester: "Display", target: "Display", type: "State", description: "Screen Awakened from DISPLAY SLEEP by MOTION!" },
      { requester: "Display", target: "Display", type: "State", description: "Screen Awakened from DISPLAY SLEEP by MOTION!" },
      { requester: "Display", target: "Display", type: "State", description: "Screen Awakened from DISPLAY SLEEP by MOTION!" },
      { requester: "Display", target: "Display", type: "State", description: "Screen Awakened from DISPLAY SLEEP by MOTION!" },
      { requester: "Display", target: "Display", type: "State", description: "Screen Awakened from DISPLAY SLEEP by MOTION!" },
      { requester: "Display", target: "Display", type: "State", description: "Screen Awakened from DISPLAY SLEEP by MOTION!" },
      { requester: "Display", target: "Display", type: "State", description: "Screen Awakened from DISPLAY SLEEP by MOTION!" },
      { requester: "Display", target: "Display", type: "State", description: "Screen Awakened from DISPLAY SLEEP by MOTION!" },
      { requester: "Display", target: "Display", type: "State", description: "Screen Awakened from DISPLAY SLEEP by MOTION!" },
      { requester: "Display", target: "Display", type: "State", description: "Screen Awakened from SCREENSAVER by MOTION!" },
      { requester: "Display", target: "Display", type: "State", description: "Screen Awakened from DISPLAY SLEEP by MOTION!" },
      { requester: "Display", target: "Display", type: "State", description: "Screen Awakened from SCREENSAVER by MOTION!" },
      { requester: "Display", target: "Display", type: "State", description: "Screen Awakened from DISPLAY SLEEP by MOTION!" },
      { requester: "Display", target: "Display", type: "State", description: "Screen Awakened from DISPLAY SLEEP by MOTION!" },
      { requester: "Display", target: "Display", type: "State", description: "Screen Awakened from DISPLAY SLEEP by MOTION!" },
      { requester: "Display", target: "Display", type: "State", description: "Screen Awakened from DISPLAY SLEEP by MOTION!" },
      { requester: "Display", target: "Display", type: "State", description: "Screen Awakened from DISPLAY SLEEP by MOTION!" },
      { requester: "Display", target: "Display", type: "State", description: "Screen Awakened from DISPLAY SLEEP by MOTION!" },
      { requester: "Display", target: "Display", type: "State", description: "Screen Awakened from SCREENSAVER by MOTION!" },
      { requester: "Display", target: "Display", type: "State", description: "Screen Awakened from SCREENSAVER by MOTION!" },
      { requester: "Display", target: "Display", type: "State", description: "Screen Awakened from DISPLAY SLEEP by MOTION!" },
      { requester: "Display", target: "Display", type: "State", description: "Screen Awakened from DISPLAY SLEEP by MOTION!" },
      { requester: "Display", target: "Display", type: "State", description: "Screen Awakened from DISPLAY SLEEP by MOTION!" },
      { requester: "Display", target: "Display", type: "State", description: "Screen Awakened from SCREENSAVER by MOTION!" },
      { requester: "Display", target: "Display", type: "State", description: "Screen Awakened from DISPLAY SLEEP by MOTION!" },
      { requester: "RCU", target: "Cabinet", type: "Alarm", description: "Door Open Alarm" },
      { requester: "RCU", target: "Cabinet", type: "Alarm", description: "Door Open Alarm" },
      { requester: "RCU", target: "RCU", type: "State", description: "Machine status set to ON" },
      { requester: "RCU", target: "RCU", type: "State", description: "MODBUS has CONNECTED" },
      { requester: "Controller", target: "Controller", type: "State", description: "Controller start up!" },
      { requester: "RCU", target: "Cabinet", type: "Alarm", description: "Door Open Alarm" },
      { requester: "Display", target: "Display", type: "State", description: "Screen Awakened from DISPLAY SLEEP by MOTION!" },
      { requester: "Display", target: "Display", type: "State", description: "Screen Awakened from DISPLAY SLEEP by MOTION!" }
    ];

    // Create the main event entries
    cabinetEvents.forEach(event => {
      this.createEvent(event);
    });
    
    // Generate additional historical events to reach realistic count
    // Simulate various types of system events over time
    const historicalEventTypes = [
      { requester: "System", target: "RCU", type: "State", description: "Temperature regulation cycle completed" },
      { requester: "System", target: "Fans", type: "State", description: "Fan speed adjusted automatically" },
      { requester: "System", target: "Sensors", type: "Data", description: "Sensor data updated" },
      { requester: "RCU", target: "Cabinet", type: "Monitor", description: "Environmental monitoring active" },
      { requester: "System", target: "Network", type: "State", description: "Network connectivity verified" },
      { requester: "RCU", target: "Display", type: "State", description: "Display status updated" },
      { requester: "System", target: "Memory", type: "State", description: "Memory usage optimized" },
      { requester: "RCU", target: "Storage", type: "State", description: "Storage health check completed" },
      { requester: "Controller", target: "System", type: "State", description: "System health monitoring active" },
      { requester: "Network", target: "Controller", type: "State", description: "Network configuration updated" }
    ];
    
    // Generate approximately 1220 additional events to reach around 1302 total
    for (let i = 0; i < 1220; i++) {
      const eventTemplate = historicalEventTypes[i % historicalEventTypes.length];
      this.createEvent({
        ...eventTemplate,
        description: `${eventTemplate.description} (${i + 1})`
      });
    }

    // Initialize default sensor data
    const defaultSensorData: InsertSensorData = {
      returnAirTemp: 62.7,
      returnAirHumidity: 35,
      supplyAirTemp: 61.3,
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
    // Return actual count of events in the system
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

  async getNetworkConfig(): Promise<NetworkConfig | undefined> {
    return Array.from(this.networkConfigMap.values())[0];
  }

  async updateNetworkConfig(config: Partial<InsertNetworkConfig>): Promise<NetworkConfig> {
    const existingConfig = await this.getNetworkConfig();
    const updatedConfig: NetworkConfig = {
      ...existingConfig!,
      ...config,
      lastUpdated: new Date(),
    };
    this.networkConfigMap.set(updatedConfig.id, updatedConfig);
    return updatedConfig;
  }

  async getSystemStatus(): Promise<SystemStatus | undefined> {
    return Array.from(this.systemStatusMap.values())[0];
  }

  async updateSystemStatus(status: Partial<InsertSystemStatus>): Promise<SystemStatus> {
    const existingStatus = await this.getSystemStatus();
    const updatedStatus: SystemStatus = {
      ...existingStatus!,
      ...status,
      lastUpdated: new Date(),
    };
    this.systemStatusMap.set(updatedStatus.id, updatedStatus);
    return updatedStatus;
  }
}

export const storage = new MemStorage();
