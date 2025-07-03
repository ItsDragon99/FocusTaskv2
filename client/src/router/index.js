import { createRouter, createWebHistory, useRoute } from 'vue-router'

import { landingRoutes } from "./landingRouter.js"
import { authRoutes } from "./authRouter.js"
import { workspaceRoutes } from "./workspaceRouter.js"
import checkAuth from '@/middleware/middleware'



const router = createRouter({
  history: createWebHistory(),
  routes: [
    ...landingRoutes,
    ...authRoutes,
    ...workspaceRoutes
  ]
})

router.beforeEach(async (to, from, next) => {
  // if (to.meta.requiresAuth) {
  //   await checkAuth(to, from, next);
  // } else {
  //   next();
  // }
  next();
});

export default router
