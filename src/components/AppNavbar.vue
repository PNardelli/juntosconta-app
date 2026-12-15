<template>
  <header class="border-b border-slate-800 bg-slate-900/90 backdrop-blur sticky top-0 z-30">
    <div class="max-w-7xl mx-auto px-4 py-3 flex flex-wrap items-center justify-between gap-3">
      <div class="flex items-center gap-3">
        <div class="w-9 h-9 rounded-lg bg-emerald-500/20 border border-emerald-500/40 flex items-center justify-center text-emerald-400 font-bold">
          JC
        </div>
        <div>
          <h1 class="text-base font-bold text-white leading-tight">JuntosConta</h1>
          <p class="text-xs text-slate-400">
            PWA •
            <span :class="store.dataMode === 'api' ? 'text-sky-400 font-medium' : 'text-amber-400 font-medium'">
              {{ store.dataMode === 'api' ? 'PostgreSQL / API' : 'Demo Local' }}
            </span>
          </p>
        </div>
      </div>

      <nav class="flex flex-wrap items-center gap-1.5">
        <RouterLink
          to="/"
          class="px-3 py-1.5 rounded-lg text-sm font-medium transition"
          active-class="bg-emerald-600 text-white"
          exact-active-class="bg-emerald-600 text-white"
        >
          Dashboard Quinzenal
        </RouterLink>
        <RouterLink
          to="/parcelas"
          class="px-3 py-1.5 rounded-lg text-sm font-medium text-slate-300 hover:bg-slate-800 transition"
          active-class="!bg-emerald-600 !text-white"
        >
          Cartões & Parcelas
        </RouterLink>
        <RouterLink
          to="/regras"
          class="px-3 py-1.5 rounded-lg text-sm font-medium text-slate-300 hover:bg-slate-800 transition"
          active-class="!bg-emerald-600 !text-white"
        >
          Receitas, Fixas & Consig.
        </RouterLink>
        <RouterLink
          to="/projecao"
          class="px-3 py-1.5 rounded-lg text-sm font-medium text-slate-300 hover:bg-slate-800 transition"
          active-class="!bg-emerald-600 !text-white"
        >
          Somas & Projeção
        </RouterLink>
      </nav>

      <div class="flex items-center gap-2">
        <select
          v-model="store.selectedMonth"
          class="bg-slate-800 border border-slate-700 text-sm rounded-lg px-3 py-1.5 text-slate-100 focus:outline-none focus:border-emerald-500"
        >
          <option v-for="m in store.months" :key="m.key" :value="m.key">
            {{ m.label }}
          </option>
        </select>

        <button
          v-if="store.dataMode === 'local'"
          @click="store.resetDemoData()"
          title="Restaurar dados iniciais da demo"
          class="text-xs px-2.5 py-1.5 rounded-lg border border-slate-700 text-slate-400 hover:text-white hover:border-slate-500 transition"
        >
          Resetar Demo
        </button>
      </div>
    </div>
  </header>
</template>

<script setup>
import { useFinanceStore } from '../stores/useFinanceStore'
const store = useFinanceStore()
</script>
