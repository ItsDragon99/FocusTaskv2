<template>
  <div
    class="overflow-y-auto flex md:h-screen md:min-h-screen h-auto w-full md:w-3/12 flex-col justify-between border-e dark:border-gray-900 bg-white dark:bg-black">


    <div class="px-4 py-6 z-20">

      <div class="flex items-center justify-between">
        <router-link :to="`/my-workspace/${$route.params.userId}`" class="block">
          <Logo />
        </router-link>

        <button class="p-4 lg:hidden" @click="toggleSidebar">
          <svg v-if="!isSidebarOpen" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"
            stroke="currentColor" class="w-6 h-6 dark:text-gray-300">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16" />
          </svg>
          <svg v-else xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor"
            class="w-6 h-6 text-blue-500">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 4v16M12 4v16M18 4v16" />
          </svg>
        </button>

      </div>


      <ul :class="[
        'mt-6 space-y-1',
        isSidebarOpen || isDesktop ? 'block' : 'hidden'
      ]">

        <SidebarItem :to="{ name: 'workspace-home', params: { userId: user.id } }" text="Inicio">
          <HomeIcon />
        </SidebarItem>

        <SidebarDropdown title="Proyectos">

          <template v-slot:icon>
            <ProjecIcon />
          </template>

          <template v-slot:item-list>

            <SidebarItem v-for="project in projects" :to="{
              name: 'workspace-project',
              params: { userId: user.id, projectId: project.id }
            }" :key="project.id" :text="project.name">
              <div class="flex items-center space-x-2">
                <div class="w-4 h-4 md:w-6 md:h-6 rounded-full" :style="{
                  background: project.image
                    ? project.image.startsWith('#')
                      ? project.image
                      : `url('${project.image}') center/cover no-repeat`
                    : '#ccc'
                }"></div>
              </div>

            </SidebarItem>

            <div v-if="canCreateProject">
              <NewProject />
            </div>



          </template>

        </SidebarDropdown>

        <SidebarDropdown title="Herramientas">
          <template v-slot:icon>
            <ToolsIcon />
          </template>

          <template v-slot:item-list>
            <SidebarItem text="Tareas" :to="{ name: 'workspace-tasks' }">
              <TasksIcon />
            </SidebarItem>

            <SidebarItem text="Calendario" :to="{ name: 'workspace-calendar' }">
              <CalendarIcon />
            </SidebarItem>


            <SidebarItem text="Inbox" :to="{ name: 'workspace-inbox' }" :badge="notifications.unread">
              <InboxIcon />
            </SidebarItem>
          </template>

        </SidebarDropdown>

        <SidebarDropdown title="Cuenta">

          <template v-slot:icon>
            <AccountIcon />
          </template>

          <template v-slot:item-list>

            <SidebarItem :to="{ name: 'workspace-account', params: { userId: user.id } }" text="Mi cuenta">
              <MyAccountIcon />
            </SidebarItem>

            <SidebarItem text="Suscripción" :to="{ name: 'workspace-subscription' }">
              <SuscriptionIcon />
            </SidebarItem>

            <SidebarItem :to="{ name: 'workspace-logout', params: { userId: user.id } }" text="Cerrar sesión">
              <LogoutIcon />
            </SidebarItem>
          </template>

        </SidebarDropdown>
      </ul>



    </div>

    <div v-if="isSidebarOpen && !isDesktop" @click="toggleSidebar" class="absolute w-full h-screen ">
    </div>

    <UserProfile v-if="isDesktop || isSidebarOpen" :user="user" />
  </div>


</template>

<script>
import Logo from "@/components/Logo/Logo.vue";
import SidebarItem from "./SideBarItem.vue";
import SidebarDropdown from "./SidebarDropDown.vue";
import UserProfile from "../User/UserProfile.vue";

import { HomeIcon, ProjecIcon, ToolsIcon, AccountIcon, InboxIcon, CalendarIcon, LogoutIcon, MyAccountIcon, SuscriptionIcon, TasksIcon } from "@/assets/icons/icons";

import { useUserStore } from "@/stores/userStore";
import { useProjectStore } from "@/stores/projectStore";
import { useNotificationStore } from "@/stores/notificationStore";
import NewProject from "../Projects/NewProject.vue";
import { computed } from "vue";

export default {
  components: {
    Logo,
    SidebarItem,
    SidebarDropdown,
    UserProfile,
    HomeIcon, ProjecIcon, ToolsIcon, AccountIcon, InboxIcon, CalendarIcon, LogoutIcon, MyAccountIcon, SuscriptionIcon, TasksIcon,
    NewProject

  },
  data() {
    return {
      isSidebarOpen: false,
      isDesktop: window.innerWidth >= 768,

    };
  },
  setup() {
    const userStore = useUserStore();
    const projectStore = useProjectStore();
    const { fetchProjects } = projectStore;
    fetchProjects();
    var projects = [];
    if (projectStore.hasProjects) {
      projects = projectStore.getNameProjects;
    }
    const user = userStore.getUser;
    const notifications = useNotificationStore();
    notifications.start();
    const canCreateProject = computed(() => userStore.getUser.plan === 'pro'
      || projectStore.projects.filter(p => (p.owner?._id ?? p.owner) === userStore.getUser.id).length < 3);
    return { user, projects, notifications, canCreateProject };
  },
  methods: {
    toggleSidebar() {
      this.isSidebarOpen = !this.isSidebarOpen;
    },
    handleResize() {
      this.isDesktop = window.innerWidth >= 768;
      if (this.isDesktop) {
        this.isSidebarOpen = true;
      } else {
        this.isSidebarOpen = false;
      }
    },

    handleScroll() {
      if (window.scrollY > 242) {
        this.isSidebarOpen = false;
      }
    },

  },
  mounted() {
    this.handleResize();
    window.addEventListener("resize", this.handleResize);
    this.handleScroll();
    setTimeout(() => {
      window.addEventListener("scroll", this.handleScroll);
    }, 1000);
  },
  beforeUnmount() {
    this.notifications.stop();
    window.removeEventListener("resize", this.handleResize);
    window.removeEventListener("scroll", this.handleScroll);
  },
};
</script>
