<template>
    <main class="grid-paper flex min-h-screen flex-col items-center px-5 py-12 text-ink dark:text-white">
        <router-link to="/" :aria-label="$t('nav.home')" class="mb-8"><Logo /></router-link>
        <div class="w-full max-w-[400px] rounded border-t-4 border-signal bg-sheet px-8 py-8 shadow-overlay dark:border-white dark:bg-sheet-dark">
            <header class="mb-6 text-center">
                <h1 class="text-xl font-semibold">{{ title }}</h1>
                <p class="mt-1 text-sm text-ink-soft dark:text-muted-dark"><slot name="lead" /></p>
            </header>
            <div class="space-y-5">
                <slot />
                <div class="flex items-center gap-3 text-xs text-muted dark:text-muted-dark" aria-hidden="true">
                    <span class="h-px flex-1 bg-rule dark:bg-rule-dark"></span>{{ $t('auth.or') }}<span class="h-px flex-1 bg-rule dark:bg-rule-dark"></span>
                </div>
                <ButtonGoogle />
            </div>
            <p class="mt-6 border-t border-rule pt-5 text-center text-sm dark:border-rule-dark"><slot name="switch" /></p>
        </div>
        <p class="mt-8 max-w-sm text-center text-xs text-muted dark:text-muted-dark">{{ $t('landing.footer.tagline') }}</p>
    </main>
</template>

<script setup>
import Logo from '@/components/Logo/Logo.vue';
import ButtonGoogle from '@/components/common/Buttons/ButtonGoogle.vue';

defineProps({ title: { type: String, required: true } });
</script>
