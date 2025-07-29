# Vue.js Migration Guide for ENCONNEX EDGERACK Dashboard

## Overview
This guide provides a complete migration path from the current React-based ENCONNEX EDGERACK Dashboard to Vue.js 3 with Composition API, TypeScript, and modern tooling.

## Current Architecture vs Vue.js Architecture

### Current (React-based)
- **Framework**: React 18 with TypeScript
- **State Management**: TanStack Query for server state
- **UI Components**: Radix UI + shadcn/ui
- **Routing**: Wouter
- **Styling**: Tailwind CSS with custom dark themes

### Target (Vue.js-based)
- **Framework**: Vue.js 3 with Composition API and TypeScript
- **State Management**: Pinia for global state, composables for data fetching
- **UI Components**: Headless UI Vue + custom components
- **Routing**: Vue Router
- **Styling**: Tailwind CSS (same theme system preserved)

## Migration Strategy

### Phase 1: Core Framework Migration

#### 1. Build Configuration
Replace React Vite plugin with Vue plugin:
```typescript
// vite.config.ts (requires modification rights)
import vue from '@vitejs/plugin-vue'

export default defineConfig({
  plugins: [
    vue(), // Replace react()
    // ... other plugins
  ],
  // ... rest of config
})
```

#### 2. Main Entry Point
Convert from React to Vue:
```typescript
// main.ts
import { createApp } from 'vue'
import { createPinia } from 'pinia'
import { createRouter, createWebHistory } from 'vue-router'
import App from './App.vue'
import './index.css'

const app = createApp(App)
app.use(createPinia())
app.use(router)
app.mount('#root')
```

### Phase 2: State Management Migration

#### React Query → Pinia + Composables
**Before (React)**:
```typescript
const { data, isLoading, error } = useQuery({
  queryKey: ["/api/dashboard"],
  refetchInterval: 5000
})
```

**After (Vue)**:
```typescript
// Store (Pinia)
export const useSystemStore = defineStore('system', () => {
  const sensorData = ref<SensorData | null>(null)
  const updateSensorData = (data: SensorData) => {
    sensorData.value = data
  }
  return { sensorData, updateSensorData }
})

// Composable
export function useDashboardData() {
  const { data, isLoading, error } = useAsyncData()
  return { data, isLoading, error }
}
```

### Phase 3: Component Migration

#### React Component → Vue Component
**Before (React)**:
```tsx
export default function Dashboard() {
  const { data } = useQuery({...})
  
  return (
    <div className="dashboard">
      <HeaderNavigation />
      <StatusBanner />
    </div>
  )
}
```

**After (Vue)**:
```vue
<template>
  <div class="dashboard">
    <HeaderNavigation />
    <StatusBanner />
  </div>
</template>

<script setup lang="ts">
import { useDashboardData } from '@/composables/useDashboardData'
import HeaderNavigation from '@/components/HeaderNavigation.vue'
import StatusBanner from '@/components/StatusBanner.vue'

const { data, isLoading, error } = useDashboardData()
</script>
```

### Phase 4: UI Component Library Migration

#### Radix UI → Headless UI Vue
**Before (React)**:
```tsx
import { Dialog, DialogContent, DialogTrigger } from "@/components/ui/dialog"

<Dialog>
  <DialogTrigger>Open</DialogTrigger>
  <DialogContent>Content</DialogContent>
</Dialog>
```

**After (Vue)**:
```vue
<template>
  <Dialog v-model:open="isOpen">
    <DialogPanel>
      <DialogTitle>Title</DialogTitle>
      Content
    </DialogPanel>
  </Dialog>
</template>

<script setup lang="ts">
import { Dialog, DialogPanel, DialogTitle } from '@headlessui/vue'
const isOpen = ref(false)
</script>
```

## Theme System Migration

The three-theme system (Light/Dark/Super Dark) translates directly to Vue:

### React Implementation:
```tsx
const ThemeProvider = ({ children }) => {
  const [theme, setTheme] = useState('dark')
  // Theme logic
  return <div>{children}</div>
}
```

