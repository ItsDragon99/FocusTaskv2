<template>
    <section class="grid-paper text-ink dark:text-white">
        <div class="mx-auto max-w-4xl px-5 py-16 md:py-24">
            <h1 class="font-wide text-4xl font-bold md:text-5xl">{{ $t('landing.prices.title') }}</h1>
            <p class="mt-3 max-w-xl text-ink-soft dark:text-muted-dark">{{ $t('landing.prices.lead') }}</p>

            <div class="mt-10 grid gap-5 md:grid-cols-2">
                <article v-for="plan in PLANS" :key="plan.key" class="flex flex-col overflow-hidden rounded border bg-sheet shadow-card dark:bg-sheet-dark"
                    :class="plan.key === 'pro' ? 'border-ink dark:border-white' : 'border-rule dark:border-rule-dark'">
                    <header class="px-6 py-4" :class="plan.key === 'pro' ? 'grid-blue text-white' : 'border-b border-rule dark:border-rule-dark'">
                        <h2 class="font-wide text-2xl font-bold">{{ plan.name }}</h2>
                        <p class="mt-1 text-sm" :class="plan.key === 'pro' ? 'text-white/85' : 'text-ink-soft dark:text-muted-dark'">
                            {{ $t(`landing.prices.${plan.key}`) }}
                        </p>
                    </header>
                    <div class="flex flex-1 flex-col p-6">
                        <p class="font-wide text-4xl font-bold">
                            {{ plan.price }}
                            <span class="text-sm font-normal text-ink-soft dark:text-muted-dark">{{ $t('billing.perMonth') }}</span>
                        </p>
                        <ul class="mt-6 flex-1 space-y-2 text-sm">
                            <li v-for="feature in $tm(`billing.features.${plan.key}`)" :key="feature" class="flex items-center gap-2">
                                <span class="h-2 w-2 shrink-0 rotate-45 bg-signal dark:bg-white"></span>{{ $rt(feature) }}
                            </li>
                        </ul>
                        <router-link :to="{ name: 'signup' }" class="mt-8 w-full" :class="buttonClass(plan.key === 'pro' ? 'primary' : 'secondary')">
                            {{ $t(plan.key === 'pro' ? 'landing.prices.startPro' : 'landing.prices.startFree') }}
                        </router-link>
                    </div>
                </article>
            </div>
            <p class="mt-6 text-sm text-ink-soft dark:text-muted-dark">{{ $t('landing.prices.note') }}</p>
        </div>
    </section>
</template>

<script setup>
import { buttonClass } from '@/components/common/Buttons/buttonStyles';

const PLANS = [
    { key: 'free', name: 'Free', price: 'MX$0' },
    { key: 'pro', name: 'Pro', price: 'MX$99' },
];
</script>
