<template>
    <Teleport to="body">
        <div class="fixed inset-0 z-40 bg-black/40" @click="$emit('close')"></div>
        <aside class="fixed right-0 top-0 z-50 h-full w-full max-w-lg overflow-y-auto bg-white dark:bg-slate-900 text-black dark:text-white shadow-2xl">
            <header class="sticky top-0 flex items-center justify-between gap-4 border-b border-gray-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-6 py-4">
                <h2 class="text-lg font-bold truncate">{{ form.title || 'Tarea' }}</h2>
                <button @click="$emit('close')" class="text-2xl leading-none text-gray-500 hover:text-black dark:hover:text-white">&times;</button>
            </header>

            <div class="space-y-6 px-6 py-5">
                <form @submit.prevent="save" class="space-y-4">
                    <label class="block text-sm">
                        <span class="font-medium">Título</span>
                        <input v-model="form.title" required minlength="3" maxlength="100" :class="field" />
                    </label>
                    <label class="block text-sm">
                        <span class="font-medium">Descripción</span>
                        <textarea v-model="form.description" rows="3" maxlength="500" :class="field"></textarea>
                    </label>
                    <div class="grid grid-cols-2 gap-4">
                        <label class="block text-sm">
                            <span class="font-medium">Estado</span>
                            <select v-model="form.status" :class="field">
                                <option v-for="s in STATUSES" :key="s.value" :value="s.value">{{ s.label }}</option>
                            </select>
                        </label>
                        <label class="block text-sm">
                            <span class="font-medium">Prioridad</span>
                            <select v-model="form.priority" :class="field">
                                <option v-for="(p, key) in PRIORITIES" :key="key" :value="key">{{ p.label }}</option>
                            </select>
                        </label>
                        <label class="block text-sm">
                            <span class="font-medium">Fecha límite</span>
                            <input v-model="form.due_date" type="date" required :class="field" />
                        </label>
                        <label class="block text-sm">
                            <span class="font-medium">Asignado a</span>
                            <select v-model="form.user" :class="field">
                                <option v-for="member in team" :key="member._id" :value="member._id">{{ member.name }}</option>
                            </select>
                        </label>
                    </div>
                    <label class="block text-sm">
                        <span class="font-medium">Recordatorio</span>
                        <input v-model="form.remindAt" type="datetime-local" :class="field" />
                    </label>
                    <div class="flex justify-between gap-2">
                        <Button mode="destroy" :action="remove">Eliminar</Button>
                        <Button mode="primary" type="submit">Guardar</Button>
                    </div>
                </form>

                <section>
                    <h3 class="mb-3 text-sm font-bold uppercase tracking-wide text-gray-600 dark:text-gray-300">
                        Adjuntos ({{ attachments.length }})
                    </h3>
                    <ul class="space-y-2">
                        <li v-for="file in attachments" :key="file._id"
                            class="flex items-center justify-between gap-2 rounded-lg border border-gray-200 dark:border-slate-700 px-3 py-2 text-sm">
                            <a :href="attachmentUrl(task._id, file._id)" class="truncate text-[#246FE0] hover:underline">{{ file.filename }}</a>
                            <span class="flex items-center gap-3 text-xs text-gray-500">
                                {{ formatSize(file.length) }}
                                <button v-if="canDelete(file.metadata.uploadedBy)" @click="removeAttachment(file)"
                                    class="text-red-500 hover:text-red-700 text-base leading-none" title="Eliminar">&times;</button>
                            </span>
                        </li>
                    </ul>
                    <label class="mt-3 inline-block cursor-pointer text-sm font-medium text-[#246FE0] hover:underline">
                        {{ uploading ? 'Subiendo...' : 'Adjuntar archivo (máx. 10 MB)' }}
                        <input type="file" class="hidden" :disabled="uploading" @change="upload" />
                    </label>
                </section>

                <section>
                    <h3 class="mb-3 text-sm font-bold uppercase tracking-wide text-gray-600 dark:text-gray-300">
                        Comentarios ({{ comments.length }})
                    </h3>
                    <ul class="space-y-3">
                        <li v-for="comment in comments" :key="comment._id" class="flex gap-3">
                            <div class="h-8 w-8 flex-shrink-0"><Avatar :user="comment.user" /></div>
                            <div class="min-w-0 flex-1">
                                <p class="text-xs text-gray-500">
                                    <span class="font-semibold text-black dark:text-white">{{ comment.user.name }}</span>
                                    · {{ new Date(comment.createdAt).toLocaleString('es-MX', { dateStyle: 'medium', timeStyle: 'short' }) }}
                                    <button v-if="canDelete(comment.user._id)" @click="removeComment(comment)"
                                        class="ml-2 text-red-500 hover:text-red-700">Eliminar</button>
                                </p>
                                <p class="text-sm break-words">{{ comment.content }}</p>
                            </div>
                        </li>
                    </ul>
                    <form @submit.prevent="addComment" class="mt-3 flex gap-2">
                        <input v-model="newComment" placeholder="Escribe un comentario..." minlength="5" maxlength="500" :class="field" class="!mt-0" />
                        <Button mode="primary" type="submit">Enviar</Button>
                    </form>
                </section>
            </div>
        </aside>
    </Teleport>
</template>

<script setup>
import { onMounted, reactive, ref } from 'vue';
import Avatar from '../User/Avatar.vue';
import Button from '@/components/common/Buttons/Button.vue';
import { useUserStore } from '@/stores/userStore';
import { attachmentUrl } from '@/api/taskApi';
import {
    updateTaskService, deleteTaskService,
    getCommentsService, createCommentService, deleteCommentService,
    getAttachmentsService, uploadAttachmentService, deleteAttachmentService
} from '@/services/taskService';
import { STATUSES, PRIORITIES } from './taskMeta';

const props = defineProps({
    task: { type: Object, required: true },
    team: { type: Array, default: () => [] },
    isOwner: { type: Boolean, default: false },
});
const emit = defineEmits(['close', 'updated', 'deleted']);

function toLocalInput(date) {
    if (!date) return '';
    const local = new Date(date);
    local.setMinutes(local.getMinutes() - local.getTimezoneOffset());
    return local.toISOString().slice(0, 16);
}

const field = 'mt-1 w-full rounded-lg border border-gray-300 dark:border-slate-600 bg-white dark:bg-slate-800 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#246FE0]';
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
