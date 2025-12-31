<template>
    <section class="bg-paper text-ink dark:bg-paper-dark dark:text-white">
        <div class="mx-auto max-w-6xl px-5 py-16 md:py-24">
            <h2 class="max-w-2xl font-wide text-3xl font-bold md:text-4xl">{{ $t('landing.features.title') }}</h2>
            <p class="mt-3 max-w-2xl text-ink-soft dark:text-muted-dark">{{ $t('landing.features.lead') }}</p>
            <dl class="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                <div v-for="key in KEYS" :key="key" class="rounded bg-sheet p-5 shadow-card dark:bg-sheet-dark">
                    <dt class="flex items-center gap-2 text-base font-semibold">
                        <span class="h-2.5 w-2.5 rotate-45 border-2 border-signal dark:border-signal-light"></span>
                        {{ $t(`landing.features.items.${key}.title`) }}
                    </dt>
                    <dd class="mt-2 text-sm text-ink-soft dark:text-muted-dark">{{ $t(`landing.features.items.${key}.text`) }}</dd>
                </div>
            </dl>
            <router-link v-if="!detailed" :to="{ name: 'features' }"
                class="mt-8 inline-block font-semibold text-signal-deep underline underline-offset-4 hover:text-ink dark:text-white dark:hover:text-signal-light">
                {{ $t('landing.features.more') }}
            </router-link>
        </div>
    </section>
</template>

<script setup>
const props = defineProps({ detailed: { type: Boolean, default: false } });

const ALL = ['board', 'radar', 'realtime', 'reminders', 'search', 'calendar', 'quickAdd', 'files', 'languages'];
const KEYS = props.detailed ? ALL : ALL.slice(0, 6);
</script>
