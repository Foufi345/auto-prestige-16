import { createRouter, createWebHistory } from 'vue-router'
import { supabase } from '../lib/supabase.js'

const routes = [
  // CLIENT ROUTES
  {
    path: '/',
    name: 'Home',
    component: () => import('../views/client/HomeView.vue'),
  },
  {
    path: '/inventaire',
    name: 'Inventory',
    component: () => import('../views/client/InventoryView.vue'),
  },
  {
    path: '/voitures/:id',
    name: 'CarDetail',
    component: () => import('../views/client/CarDetailView.vue'),
  },
  {
    path: '/vendre',
    name: 'SellCar',
    component: () => import('../views/client/SellCarView.vue'),
  },
  {
    path: '/a-propos',
    name: 'About',
    component: () => import('../views/client/AboutView.vue'),
  },
  {
    path: '/contact',
    name: 'Contact',
    component: () => import('../views/client/ContactView.vue'),
  },

  // ADMIN ROUTES
  {
    path: '/admino139/login',
    name: 'AdminLogin',
    component: () => import('../views/admin/AdminLoginView.vue'),
  },
  {
    path: '/admino139',
    redirect: '/admino139/dashboard',
  },
  {
    path: '/admino139/dashboard',
    name: 'AdminDashboard',
    component: () => import('../views/admin/AdminDashboardView.vue'),
    meta: { requiresAuth: true },
  },
  {
    path: '/admino139/voitures',
    name: 'AdminCars',
    component: () => import('../views/admin/AdminCarsView.vue'),
    meta: { requiresAuth: true },
  },
  {
    path: '/admino139/voitures/nouveau',
    name: 'AdminCarNew',
    component: () => import('../views/admin/AdminCarFormView.vue'),
    meta: { requiresAuth: true },
  },
  {
    path: '/admino139/voitures/:id/modifier',
    name: 'AdminCarEdit',
    component: () => import('../views/admin/AdminCarFormView.vue'),
    meta: { requiresAuth: true },
  },
  {
    path: '/admino139/propositions',
    name: 'AdminProposals',
    component: () => import('../views/admin/AdminProposalsView.vue'),
    meta: { requiresAuth: true },
  },
  {
    path: '/admino139/analytiques',
    name: 'AdminAnalytics',
    component: () => import('../views/admin/AdminAnalyticsView.vue'),
    meta: { requiresAuth: true },
  },
  {
    path: '/admino139/achats',
    name: 'AdminAchats',
    component: () => import('../views/admin/AdminPurchasesView.vue'),
    meta: { requiresAuth: true },
  },
  {
    path: '/admino139/ventes',
    name: 'AdminVentes',
    component: () => import('../views/admin/AdminSalesView.vue'),
    meta: { requiresAuth: true },
  },
  // ENGLISH ALIASES / REDIRECTS
  {
    path: '/admino139/cars',
    redirect: '/admino139/voitures'
  },
  {
    path: '/admino139/proposals',
    redirect: '/admino139/propositions'
  },
  {
    path: '/admino139/analytics',
    redirect: '/admino139/analytiques'
  },
  {
    path: '/admino139/purchases',
    redirect: '/admino139/achats'
  },
  {
    path: '/admino139/sales',
    redirect: '/admino139/ventes'
  },
  {
    path: '/sell',
    redirect: '/vendre'
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior(to, from, savedPosition) {
    if (savedPosition) return savedPosition
    return { top: 0, behavior: 'smooth' }
  },
})

// Auth guard — runs before every admin route
router.beforeEach(async (to, from, next) => {
  if (to.meta.requiresAuth) {
    const { data: { session } } = await supabase.auth.getSession()
    if (session) {
      next()
    } else {
      next('/admino139/login')
    }
  } else {
    next()
  }
})

export default router
