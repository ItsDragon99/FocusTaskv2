<template>
    <Teleport to="body">
        <div ref="layer" tabindex="-1" class="fixed inset-0 z-50">
            <div class="absolute inset-0 bg-ink/40" @click="$emit('close')"></div>
            <aside role="dialog" aria-modal="true" aria-labelledby="drawer-title"
                class="absolute right-0 top-0 flex h-full w-full max-w-xl flex-col bg-sheet text-ink shadow-overlay dark:bg-sheet-dark dark:text-white">
                <header class="border-b border-rule px-6 pb-4 pt-4 dark:border-rule-dark">
                    <div class="flex items-center justify-between gap-3">
                        <span class="flex items-center gap-2 text-sm text-muted dark:text-muted-dark"><PriorityIcon :priority="task.priority" /><span class="font-mono">{{ callsign(prefix, task._id) }}</span></span>
                        <div class="flex items-center gap-2">
                            <button v-if="task.status !== 'completed'" @click="focusing = true"
                                :class="buttonClass('primary')">
                                <svg viewBox="0 0 24 24" class="h-4 w-4" fill="none" stroke="currentColor" stroke-width="2.4"><circle cx="12" cy="12" r="7" /><path d="M12 1v6M12 17v6M1 12h6M17 12h6" stroke-width="2" /></svg>
                                {{ $t('focus.open') }}
                            </button>
                            <button @click="$emit('close')" :aria-label="$t('common.close')"
                                class="grid h-8 w-8 place-items-center rounded text-ink-soft hover:bg-rack hover:text-ink dark:text-muted-dark dark:hover:bg-white/10 dark:hover:text-white">
                                <svg viewBox="0 0 24 24" class="h-5 w-5" fill="none" stroke="currentColor" stroke-width="2.2"><path stroke-linecap="round" d="M6 18L18 6M6 6l12 12" /></svg>
                            </button>
                        </div>
                    </div>
                    <h2 id="drawer-title" class="mt-3 text-2xl font-semibold leading-tight">{{ form.title || $t('drawer.task') }}</h2>
                </header>

                <div class="flex-1 space-y-8 overflow-y-auto px-6 py-6">
                    <form @submit.prevent="save" class="space-y-4">
                        <label class="block">
                            <span :class="label">{{ $t('drawer.title') }}</span>
                            <input v-model="form.title" required minlength="3" maxlength="100" :class="field" />
                        </label>
                        <label class="block">
                            <span :class="label">{{ $t('drawer.description') }}</span>
                            <textarea v-model="form.description" rows="3" maxlength="500" :class="field"></textarea>
                        </label>
                        <div class="grid grid-cols-2 gap-4">
                            <label class="block">
                                <span :class="label">{{ $t('drawer.status') }}</span>
                                <select v-model="form.status" :class="field">
                                    <option v-for="s in STATUSES" :key="s.value" :value="s.value">{{ s.label }}</option>
                                </select>
                            </label>
                            <label class="block">
                                <span :class="label">{{ $t('drawer.priority') }}</span>
                                <select v-model="form.priority" :class="field">
                                    <option v-for="(p, key) in PRIORITIES" :key="key" :value="key">{{ p.label }}</option>
                                </select>
                            </label>
                            <label class="block">
                                <span :class="label">{{ $t('drawer.due') }}</span>
                                <input v-model="form.due_date" type="date" required :class="field" />
                            </label>
                            <label class="block">
                                <span :class="label">{{ $t('drawer.assignee') }}</span>
                                <select v-model="form.user" :class="field">
                                    <option v-for="member in team" :key="member._id" :value="member._id">{{ member.name }}</option>
                                </select>
                            </label>
                        </div>
                        <label class="block">
                            <span :class="label">{{ $t('drawer.reminder') }}</span>
                            <input v-model="form.remindAt" type="datetime-local" :class="field" />
                        </label>
                        <div class="flex justify-between gap-2 pt-1">
                            <Button mode="dangerSubtle" :action="remove">{{ $t('common.delete') }}</Button>
                            <Button mode="primary" type="submit">{{ $t('common.save') }}</Button>
                        </div>
                    </form>

                    <section class="border-t border-rule pt-5 dark:border-rule-dark">
                        <h3 class="mb-3 text-sm font-semibold">{{ $t('drawer.attachments', { n: attachments.length }) }}</h3>
                        <ul class="divide-y divide-rule border-y border-rule dark:divide-rule-dark dark:border-rule-dark" v-if="attachments.length">
                            <li v-for="file in attachments" :key="file._id" class="flex items-center justify-between gap-2 py-2 text-sm">
                                <a :href="attachmentUrl(task._id, file._id)" class="truncate font-medium text-signal underline-offset-2 hover:underline dark:text-signal-light">{{ file.filename }}</a>
                                <span class="flex items-center gap-3 text-xs text-muted dark:text-muted-dark">
                                    {{ formatSize(file.length) }}
                                    <button v-if="canDelete(file.metadata.uploadedBy)" @click="removeAttachment(file)"
                                        class="font-semibold hover:text-alert" :title="$t('drawer.deleteFile')">{{ $t('common.delete') }}</button>
                                </span>
                            </li>
                        </ul>
                        <label class="mt-3 inline-flex cursor-pointer items-center gap-2 rounded border-2 border-dashed border-rule px-3 py-2 text-sm font-semibold text-ink-soft hover:border-signal hover:text-signal dark:border-rule-dark dark:text-muted-dark dark:hover:text-white">
                            {{ $t(uploading ? 'drawer.uploading' : 'drawer.attach') }}
                            <input type="file" class="sr-only" :disabled="uploading" @change="upload" />
                        </label>
                    </section>

                    <section class="border-t border-rule pt-5 dark:border-rule-dark">
                        <h3 class="mb-3 text-sm font-semibold">{{ $t('drawer.comments', { n: comments.length }) }}</h3>
                        <ul class="space-y-4">
                            <li v-for="comment in comments" :key="comment._id" class="flex gap-3">
                                <div class="h-8 w-8 flex-shrink-0"><Avatar :user="comment.user" /></div>
                                <div class="min-w-0 flex-1">
                                    <p class="flex flex-wrap items-baseline gap-x-2 text-xs text-muted dark:text-muted-dark">
                                        <span class="text-sm font-semibold text-ink dark:text-white">{{ comment.user.name }}</span>
                                        <time>{{ new Date(comment.createdAt).toLocaleString(dateLocale(), { dateStyle: 'medium', timeStyle: 'short' }) }}</time>
                                        <button v-if="canDelete(comment.user._id)" @click="removeComment(comment)"
                                            class="font-semibold hover:text-alert">{{ $t('common.delete') }}</button>
                                    </p>
                                    <p class="mt-0.5 break-words text-sm">{{ comment.content }}</p>
                                </div>
                            </li>
                        </ul>
                        <form @submit.prevent="addComment" class="mt-4 flex gap-2">
                            <input v-model="newComment" :aria-label="$t('drawer.commentPlaceholder')" :placeholder="$t('drawer.commentPlaceholder')" minlength="5" maxlength="500" :class="field" class="!mt-0" />
                            <Button mode="primary" type="submit">{{ $t('drawer.send') }}</Button>
                        </form>
                    </section>
                </div>
            </aside>
        </div>
    </Teleport>
    <FocusMode v-if="focusing" :task="task" :code="callsign(prefix, task._id)" @close="focusing = false" />
