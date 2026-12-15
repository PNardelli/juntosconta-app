export const MONTHS = [
  { key: '2026-07', label: 'julho-26' },
  { key: '2026-08', label: 'agosto-26' },
  { key: '2026-09', label: 'setembro-26' },
  { key: '2026-10', label: 'outubro-26' },
  { key: '2026-11', label: 'novembro-26' },
  { key: '2026-12', label: 'dezembro-26' },
  { key: '2027-01', label: 'janeiro-27' },
  { key: '2027-02', label: 'fevereiro-27' },
  { key: '2027-03', label: 'março-27' },
  { key: '2027-04', label: 'abril-27' },
  { key: '2027-05', label: 'maio-27' },
  { key: '2027-06', label: 'junho-27' },
  { key: '2027-07', label: 'julho-27' }
]

export const initialPaymentMethods = [
  { id: 1, name: 'VISA AZUL', type: 'CREDIT_CARD', fortnight: 1 },
  { id: 2, name: 'HIPER', type: 'CREDIT_CARD', fortnight: 1 },
  { id: 3, name: 'BRADESCO', type: 'CREDIT_CARD', fortnight: 1 },
  { id: 4, name: 'NUBANK', type: 'CREDIT_CARD', fortnight: 2 },
  { id: 5, name: 'OUTRO', type: 'CREDIT_CARD', fortnight: 1 },
  { id: 6, name: 'PIX', type: 'PIX', fortnight: 1 },
  { id: 7, name: "SAM'S", type: 'CREDIT_CARD', fortnight: 2 },
  { id: 8, name: 'SANTANDER', type: 'CREDIT_CARD', fortnight: 1 }
]

export const initialRecurringRules = [
  { id: 1, title: 'Salário Pedro', category: 'INCOME', fortnight: 1, defaultAmount: 7400.00, startMonth: '2026-07', endMonth: null, overrides: {} },
  { id: 2, title: 'Salário Renata', category: 'INCOME', fortnight: 2, defaultAmount: 6744.00, startMonth: '2026-07', endMonth: null, overrides: {} },
  { id: 3, title: 'Extra / Benefícios', category: 'INCOME', fortnight: 1, defaultAmount: 2050.00, startMonth: '2026-07', endMonth: null, overrides: { '2027-01': 750.00 } },

  { id: 10, title: 'Apartamento', category: 'FIXED', fortnight: 1, defaultAmount: 1500.00, startMonth: '2026-07', endMonth: null, overrides: { '2026-07': 1700.00, '2026-08': 1500.00 } },
  { id: 11, title: 'Condomínio', category: 'FIXED', fortnight: 1, defaultAmount: 1200.00, startMonth: '2026-07', endMonth: null, overrides: { '2026-07': 1000.00, '2026-08': 1200.00 } },
  { id: 12, title: 'Gás', category: 'FIXED', fortnight: 2, defaultAmount: 50.00, startMonth: '2026-07', endMonth: null, overrides: {} },
  { id: 13, title: 'Energia', category: 'FIXED', fortnight: 2, defaultAmount: 600.00, startMonth: '2026-07', endMonth: null, overrides: {} },
  { id: 14, title: 'Escola Pedrinho', category: 'FIXED', fortnight: 2, defaultAmount: 1385.00, startMonth: '2026-07', endMonth: null, overrides: { '2027-01': 2500.00 } },
  { id: 15, title: 'Internet', category: 'FIXED', fortnight: 1, defaultAmount: 100.00, startMonth: '2026-07', endMonth: null, overrides: {} },
  { id: 16, title: 'Celular', category: 'FIXED', fortnight: 2, defaultAmount: 100.00, startMonth: '2026-07', endMonth: null, overrides: {} },
  { id: 17, title: 'Carro', category: 'FIXED', fortnight: 1, defaultAmount: 1370.00, startMonth: '2026-07', endMonth: null, overrides: { '2026-11': 1690.00 } },

  { id: 20, title: 'Crédito Trabalhador', category: 'CONSIGNED', fortnight: 1, defaultAmount: 1980.00, startMonth: '2026-07', endMonth: null, overrides: {} },
  { id: 21, title: 'Acordo Santander (3/24)', category: 'CONSIGNED', fortnight: 1, defaultAmount: 235.00, startMonth: '2026-07', endMonth: null, overrides: {} },
  { id: 22, title: 'Consignado Bradesco', category: 'CONSIGNED', fortnight: 1, defaultAmount: 513.00, startMonth: '2026-07', endMonth: null, overrides: {} },
  { id: 23, title: 'Nubank Acordo', category: 'CONSIGNED', fortnight: 2, defaultAmount: 1000.00, startMonth: '2026-12', endMonth: null, overrides: {} },
  { id: 24, title: 'Itaú Financiamento', category: 'CONSIGNED', fortnight: 2, defaultAmount: 800.00, startMonth: '2026-12', endMonth: null, overrides: {} }
]

