<template>
    <header class="p-4 bg-white dark:bg-black">
        <nav class="container flex items-center justify-between h-16 mx-auto">

            <router-link class="flex items-center justify-between" :to="items[0].ref">
                <Logo></Logo>
            </router-link>

            <ul class="hidden md:flex h-[2vw]  justify-center items-center">
                <li class="flex items-center w-auto justify-between " v-for="(item) in items.slice(0, 4)"
                    :key="item.index">
                    <router-link :to="item.ref">
                        <p rel="noopener noreferrer" v-if="item.name != 'Home'"
                            :class="actualRoute === itemLowerCase(item.name) ? 'bg-[#246FE0] text-white rounded-lg' : ''"
                            class="flex items-center p-4 text-xl transition-colors duration-200 hover:bg-[#246FE0] hover:text-white hover:rounded-lg dark:text-gray-300  dark:hover:text-white">
                            {{ item.name }}
                        </p>
                    </router-link>
                </li>
            </ul>

            <ul class="flex-shrink-0  items-center  hidden space-x-2 bg lg:flex">
                <li>
                    <router-link :to="items[4].ref">
                        <button
                            class="self-center text-lg h-[3vw] w-[6.5vw] rounded-lg border border-[#246FE0] bg-white dark:bg-black text-[#246FE0] dark:text-gray-300 hover:bg-[#246FE0] hover:text-white dark:hover:bg-[#246FE0] dark:hover:text-white transition-colors duration-300">
                            {{ items[4].name }}
                        </button>
                    </router-link>
                </li>
                <li>
                    <router-link :to="items[5].ref">
                        <button
                            class="self-center text-lg h-[3vw] w-[6.5vw] font-semibold rounded-lg bg-[#246FE0] text-white dark:bg-[#246FE0] dark:text-white hover:bg-white hover:text-[#246FE0] dark:hover:bg-black dark:hover:text-[#246FE0] border border-transparent hover:border-[#246FE0] dark:hover:border-[#246FE0] transition-colors duration-300">
                            {{ items[5].name }}
                        </button>
                    </router-link>

                </li>

                <li class="flex items-center ">
                    <DarkToggle></DarkToggle>
                    <select @change="" class="ml-4 p-2 rounded-lg text-gray-700 dark:bg-black dark:text-white">
                        <option value="en">English</option>
                        <option value="es">Español</option>
                        <option value="fr">Français</option>
                    </select>
                </li>

            </ul>


            <div class="p-4 space-x-5 lg:hidden">
                <DarkToggle />
                <button class="lg:hidden" @click="optionsNav = !optionsNav">
                    <svg v-if="!optionsNav" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"
                        stroke="currentColor" class="w-6 h-6 dark:text-gray-300">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                            d="M4 6h16M4 12h16M4 18h16">
                        </path>
                    </svg>
                    <svg v-else xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor"
                        class="w-6 h-6 text-blue-500">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                            d="M6 4v16M12 4v16M18 4v16">
                        </path>
                    </svg>
                </button>
            </div>




        </nav>

        <nav v-if="optionsNav" class="md:hidden flex flex-col items-center bg-white dark:bg-black h-auto w-full z-10">
            <ul class="text-center w-1/4">
                <li class="" v-for="(item) in items.slice(0, 6)"
                    :class="actualRoute === itemLowerCase(item.name) ? 'bg-[#246FE0] text-white w-full rounded' : ''"
                    :key="item.index">
                    <router-link :to="item.ref">
                        <p v-if="item.name != 'Home'" class="text-base dark:text-gray-300">
                            {{ item.name }}
                        </p>
                    </router-link>
                </li>
            </ul>
        </nav>


    </header>
</template>

<script>
import Logo from '@/components/Logo/Logo.vue';
import ThemeToggle from '@/components/Common/Buttons/ThemeToggle.vue';
export default {
    components: {
        Logo,
        DarkToggle: ThemeToggle
    },
    data() {
        return {
            items: [
                { name: 'Home', ref: '/' }, { name: 'Features', ref: '/features' },
                { name: 'About', ref: '/about' }, { name: 'Prices', ref: '/prices' },
                { name: 'Login', ref: '/login' }, { name: "Sign Up", ref: '/signup' }
            ],
            actualRoute: this.$route.name,
            optionsNav: false
        }
    },
    watch: {
        '$route.name'(newRoute) {
            this.actualRoute = newRoute;
        }
    },
    methods: {
        itemLowerCase(itemName) {
            return itemName.charAt(0).toLocaleLowerCase() + itemName.slice(1);
        }
    }
}
</script>
