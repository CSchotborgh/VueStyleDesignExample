import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import type { 
  SensorData, 
  CoolingUnitConfig, 
  SensorSignals, 
  NetworkConfig, 
  SystemStatus 
} from '@shared/schema'

export const useSystemStore = defineStore('system', () => {
  // State
  const sensorData = ref<SensorData | null>(null)
  const coolingUnitConfig = ref<CoolingUnitConfig | null>(null)
  const sensorSignals = ref<SensorSignals | null>(null)
  const networkConfig = ref<NetworkConfig | null>(null)
  const systemStatus = ref<SystemStatus | null>(null)
  const currentTheme = ref<'light' | 'dark' | 'super-dark'>('dark')
  const isConnected = ref(false)
  const isAuthenticated = ref(false)
  const lastUpdated = ref<Date | null>(null)

  // Computed
  const isLoading = computed(() => 
    !sensorData.value || !systemStatus.value || !networkConfig.value
  )

  const hasErrors = computed(() => 
    sensorSignals.value?.alarmActivated || 
    sensorSignals.value?.doorSensor !== 'CLOSED' ||
    sensorSignals.value?.waterSensor !== 'OK' ||
    sensorSignals.value?.smokeSensor !== 'OK'
  )

  const systemHealth = computed(() => {
    if (!systemStatus.value) return 'unknown'
    
    const { cpuUsage, memoryUsedMB, memoryTotalMB } = systemStatus.value
    const memoryUsage = (memoryUsedMB / memoryTotalMB) * 100
    
    if (cpuUsage > 90 || memoryUsage > 90) return 'critical'
    if (cpuUsage > 70 || memoryUsage > 70) return 'warning'
    return 'good'
  })

  // Actions
  const updateSensorData = (data: SensorData) => {
    sensorData.value = data
    lastUpdated.value = new Date()
  }

  const updateCoolingUnitConfig = (config: CoolingUnitConfig) => {
    coolingUnitConfig.value = config
    lastUpdated.value = new Date()
  }

  const updateSensorSignals = (signals: SensorSignals) => {
    sensorSignals.value = signals
    lastUpdated.value = new Date()
  }

  const updateNetworkConfig = (config: NetworkConfig) => {
    networkConfig.value = config
    lastUpdated.value = new Date()
  }

  const updateSystemStatus = (status: SystemStatus) => {
    systemStatus.value = status
    lastUpdated.value = new Date()
  }

  const setTheme = (theme: 'light' | 'dark' | 'super-dark') => {
    currentTheme.value = theme
    
    // Update DOM classes
    document.documentElement.classList.remove('light', 'dark', 'super-dark')
    document.documentElement.classList.add(theme)
    
    // Store in localStorage
    localStorage.setItem('theme', theme)
  }

  const setConnectionStatus = (connected: boolean) => {
    isConnected.value = connected
  }

  const setAuthenticationStatus = (authenticated: boolean) => {
    isAuthenticated.value = authenticated
  }

  const initialize = async () => {
    // Load theme from localStorage
    const savedTheme = localStorage.getItem('theme') as 'light' | 'dark' | 'super-dark' | null
    if (savedTheme) {
      setTheme(savedTheme)
    }
  }

  return {
    // State
    sensorData,
    coolingUnitConfig,
    sensorSignals,
    networkConfig,
    systemStatus,
    currentTheme,
    isConnected,
    isAuthenticated,
    lastUpdated,
    
    // Computed
    isLoading,
    hasErrors,
    systemHealth,
    
    // Actions
    updateSensorData,
    updateCoolingUnitConfig,
    updateSensorSignals,
    updateNetworkConfig,
    updateSystemStatus,
    setTheme,
    setConnectionStatus,
    setAuthenticationStatus,
    initialize
  }
})