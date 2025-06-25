import AppLayout from '../layouts/AppLayout.vue'

export const landingRoutes = [
  {
    path: '/',
    component: AppLayout,
    children: [
      {
        path: '',
        name: 'home',
        component: () => import('../views/Landing/HomeView.vue'),
        meta: { title: 'Home', transition: 'slide-bg' }
      },
      {
        path: 'features',
        name: 'features',
        component: () => import('../views/Landing/FeaturesView.vue'),
        meta: { title: 'Features', transition: 'slide-bg' }
      },
      {
        path: 'about',
        name: 'about',
        component: () => import('../views/Landing/AboutView.vue'),
        meta: { title: 'About', transition: 'slide-bg' }
      },
      {
        path: 'prices',
        name: 'prices',
        component: () => import('../views/Landing/PricingView.vue'),
        meta: { title: 'Prices', transition: 'slide-bg' }
      }
    ]
  }
]
