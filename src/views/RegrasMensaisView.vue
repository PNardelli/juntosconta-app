<template>
  <div class="space-y-6">
    <div class="bg-slate-900 border border-slate-800 rounded-xl p-4 flex flex-wrap items-center justify-between gap-2">
      <div>
        <h2 class="text-base font-bold text-white">Receitas, Despesas Fixas & Consignados</h2>
        <p class="text-xs text-slate-400">Clique em qualquer valor para editar apenas aquele mês ou aplicar reajuste daquele mês em diante.</p>
      </div>
    </div>

    <div v-for="group in groups" :key="group.key" class="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden">
      <div class="px-4 py-3 border-b border-slate-800 bg-slate-950/60">
        <h3 class="text-sm font-bold text-emerald-400 uppercase tracking-wider">{{ group.title }}</h3>
      </div>
      <div class="overflow-x-auto">
        <table class="w-full text-xs text-left">
          <thead class="bg-slate-950 text-slate-400">
            <tr>
              <th class="px-3 py-2.5 sticky left-0 bg-slate-950">Item</th>
              <th v-for="m in store.months" :key="m.key" class="px-3 py-2.5 text-right whitespace-nowrap">
                {{ m.label }}
              </th>
            </tr>
          </thead>
          <tbody class="divide-y divide-slate-800">
            <tr v-for="rule in getRulesByCategory(group.key)" :key="rule.id" class="hover:bg-slate-800/40">
              <td class="px-3 py-2 font-semibold text-slate-200 sticky left-0 bg-slate-900 whitespace-nowrap">
                {{ rule.title }}
              </td>
              <td
                v-for="m in store.months"
                :key="m.key"
                @click="editCell(rule, m)"
                class="px-3 py-2 text-right whitespace-nowrap cursor-pointer hover:bg-emerald-500/20 hover:text-emerald-300 transition text-slate-300"
              >
                {{ formatBRL(store.getRuleValueForMonth(rule, m.key)) }}
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </div>
</template>

<script setup>
import { useFinanceStore } from '../stores/useFinanceStore'

const store = useFinanceStore()

const groups = [
  { key: 'INCOME', title: 'Receitas (Salários e Extras)' },
  { key: 'FIXED', title: 'Despesas Fixas' },
  { key: 'CONSIGNED', title: 'Consignados e Financiamentos' }
]

function getRulesByCategory(cat) {
  return store.recurringRules.filter(r => r.category === cat)
}

function formatBRL(val) {
  const num = Number(val || 0)
  return num === 0 ? '-' : num.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })
}

async function editCell(rule, month) {
  const current = store.getRuleValueForMonth(rule, month.key)
  const raw = window.prompt(`Novo valor para "${rule.title}" em ${month.label}:`, current)
  if (raw === null) return
  const parsed = Number(raw.replace(',', '.'))
  if (isNaN(parsed)) return

  const forward = window.confirm(`Aplicar R$ ${parsed.toFixed(2)} de ${month.label} até julho-27?\n(Clique em Cancelar para alterar apenas ${month.label})`)
  await store.updateRuleAmount(rule.id, month.key, parsed, forward)
}
</script>
