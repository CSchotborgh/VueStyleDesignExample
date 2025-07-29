import { ref, onMounted, onUnmounted } from 'vue'
import { useSystemStore } from '@/stores/systemStore'

interface DashboardData {
  sensorSignals?: any
  events?: any[]
  eventsCount?: number
  coolingConfig?: any
  sensorData?: any
  networkConfig?: any
  systemStatus?: any
}

export function useDashboardData() {
  const systemStore = useSystemStore()
  const isLoading = ref(true)
  const error = ref<Error | null>(null)
  const data = ref<DashboardData | null>(null)

  const fetchDashboardData = async () => {
    try {
      isLoading.value = true
      error.value = null
      
      const response = await fetch('/api/dashboard')
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`)
      }
      
      const dashboardData: DashboardData = await response.json()
      data.value = dashboardData
      
      // Update store with new data
      if (dashboardData.sensorData) {
        systemStore.updateSensorData(dashboardData.sensorData)
      }
      
      if (dashboardData.coolingConfig) {
        systemStore.updateCoolingUnitConfig(dashboardData.coolingConfig)
      }
      
      if (dashboardData.sensorSignals) {
        systemStore.updateSensorSignals(dashboardData.sensorSignals)
      }
      
      if (dashboardData.networkConfig) {
        systemStore.updateNetworkConfig(dashboardData.networkConfig)
      }
      
      if (dashboardData.systemStatus) {
        systemStore.updateSystemStatus(dashboardData.systemStatus)
      }
      
      systemStore.setConnectionStatus(true)
      
    } catch (err) {
      error.value = err instanceof Error ? err : new Error('Unknown error')
      systemStore.setConnectionStatus(false)
      console.error('Dashboard data fetch error:', err)
    } finally {
      isLoading.value = false
    }
  }

  const refetch = () => {
    return fetchDashboardData()
  }

  let intervalId: NodeJS.Timeout | null = null

  onMounted(() => {
    fetchDashboardData()
    
    // Set up periodic refresh every 5 seconds
    intervalId = setInterval(fetchDashboardData, 5000)
  })

  onUnmounted(() => {
    if (intervalId) {
      clearInterval(intervalId)
    }
  })

  return {
    data,
    isLoading,
    error,
    refetch
  }
}