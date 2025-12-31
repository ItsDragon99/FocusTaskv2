<template>
    <Teleport to="body">
        <div ref="layer" role="dialog" aria-modal="true" :aria-label="$t('focus.title')" tabindex="-1"
            class="grid-blue fixed inset-0 z-[70] flex flex-col items-center justify-center gap-7 overflow-y-auto px-6 py-10 text-white">
            <p class="font-mono text-sm text-white/75">{{ code }}</p>
            <h2 class="max-w-2xl text-center font-wide text-2xl font-bold md:text-4xl">{{ task.title }}</h2>

            <div v-if="!started" class="flex gap-2" role="group" :aria-label="$t('focus.length')">
                <button v-for="option in [15, 25, 50]" :key="option" @click="length = option" :aria-pressed="length === option"
                    class="rounded border-2 px-4 py-1.5 font-semibold"
                    :class="length === option ? 'border-white bg-white text-signal-deep' : 'border-white/50 hover:border-white'">
                    {{ option }} min
                </button>
            </div>

            <!-- The reticle closes as the session runs -->
            <div class="relative grid h-72 w-72 place-items-center md:h-96 md:w-96">
                <svg viewBox="0 0 200 200" class="absolute inset-0 h-full w-full" fill="none" aria-hidden="true">
                    <path d="M100 0v18M100 182v18M0 100h18M182 100h18" stroke="white" stroke-opacity=".7" stroke-width="2" />
                    <circle cx="100" cy="100" r="80" stroke="white" stroke-opacity=".22" stroke-width="5" />
                    <circle cx="100" cy="100" r="80" stroke="white" stroke-width="5" pathLength="100"
                        stroke-dasharray="100" :stroke-dashoffset="100 - progress" transform="rotate(-90 100 100)"
                        class="transition-[stroke-dashoffset] duration-1000 ease-linear" />
                </svg>
                <p class="font-wide text-5xl font-bold tabular-nums md:text-7xl" aria-live="off">{{ clock(remaining) }}</p>
            </div>

            <p v-if="saved" class="rounded bg-white px-4 py-2 font-semibold text-signal-deep" role="status">{{ $t('focus.saved', { n: saved }) }}</p>

            <div class="flex flex-wrap justify-center gap-3">
                <template v-if="!saved">
                    <button v-if="!started" @click="start" :class="solid">{{ $t('focus.start') }}</button>
                    <button v-else @click="toggle" :class="outline">
                        {{ $t(timer.runningSince ? 'focus.pause' : 'focus.resume') }}
                    </button>
                    <button v-if="started" @click="finish" :disabled="elapsedMinutes < 1 || saving" :class="solid"
                        :title="elapsedMinutes < 1 ? $t('focus.minimum') : undefined">{{ $t('focus.finish') }}</button>
                </template>
                <button @click="$emit('close')" class="rounded px-5 py-2.5 font-semibold text-white/80 underline-offset-4 hover:text-white hover:underline">
                    {{ $t(saved ? 'common.close' : started ? 'focus.discard' : 'common.cancel') }}
                </button>
            </div>
        </div>
    </Teleport>
</template>

<script setup>
import { computed, onBeforeUnmount, ref } from 'vue';
import { useOverlay } from '@/composables/useOverlay';
import { elapsedMs, pause, resume, clock } from '@/helpers/focusTimer';
import { createFocusSessionService } from '@/services/focusService';
import { t } from '@/i18n';

const props = defineProps({
    task: { type: Object, required: true },
    code: { type: String, default: '' },
});
const emit = defineEmits(['close']);

const length = ref(25);
const timer = ref({ banked: 0, runningSince: null });
const started = ref(false);
const saved = ref(0);
const saving = ref(false);
const now = ref(Date.now());

const elapsed = computed(() => elapsedMs(timer.value, now.value));
const remaining = computed(() => length.value * 60000 - elapsed.value);
const progress = computed(() => Math.min(100, (elapsed.value / (length.value * 60000)) * 100));
const elapsedMinutes = computed(() => Math.floor(elapsed.value / 60000));

const originalTitle = document.title;
const tick = setInterval(() => {
    now.value = Date.now();
    if (started.value && !saved.value) document.title = `${clock(remaining.value)} · ${props.task.title}`;
    if (started.value && !saved.value && remaining.value <= 0) finish();
}, 500);

const start = () => {
    started.value = true;
    timer.value = resume(timer.value);
};

const toggle = () => {
    timer.value = timer.value.runningSince ? pause(timer.value) : resume(timer.value);
};

// The interval keeps firing while the request is in flight, so only one save may run
const finish = async () => {
    if (saving.value) return;
    const minutes = Math.min(length.value, elapsedMinutes.value);
    timer.value = pause(timer.value);
    if (minutes < 1) return;
    saving.value = true;
    const result = await createFocusSessionService(props.task._id, minutes);
    saving.value = false;
    if (result) {
        saved.value = minutes;
        document.title = originalTitle;
        if ('Notification' in window && Notification.permission === 'granted' && document.hidden)
            new Notification('FocusTask', { body: t('focus.saved', { n: minutes }) });
    }
};

const solid = 'rounded border-2 border-white bg-white px-6 py-2.5 font-semibold text-signal-deep hover:bg-signal-light hover:border-signal-light disabled:cursor-not-allowed disabled:opacity-50';
const outline = 'rounded border-2 border-white px-6 py-2.5 font-semibold hover:bg-white/15';

// A running session is only closed on purpose, never by a stray Esc
const layer = ref(null);
useOverlay(ref(true), layer, { onEscape: () => { if (!started.value || saved.value) emit('close'); } });

onBeforeUnmount(() => {
    clearInterval(tick);
    document.title = originalTitle;
});
</script>
