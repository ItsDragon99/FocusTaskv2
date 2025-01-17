import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/Landing/HomeView.vue'
import AppLayout from "../layouts/AppLayout.vue"
import BlankLayout from '../layouts/BlankLayout.vue'
import TaskLayout from '@/layouts/TaskLayout.vue'
import checkAuth from '@/middleware/middleware'


import { user } from '@/middleware/middleware'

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
      component: () => import('../views/Landing/FeaturesView.vue')
    },
    {
      path: '/about',
      name: 'about',
      meta: {
        title: "About",
        layout: AppLayout
      },
      component: () => import('../views/Landing/AboutView.vue')
    },
    {
      path: '/prices',
      name: 'prices',
      meta: {
        title: "Prices",
        layout: AppLayout
      },
      component: () => import('../views/Landing/PricingView.vue')
    },
    {
      path: '/login',
      name: 'login',
      meta: {
        title: "Login",
        layout: BlankLayout,
        requiresAuth: true,

      },

      component: () => import('../views/Auth/LoginView.vue')
    },
    {

      path: '/signup',
      name: 'signup',
      meta: {
        title: "Sign Up",
        layout: BlankLayout,
        requiresAuth: true,

      },

      component: () => import('../views/Auth/SignUpView.vue')
    },
    {
      path: '/my-workspace/:userId(\\d+)?',
      name: 'workspace',
      meta: {
        title: "Workspace",
        requiresAuth: true,
        layout: TaskLayout
      },
      component: () => import('@/views/WorkSpace/Home.vue')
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

router.beforeEach(async (to, from, next) => {
  console.log('beforeEach', user.value);
  if (to.meta.requiresAuth) {
    await checkAuth(to, from, next);
  } else {
    next();
  }
});


export default router
