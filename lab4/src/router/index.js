import { createRouter, createWebHistory } from 'vue-router'

import Catalog from '../pages/Catalog.vue'
import Cart from '../pages/Cart.vue'
import Profile from '../pages/Profile.vue'

const routes = [
  {
    path: '/',
    redirect: '/catalog'
  },
  {
    path: '/catalog',
    name: 'Catalog',
    component: Catalog
  },
  {
    path: '/cart',
    name: 'Cart',
    component: Cart
  },
  {
    path: '/profile',
    name: 'Profile',
    component: Profile
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router