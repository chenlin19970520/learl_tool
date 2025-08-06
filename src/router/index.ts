import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: () => import('../views/home/index.vue')
    },
    {
      path: '/progress',
      name: 'progress',
      component: () => import('../views/example/progress.vue')
    },
    {
      path: '/lottery',
      name: 'lottery',
      component: () => import('../views/example/lottery.vue')
    }
  ]
})

export default router