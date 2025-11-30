<template>
    <section class="border-t border-rule bg-sheet text-ink dark:border-rule-dark dark:bg-sheet-dark dark:text-white">
        <div class="mx-auto flex max-w-6xl flex-col items-start gap-6 px-5 py-16 md:flex-row md:items-center md:justify-between">
            <div>
                <h2 class="font-wide text-3xl font-bold">{{ $t('landing.cta.title') }}</h2>
                <p class="mt-2 max-w-xl text-ink-soft dark:text-muted-dark">{{ $t('landing.cta.text') }}</p>
            </div>
            <router-link :to="{ name: 'signup' }" :class="buttonClass('primary')" class="px-5 text-base">{{ $t('landing.hero.primary') }}</router-link>
        </div>
    </section>
</template>

<script setup>
import { buttonClass } from '@/components/common/Buttons/buttonStyles';
</script>