export const initialInstallments = [
  { id: 1, description: 'Revisão Carro', paymentMethodId: 1, installmentAmount: 243.25, totalInstallments: 4, startMonth: '2026-08' },
  { id: 2, description: 'Pagar dívidas (12x)', paymentMethodId: 1, installmentAmount: 1350.00, totalInstallments: 12, startMonth: '2026-08' },
  { id: 3, description: 'Viagem Azul Ida Nessinha', paymentMethodId: 5, installmentAmount: 500.14, totalInstallments: 6, startMonth: '2026-06' },
  { id: 4, description: 'Grips', paymentMethodId: 1, installmentAmount: 125.00, totalInstallments: 3, startMonth: '2026-09' },
  { id: 5, description: 'Pneu Drive Tiggo', paymentMethodId: 7, installmentAmount: 102.20, totalInstallments: 5, startMonth: '2026-11' },
  { id: 6, description: 'Atacado dos Presentes', paymentMethodId: 7, installmentAmount: 97.38, totalInstallments: 1, startMonth: '2026-12' },
  { id: 7, description: 'Cj Clothes', paymentMethodId: 7, installmentAmount: 154.50, totalInstallments: 3, startMonth: '2026-10' },
  { id: 8, description: 'Passagem Azul Porto Seguro', paymentMethodId: 1, installmentAmount: 387.54, totalInstallments: 3, startMonth: '2026-12' }
]

