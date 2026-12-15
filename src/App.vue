<template>
  <div class="min-h-screen bg-slate-950 text-slate-100 flex flex-col">
    <AppNavbar />
    <main class="max-w-7xl w-full mx-auto px-4 py-6 flex-1">
      <RouterView />
    </main>
  </div>
</template>

<script setup>
import { onMounted } from 'vue'
import { useFinanceStore } from './stores/useFinanceStore'
import AppNavbar from './components/AppNavbar.vue'

const store = useFinanceStore()

onMounted(() => {
  store.init()
})
</script>
