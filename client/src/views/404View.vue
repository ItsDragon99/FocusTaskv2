<template>
    <main class="grid-paper grid min-h-screen place-items-center px-5 text-ink dark:text-white">
        <div class="max-w-md text-center">
            <p class="font-wide text-8xl font-bold text-signal dark:text-white" aria-hidden="true">404</p>
            <h1 class="mt-4 font-wide text-2xl font-bold">{{ $t('notFound.title') }}</h1>
            <p class="mt-2 text-ink-soft dark:text-muted-dark">{{ $t('notFound.text') }}</p>
            <router-link to="/" class="mt-8" :class="buttonClass('primary')">{{ $t('notFound.back') }}</router-link>
        </div>
    </main>
</template>

<script setup>
import { buttonClass } from '@/components/common/Buttons/buttonStyles';
</script>
