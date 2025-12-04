<template>
    <header class="border-b border-rule bg-sheet px-4 dark:border-rule-dark dark:bg-paper-dark">
        <nav class="container mx-auto flex h-16 items-center justify-between gap-4">
            <router-link :to="{ name: 'home' }" :aria-label="$t('nav.home')"><Logo /></router-link>

            <ul class="hidden h-full items-stretch md:flex">
                <li v-for="link in LINKS" :key="link" class="flex">
                    <router-link :to="{ name: link }" class="flex items-center border-b-[3px] px-4 pt-[3px] text-sm font-semibold"
                        :class="$route.name === link ? 'border-signal text-ink dark:border-white dark:text-white' : 'border-transparent text-ink-soft hover:text-ink dark:text-muted-dark dark:hover:text-white'">
                        {{ $t(`landing.nav.${link}`) }}
                    </router-link>
                </li>
            </ul>

            <div class="hidden items-center gap-2 md:flex">
                <ThemeToggle />
                <LocaleSwitch />
                <router-link :to="{ name: 'login' }" :class="buttonClass('secondary')">{{ $t('auth.login') }}</router-link>
                <router-link :to="{ name: 'signup' }" :class="buttonClass('primary')">{{ $t('auth.signup') }}</router-link>
            </div>

            <button class="p-2 md:hidden" :aria-expanded="open" :aria-label="$t('nav.menu')" @click="open = !open">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" class="h-6 w-6">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16" />
                </svg>
            </button>
        </nav>

        <nav v-if="open" class="flex flex-col gap-1 pb-3 md:hidden" @click="open = false">
            <router-link v-for="link in LINKS" :key="link" :to="{ name: link }" class="px-3 py-2 font-semibold">
                {{ $t(`landing.nav.${link}`) }}
            </router-link>
            <div class="flex gap-2 px-3 pt-2">
                <router-link :to="{ name: 'login' }" :class="buttonClass('secondary')">{{ $t('auth.login') }}</router-link>
                <router-link :to="{ name: 'signup' }" :class="buttonClass('primary')">{{ $t('auth.signup') }}</router-link>
            </div>
            <div class="flex items-center gap-3 px-3 pt-2" @click.stop><ThemeToggle /><LocaleSwitch /></div>
        </nav>
    </header>
</template>

<script setup>
import { ref } from 'vue';
import Logo from '@/components/Logo/Logo.vue';
import ThemeToggle from '@/components/common/Buttons/ThemeToggle.vue';
import LocaleSwitch from '@/components/common/LocaleSwitch.vue';
import { buttonClass } from '@/components/common/Buttons/buttonStyles';

const LINKS = ['features', 'about', 'prices'];
const open = ref(false);
</script>
