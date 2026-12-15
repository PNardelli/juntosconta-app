<template>
  <div class="space-y-6">
    <div class="grid grid-cols-1 lg:grid-cols-3 gap-4">
      <form @submit.prevent="handleAddCard" class="bg-slate-900 border border-slate-800 rounded-xl p-4 space-y-3">
        <h2 class="text-sm font-bold text-white">Novo Cartão / Meio de Pagamento</h2>
        <div class="flex gap-2">
          <input
            v-model="newCardName"
            required
            placeholder="Ex: C6 BANK, INTER, PIX..."
            class="flex-1 bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 text-sm text-white"
          />
          <select v-model="newCardFortnight" class="bg-slate-950 border border-slate-700 rounded-lg px-2 py-2 text-sm text-white">
            <option :value="1">Dia 01</option>
            <option :value="2">Dia 15</option>
          </select>
        </div>
        <button type="submit" class="w-full bg-slate-800 hover:bg-slate-700 text-emerald-400 border border-emerald-500/30 text-sm font-semibold py-2 rounded-lg transition">
          + Adicionar Cartão na Matriz
        </button>
      </form>

      <form @submit.prevent="handleAddInstallment" class="bg-slate-900 border border-slate-800 rounded-xl p-4 lg:col-span-2 space-y-3">
        <h2 class="text-sm font-bold text-white">Lançar Nova Compra Parcelada / Gasto no Cartão</h2>
        <div class="grid grid-cols-2 md:grid-cols-5 gap-2">
          <input
            v-model="instForm.description"
            required
            placeholder="Descrição"
            class="col-span-2 bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 text-sm text-white"
          />
          <select v-model="instForm.paymentMethodId" class="bg-slate-950 border border-slate-700 rounded-lg px-2 py-2 text-sm text-white">
            <option v-for="pm in store.paymentMethods" :key="pm.id" :value="pm.id">
              {{ pm.name }}
            </option>
          </select>
          <input
            v-model="instForm.installmentAmount"
            type="number"
            step="0.01"
            required
            placeholder="Valor Parcela"
            class="bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 text-sm text-white"
          />
          <input
            v-model="instForm.totalInstallments"
            type="number"
            min="1"
            max="48"
            required
            placeholder="Qtd Parc."
            class="bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 text-sm text-white"
          />
        </div>
        <div class="flex flex-wrap items-center justify-between gap-2">
          <div class="flex items-center gap-2 text-xs text-slate-400">
            <span>Mês da 1ª parcela:</span>
            <select v-model="instForm.startMonth" class="bg-slate-950 border border-slate-700 rounded-lg px-2 py-1.5 text-sm text-white">
              <option v-for="m in store.months" :key="m.key" :value="m.key">{{ m.label }}</option>
            </select>
          </div>
          <button type="submit" class="bg-emerald-600 hover:bg-emerald-500 text-white text-sm font-semibold px-4 py-2 rounded-lg transition">
            + Lançar Compra
          </button>
        </div>
      </form>
    </div>

    <div class="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden">
      <div class="px-4 py-3 border-b border-slate-800">
        <h2 class="text-sm font-bold text-white">Matriz Consolidada — Cartões & Pix (Recálculo Automático)</h2>
      </div>
      <div class="overflow-x-auto">
        <table class="w-full text-sm text-left">
          <thead class="bg-slate-950 text-slate-400 text-xs uppercase">
            <tr>
              <th class="px-3 py-2.5">Mês</th>
              <th v-for="pm in store.paymentMethods" :key="pm.id" class="px-3 py-2.5 text-right">
                {{ pm.name }}
              </th>
              <th class="px-3 py-2.5 text-right text-emerald-400">Total</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-slate-800">
            <tr
              v-for="row in store.cardsMatrix"
              :key="row.monthKey"
              :class="row.monthKey === store.selectedMonth ? 'bg-emerald-950/20' : 'hover:bg-slate-800/40'"
            >
              <td class="px-3 py-2 font-medium text-slate-200 whitespace-nowrap">{{ row.monthLabel }}</td>
              <td v-for="pm in store.paymentMethods" :key="pm.id" class="px-3 py-2 text-right text-slate-300 whitespace-nowrap">
                {{ row.byMethod[pm.id] > 0 ? formatBRL(row.byMethod[pm.id]) : '-' }}
              </td>
              <td class="px-3 py-2 text-right font-bold text-emerald-400 whitespace-nowrap">
                {{ formatBRL(row.total) }}
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <div class="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden">
      <div class="px-4 py-3 border-b border-slate-800 flex items-center justify-between">
        <h2 class="text-sm font-bold text-white">Compras Parceladas (Referência: {{ store.selectedMonthLabel }})</h2>
      </div>
      <div class="overflow-x-auto">
        <table class="w-full text-sm text-left">
          <thead class="bg-slate-950 text-slate-400 text-xs uppercase">
            <tr>
              <th class="px-4 py-2.5">Descrição</th>
              <th class="px-4 py-2.5">Cartão</th>
              <th class="px-4 py-2.5 text-right">Parcela</th>
              <th class="px-4 py-2.5 text-center">Início</th>
              <th class="px-4 py-2.5 text-center">Status / Resta</th>
              <th class="px-4 py-2.5 text-right">Total Compra</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-slate-800">
            <tr v-for="item in enrichedInstallments" :key="item.id" class="hover:bg-slate-800/40">
              <td class="px-4 py-2.5 font-medium text-slate-100">{{ item.description }}</td>
              <td class="px-4 py-2.5 text-slate-300">{{ item.cardName }}</td>
              <td class="px-4 py-2.5 text-right text-slate-200">{{ formatBRL(item.installmentAmount) }}</td>
              <td class="px-4 py-2.5 text-center text-slate-400">{{ item.startMonth }}</td>
              <td class="px-4 py-2.5 text-center">
                <span
                  class="px-2.5 py-0.5 rounded-full text-xs font-semibold"
                  :class="item.badgeClass"
                >
                  {{ item.statusLabel }}
                </span>
              </td>
              <td class="px-4 py-2.5 text-right font-semibold text-slate-200">
                {{ formatBRL(item.installmentAmount * item.totalInstallments) }}
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed, reactive, ref } from 'vue'
import { useFinanceStore } from '../stores/useFinanceStore'

