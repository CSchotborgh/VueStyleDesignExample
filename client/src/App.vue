<template>
  <div id="app" class="min-h-screen bg-background text-foreground">
    <ThemeProvider>
      <router-view />
    </ThemeProvider>
  </div>
</template>

<script setup lang="ts">
import { onMounted } from 'vue'
import ThemeProvider from './components/ThemeProvider.vue'

onMounted(() => {
  // Apply dark theme by default
  document.documentElement.classList.add('dark')
})
</script>

<style>
/* Global styles are imported in main.vue.ts */
</style>