<template>
    <div role="group" :aria-label="$t('nav.language')" class="flex gap-1 text-xs">
        <button v-for="(name, code) in LOCALES" :key="code" type="button" @click="setLocale(code)"
            :aria-pressed="locale === code" :title="name"
            class="rounded-sm px-2 py-1 font-mono uppercase"
            :class="locale === code ? 'bg-signal text-white dark:bg-white dark:text-signal-deep' : 'text-muted dark:text-muted-dark hover:text-ink dark:hover:text-white'">
            {{ code }}
        </button>
    </div>
</template>

<script setup>
import { useI18n } from 'vue-i18n';
import { LOCALES, setLocale } from '@/i18n';

const { locale } = useI18n();
</script>
