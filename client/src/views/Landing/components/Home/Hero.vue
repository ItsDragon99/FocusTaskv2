<template>
    <section class="overflow-hidden border-b border-rule bg-sheet text-ink dark:border-rule-dark dark:bg-paper-dark dark:text-white">
        <div class="mx-auto max-w-6xl px-5 pt-14 md:pt-20">
            <h1 class="max-w-3xl font-wide text-4xl font-bold leading-[1.05] md:text-6xl">
                {{ $t('landing.hero.line1') }} {{ $t('landing.hero.line2') }}
            </h1>
            <p class="mt-5 max-w-xl text-lg text-ink-soft dark:text-muted-dark">{{ $t('landing.hero.lead') }}</p>
            <div class="mt-8 flex flex-wrap gap-3">
                <router-link :to="{ name: 'signup' }" :class="buttonClass('primary')" class="min-h-[44px] px-5 text-base">{{ $t('landing.hero.primary') }}</router-link>
                <router-link :to="{ name: 'prices' }" :class="buttonClass('secondary')" class="min-h-[44px] px-5 text-base">{{ $t('landing.hero.secondary') }}</router-link>
            </div>
        </div>

        <div class="mx-auto mt-12 max-w-6xl px-5">
            <figure ref="frame" class="overflow-hidden rounded-t-lg border border-b-0 border-rule bg-sheet shadow-overlay dark:border-rule-dark dark:bg-paper-dark"
                :aria-label="$t('landing.hero.window')" inert>
                <div class="grid-blue flex h-10 items-center gap-5 px-4 text-white">
                    <span class="inline-block origin-left scale-[0.7]"><Logo on-blue /></span>
                    <span class="hidden gap-4 text-xs font-semibold text-white/80 sm:flex">
                        <span>{{ $t('nav.home') }}</span><span>{{ $t('nav.tasks') }}</span><span>{{ $t('nav.calendar') }}</span>
                    </span>
                    <span class="ml-auto h-6 w-40 rounded border border-white/40 bg-white/15"></span>
                </div>
                <div class="grid md:grid-cols-[190px_1fr]">
                    <ul class="hidden space-y-1 border-r border-rule bg-paper p-3 text-sm dark:border-rule-dark dark:bg-paper-dark md:block">
                        <li v-for="(project, i) in projects" :key="project._id" class="flex items-center gap-2 rounded px-2 py-1.5"
                            :class="i === 0 ? 'bg-signal/10 font-semibold text-signal-deep dark:bg-white/10 dark:text-white' : 'text-ink-soft dark:text-muted-dark'">
                            <ProjectTile :project="project" />{{ project.name }}
                        </li>
                    </ul>
                    <div class="min-w-0 px-4 pb-0 pt-4 md:px-6">
                        <p class="text-xs text-muted dark:text-muted-dark">{{ $t('nav.projects') }} / {{ projects[0].name }}</p>
                        <p class="mt-1 font-wide text-xl font-bold">{{ projects[0].name }}</p>
                        <p class="mt-3 flex gap-4 border-b-2 border-rule text-sm font-semibold dark:border-rule-dark">
                            <span class="-mb-0.5 border-b-2 border-signal pb-2 text-signal-deep dark:border-white dark:text-white">{{ $t('project.tabs.board') }}</span>
                            <span class="text-ink-soft dark:text-muted-dark">{{ $t('project.tabs.insights') }}</span>
                        </p>
                        <div class="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-3">
                            <section v-for="column in columns" :key="column.status" class="rounded-md bg-rack p-2 dark:bg-rack-dark">
                                <p class="flex items-center justify-between px-1 pb-2 text-xs font-semibold text-ink-soft dark:text-muted-dark">
                                    {{ $t(`status.${column.status}`) }}
                                    <span class="balloon !h-5 !min-w-[1.25rem] text-[10px]">{{ board[column.status].length }}</span>
                                </p>
                                <div class="flex min-h-[260px] flex-col gap-1.5">
                                    <TaskCard v-for="task in board[column.status]" :key="task._id" :task="task" prefix="LN" />
                                </div>
                            </section>
                        </div>
                    </div>
                </div>
            </figure>
        </div>
    </section>
</template>

<script setup>
import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue';
import { useI18n } from 'vue-i18n';
import Logo from '@/components/Logo/Logo.vue';
import TaskCard from '@/views/WorkSpace/components/Tasks/TaskCard.vue';
import ProjectTile from '@/views/WorkSpace/components/Projects/ProjectTile.vue';
import { buttonClass } from '@/components/common/Buttons/buttonStyles';

const { t, locale } = useI18n();
const frame = ref(null);

const at = (days, hour) => {
    const date = new Date();
    date.setDate(date.getDate() + days);
    date.setHours(hour, 0, 0, 0);
    return date.toISOString();
};

const columns = [{ status: 'pending' }, { status: 'in-progress' }, { status: 'completed' }];
const projects = computed(() => ['a', 'b', 'c'].map((key, i) => ({ _id: `p${i}${key}`, name: t(`landing.hero.projects.${key}`) })));

const makeBoard = (moved) => {
    const task = (id, key, priority, status, days, hour, user, description) => ({
        _id: id, title: t(`landing.hero.demo.${key}`), description: description && t(`landing.hero.demo.${description}`),
        priority, status, due_date: at(days, hour), user: { name: user },
    });
    const demo = task('0000b4d2', 't4', 'high', moved ? 'completed' : 'in-progress', 0, 17, 'Luis Méndez');
    return {
        pending: [task('0000a1f3', 't1', 'high', 'pending', -1, 18, 'Ana Torres', 'd1'), task('0000a7c1', 't2', 'medium', 'pending', 3, 12, 'Sara Ruiz')],
        'in-progress': [...(moved ? [] : [demo]), task('0000c904', 't3', 'low', 'in-progress', 2, 10, 'Sara Ruiz', 'd3')],
        completed: [...(moved ? [demo] : []), task('0000e2a8', 't5', 'medium', 'completed', -2, 9, 'Ana Torres'), task('0000f61b', 't6', 'low', 'completed', -4, 16, 'Luis Méndez')],
    };
};

const moved = ref(false);
const board = ref(makeBoard(false));
watch(locale, () => { board.value = makeBoard(moved.value); });

// The one moment on the page: a teammate finishes a task and the card travels to Done
let timer;
const playMove = async () => {
    const card = () => frame.value?.querySelector('[data-id="0000b4d2"]');
    const from = card()?.getBoundingClientRect();
    moved.value = true;
    board.value = makeBoard(true);
    await nextTick();
    const el = card();
    if (!from || !el) return;
    const to = el.getBoundingClientRect();
    el.animate([
        { transform: `translate(${from.left - to.left}px, ${from.top - to.top}px) rotate(-1.5deg)`, boxShadow: '0 12px 24px -6px rgba(15,35,71,.35)' },
        { transform: 'translate(0, 0)', boxShadow: '0 1px 1px rgba(15,35,71,.16)' },
    ], { duration: 700, easing: 'cubic-bezier(.2,.8,.2,1)' });
};

onMounted(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    timer = setTimeout(playMove, 1400);
});
onBeforeUnmount(() => clearTimeout(timer));
</script>
