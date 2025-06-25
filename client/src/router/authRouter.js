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
                    requiresAuth: true,
                    transition: "fade"
                },
                component: () => import('../views/Authentication/LoginView.vue')
            },
            {
                path: 'signup',
                name: 'signup',
                meta: {
                    title: "Sign Up",
                    layout: BlankLayout,
                    requiresAuth: true,
                    transition: "fade"
                },
                component: () => import('@/views/Authentication/SignUpView.vue')
            },
            {
                path: ':pathMatch(.*)*',
                name: '404',
                meta: {
                    title: "Page Not Found",
                    layout: BlankLayout,
                    transition: "fade"
                },
                component: () => import('../views/404View.vue')
            }
        ]

    }
]