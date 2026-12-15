import { createRouter, createWebHashHistory } from 'vue-router'
import DashboardView from '../views/DashboardView.vue'
import CartoesParcelasView from '../views/CartoesParcelasView.vue'
import RegrasMensaisView from '../views/RegrasMensaisView.vue'
import ProjecaoView from '../views/ProjecaoView.vue'

// WebHashHistory garante compatibilidade com GitHub Pages e PWA em subrotas
const router = createRouter({
  history: createWebHashHistory(),
  routes: [
    { path: '/', name: 'dashboard', component: DashboardView },
    { path: '/parcelas', name: 'parcelas', component: CartoesParcelasView },
    { path: '/regras', name: 'regras', component: RegrasMensaisView },
    { path: '/projecao', name: 'projecao', component: ProjecaoView }
  ]
})

export default router