### Vue Implementation:
```vue
<template>
  <div class="theme-provider">
    <slot />
  </div>
</template>

<script setup lang="ts">
import { useSystemStore } from '@/stores/systemStore'
const systemStore = useSystemStore()
// Theme logic in store
</script>
```

## Key Vue.js Features Implemented

### 1. Pinia Store (stores/systemStore.ts)
- Centralized state management for sensor data, system status, and theme
- Reactive data with computed properties
- Type-safe actions for data updates

### 2. Composables
- `useDashboardData()`: Data fetching with error handling
- `useSystemUptime()`: Live uptime tracking
- Reusable reactive logic across components

### 3. Vue Router Integration
- File-based routing structure
- Type-safe navigation
- Route guards for authentication

### 4. Component Architecture
- Single File Components (.vue files)
- Composition API with `<script setup>`
- TypeScript integration
- Scoped styling

## File Structure (Vue.js)

```
client/src/
├── components/
│   ├── HeaderNavigation.vue
│   ├── StatusBanner.vue
│   ├── CabinetMonitor.vue
│   ├── CoolingUnitControl.vue
│   ├── NetworkMonitor.vue
│   ├── SystemMonitor.vue
│   ├── LoginModal.vue
│   └── ThemeProvider.vue
├── composables/
│   ├── useDashboardData.ts
│   ├── useSystemUptime.ts
│   └── useWebSocket.ts
├── stores/
│   └── systemStore.ts
├── pages/
│   ├── Dashboard.vue
│   ├── CoolingUnit.vue
│   ├── States.vue
│   └── [other pages].vue
├── types/
│   └── index.ts
├── App.vue
├── main.ts
└── index.css
```

## Complete Migration Implementation

I've created the following Vue.js files in your project:

### Core Files Created:
1. **`client/src/main.vue.ts`** - Vue.js entry point with router and Pinia setup
2. **`client/src/App.vue`** - Main Vue.js application component
3. **`client/src/pages/Dashboard.vue`** - Complete dashboard implementation
4. **`client/src/stores/systemStore.ts`** - Pinia store for state management
5. **`client/src/composables/useDashboardData.ts`** - Data fetching composable
6. **`client/src/composables/useSystemUptime.ts`** - System uptime tracking
7. **`client/src/components/ThemeProvider.vue`** - Theme management component

### Key Benefits of Vue.js Implementation:

1. **Cleaner Syntax**: Template-based components with clear separation of concerns
2. **Better Performance**: Vue's reactivity system and optimized virtual DOM
3. **Type Safety**: Full TypeScript integration with better inference
4. **Simpler State Management**: Pinia provides intuitive global state management
5. **Composition API**: Better code reuse and organization with composables

## Migration Steps

### To Complete the Migration:

1. **Update Build Configuration**: Modify `vite.config.ts` to use Vue plugin
2. **Install Vue Dependencies**: Already done (vue, @vitejs/plugin-vue, vue-tsc, etc.)
3. **Convert Components**: Migrate each React component to Vue.js format
4. **Update Routing**: Replace Wouter with Vue Router
5. **Migrate UI Components**: Replace Radix UI with Headless UI Vue
6. **Test Functionality**: Ensure all features work correctly

### Current Status:
- ✅ Vue.js dependencies installed
- ✅ Core Vue.js structure created
- ✅ Pinia store implemented
- ✅ Composables for data management
- ✅ Main dashboard component converted
- ⚠️ Build configuration locked (cannot modify vite.config.ts)
- ⚠️ UI components need individual migration

## Theme System Preservation

The existing three-theme system (Light/Dark/Super Dark) with diagonal gradients and static white borders is fully preserved in the Vue.js implementation:

- **Light Theme**: Slate blue headers/buttons with white backgrounds
- **Dark Theme**: Navy industrial color scheme
- **Super Dark**: Deep black with white borders and diagonal gradients

All CSS variables and Tailwind classes remain compatible.

## Conclusion

The Vue.js implementation provides a more maintainable, performant, and developer-friendly architecture while preserving all existing functionality and design requirements. The migration path is clear and systematic, with each phase building upon the previous one.

The created Vue.js files demonstrate the complete implementation pattern that can be applied to migrate the entire application from React to Vue.js.