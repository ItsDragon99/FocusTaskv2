<template>
  <footer class="text-gray-600 body-font">

    <div class="container flex flex-col flex-wrap px-5 py-24 mx-auto md:items-center lg:items-start md:flex-row md:flex-nowrap">

      <div class="mb-8 md:mb-0 flex-shrink-0 w-64 mx-auto mt-10 text-center md:mx-0 md:text-left md:mt-0">
        <a rel="noopener noreferrer" href="#" aria-label="Back to homepage"
          class="flex items-center justify-center md:justify-between ">
          <p class="text-2xl">
            Focus
            <span class="bg-[#206BDE] text-white rounded-lg md:rounded-xl md:p-1">
              Task
            </span>
          </p>
        </a>
        <p class="mt-2 pr-3 text-sm text-black">Todo lo que necesitas para organizarte y mantenerte al día, en un solo lugar.</p>
      </div>

      <div class="flex flex-wrap flex-grow -mb-10 text-center md:pr-20 md:text-left">
        <div class="w-full px-4 lg:w-1/4 md:w-1/2" v-for="section in sections" :key="section.name">
          <h2 class="mb-3 text-sm font-medium tracking-widest text-gray-900 title-font">
            {{ section.name }}
          </h2>
          <nav class="mb-10 list-none">
            <li v-for="item in section.items" :key="item">
              <a class="text-gray-600 hover:text-gray-800">{{ item }}</a>
            </li>
          </nav>
        </div>
      </div>

    </div>

    <div class="bg-[#154793]">

      <div class="container flex flex-col flex-wrap px-5 py-4 mx-auto sm:flex-row justify-between items-center">

        <div class="flex items-center">
          <p class="text-sm text-center text-white sm:text-left mr-4">
            ©2024 FocusTask
          </p>
          
          <DarkToggle></DarkToggle>
          <select @change="" class="ml-4 p-2 rounded-lg text-gray-700">
            <option value="en">English</option>
            <option value="es">Español</option>
            <option value="fr">Français</option>
          </select>
        </div>

        <span class="inline-flex justify-center mt-2 sm:ml-auto sm:mt-0 sm:justify-start">
          <a class="text-white">
            <svg fill="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" class="w-5 h-5"
              viewBox="0 0 24 24">
              <path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z"></path>
            </svg>
          </a>
          <a class="ml-3 text-white">
            <svg fill="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" class="w-5 h-5"
              viewBox="0 0 24 24">
              <path
                d="M23 3a10.9 10.9 0 01-3.14 1.53 4.48 4.48 0 00-7.86 3v1A10.66 10.66 0 013 4s-4 9 5 13a11.64 11.64 0 01-7 2c9 5 20 0 20-11.5a4.5 4.5 0 00-.08-.83A7.72 7.72 0 0023 3z">
              </path>
            </svg>
          </a>
          <a class="ml-3 text-white">
            <svg fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
              class="w-5 h-5" viewBox="0 0 24 24">
              <rect width="20" height="20" x="2" y="2" rx="5" ry="5"></rect>
              <path d="M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37zm1.5-4.87h.01"></path>
            </svg>
          </a>
          <a class="ml-3 text-white">
            <svg fill="currentColor" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"
              stroke-width="0" class="w-5 h-5" viewBox="0 0 24 24">
              <path stroke="none"
                d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6zM2 9h4v12H2z"></path>
              <circle cx="4" cy="4" r="2" stroke="none"></circle>
            </svg>
          </a>
        </span>

      </div>

    </div>

  </footer>
</template>

<script>
import ThemeToggle from './Buttons/ThemeToggle.vue';
export default {
  components:{
    DarkToggle:ThemeToggle
  },
  data() {
    return {
      sections: [
        {
          name: 'Company',
          items: ['About us', 'Contact', 'Job', 'Press kit']
        },
        {
          name: 'Legal',
          items: ['Terms of use', 'Privacy policy', 'Cookie policy']
        }
      ],
    };
  },
 
};
</script>
