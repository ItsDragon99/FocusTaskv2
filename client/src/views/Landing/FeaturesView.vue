<template>
    <main>
        <Features detailed />
        <section class="grid-paper border-t border-rule text-ink dark:border-rule-dark dark:text-white">
            <div class="mx-auto max-w-6xl px-5 py-16">
                <h2 class="font-wide text-3xl font-bold">{{ $t('landing.underTheHood.title') }}</h2>
                <p class="mt-3 max-w-2xl text-ink-soft dark:text-muted-dark">{{ $t('landing.underTheHood.lead') }}</p>
                <dl class="mt-8 divide-y divide-rule border-y border-rule bg-sheet px-5 dark:divide-rule-dark dark:border-rule-dark dark:bg-sheet-dark">
                    <div v-for="key in KEYS" :key="key" class="grid gap-1 py-4 md:grid-cols-[14rem_1fr] md:gap-8">
                        <dt class="font-semibold text-signal-deep dark:text-white">{{ $t(`landing.underTheHood.items.${key}.title`) }}</dt>
                        <dd class="text-sm">{{ $t(`landing.underTheHood.items.${key}.text`) }}</dd>
                    </div>
                </dl>
            </div>
        </section>
        <CTA />
    </main>
</template>

<script setup>
import Features from './components/Home/Features.vue';
import CTA from './components/Home/CTA.vue';

const KEYS = ['changeStreams', 'textSearch', 'ttl', 'transactions', 'gridfs', 'stripe'];
</script>
