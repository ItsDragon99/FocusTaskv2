import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import AppLayout from "../layouts/AppLayout.vue"
import BlankLayout from '../layouts/BlankLayout.vue'


import checkAuth from '@/middleware/middleware'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      meta: {
        title: "Home",
        layout: AppLayout
      },
      component: HomeView
    },
    {
      path: '/features',
      name: 'features',
      meta: {
        title: "Features",
        layout: AppLayout
      },
      component: () => import('../views/FeaturesView.vue')
    },
    {
      path: '/about',
      name: 'about',
      meta: {
        title: "About",
        layout: AppLayout
      },
      component: () => import('../views/AboutView.vue')
    },
    {
      path: '/prices',
      name: 'prices',
      meta: {
        title: "Prices",
        layout: AppLayout
      },
      component: () => import('../views/PricingView.vue')
    },
    {
      path: '/login',
      name: 'login',
      meta: {
        title: "Login",
        layout: BlankLayout
      },
      component: () => import('../views/LoginView.vue')
    },
    {

      path: '/signup',
      name: 'signup',
      meta: {
        title: "Sign Up",
        layout: BlankLayout
      },
      component: () => import('../views/SignUpView.vue')
    },
    {
      path: '/:pathMatch(.*)*',
      name: '404',
      meta: {
        title: "Page Not Found",
        layout: BlankLayout
      },
      component: () => import('../views/404View.vue'),
    }
  ]
})

// router.beforeEach((to, from, next) => {
//   const isAuthenticated = localStorage.getItem('token') ? true : false

//   checkAuth(next, isAuthenticated)
// });

export default router
