import { createRouter, createWebHistory } from 'vue-router'

const routes = [
  {
    path: '/',
    name: 'home',
    component: () => import('@/router/views/HomeView.vue'),
  },
  {
    path: '/book-manager',
    name: 'book-manager',
    component: () => import('@/router/views/BookManagerView.vue'),
  },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

export default router
