<template>
  <footer class="grid-blue text-white">
    <div class="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-10 md:flex-row md:items-start md:justify-between">
      <div class="max-w-xs">
        <router-link :to="{ name: 'home' }" :aria-label="$t('nav.home')"><Logo on-blue /></router-link>
        <p class="mt-3 text-sm text-white/85">{{ $t('landing.footer.tagline') }}</p>
      </div>
      <nav class="flex flex-wrap gap-x-6 gap-y-2 text-sm font-semibold">
        <router-link v-for="link in ['features', 'about', 'prices']" :key="link" :to="{ name: link }" class="underline-offset-4 hover:underline">
          {{ $t(`landing.nav.${link}`) }}
        </router-link>
        <router-link :to="{ name: 'login' }" class="underline-offset-4 hover:underline">{{ $t('auth.login') }}</router-link>
      </nav>
    </div>
    <p class="mx-auto max-w-6xl border-t border-white/30 px-5 py-6 text-xs text-white/75">© {{ year }} FocusTask</p>
  </footer>
</template>

<script setup>
import Logo from '@/components/Logo/Logo.vue';

const year = new Date().getFullYear();
</script>
