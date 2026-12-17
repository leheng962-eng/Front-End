import { createRouter, createWebHistory } from 'vue-router'
import { auth } from '../stores/auth'
import HomePage from '../views/public/HomePage.vue'

export const router = createRouter({
  history: createWebHistory(),
  scrollBehavior: (to) => (to.hash ? { el: to.hash, top: 80 } : { top: 0 }),
  routes: [
    { path: '/', component: HomePage },
    { path: '/login', component: () => import('../views/auth/LoginPage.vue') },
    { path: '/register', component: () => import('../views/auth/RegisterPage.vue') },
    {
      path: '/admin',
      component: () => import('../views/admin/AdminDashboard.vue'),
      meta: { role: 'ADMIN' },
    },
    { path: '/:pathMatch(.*)*', redirect: '/' },
  ],
})

// This only hides pages. The real protection is the role check in the API.
router.beforeEach((to) => {
  if (!to.meta.role) return
  if (!auth.user) return { path: '/login', query: { next: to.fullPath } }
  if (auth.user.role !== to.meta.role) return '/'
})
