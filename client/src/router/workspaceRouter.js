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
                },
            },
            {
                path: 'calendar',
                name: 'workspace-calendar',
                component: () => import('@/views/WorkSpace/Tools/CalendarTools.vue'),
                meta: {
                    title: "Calendar",
                    workSpacePath: "workspace-calendar",
                }

            },
            {
                path: 'tasks',
                name: 'workspace-tasks',
                component: () => import('@/views/WorkSpace/Tools/Tasks.vue'),
                meta: {
                    title: "My Tasks",
                    workSpacePath: "workspace-tasks",
                }
            },
            {
                path: 'inbox',
                name: 'workspace-inbox',
                component: () => import('@/views/WorkSpace/Tools/Inbox.vue'),
                meta: {
                    title: "Inbox",
                    workSpacePath: "workspace-inbox",
                }
            },
            {
                path: 'subscription',
                name: 'workspace-subscription',
                component: () => import('@/views/WorkSpace/Account/Suscription.vue'),
                meta: {
                    title: "Subscription",
                    workSpacePath: "workspace-subscription",
                }
            },
            {
                path: 'account',
                name: 'workspace-account',
                component: () => import('@/views/WorkSpace/Account/Account.vue'),
                meta: {
                    title: "My Account",
                    workSpacePath: "workspace-account",
                },
                props: true,
            },
            {
                path: 'settings',
                name: 'workspace-settings',
                component: () => import('@/views/WorkSpace/Account/Settings.vue'),
                meta: {
                    title: "Settings",
                    workSpacePath: "workspace-settings",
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
                },
                props: true,
            }
        ],
    }
]