import BlankLayout from '../layouts/BlankLayout.vue'

export const authRoutes = [
    {
        path: '/',
        component: BlankLayout,
        children: [
            {
                path: 'login',
                name: 'login',
                meta: {
                    title: "Login",
                    layout: BlankLayout,
                    transitionName: 'auth-transition',
                    requiresAuth: true
                },
                component: () => import('../views/Authentication/LoginView.vue')
            },
            {
                path: 'signup',
                name: 'signup',
                meta: {
                    title: "Sign Up",
                    layout: BlankLayout,
                    transitionName: 'auth-transition',
                    requiresAuth: true
                },
                component: () => import('@/views/Authentication/SignUpView.vue')
            },
            {
                path: ':pathMatch(.*)*',
                name: '404',
                meta: {
                    title: "Page Not Found",
                    layout: BlankLayout,
                    transitionName: 'auth-transition',
                },
                component: () => import('../views/404View.vue')
            }
        ]

    }
]