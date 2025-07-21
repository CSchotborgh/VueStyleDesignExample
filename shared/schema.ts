import { pgTable, text, serial, integer, boolean, timestamp, real } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const events = pgTable("events", {
  id: serial("id").primaryKey(),
  timestamp: timestamp("timestamp").defaultNow().notNull(),
  requester: text("requester").notNull(),
  target: text("target").notNull(),
  type: text("type").notNull(),
  description: text("description").notNull(),
});

export const sensorData = pgTable("sensor_data", {
  id: serial("id").primaryKey(),
  timestamp: timestamp("timestamp").defaultNow().notNull(),
  returnAirTemp: real("return_air_temp").notNull(),
  returnAirHumidity: integer("return_air_humidity").notNull(),
  supplyAirTemp: real("supply_air_temp").notNull(),
  supplyAirHumidity: integer("supply_air_humidity"),
  internalFanRPM: integer("internal_fan_rpm").notNull(),
  externalFanRPM: integer("external_fan_rpm").notNull(),
  condenserMotorRPM: integer("condenser_motor_rpm").notNull(),
});

export const coolingUnitConfig = pgTable("cooling_unit_config", {
  id: serial("id").primaryKey(),
  powerState: boolean("power_state").default(true).notNull(),
  controlMode: text("control_mode").default("supply-air").notNull(),
  targetTemp: real("target_temp").default(60.1).notNull(),
  lastUpdated: timestamp("last_updated").defaultNow().notNull(),
});

export const sensorSignals = pgTable("sensor_signals", {
  id: serial("id").primaryKey(),
  alarmActivated: boolean("alarm_activated").default(false).notNull(),
  doorSensor: text("door_sensor").default("CLOSED").notNull(),
  waterSensor: text("water_sensor").default("OK").notNull(),
  smokeSensor: text("smoke_sensor").default("OK").notNull(),
  lastUpdated: timestamp("last_updated").defaultNow().notNull(),
});

export const networkConfig = pgTable("network_config", {
  id: serial("id").primaryKey(),
  primaryLinkStatus: text("primary_link_status").default("up").notNull(),
  primaryIpv4Address: text("primary_ipv4_address").default("192.168.222.184").notNull(),
  primaryGateway: text("primary_gateway").default("").notNull(),
  primaryNetmask: text("primary_netmask").default("255.255.255.0").notNull(),
  secondaryLinkStatus: text("secondary_link_status").default("up").notNull(),
  secondaryIpv4Address: text("secondary_ipv4_address").default("10.36.9.235").notNull(),
  secondaryGateway: text("secondary_gateway").default("10.36.0.1").notNull(),
  secondaryNetmask: text("secondary_netmask").default("255.255.224.0").notNull(),
  ntpSynchronized: boolean("ntp_synchronized").default(true).notNull(),
  ntpServer: text("ntp_server").default("83.147.242.172").notNull(),
  lastUpdated: timestamp("last_updated").defaultNow().notNull(),
});

export const systemStatus = pgTable("system_status", {
  id: serial("id").primaryKey(),
  cpuUsage: integer("cpu_usage").default(71).notNull(),
  loadAverage1: real("load_average_1").default(2.06).notNull(),
  loadAverage5: real("load_average_5").default(1.81).notNull(),
  loadAverage15: real("load_average_15").default(1.88).notNull(),
  memoryUsedMB: integer("memory_used_mb").default(166).notNull(),
  memoryTotalMB: integer("memory_total_mb").default(998).notNull(),
  storageUsedMB: integer("storage_used_mb").default(23).notNull(),
  storageTotalMB: integer("storage_total_mb").default(4975).notNull(),
  flashWearLevel: integer("flash_wear_level").default(10).notNull(),
  wearLevelDescription: text("wear_level_description").default("New (<=10%)").notNull(),
  lastUpdated: timestamp("last_updated").defaultNow().notNull(),
});

export const insertEventSchema = createInsertSchema(events).omit({
  id: true,
  timestamp: true,
});

export const insertSensorDataSchema = createInsertSchema(sensorData).omit({
  id: true,
  timestamp: true,
});

export const insertCoolingUnitConfigSchema = createInsertSchema(coolingUnitConfig).omit({
  id: true,
  lastUpdated: true,
});

export const insertSensorSignalsSchema = createInsertSchema(sensorSignals).omit({
  id: true,
  lastUpdated: true,
});

export const insertNetworkConfigSchema = createInsertSchema(networkConfig).omit({
  id: true,
  lastUpdated: true,
});

export const insertSystemStatusSchema = createInsertSchema(systemStatus).omit({
  id: true,
  lastUpdated: true,
});

export type Event = typeof events.$inferSelect;
export type InsertEvent = z.infer<typeof insertEventSchema>;
export type SensorData = typeof sensorData.$inferSelect;
export type InsertSensorData = z.infer<typeof insertSensorDataSchema>;
export type CoolingUnitConfig = typeof coolingUnitConfig.$inferSelect;
export type InsertCoolingUnitConfig = z.infer<typeof insertCoolingUnitConfigSchema>;
export type SensorSignals = typeof sensorSignals.$inferSelect;
export type InsertSensorSignals = z.infer<typeof insertSensorSignalsSchema>;
export type NetworkConfig = typeof networkConfig.$inferSelect;
export type InsertNetworkConfig = z.infer<typeof insertNetworkConfigSchema>;
export type SystemStatus = typeof systemStatus.$inferSelect;
export type InsertSystemStatus = z.infer<typeof insertSystemStatusSchema>;
