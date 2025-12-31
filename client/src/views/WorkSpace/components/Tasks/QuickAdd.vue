<template>
    <form @submit.prevent="submit" class="space-y-2">
        <div class="relative">
            <span class="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-xl font-light text-signal dark:text-white" aria-hidden="true">+</span>
            <input v-model="text" type="text" maxlength="140" :aria-label="$t('quickAdd.label')"
                :placeholder="$t('quickAdd.placeholder')"
                class="w-full rounded border-2 border-dashed border-rule bg-sheet py-2.5 pl-9 pr-4 text-sm text-ink placeholder:text-muted focus:border-solid focus:border-signal focus:outline-none dark:border-rule-dark dark:bg-sheet-dark dark:text-white dark:placeholder:text-muted-dark" />
        </div>
        <div v-if="text.trim()" class="flex flex-wrap gap-2 text-xs">
            <span class="rounded-sm border border-rule bg-sheet px-2 py-1 font-semibold dark:border-rule-dark dark:bg-sheet-dark">
                {{ parsed.title || $t('quickAdd.untitled') }}
            </span>
            <span v-if="parsed.due_date" class="rounded-sm bg-signal px-2 py-1 font-semibold text-white">
                {{ parsed.due_date.toLocaleString(dateLocale(), { weekday: 'short', day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' }) }}
            </span>
            <span v-if="parsed.priority" class="rounded-sm bg-signal-deep px-2 py-1 font-semibold text-white">
                {{ PRIORITIES[parsed.priority].label }}
            </span>
            <span v-if="parsed.user" class="rounded-full border border-ink px-2 py-0.5 font-semibold dark:border-white">
                {{ parsed.user.name }}
            </span>
            <span class="self-center text-muted dark:text-muted-dark">{{ $t('quickAdd.hint') }}</span>
        </div>
    </form>
</template>

<script setup>
import { computed, ref } from 'vue';
import { parseQuickAdd } from '@/helpers/quickAddParser';
import { PRIORITIES } from './taskMeta';
import { dateLocale } from '@/i18n';

const props = defineProps({ members: { type: Array, default: () => [] } });
const emit = defineEmits(['create']);

const text = ref('');
const parsed = computed(() => parseQuickAdd(text.value, props.members));

const submit = () => {
    if (parsed.value.title.length < 3) return;
    emit('create', parsed.value);
    text.value = '';
};
</script>
