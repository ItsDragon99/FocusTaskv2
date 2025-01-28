<template>
  <div
    class="flex md:h-screen md:min-h-screen h-auto w-full md:w-3/12 flex-col justify-between border-e dark:border-gray-900 bg-white dark:bg-black">
    <div class="px-4 py-6">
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
        <SidebarItem :to="{ name: 'workspace-home', params: { userId: user.id } }" text="Inicio" />

        <SidebarDropdown title="Proyectos">
          
        </SidebarDropdown>

        <SidebarDropdown title="Herramientas">
          <SidebarItem text="Tareas" />
          <SidebarItem text="Calendario" />
          <SidebarItem text="Inbox" />
        </SidebarDropdown>

        <SidebarDropdown title="Cuenta">
          <SidebarItem :to="{ name: 'workspace-account', params: { userId: user.id } }" text="Mi cuenta" />
          <SidebarItem text="Suscripción" />
          <SidebarItem :to="{ name: 'workspace-logout', params: { userId: user.id } }" text="Cerrar sesión" />
        </SidebarDropdown>
      </ul>
    </div>
    <UserProfile v-if="isSidebarOpen" :user="user" />
  </div>


</template>

<script>
import Logo from "@/components/Logo/Logo.vue";
import SidebarItem from "./SideBarItem.vue";
import SidebarDropdown from "./SidebarDropDown.vue";
import UserProfile from "../User/UserProfile.vue";
import { userStore } from "@/stores/userStore";
export default {
  components: {
    Logo,
    SidebarItem,
    SidebarDropdown,
    UserProfile,
  },
  data() {
    return {
      isSidebarOpen: false,
      isDesktop: window.innerWidth >= 768,
    };
  },
  setup() {
    const store = userStore();
    const user = store.user;
    return { user };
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

  },
  mounted() {
    this.handleResize();
    window.addEventListener("resize", this.handleResize);
  },
  beforeDestroy() {
    window.removeEventListener("resize", this.handleResize);
  },
};
</script>