const store = useFinanceStore()

const newCardName = ref('')
const newCardFortnight = ref(1)

const instForm = reactive({
  description: '',
  paymentMethodId: 1,
  installmentAmount: '',
  totalInstallments: 1,
  startMonth: '2026-12'
})

function diffMonths(targetYm, startYm) {
  const [ty, tm] = targetYm.split('-').map(Number)
  const [sy, sm] = startYm.split('-').map(Number)
  return (ty - sy) * 12 + (tm - sm)
}

const enrichedInstallments = computed(() => {
  return store.installments.map(inst => {
    const cardName = store.paymentMethods.find(p => p.id === inst.paymentMethodId)?.name || 'Cartão'
    const diff = diffMonths(store.selectedMonth, inst.startMonth)
    const currentInstallment = diff + 1
    const remaining = inst.totalInstallments - currentInstallment

    let statusLabel = ''
    let badgeClass = ''

    if (currentInstallment < 1) {
      statusLabel = 'Futura'
      badgeClass = 'bg-slate-800 text-slate-400'
    } else if (remaining > 0) {
      statusLabel = `Restam ${remaining} (${currentInstallment}/${inst.totalInstallments})`
      badgeClass = 'bg-amber-500/20 text-amber-300'
    } else if (remaining === 0) {
      statusLabel = 'Última'
      badgeClass = 'bg-sky-500/20 text-sky-300'
    } else {
      statusLabel = 'Quitada'
      badgeClass = 'bg-emerald-500/20 text-emerald-300'
    }

    return {
      ...inst,
      cardName,
      statusLabel,
      badgeClass
    }
  })
})

function formatBRL(val) {
  return Number(val || 0).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })
}

async function handleAddCard() {
  if (!newCardName.value.trim()) return
  await store.addPaymentMethod(newCardName.value.trim(), 'CREDIT_CARD', newCardFortnight.value)
  newCardName.value = ''
}

async function handleAddInstallment() {
  if (!instForm.description || !instForm.installmentAmount) return
  await store.addInstallment({ ...instForm })
  instForm.description = ''
  instForm.installmentAmount = ''
  instForm.totalInstallments = 1
}
</script>
