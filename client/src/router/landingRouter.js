import AppLayout from '../layouts/LandingLayout.vue'

export const landingRoutes = [
  {
    path: '/',
    component: AppLayout,
    children: [
      {
        path: '',
        name: 'home',
        component: () => import('../views/Landing/HomeView.vue'),
        meta: {
          title: 'Home',
          transitionName: "landing-transition",
          requiresAuth: false, x

        }
      },
      {
        path: 'features',
        name: 'features',
        component: () => import('../views/Landing/FeaturesView.vue'),
        meta: {
          title: 'Features',
          transitionName: "landing-transition",
          requiresAuth: false, x
        }
      },
      {
        path: 'about',
        name: 'about',
        component: () => import('../views/Landing/AboutView.vue'),
        meta: {
          title: 'About',
          transitionName: "landing-transition",
          requiresAuth: false, x

        }
      },
      {
        path: 'prices',
        name: 'prices',
        component: () => import('../views/Landing/PricingView.vue'),
        meta: {
          title: 'Prices',
          transitionName: "landing-transition",
          requiresAuth: false, x

        }
      }
    ]
  }
]
