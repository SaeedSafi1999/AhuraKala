import { createRouter, createWebHistory } from 'vue-router'

const routes = [
  {
    path: '/',
    name: 'Home',
    component: () => import('../views/HomePage.vue'),
    meta: { mainClass: 'container' },
  },
  {
    path: '/auth',
    name: 'Auth',
    component: () => import('../views/AuthPage.vue'),
    meta: { mainClass: 'auth-page' },
  },
  {
    path: '/cart',
    name: 'Cart',
    component: () => import('../views/CartPage.vue'),
    meta: { mainClass: '' },
  },
  {
    path: '/product/:id',
    name: 'Product',
    component: () => import('../views/ProductPage.vue'),
    meta: { mainClass: '' },
  },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

export default router