</template>

<script setup>
import { onMounted, reactive, ref } from 'vue';
import { useOverlay } from '@/composables/useOverlay';
import Avatar from '../User/Avatar.vue';
import PriorityIcon from './PriorityIcon.vue';
import { buttonClass } from '@/components/common/Buttons/buttonStyles';
import Button from '@/components/common/Buttons/Button.vue';
import { useUserStore } from '@/stores/userStore';
import { attachmentUrl } from '@/api/taskApi';
import {
    updateTaskService, deleteTaskService,
    getCommentsService, createCommentService, deleteCommentService,
    getAttachmentsService, uploadAttachmentService, deleteAttachmentService
} from '@/services/taskService';
import { STATUSES, PRIORITIES, callsign } from './taskMeta';
import FocusMode from './FocusMode.vue';
import { dateLocale } from '@/i18n';

const props = defineProps({
    task: { type: Object, required: true },
    team: { type: Array, default: () => [] },
    isOwner: { type: Boolean, default: false },
    prefix: { type: String, default: 'FT' },
});

const focusing = ref(false);
const emit = defineEmits(['close', 'updated', 'deleted']);

const layer = ref(null);
// Focus mode opens on top and silences this layer, so its Esc never reaches here
useOverlay(ref(true), layer, { onEscape: () => emit('close') });

