import { createRouter, createWebHistory } from 'vue-router'

import { landingRoutes } from "./landingRouter.js"
import { authRoutes } from "./authRouter.js"
import { workspaceRoutes } from "./workspaceRouter.js"
import { checkAuth, checkGuest } from '@/middleware/middleware.js'


const router = createRouter({
  history: createWebHistory(),
  routes: [
    ...landingRoutes,
    ...authRoutes,
    ...workspaceRoutes
  ]
})

router.beforeEach(async (to, from, next) => {
  if (to.meta.requiresAuth) return checkAuth(to, from, next);
  if (to.meta.guestOnly) return checkGuest(to, from, next);
  next();
});

export default router
