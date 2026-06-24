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
    path: '/admin/login',
    name: 'AdminLogin',
    component: () => import('../views/admin/AdminLoginView.vue'),
  },
  {
    path: '/admin',
    redirect: '/admin/dashboard',
  },
  {
    path: '/admin/dashboard',
    name: 'AdminDashboard',
    component: () => import('../views/admin/AdminDashboardView.vue'),
    meta: { requiresAuth: true },
  },
  {
    path: '/admin/voitures',
    name: 'AdminCars',
    component: () => import('../views/admin/AdminCarsView.vue'),
    meta: { requiresAuth: true },
  },
  {
    path: '/admin/voitures/nouveau',
    name: 'AdminCarNew',
    component: () => import('../views/admin/AdminCarFormView.vue'),
    meta: { requiresAuth: true },
  },
  {
    path: '/admin/voitures/:id/modifier',
    name: 'AdminCarEdit',
    component: () => import('../views/admin/AdminCarFormView.vue'),
    meta: { requiresAuth: true },
  },
  {
    path: '/admin/propositions',
    name: 'AdminProposals',
    component: () => import('../views/admin/AdminProposalsView.vue'),
    meta: { requiresAuth: true },
  },
  {
    path: '/admin/analytiques',
    name: 'AdminAnalytics',
    component: () => import('../views/admin/AdminAnalyticsView.vue'),
    meta: { requiresAuth: true },
  },
  // ENGLISH ALIASES / REDIRECTS
  {
    path: '/admin/cars',
    redirect: '/admin/voitures'
  },
  {
    path: '/admin/proposals',
    redirect: '/admin/propositions'
  },
  {
    path: '/admin/analytics',
    redirect: '/admin/analytiques'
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
      next('/admin/login')
    }
  } else {
    next()
  }
})

export default router
