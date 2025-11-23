<template>
    <Teleport to="body">
        <div v-if="open" ref="layer" tabindex="-1" class="fixed inset-0 z-[65] flex items-start justify-center bg-ink/60 px-4 pt-[12vh] backdrop-blur-[2px]" @mousedown.self="close">
            <div role="dialog" aria-modal="true" :aria-label="$t('nav.search')"
                class="w-full max-w-xl overflow-hidden rounded border border-rule bg-sheet text-ink shadow-[0_24px_60px_rgba(15,35,71,0.35)] dark:border-rule-dark dark:bg-paper-dark dark:text-white">
                <input ref="input" v-model="query" @keydown="onKeydown" type="text" autocomplete="off"
                    :placeholder="$t('palette.placeholder')"
                    class="w-full border-b border-rule bg-transparent px-4 py-4 text-lg outline-none focus-visible:outline-none placeholder:text-muted dark:text-muted-dark dark:border-rule-dark dark:placeholder:text-muted-dark"
                    aria-controls="palette-results" :aria-activedescendant="items.length ? `palette-${active}` : undefined" />

                <ul id="palette-results" role="listbox" class="max-h-[50vh] overflow-y-auto py-1">
                    <template v-for="(item, index) in items" :key="item.key">
                        <li v-if="item.group !== items[index - 1]?.group" class="px-4 pb-1 pt-3 text-sm font-semibold text-muted dark:text-muted-dark">
                            {{ item.group }}
                        </li>
                        <li :id="`palette-${index}`" role="option" :aria-selected="index === active"
                            @mousemove="active = index" @click="choose(item)"
                            class="flex cursor-pointer items-center gap-3 px-4 py-2 text-sm"
                            :class="index === active ? 'bg-signal text-white' : 'hover:bg-rack dark:hover:bg-white/10'">
                            <span v-if="item.code" class="w-16 flex-shrink-0 font-mono text-xs" :class="index === active ? 'text-white/80' : 'text-muted dark:text-muted-dark'">{{ item.code }}</span>
                            <span class="flex-1 truncate" :class="{ 'line-through': item.done }">{{ item.label }}</span>
                            <span v-if="item.hint" class="truncate text-xs" :class="index === active ? 'text-white/80' : 'text-muted dark:text-muted-dark'">{{ item.hint }}</span>
                        </li>
                    </template>
                    <li v-if="!items.length" class="px-4 py-6 text-sm text-muted dark:text-muted-dark">
                        {{ $t('palette.empty', { query }) }}
                    </li>
                </ul>

                <p class="border-t border-rule bg-rack px-4 py-2 text-xs text-muted dark:border-rule-dark dark:bg-white/5 dark:text-muted-dark">
                    <kbd class="font-mono">↑↓</kbd>
                    <i18n-t keypath="palette.help" tag="span">
                        <template #enter><kbd class="font-mono">Enter</kbd></template>
                        <template #esc><kbd class="font-mono">Esc</kbd></template>
                        <template #j><kbd class="font-mono">j</kbd></template>
                        <template #k><kbd class="font-mono">k</kbd></template>
                    </i18n-t>
                </p>
            </div>
        </div>
    </Teleport>
</template>

<script setup>
import { useOverlay } from '@/composables/useOverlay';
import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue';
import { useRouter } from 'vue-router';
import { useProjectStore } from '@/stores/projectStore';
import { searchService } from '@/services/searchService';
import { t } from '@/i18n';
import { callsign, projectPrefix } from '@/views/WorkSpace/components/Tasks/taskMeta';

const PAGES = [
    { key: 'home', name: 'workspace-home' },
    { key: 'tasks', name: 'workspace-tasks' },
    { key: 'calendar', name: 'workspace-calendar' },
    { key: 'inbox', name: 'workspace-inbox' },
    { key: 'subscription', name: 'workspace-subscription' },
    { key: 'account', name: 'workspace-account' },
];

const router = useRouter();
const projectStore = useProjectStore();
const open = ref(false);
const query = ref('');
const active = ref(0);
const input = ref(null);
const results = ref({ tasks: [], projects: [] });

const matches = (text) => text.toLowerCase().includes(query.value.trim().toLowerCase());

const items = computed(() => {
    const searching = query.value.trim().length >= 2;
    const pages = PAGES.map(page => ({ ...page, label: t(`nav.${page.key}`) }))
        .filter(page => !searching || matches(page.label))
        .map(page => ({ key: `page-${page.name}`, group: t('palette.goTo'), label: page.label, to: { name: page.name } }));
    const projects = (searching ? results.value.projects : projectStore.projects.filter(p => p._id).slice(0, 6))
        .map(project => ({
            key: `project-${project._id}`, group: t('palette.projects'), label: project.name,
            to: { name: 'workspace-project', params: { projectId: project._id } },
        }));
    const tasks = results.value.tasks.map(task => ({
        key: `task-${task._id}`, group: t('palette.tasks'), label: task.title, done: task.status === 'completed',
        code: callsign(projectPrefix(task.project.name), String(task._id)), hint: task.project.name,
        to: { name: 'workspace-project', params: { projectId: task.project._id }, query: { task: task._id } },
    }));
    return searching ? [...tasks, ...projects, ...pages] : [...pages, ...projects];
});

let timer;
watch(query, (value) => {
    active.value = 0;
    clearTimeout(timer);
    if (value.trim().length < 2) {
        results.value = { tasks: [], projects: [] };
        return;
    }
    timer = setTimeout(async () => {
        const found = await searchService(value.trim());
        if (found && value === query.value) results.value = found;
    }, 180);
});

const show = async () => {
    open.value = true;
    await nextTick();
    input.value?.focus();
};

const close = () => {
    open.value = false;
    query.value = '';
};

const choose = (item) => {
    close();
    router.push(item.to);
};

const onKeydown = (event) => {
    if (event.key === 'ArrowDown') active.value = Math.min(active.value + 1, items.value.length - 1);
    else if (event.key === 'ArrowUp') active.value = Math.max(active.value - 1, 0);
    else if (event.key === 'Enter' && items.value[active.value]) choose(items.value[active.value]);
    else if (event.key === 'Escape') close();
    else return;
    event.preventDefault();
    document.getElementById(`palette-${active.value}`)?.scrollIntoView({ block: 'nearest' });
};

const onGlobalKey = (event) => {
    if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        open.value ? close() : show();
    }
};

const layer = ref(null);
useOverlay(open, layer);

onMounted(() => document.addEventListener('keydown', onGlobalKey));
onBeforeUnmount(() => document.removeEventListener('keydown', onGlobalKey));

defineExpose({ show });
</script>
