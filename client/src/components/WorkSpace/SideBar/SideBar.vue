<template>
  <div class="flex md:h-screen h-auto w-full md:w-3/12 flex-col justify-between border-e bg-white dark:bg-black">
    <div class="px-4 py-6">

      <div class="flex items-center justify-between">
        <router-link to="/" class="block">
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
        <SidebarItem to="/" text="Inicio" />

        <SidebarDropdown title="Proyectos">
        </SidebarDropdown>

        <SidebarDropdown title="Herramientas">
          <SidebarItem text="Tareas" />
          <SidebarItem text="Calendario" />
          <SidebarItem text="Inbox" />
        </SidebarDropdown>

        <SidebarDropdown title="Cuenta">
          <SidebarItem text="Mi cuenta" />
          <SidebarItem text="Suscripción" />
          <SidebarItem text="Cerrar sesión" isButton />
        </SidebarDropdown>
      </ul>
    </div>

    <UserProfile v-if="isSidebarOpen" name="Eric Frusciante" email="eric@frusciante.com"
      avatar="https://images.unsplash.com/photo-1600486913747-55e5470d6f40?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1770&q=80" />
  </div>
</template>

<script>
import Logo from "@/components/Logo/Logo.vue";
import SidebarItem from "@/components/WorkSpace/SideBar/SideBarItem.vue";
import SidebarDropdown from "@/components/WorkSpace/SideBar/SidebarDropDown.vue";
import UserProfile from "@/components/WorkSpace/User/UserProfile.vue";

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
