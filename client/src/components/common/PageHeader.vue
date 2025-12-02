<template>
    <header class="mb-6 flex flex-wrap items-end justify-between gap-4">
        <div class="min-w-0">
            <nav v-if="crumbs.length" :aria-label="$t('nav.breadcrumbs')" class="mb-2 text-sm text-muted dark:text-muted-dark">
                <template v-for="(crumb, i) in crumbs" :key="i">
                    <router-link v-if="crumb.to" :to="crumb.to" class="hover:text-ink hover:underline dark:hover:text-white">{{ crumb.text }}</router-link>
                    <span v-else>{{ crumb.text }}</span>
                    <span class="mx-1.5" aria-hidden="true">/</span>
                </template>
            </nav>
            <h1 class="font-wide text-2xl font-bold leading-tight">{{ title }}</h1>
            <p v-if="subtitle" class="mt-1 max-w-prose text-sm text-ink-soft dark:text-muted-dark">{{ subtitle }}</p>
        </div>
        <slot></slot>
    </header>
</template>

<script setup>
defineProps({
    title: { type: String, required: true },
    subtitle: { type: String, default: '' },
    crumbs: { type: Array, default: () => [] },
});
</script>
