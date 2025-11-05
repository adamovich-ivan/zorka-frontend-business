import { createRouter, createWebHistory } from 'vue-router'
import type { RouteRecordRaw } from 'vue-router'

import GuestLayout from '@/app/layouts/GuestLayout.vue'
import SidebarLayout from '@/app/layouts/SidebarLayout.vue'
import FullPageLayout from '@/app/layouts/FullPageLayout.vue'
import { i18n } from '@/shared/i18n'
import { useAuthStore } from '@/features/auth/model/store'

const routes: RouteRecordRaw[] = [
  // Auth routes
  {
    path: '/login',
    name: 'login',
    component: () => import('@/pages/LoginView.vue'),
    meta: { layout: GuestLayout, requiresAuth: false, title: 'router.login' }
  },

  // Main app routes
  {
    path: '/',
    name: 'dashboard',
    component: () => import('@/pages/DashboardView.vue'),
    meta: { layout: SidebarLayout, requiresAuth: true, title: 'router.dashboard' }
  },
  {
    path: '/employees',
    name: 'employees',
    component: () => import('@/pages/EmployeesView.vue'),
    meta: { layout: SidebarLayout, requiresAuth: true, title: 'router.employees' }
  },
  {
    path: '/schedule',
    name: 'schedule',
    component: () => import('@/pages/DashboardView.vue'), // Placeholder
    meta: { layout: SidebarLayout, requiresAuth: true, title: 'router.schedule' }
  },
  {
    path: '/bookings',
    name: 'bookings',
    component: () => import('@/pages/DashboardView.vue'), // Placeholder
    meta: { layout: SidebarLayout, requiresAuth: true, title: 'router.bookings' }
  },
  {
    path: '/clients',
    name: 'clients',
    component: () => import('@/pages/DashboardView.vue'), // Placeholder
    meta: { layout: SidebarLayout, requiresAuth: true, title: 'router.clients' }
  },
  {
    path: '/services',
    name: 'services',
    component: () => import('@/pages/DashboardView.vue'), // Placeholder
    meta: { layout: SidebarLayout, requiresAuth: true, title: 'router.services' }
  },

  // 404
  {
    path: '/:pathMatch(.*)*',
    name: 'not-found',
    component: () => import('@/pages/NotFoundView.vue'),
    meta: { layout: FullPageLayout, requiresAuth: false, title: 'router.notFound' }
  }
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes
})

// Navigation guards
router.beforeEach((to, from, next) => {
  // Update document title with i18n
  const defaultTitle = 'Zorka Business'
  const titleKey = to.meta?.title
  const translatedTitle = titleKey ? i18n.global.t(titleKey as string) : defaultTitle
  document.title = `${defaultTitle} | ${translatedTitle}`

  const authStore = useAuthStore()
  if (!authStore.isAuthenticated) {
    authStore.checkAuth()
  }

  const requiresAuth = to.meta.requiresAuth

  if (requiresAuth && !authStore.isAuthenticated) {
    next({ name: 'login', query: { redirect: to.fullPath } })
  } else if (to.name === 'login' && authStore.isAuthenticated) {
    next({ name: 'dashboard' })
  } else {
    next()
  }
})

export default router
