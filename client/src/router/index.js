import { createRouter, createWebHistory, useRoute } from 'vue-router'
import AppLayout from "../layouts/AppLayout.vue"
import BlankLayout from '../layouts/BlankLayout.vue'
import TaskLayout from '@/layouts/TaskLayout.vue'
import checkAuth from '@/middleware/middleware'



const router = createRouter({
  history: createWebHistory(),
  routes: [
    {
      path: '/',
      name: 'home',
      meta: {
        title: "Home",
        layout: AppLayout
      },
      component: () => import('../views/Landing/HomeView.vue')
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

      component: () => import('../views/Authentication/LoginView.vue')
    },
    {

      path: '/signup',
      name: 'signup',
      meta: {
        title: "Sign Up",
        layout: BlankLayout,
        requiresAuth: true,
      },

      component: () => import('@/views/Authentication/SignUpView.vue')
    },
    {
      path: '/my-workspace/:userId([a-fA-F0-9]+)?',
      component: TaskLayout,
      meta: { requiresAuth: true },
      children: [
        {
          path: '',
          name: 'workspace-home',
          component: () => import('@/views/WorkSpace/Home.vue'),
          props: true,
          meta: {
            title: "My Workspace",
            workSpacePath: "workspace-home",
            requiresAuth: true,
          },
        },
        {
          path: 'account',
          name: 'workspace-account',
          component: () => import('@/views/WorkSpace/Account/Account.vue'),
          meta: {
            title: "My Account",
            workSpacePath: "workspace-account",
            requiresAuth: true,
          },
          props: true,
        },
        {
          path: 'logout',
          name: 'workspace-logout',
          component: () => import('@/views/WorkSpace/Account/Logout.vue'),
          meta: {
            title: "Logout",
            workSpacePath: "workspace-logout",
            requiresAuth: true,
          },
          props: true,
        },
        {
          path: 'project/:projectId([a-fA-F0-9]+)?',
          name: 'workspace-project',
          component: () => import('@/views/WorkSpace/Projects/Projects.vue'),
          meta: {
            title: "Project",
            workSpacePath: "workspace-project",
            requiresAuth: true,
          },
          props: true,
        }
      ],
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
  if (to.meta.requiresAuth) {
    await checkAuth(to, from, next);
  } else {
    next();
  }
});

export default router
