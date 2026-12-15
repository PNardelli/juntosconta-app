import axios from 'axios'

const apiClient = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080/api',
  timeout: 10000
})

/**
 * Cliente REST do JuntosConta para conectar ao backend Spring Boot + PostgreSQL no Railway.
 * Envie o header X-Household-Id quando ativar o modo multiusuário/casal no backend.
 */
export const financeApi = {
  getEntriesByMonth(yearMonth) {
    return apiClient.get(`/months/${yearMonth}/entries`).then(res => res.data)
  },
  createEntry(payload) {
    return apiClient.post('/entries', payload).then(res => res.data)
  },
  updateEntry(id, payload) {
    return apiClient.put(`/entries/${id}`, payload).then(res => res.data)
  },
  toggleEntryPaid(id) {
    return apiClient.patch(`/entries/${id}/toggle-paid`).then(res => res.data)
  },
  rolloverEntry(id, targetMonth, targetFortnight) {
    return apiClient.post(`/entries/${id}/rollover`, { targetMonth, targetFortnight }).then(res => res.data)
  },
  deleteEntry(id) {
    return apiClient.delete(`/entries/${id}`).then(res => res.data)
  },
  getPaymentMethods() {
    return apiClient.get('/payment-methods').then(res => res.data)
  },
  createPaymentMethod(payload) {
    return apiClient.post('/payment-methods', payload).then(res => res.data)
  },
  getInstallments() {
    return apiClient.get('/installments').then(res => res.data)
  },
  createInstallment(payload) {
    return apiClient.post('/installments', payload).then(res => res.data)
  },
  getRecurringRules() {
    return apiClient.get('/recurring-rules').then(res => res.data)
  },
  updateRuleAmount(ruleId, monthKey, amount, applyForward) {
    return apiClient.patch(`/recurring-rules/${ruleId}/amount`, { monthKey, amount, applyForward }).then(res => res.data)
  }
}
