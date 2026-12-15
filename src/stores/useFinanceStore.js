import { defineStore } from 'pinia'
import {
  MONTHS,
  initialPaymentMethods,
  initialRecurringRules,
  initialInstallments,
  initialMonthlyEntries
} from '../data/seedData'
import { financeApi } from '../api/financeApi'

const STORAGE_KEY = 'juntosconta_state_v1'
const DATA_MODE = import.meta.env.VITE_DATA_MODE || 'local'

function diffMonths(targetYm, startYm) {
  const [ty, tm] = targetYm.split('-').map(Number)
  const [sy, sm] = startYm.split('-').map(Number)
  return (ty - sy) * 12 + (tm - sm)
}

export const useFinanceStore = defineStore('juntosconta', {
  state: () => ({
    dataMode: DATA_MODE,
    months: MONTHS,
    selectedMonth: '2026-12',
    paymentMethods: [],
    recurringRules: [],
    installments: [],
    monthlyEntries: [],
    loading: false
  }),

  getters: {
    selectedMonthLabel(state) {
      return state.months.find(m => m.key === state.selectedMonth)?.label || state.selectedMonth
    },

    currentMonthEntries(state) {
      const existing = state.monthlyEntries.filter(e => e.referenceMonth === state.selectedMonth)
      if (existing.length > 0) return existing
      return this.generateProjectedEntriesForMonth(state.selectedMonth)
    },

    fortnightSummary() {
      const entries = this.currentMonthEntries
      const buildBlock = (fortnight) => {
        const incomes = entries.filter(e => e.fortnight === fortnight && e.entryType === 'INCOME')
        const expenses = entries.filter(e => e.fortnight === fortnight && e.entryType === 'EXPENSE')

        const totalIncome = incomes.reduce((acc, i) => acc + Number(i.amount), 0)
        const receivedIncome = incomes.filter(i => i.isPaid).reduce((acc, i) => acc + Number(i.amount), 0)

        const totalExpense = expenses.reduce((acc, i) => acc + Number(i.amount), 0)
        const paidExpense = expenses.filter(i => i.isPaid).reduce((acc, i) => acc + Number(i.amount), 0)
        const openExpense = totalExpense - paidExpense

        return {
          incomes,
          expenses,
          totalIncome,
          receivedIncome,
          totalExpense,
          paidExpense,
          openExpense,
          projectedBalance: totalIncome - totalExpense,
          realCashNow: receivedIncome - paidExpense
        }
      }

      return {
        f1: buildBlock(1),
        f2: buildBlock(2)
      }
    },

    cardsMatrix(state) {
      return state.months.map(m => {
        const byMethod = {}
        let total = 0
        state.paymentMethods.forEach(pm => {
          const sum = state.installments.reduce((acc, inst) => {
            if (inst.paymentMethodId !== pm.id) return acc
            const diff = diffMonths(m.key, inst.startMonth)
            if (diff >= 0 && diff < inst.totalInstallments) {
              return acc + Number(inst.installmentAmount)
            }
            return acc
          }, 0)
          byMethod[pm.id] = sum
          total += sum
        })
        return {
          monthKey: m.key,
          monthLabel: m.label,
          byMethod,
          total
        }
      })
    },

    annualProjection(state) {
      return state.months.map(m => {
        const income = this.getRulesSumForMonth('INCOME', m.key)
        const consigned = this.getRulesSumForMonth('CONSIGNED', m.key)
        const fixed = this.getRulesSumForMonth('FIXED', m.key)
        const cardsRow = this.cardsMatrix.find(c => c.monthKey === m.key)
        const cards = cardsRow ? cardsRow.total : 0

        const totalCommitted = consigned + fixed + cards
        const netBalance = income - totalCommitted
        const committedPct = income > 0 ? Math.round((totalCommitted / income) * 100) : 0

        return {
          monthKey: m.key,
          monthLabel: m.label,
          income,
          consigned,
          fixed,
          cards,
          totalCommitted,
          netBalance,
          committedPct
        }
      })
    }
  },

  actions: {
    async init() {
      if (this.dataMode === 'api') {
        await this.loadFromApi()
      } else {
        this.loadFromLocal()
      }
    },

    loadFromLocal() {
      const raw = localStorage.getItem(STORAGE_KEY)
      if (raw) {
        const parsed = JSON.parse(raw)
        this.paymentMethods = parsed.paymentMethods || initialPaymentMethods
        this.recurringRules = parsed.recurringRules || initialRecurringRules
        this.installments = parsed.installments || initialInstallments
        this.monthlyEntries = parsed.monthlyEntries || initialMonthlyEntries
      } else {
        this.paymentMethods = JSON.parse(JSON.stringify(initialPaymentMethods))
        this.recurringRules = JSON.parse(JSON.stringify(initialRecurringRules))
        this.installments = JSON.parse(JSON.stringify(initialInstallments))
        this.monthlyEntries = JSON.parse(JSON.stringify(initialMonthlyEntries))
        this.saveToLocal()
      }
    },

    saveToLocal() {
      if (this.dataMode !== 'local') return
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          paymentMethods: this.paymentMethods,
          recurringRules: this.recurringRules,
          installments: this.installments,
          monthlyEntries: this.monthlyEntries
        })
      )
    },

    resetDemoData() {
      localStorage.removeItem(STORAGE_KEY)
      this.loadFromLocal()
    },

    async loadFromApi() {
      this.loading = true
      try {
        const [methods, rules, installments, entries] = await Promise.all([
          financeApi.getPaymentMethods(),
          financeApi.getRecurringRules(),
          financeApi.getInstallments(),
          financeApi.getEntriesByMonth(this.selectedMonth)
        ])
        this.paymentMethods = methods
        this.recurringRules = rules
        this.installments = installments
        this.monthlyEntries = entries
      } finally {
        this.loading = false
      }
    },

    getRuleValueForMonth(rule, monthKey) {
      if (monthKey < rule.startMonth) return 0
      if (rule.endMonth && monthKey > rule.endMonth) return 0

      let value = Number(rule.defaultAmount)
      const overrideKeys = Object.keys(rule.overrides || {}).sort()
      for (const k of overrideKeys) {
        if (k <= monthKey) {
          value = Number(rule.overrides[k])
        }
      }
      return value
    },

    getRulesSumForMonth(category, monthKey) {
      return this.recurringRules
        .filter(r => r.category === category)
        .reduce((acc, r) => acc + this.getRuleValueForMonth(r, monthKey), 0)
    },

    materializeMonthIfNeeded(monthKey) {
      const exists = this.monthlyEntries.some(e => e.referenceMonth === monthKey)
      if (!exists) {
        const generated = this.generateProjectedEntriesForMonth(monthKey)
        this.monthlyEntries.push(...generated)
        this.saveToLocal()
      }
    },

    generateProjectedEntriesForMonth(monthKey) {
      let seedId = Date.now()
      const entries = []

      this.recurringRules.forEach(rule => {
        const amount = this.getRuleValueForMonth(rule, monthKey)
        if (amount > 0) {
          entries.push({
            id: seedId++,
            referenceMonth: monthKey,
            fortnight: rule.fortnight,
            entryType: rule.category === 'INCOME' ? 'INCOME' : 'EXPENSE',
            title: rule.title,
            amount,
            isPaid: false,
            paidAt: null,
            isOverdue: false
          })
        }
      })

      const cardsRow = this.cardsMatrix.find(c => c.monthKey === monthKey)
      if (cardsRow) {
        this.paymentMethods.forEach(pm => {
          const cardSum = cardsRow.byMethod[pm.id] || 0
          if (cardSum > 0) {
            entries.push({
              id: seedId++,
              referenceMonth: monthKey,
              fortnight: pm.fortnight || 1,
              entryType: 'EXPENSE',
              title: `Fatura ${pm.name}`,
              amount: Number(cardSum.toFixed(2)),
              isPaid: false,
              paidAt: null,
              isOverdue: false
            })
          }
        })
      }

      return entries
    },

    async togglePaid(entryId) {
      this.materializeMonthIfNeeded(this.selectedMonth)
      const entry = this.monthlyEntries.find(e => e.id === entryId)
      if (!entry) return

      if (this.dataMode === 'api') {
        const updated = await financeApi.toggleEntryPaid(entryId)
        Object.assign(entry, updated)
        return
      }

      entry.isPaid = !entry.isPaid
      entry.paidAt = entry.isPaid ? new Date().toISOString() : null
      this.saveToLocal()
    },

    async addEntry(payload) {
      this.materializeMonthIfNeeded(this.selectedMonth)
      if (this.dataMode === 'api') {
        const created = await financeApi.createEntry({ ...payload, referenceMonth: this.selectedMonth })
        this.monthlyEntries.push(created)
        return
      }

      this.monthlyEntries.push({
        id: Date.now(),
        referenceMonth: this.selectedMonth,
        fortnight: Number(payload.fortnight),
        entryType: payload.entryType,
        title: payload.title,
        amount: Number(payload.amount),
        isPaid: Boolean(payload.isPaid),
        paidAt: payload.isPaid ? new Date().toISOString() : null,
        isOverdue: Boolean(payload.isOverdue)
      })
      this.saveToLocal()
    },

    async updateEntryAmount(entryId, newAmount) {
      this.materializeMonthIfNeeded(this.selectedMonth)
      const entry = this.monthlyEntries.find(e => e.id === entryId)
      if (!entry) return

      if (this.dataMode === 'api') {
        const updated = await financeApi.updateEntry(entryId, { ...entry, amount: Number(newAmount) })
        Object.assign(entry, updated)
        return
      }

      entry.amount = Number(newAmount)
      this.saveToLocal()
    },

    async rolloverEntry(entryId) {
      this.materializeMonthIfNeeded(this.selectedMonth)
      const entry = this.monthlyEntries.find(e => e.id === entryId)
      if (!entry) return

      let targetMonth = this.selectedMonth
      let targetFortnight = 2

      if (entry.fortnight === 2) {
        const idx = this.months.findIndex(m => m.key === this.selectedMonth)
        if (idx >= 0 && idx + 1 < this.months.length) {
          targetMonth = this.months[idx + 1].key
          targetFortnight = 1
        }
      }

      if (this.dataMode === 'api') {
        await financeApi.rolloverEntry(entryId, targetMonth, targetFortnight)
        await this.loadFromApi()
        return
      }

      this.materializeMonthIfNeeded(targetMonth)
      this.monthlyEntries = this.monthlyEntries.filter(e => e.id !== entryId)
      this.monthlyEntries.push({
        ...entry,
        id: Date.now(),
        referenceMonth: targetMonth,
        fortnight: targetFortnight,
        title: `${entry.title} (Rolado)`,
        isPaid: false,
        paidAt: null,
        isOverdue: true
      })
      this.saveToLocal()
    },

    async addPaymentMethod(name, type = 'CREDIT_CARD', fortnight = 1) {
      if (this.dataMode === 'api') {
        const created = await financeApi.createPaymentMethod({ name: name.toUpperCase(), type, fortnight })
        this.paymentMethods.push(created)
        return
      }

      this.paymentMethods.push({
        id: Date.now(),
        name: name.toUpperCase(),
        type,
        fortnight: Number(fortnight)
      })
      this.saveToLocal()
    },

    async addInstallment(payload) {
      if (this.dataMode === 'api') {
        const created = await financeApi.createInstallment(payload)
        this.installments.push(created)
        return
      }

      this.installments.push({
        id: Date.now(),
        description: payload.description,
        paymentMethodId: Number(payload.paymentMethodId),
        installmentAmount: Number(payload.installmentAmount),
        totalInstallments: Number(payload.totalInstallments),
        startMonth: payload.startMonth
      })
      this.saveToLocal()
    },

    async updateRuleAmount(ruleId, monthKey, amount, applyForward = false) {
      if (this.dataMode === 'api') {
        await financeApi.updateRuleAmount(ruleId, monthKey, amount, applyForward)
        await this.loadFromApi()
        return
      }

      const rule = this.recurringRules.find(r => r.id === ruleId)
      if (!rule) return
      if (!rule.overrides) rule.overrides = {}

      if (applyForward) {
        const idx = this.months.findIndex(m => m.key === monthKey)
        for (let i = idx; i < this.months.length; i++) {
          rule.overrides[this.months[i].key] = Number(amount)
        }
      } else {
        rule.overrides[monthKey] = Number(amount)
      }
      this.saveToLocal()
    }
  }
})
