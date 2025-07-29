<template>
  <div class="min-h-screen bg-gray-900 dark:bg-gray-950 super-dark:bg-black">
    <!-- Header -->
    <HeaderNavigation />
    
    <!-- Status Banner -->
    <StatusBanner />
    
    <!-- Main Content -->
    <main class="container mx-auto px-4 py-6 space-y-8">
      <!-- Cabinet Monitor -->
      <CabinetMonitor />
      
      <!-- Cooling Unit Control -->
      <CoolingUnitControl />
      
      <!-- Network Monitor -->
      <NetworkMonitor />
      
      <!-- System Monitor -->
      <SystemMonitor />
      
      <!-- Login Modal -->
      <LoginModal v-model:show="showLoginModal" />
    </main>
    
    <!-- Footer -->
    <footer class="mt-12 py-6 border-t border-gray-700 dark:border-gray-800 super-dark:border-white/20">
      <div class="container mx-auto px-4">
        <div class="flex flex-col md:flex-row justify-between items-center text-sm text-gray-400">
          <div class="flex items-center space-x-4">
            <span>ENCONNEX EDGERACK v2.1.8</span>
            <span>Build: 2025.01.24-18:42</span>
            <span>Release: Production</span>
          </div>
          <div class="mt-2 md:mt-0">
            <span>System Uptime: {{ formattedUptime }}</span>
          </div>
        </div>
      </div>
    </footer>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted } from 'vue'
import { useSystemStore } from '@/stores/systemStore'
import { useDashboardData } from '@/composables/useDashboardData'
import { useSystemUptime } from '@/composables/useSystemUptime'
import HeaderNavigation from '@/components/HeaderNavigation.vue'
import StatusBanner from '@/components/StatusBanner.vue'
import CabinetMonitor from '@/components/CabinetMonitor.vue'
import CoolingUnitControl from '@/components/CoolingUnitControl.vue'
import NetworkMonitor from '@/components/NetworkMonitor.vue'
import SystemMonitor from '@/components/SystemMonitor.vue'
import LoginModal from '@/components/LoginModal.vue'

const systemStore = useSystemStore()
const { uptime } = useSystemUptime()
const { isLoading, error, refetch } = useDashboardData()

const showLoginModal = ref(false)

const formattedUptime = computed(() => {
  if (!uptime.value) return '0d 0h 0m 0s'
  
  const days = Math.floor(uptime.value / (24 * 3600))
  const hours = Math.floor((uptime.value % (24 * 3600)) / 3600)
  const minutes = Math.floor((uptime.value % 3600) / 60)
  const seconds = uptime.value % 60
  
  return `${days}d ${hours}h ${minutes}m ${seconds}s`
})

onMounted(() => {
  // Set up periodic data refresh
  const interval = setInterval(refetch, 5000)
  
  onUnmounted(() => {
    clearInterval(interval)
  })
})
</script>

<style scoped>
/* Component-specific styles if needed */
</style>