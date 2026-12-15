<template>
  <div class="bg-slate-900 border border-slate-800 rounded-xl p-4 flex flex-col gap-4">
    <div class="flex items-center justify-between border-b border-slate-800 pb-3">
      <div>
        <h2 class="text-lg font-bold text-white">{{ title }}</h2>
        <p class="text-xs text-slate-400">Marque as flags conforme for pagando ou recebendo</p>
      </div>
      <div class="text-right">
        <span class="text-xs uppercase tracking-wider text-slate-400 block">Caixa Real Agora</span>
        <span :class="summary.realCashNow >= 0 ? 'text-emerald-400' : 'text-rose-400'" class="text-lg font-bold">
          {{ formatBRL(summary.realCashNow) }}
        </span>
      </div>
    </div>

    <div class="grid grid-cols-3 gap-2 text-center">
      <div class="bg-slate-950/70 border border-slate-800 rounded-lg p-2">
        <span class="text-[11px] text-slate-400 block">Previsto Pagar</span>
        <span class="text-sm font-semibold text-slate-200">{{ formatBRL(summary.totalExpense) }}</span>
      </div>
      <div class="bg-emerald-950/30 border border-emerald-900/50 rounded-lg p-2">
        <span class="text-[11px] text-emerald-400 block">Já Pago</span>
        <span class="text-sm font-semibold text-emerald-300">{{ formatBRL(summary.paidExpense) }}</span>
      </div>
      <div class="bg-amber-950/30 border border-amber-900/50 rounded-lg p-2">
        <span class="text-[11px] text-amber-400 block">Falta Pagar</span>
        <span class="text-sm font-semibold text-amber-300">{{ formatBRL(summary.openExpense) }}</span>
      </div>
    </div>

    <div>
      <div class="flex items-center justify-between mb-2">
        <h3 class="text-xs font-semibold uppercase tracking-wider text-sky-400">
          Entradas ({{ formatBRL(summary.receivedIncome) }} / {{ formatBRL(summary.totalIncome) }})
        </h3>
      </div>
      <div class="space-y-1.5">
        <div
          v-for="item in summary.incomes"
          :key="item.id"
          class="flex items-center justify-between gap-2 px-3 py-2 rounded-lg border transition"
          :class="item.isPaid ? 'bg-slate-950/40 border-slate-800/70 opacity-70' : 'bg-slate-800/50 border-slate-700/70'"
        >
          <label class="flex items-center gap-2.5 cursor-pointer flex-1 min-w-0">
            <input
              type="checkbox"
              :checked="item.isPaid"
              @change="$emit('toggle', item.id)"
              class="w-4 h-4 rounded accent-emerald-500 cursor-pointer"
            />
            <span :class="{ 'line-through text-slate-500': item.isPaid }" class="text-sm truncate">
              {{ item.title }}
            </span>
          </label>
          <span class="text-sm font-semibold text-sky-300 whitespace-nowrap">
            {{ formatBRL(item.amount) }}
          </span>
        </div>
      </div>
    </div>

    <div>
      <div class="flex items-center justify-between mb-2">
        <h3 class="text-xs font-semibold uppercase tracking-wider text-rose-400">
          Pagamentos
        </h3>
      </div>
      <div class="space-y-1.5">
        <div
          v-for="item in summary.expenses"
          :key="item.id"
          class="flex items-center justify-between gap-2 px-3 py-2 rounded-lg border transition"
          :class="[
            item.isPaid
              ? 'bg-slate-950/40 border-slate-800/70 opacity-65'
              : item.isOverdue
                ? 'bg-rose-950/25 border-rose-800/60'
                : 'bg-slate-800/50 border-slate-700/70'
          ]"
        >
          <label class="flex items-center gap-2.5 cursor-pointer flex-1 min-w-0">
            <input
              type="checkbox"
              :checked="item.isPaid"
              @change="$emit('toggle', item.id)"
              class="w-4 h-4 rounded accent-emerald-500 cursor-pointer"
            />
            <span
              :class="[
                item.isPaid ? 'line-through text-slate-500' : item.isOverdue ? 'text-rose-300 font-medium' : 'text-slate-100'
              ]"
              class="text-sm truncate"
            >
              {{ item.title }}
            </span>
          </label>

          <div class="flex items-center gap-2">
            <button
              @click="promptEdit(item)"
              title="Editar valor"
              class="text-sm font-semibold whitespace-nowrap hover:underline"
              :class="item.isPaid ? 'text-slate-500' : item.isOverdue ? 'text-rose-300' : 'text-slate-200'"
            >
              {{ formatBRL(item.amount) }}
            </button>

            <button
              v-if="!item.isPaid"
              @click="$emit('rollover', item.id)"
              title="Rolar para próxima quinzena"
              class="text-xs px-1.5 py-0.5 rounded bg-slate-700/70 hover:bg-amber-600 text-slate-300 hover:text-white transition"
            >
              ↪
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
defineProps({
  title: String,
  summary: Object
})

const emit = defineEmits(['toggle', 'rollover', 'edit-amount'])

function formatBRL(val) {
  return Number(val || 0).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })
}

function promptEdit(item) {
  const input = window.prompt(`Novo valor para "${item.title}":`, item.amount)
  if (input !== null && !isNaN(Number(input.replace(',', '.')))) {
    emit('edit-amount', item.id, Number(input.replace(',', '.')))
  }
}
</script>
