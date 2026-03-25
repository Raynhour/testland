import { createRouter, createWebHistory } from 'vue-router'

import LandingView from '@/views/LandingView.vue'

export const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'landing',
      component: LandingView,
    },
  ],
  scrollBehavior(_, __, savedPosition) {
    if (savedPosition)
      return savedPosition

    return { top: 0 }
  },
})
