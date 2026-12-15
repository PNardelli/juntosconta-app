<template>
  <div class="space-y-6">
    <div class="grid grid-cols-2 lg:grid-cols-5 gap-3">
      <div class="bg-slate-900 border border-slate-800 rounded-xl p-4">
        <span class="text-xs text-slate-400">Total a Receber</span>
        <p class="text-xl font-bold text-sky-400 mt-1">{{ formatBRL(totalReceive) }}</p>
      </div>
      <div class="bg-slate-900 border border-slate-800 rounded-xl p-4">
        <span class="text-xs text-slate-400">Total a Pagar</span>
        <p class="text-xl font-bold text-slate-100 mt-1">{{ formatBRL(totalPay) }}</p>
      </div>
      <div class="bg-slate-900 border border-emerald-900/50 rounded-xl p-4">
        <span class="text-xs text-emerald-400">Já Pago no Mês</span>
        <p class="text-xl font-bold text-emerald-300 mt-1">{{ formatBRL(totalPaid) }}</p>
      </div>
      <div class="bg-slate-900 border border-amber-900/50 rounded-xl p-4">
        <span class="text-xs text-amber-400">Falta Pagar no Mês</span>
        <p class="text-xl font-bold text-amber-300 mt-1">{{ formatBRL(totalOpen) }}</p>
      </div>
      <div class="bg-slate-900 border border-slate-800 rounded-xl p-4 col-span-2 lg:col-span-1">
        <span class="text-xs text-slate-400">Diferença Prevista</span>
        <p :class="projectedDiff >= 0 ? 'text-emerald-400' : 'text-rose-400'" class="text-xl font-bold mt-1">
          {{ formatBRL(projectedDiff) }}
        </p>
      </div>
    </div>

    <form @submit.prevent="handleAddEntry" class="bg-slate-900 border border-slate-800 rounded-xl p-4 flex flex-wrap items-end gap-3">
      <div class="flex-1 min-w-[180px]">
        <label class="block text-xs text-slate-400 mb-1">Novo Lançamento ({{ store.selectedMonthLabel }})</label>
        <input
          v-model="form.title"
          required
          placeholder="Ex: Energia extra, Freela, Farmácia..."
          class="w-full bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 text-sm text-white"
        />
      </div>
      <div class="w-32">
        <label class="block text-xs text-slate-400 mb-1">Valor (R$)</label>
        <input
          v-model="form.amount"
          type="number"
          step="0.01"
          required
          placeholder="0,00"
          class="w-full bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 text-sm text-white"
        />
      </div>
      <div class="w-36">
        <label class="block text-xs text-slate-400 mb-1">Quinzena</label>
        <select v-model="form.fortnight" class="w-full bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 text-sm text-white">
          <option :value="1">Dia 01 (1ª Quinz.)</option>
          <option :value="2">Dia 15 (2ª Quinz.)</option>
        </select>
      </div>
      <div class="w-32">
        <label class="block text-xs text-slate-400 mb-1">Tipo</label>
        <select v-model="form.entryType" class="w-full bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 text-sm text-white">
          <option value="EXPENSE">Saída</option>
          <option value="INCOME">Entrada</option>
        </select>
      </div>
      <label class="flex items-center gap-2 text-xs text-slate-300 pb-2 cursor-pointer">
        <input v-model="form.isOverdue" type="checkbox" class="rounded accent-rose-500" />
        Destacar em vermelho
      </label>
      <button type="submit" class="bg-emerald-600 hover:bg-emerald-500 text-white text-sm font-semibold px-4 py-2 rounded-lg transition">
        + Adicionar
      </button>
    </form>

    <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <FortnightColumn
        title="1ª Quinzena — Dia 01"
        :summary="store.fortnightSummary.f1"
        @toggle="store.togglePaid"
        @rollover="store.rolloverEntry"
        @edit-amount="store.updateEntryAmount"
      />
      <FortnightColumn
        title="2ª Quinzena — Dia 15"
        :summary="store.fortnightSummary.f2"
        @toggle="store.togglePaid"
        @rollover="store.rolloverEntry"
        @edit-amount="store.updateEntryAmount"
      />
    </div>
  </div>
</template>

<script setup>
import { computed, reactive } from 'vue'
import { useFinanceStore } from '../stores/useFinanceStore'
import FortnightColumn from '../components/FortnightColumn.vue'

const store = useFinanceStore()

const form = reactive({
  title: '',
  amount: '',
  fortnight: 1,
  entryType: 'EXPENSE',
  isOverdue: false
})

const totalReceive = computed(() => store.fortnightSummary.f1.totalIncome + store.fortnightSummary.f2.totalIncome)
const totalPay = computed(() => store.fortnightSummary.f1.totalExpense + store.fortnightSummary.f2.totalExpense)
const totalPaid = computed(() => store.fortnightSummary.f1.paidExpense + store.fortnightSummary.f2.paidExpense)
const totalOpen = computed(() => store.fortnightSummary.f1.openExpense + store.fortnightSummary.f2.openExpense)
const projectedDiff = computed(() => totalReceive.value - totalPay.value)

function formatBRL(val) {
  return Number(val || 0).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })
}

async function handleAddEntry() {
  if (!form.title || !form.amount) return
  await store.addEntry({ ...form })
  form.title = ''
  form.amount = ''
  form.isOverdue = false
}
</script>
