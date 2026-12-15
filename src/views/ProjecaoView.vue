<template>
  <div class="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden">
    <div class="px-4 py-3 border-b border-slate-800 flex items-center justify-between">
      <div>
        <h2 class="text-base font-bold text-white">Somas & Projeção Anual (jul-26 a jul-27)</h2>
        <p class="text-xs text-slate-400">Clique em qualquer linha de mês para abrir o fechamento quinzenal correspondente.</p>
      </div>
    </div>

    <div class="overflow-x-auto">
      <table class="w-full text-sm text-left">
        <thead class="bg-slate-950 text-slate-400 text-xs uppercase">
          <tr>
            <th class="px-4 py-3">Mês</th>
            <th class="px-4 py-3 text-right">Receitas</th>
            <th class="px-4 py-3 text-right">Consig.</th>
            <th class="px-4 py-3 text-right">Desp. Fixas</th>
            <th class="px-4 py-3 text-right">Cartões</th>
            <th class="px-4 py-3 text-right">Saldo / Patrimônio</th>
            <th class="px-4 py-3 text-right">Renda Comprometida</th>
          </tr>
        </thead>
        <tbody class="divide-y divide-slate-800">
          <tr
            v-for="row in store.annualProjection"
            :key="row.monthKey"
            @click="openMonth(row.monthKey)"
            class="cursor-pointer hover:bg-slate-800/60 transition"
          >
            <td class="px-4 py-2.5 font-semibold text-white whitespace-nowrap">{{ row.monthLabel }}</td>
            <td class="px-4 py-2.5 text-right text-sky-300 whitespace-nowrap">{{ formatBRL(row.income) }}</td>
            <td class="px-4 py-2.5 text-right text-slate-300 whitespace-nowrap">{{ formatBRL(row.consigned) }}</td>
            <td class="px-4 py-2.5 text-right text-slate-300 whitespace-nowrap">{{ formatBRL(row.fixed) }}</td>
            <td class="px-4 py-2.5 text-right text-slate-300 whitespace-nowrap">{{ formatBRL(row.cards) }}</td>
            <td
              class="px-4 py-2.5 text-right font-semibold whitespace-nowrap"
              :class="row.netBalance >= 0 ? 'text-emerald-400' : 'text-rose-400'"
            >
              {{ formatBRL(row.netBalance) }}
            </td>
            <td class="px-4 py-2.5 text-right whitespace-nowrap">
              <span
                class="px-2.5 py-1 rounded-md text-xs font-bold"
                :class="getBadgeColor(row.committedPct)"
              >
                {{ formatBRL(row.totalCommitted) }} ({{ row.committedPct }}%)
              </span>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router'
import { useFinanceStore } from '../stores/useFinanceStore'

const store = useFinanceStore()
const router = useRouter()

function formatBRL(val) {
  return Number(val || 0).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })
}

function getBadgeColor(pct) {
  if (pct <= 95) return 'bg-emerald-500/20 text-emerald-300'
  if (pct <= 105) return 'bg-amber-500/20 text-amber-300'
  return 'bg-rose-500/20 text-rose-300'
}

function openMonth(monthKey) {
  store.selectedMonth = monthKey
  router.push('/')
}
</script>
