import { createRouter, createWebHistory } from 'vue-router'

const routes = [
  {
    path: '/',
    name: 'Home',
    component: () => import('../pages/HomePage.vue')
  },
  {
    path: '/solve',
    name: 'Solve',
    component: () => import('../pages/SolvePage.vue')
  },
  {
    path: '/visualize',
    name: 'Visualize',
    component: () => import('../pages/VisualizePage.vue')
  },
  {
    path: '/enumerate',
    name: 'Enumerate',
    component: () => import('../pages/EnumeratePage.vue')
  },
  {
    path: '/learn',
    name: 'Learn',
    component: () => import('../pages/LearnPage.vue')
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router
