<template>
    <main class="grid-paper text-ink dark:text-white">
        <div class="mx-auto max-w-3xl px-5 py-16 md:py-24">
            <h1 class="font-wide text-4xl font-bold md:text-5xl">{{ $t('landing.about.title') }}</h1>
            <p class="mt-6 text-lg">{{ $t('landing.about.p1') }}</p>
            <p class="mt-4 text-ink-soft dark:text-muted-dark">{{ $t('landing.about.p2') }}</p>

            <h2 class="mt-12 font-wide text-2xl font-bold">{{ $t('landing.about.stackTitle') }}</h2>
            <dl class="mt-4 divide-y divide-rule border border-rule bg-sheet px-5 dark:divide-rule-dark dark:border-rule-dark dark:bg-sheet-dark">
                <div v-for="(items, layer) in STACK" :key="layer" class="grid gap-1 py-3 sm:grid-cols-[10rem_1fr]">
                    <dt class="text-sm text-muted dark:text-muted-dark">{{ $t(`landing.about.layers.${layer}`) }}</dt>
                    <dd class="text-sm font-semibold">{{ items }}</dd>
                </div>
            </dl>
        </div>
    </main>
</template>

<script setup>
const STACK = {
    client: 'Vue 3, Pinia, Vue Router, vue-i18n, Tailwind CSS, Vite',
    server: 'Node 22, Express, Mongoose, Socket.IO',
    data: 'MongoDB 7 (replica set), GridFS',
    payments: 'Stripe Checkout, Customer Portal, webhooks',
    infra: 'Docker Compose',
};
</script>
