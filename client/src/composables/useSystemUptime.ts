import { ref, onMounted, onUnmounted } from 'vue'

export function useSystemUptime() {
  const uptime = ref(0)
  const startTime = ref<Date | null>(null)

  let intervalId: NodeJS.Timeout | null = null

  const updateUptime = () => {
    if (startTime.value) {
      const now = new Date()
      uptime.value = Math.floor((now.getTime() - startTime.value.getTime()) / 1000)
    }
  }

  onMounted(() => {
    // Initialize start time (this would normally come from server)
    startTime.value = new Date(Date.now() - (Math.random() * 86400000)) // Random start within last 24 hours
    
    updateUptime()
    
    // Update every second
    intervalId = setInterval(updateUptime, 1000)
  })

  onUnmounted(() => {
    if (intervalId) {
      clearInterval(intervalId)
    }
  })

  return {
    uptime
  }
}