export const initialMonthlyEntries = [
  { id: 101, referenceMonth: '2026-12', fortnight: 1, entryType: 'INCOME', title: 'Salário (Dia 01 - Pt 1)', amount: 1164.00, isPaid: true, paidAt: '2026-12-01T08:00:00', isOverdue: false },
  { id: 102, referenceMonth: '2026-12', fortnight: 1, entryType: 'INCOME', title: 'Salário (Dia 01 - Pt 2)', amount: 5300.00, isPaid: true, paidAt: '2026-12-01T08:05:00', isOverdue: false },
  { id: 103, referenceMonth: '2026-12', fortnight: 1, entryType: 'INCOME', title: 'Flash Benefícios', amount: 700.00, isPaid: true, paidAt: '2026-12-01T09:00:00', isOverdue: false },
  { id: 104, referenceMonth: '2026-12', fortnight: 1, entryType: 'INCOME', title: 'Décimo Novembro', amount: 5000.00, isPaid: true, paidAt: '2026-12-01T09:10:00', isOverdue: false },

  { id: 201, referenceMonth: '2026-12', fortnight: 1, entryType: 'EXPENSE', title: 'Apartamento', amount: 1500.00, isPaid: true, paidAt: '2026-12-01T10:00:00', isOverdue: false },
  { id: 202, referenceMonth: '2026-12', fortnight: 1, entryType: 'EXPENSE', title: 'Carro', amount: 1690.00, isPaid: true, paidAt: '2026-12-01T10:05:00', isOverdue: false },
  { id: 203, referenceMonth: '2026-12', fortnight: 1, entryType: 'EXPENSE', title: 'Internet', amount: 100.00, isPaid: true, paidAt: '2026-12-01T10:10:00', isOverdue: false },
  { id: 204, referenceMonth: '2026-12', fortnight: 1, entryType: 'EXPENSE', title: 'Acordo Santander', amount: 235.00, isPaid: false, paidAt: null, isOverdue: false },
  { id: 205, referenceMonth: '2026-12', fortnight: 1, entryType: 'EXPENSE', title: 'Ajuste Cartões', amount: -354.08, isPaid: false, paidAt: null, isOverdue: false },
  { id: 206, referenceMonth: '2026-12', fortnight: 1, entryType: 'EXPENSE', title: 'Energia 16/11 (Atraso)', amount: 660.00, isPaid: false, paidAt: null, isOverdue: true },
  { id: 207, referenceMonth: '2026-12', fortnight: 1, entryType: 'EXPENSE', title: 'Gastos Previstos', amount: 1000.00, isPaid: false, paidAt: null, isOverdue: true },
  { id: 208, referenceMonth: '2026-12', fortnight: 1, entryType: 'EXPENSE', title: 'Acordo Vita / Mês Atual', amount: 1200.00, isPaid: false, paidAt: null, isOverdue: true },

  { id: 301, referenceMonth: '2026-12', fortnight: 2, entryType: 'INCOME', title: 'Salário (Dia 15)', amount: 4200.00, isPaid: false, paidAt: null, isOverdue: false },
  { id: 302, referenceMonth: '2026-12', fortnight: 2, entryType: 'INCOME', title: 'Décimo Terceiro', amount: 6000.00, isPaid: false, paidAt: null, isOverdue: false },

  { id: 401, referenceMonth: '2026-12', fortnight: 2, entryType: 'EXPENSE', title: 'Energia', amount: 600.00, isPaid: false, paidAt: null, isOverdue: false },
  { id: 402, referenceMonth: '2026-12', fortnight: 2, entryType: 'EXPENSE', title: 'Celular', amount: 100.00, isPaid: false, paidAt: null, isOverdue: false },
  { id: 403, referenceMonth: '2026-12', fortnight: 2, entryType: 'EXPENSE', title: 'Gympass', amount: 200.00, isPaid: false, paidAt: null, isOverdue: false },
  { id: 404, referenceMonth: '2026-12', fortnight: 2, entryType: 'EXPENSE', title: 'Acordo Vita / Mês Atual', amount: 1740.00, isPaid: false, paidAt: null, isOverdue: false },
  { id: 405, referenceMonth: '2026-12', fortnight: 2, entryType: 'EXPENSE', title: 'Gás', amount: 50.00, isPaid: false, paidAt: null, isOverdue: false },
  { id: 406, referenceMonth: '2026-12', fortnight: 2, entryType: 'EXPENSE', title: 'Integral Pedrinho', amount: 600.00, isPaid: false, paidAt: null, isOverdue: false },
  { id: 407, referenceMonth: '2026-12', fortnight: 2, entryType: 'EXPENSE', title: 'iPhone p/ Flavi', amount: 300.00, isPaid: false, paidAt: null, isOverdue: false },
  { id: 408, referenceMonth: '2026-12', fortnight: 2, entryType: 'EXPENSE', title: 'Resto dia 01', amount: 1106.01, isPaid: false, paidAt: null, isOverdue: true },
  { id: 409, referenceMonth: '2026-12', fortnight: 2, entryType: 'EXPENSE', title: 'NuBank', amount: 1000.00, isPaid: false, paidAt: null, isOverdue: false },
  { id: 410, referenceMonth: '2026-12', fortnight: 2, entryType: 'EXPENSE', title: 'Atraso Integral', amount: 1800.00, isPaid: false, paidAt: null, isOverdue: true },
  { id: 411, referenceMonth: '2026-12', fortnight: 2, entryType: 'EXPENSE', title: 'Escola Pedrinho', amount: 800.00, isPaid: false, paidAt: null, isOverdue: false },
  { id: 412, referenceMonth: '2026-12', fortnight: 2, entryType: 'EXPENSE', title: "Cartão Sam's", amount: 354.08, isPaid: false, paidAt: null, isOverdue: false }
]
