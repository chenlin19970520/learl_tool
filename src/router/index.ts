import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: () => import('@/views/home/index.vue')
    }, {
      path: '/example',
      name: 'example',
      component: () => import('@/views/example/home.vue'),

      children: [
        {
          path: 'progress',
          name: 'progress',
          meta: {
            name: "进度条"
          },
          component: () => import('@/views/example/children/progress.vue')
        },
        {
          path: 'lottery',
          name: 'lottery',
          meta: {
            name: "抽奖"
          },
          component: () => import('@/views/example/children/lottery.vue')
        },
        {
          path:"card",
          name:"card",
          meta:{
            name:"发光卡片"
          },
          component:()=>import("@/views/example/children/card.vue")
        },
        {
          path: "change",
          name: "change",
          meta: {
            name: "元素变化"
          },
          component: () => import("@/views/example/children/change.vue")
        },
        {
          path: "waterfall",
          name: "waterfall",
          meta: {
            name: "瀑布流"
          },
          component: () => import("@/views/example/children/waterfall.vue")
        },
        {
          path: "fireworks",
          name: "fireworks",
          meta: {
            name: "烟花"
          },
          component: () => import("@/views/example/children/fireworks.vue")
        }
      ]
    },

  ]
})

export default router