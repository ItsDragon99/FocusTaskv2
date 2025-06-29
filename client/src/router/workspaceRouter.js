import TaskLayout from '@/layouts/TaskLayout.vue'

export const workspaceRoutes = [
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
                path: 'calendar',
                name: 'workspace-calendar',
                component: () => import('@/views/WorkSpace/Tools/Calendar.vue'),
                meta:{
                    title: "Calendar",
                    workSpacePath: "workspace-calendar",
                    requiresAuth: true,
                }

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
    }
]