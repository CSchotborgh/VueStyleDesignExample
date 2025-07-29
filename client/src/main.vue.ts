import { createApp } from 'vue'
import { createPinia } from 'pinia'
import { createRouter, createWebHistory } from 'vue-router'
import App from './App.vue'
import './index.css'

// Import Vue pages
import Dashboard from './pages/Dashboard.vue'
import CoolingUnit from './pages/CoolingUnit.vue'
import States from './pages/States.vue'
import Control from './pages/Control.vue'
import TemperaturesHumidity from './pages/TemperaturesHumidity.vue'
import FansMotors from './pages/FansMotors.vue'
import OtherMetrics from './pages/OtherMetrics.vue'
import AlarmLogs from './pages/AlarmLogs.vue'
import NotFound from './pages/NotFound.vue'

// Create router
const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/', component: Dashboard },
    { path: '/cooling-unit', component: CoolingUnit },
    { path: '/states', component: States },
    { path: '/control', component: Control },
    { path: '/temperatures-humidity', component: TemperaturesHumidity },
    { path: '/fans-motors', component: FansMotors },
    { path: '/other-metrics', component: OtherMetrics },
    { path: '/alarm-logs', component: AlarmLogs },
    { path: '/:pathMatch(.*)*', component: NotFound }
  ]
})

// Create Pinia store
const pinia = createPinia()

// Apply dark theme by default
document.documentElement.classList.add('dark')

// Create and mount app
const app = createApp(App)
app.use(router)
app.use(pinia)
app.mount('#root')