function toLocalInput(date) {
    if (!date) return '';
    const local = new Date(date);
    local.setMinutes(local.getMinutes() - local.getTimezoneOffset());
    return local.toISOString().slice(0, 16);
}

const label = 'mb-1 block text-xs font-semibold text-ink-soft dark:text-muted-dark';
const field = 'w-full rounded border-2 border-rule bg-paper px-3 py-1.5 text-sm text-ink hover:border-[#C2CDDD] focus:border-signal focus:bg-sheet focus:outline-none dark:border-rule-dark dark:bg-paper-dark dark:text-white';
const me = useUserStore().getUser;

const form = reactive({
    title: props.task.title,
    description: props.task.description ?? '',
    status: props.task.status,
    priority: props.task.priority ?? 'medium',
    due_date: props.task.due_date ? new Date(props.task.due_date).toLocaleDateString('en-CA') : '',
    user: props.task.user?._id ?? props.task.user,
    remindAt: toLocalInput(props.task.remindAt),
});
const comments = ref([]);
const attachments = ref([]);
const newComment = ref('');
const uploading = ref(false);

onMounted(async () => {
    [comments.value, attachments.value] = await Promise.all([
        getCommentsService(props.task._id).then(r => r ?? []),
        getAttachmentsService(props.task._id).then(r => r ?? []),
    ]);
});

const canDelete = (authorId) => props.isOwner || authorId === me?.id;

const formatSize = (bytes) =>
    bytes < 1024 * 1024 ? `${Math.ceil(bytes / 1024)} KB` : `${(bytes / 1024 / 1024).toFixed(1)} MB`;

const save = async () => {
    const changes = {
        ...form,
        description: form.description || undefined,
        due_date: new Date(`${form.due_date}T12:00:00`).toISOString(),
        remindAt: form.remindAt ? new Date(form.remindAt).toISOString() : null,
    };
    if (!await updateTaskService({ _id: props.task._id, ...changes })) return;
    emit('updated', {
        ...props.task,
        ...changes,
        user: props.team.find(member => member._id === form.user) ?? props.task.user,
    });
};

const remove = async () => {
    if (await deleteTaskService(props.task._id)) emit('deleted', props.task);
};

const addComment = async () => {
    const content = newComment.value.trim();
    if (content.length < 5) return;
    const comment = await createCommentService({ task: props.task._id, content });
    if (!comment) return;
    comments.value.push(comment);
    newComment.value = '';
};

const removeComment = async (comment) => {
    if (await deleteCommentService(comment._id))
        comments.value = comments.value.filter(c => c._id !== comment._id);
};

const upload = async (event) => {
    const file = event.target.files[0];
    event.target.value = '';
    if (!file) return;
    uploading.value = true;
    const saved = await uploadAttachmentService(props.task._id, file);
    uploading.value = false;
    if (saved) attachments.value.unshift({ ...saved, length: file.size });
};

const removeAttachment = async (file) => {
    if (await deleteAttachmentService(props.task._id, file._id))
        attachments.value = attachments.value.filter(f => f._id !== file._id);
};
</script>
