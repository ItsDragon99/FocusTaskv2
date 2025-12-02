<template>
    <Modal :modalProps="modal" @closeModal="closeModal">
        <template #trigger>
            <button v-if="!isEdit" type="button" @click="openModal" v-bind="$attrs" :aria-label="$t('project.new')"
                class="flex w-full shrink-0 items-center gap-3 rounded px-4 py-2 text-left text-sm font-semibold">
                <AddIcon />
                <span class="hidden sm:inline">{{ $t('project.new') }}</span>
            </button>
            <Button v-else mode="secondary" :action="openModal" :title="$t('project.edit')" />
        </template>

        <template #content>
            <form @submit.prevent="handleSubmit" class="space-y-5" novalidate>
                <Input v-model="form.name" :errorModelValue="errors.name" :labelValue="$t('project.name')"
                    :required="true" :placeholder="$t('project.namePlaceholder')" />
                <Input v-model="form.description" :errorModelValue="errors.description"
                    :placeholder="$t('project.descriptionPlaceholder')" :labelValue="$t('drawer.description')" :required="true" />
                <Input type="file" @change="onFileChange" :error-model-value="errors.image" :label-value="$t('project.image')" />
                <ProjectBackground
                    v-if="previewProject && previewProject.image && !previewProject.image.startsWith('#')"
                    :key="previewProject.image" :project="previewProject" />
                <AddMembersProject :usersInProject="project.members" @update:members="onMembersUpdate" />
                <p v-if="failed" class="text-sm font-medium text-alert" role="alert">{{ $t('project.saveFailed') }}</p>
                <div class="flex flex-col-reverse gap-3 border-t border-rule pt-5 sm:flex-row sm:justify-end dark:border-rule-dark">
                    <Button mode="secondary" :action="closeModal">{{ $t('common.cancel') }}</Button>
                    <Button mode="primary" type="submit" :disabled="saving">{{ $t(isEdit ? 'common.saveChanges' : 'project.create') }}</Button>
                </div>
            </form>
        </template>
    </Modal>
</template>

<script setup>
import { t } from "@/i18n";
import { computed, reactive, ref } from 'vue';
import { useRouter } from 'vue-router';
import Modal from "@/components/common/Modal/Modal.vue";
import Button from "@/components/common/Buttons/Button.vue";
import Input from "@/components/common/Inputs/Input.vue";
import AddIcon from "@/assets/icons/AddIcon.vue";
import ProjectBackground from "./ProjectBackground.vue";
import AddMembersProject from "./AddMembersProject.vue";
import { encodeFileAsBase64URL } from '@/helpers/imageBase64';
import { useProjectStore } from "@/stores/projectStore";
import { useFormValidation } from '@/composables/useFormComposable';
import { fullProjectSchema } from '@/schemas/projectSchema';

defineOptions({ inheritAttrs: false });

const props = defineProps({
    project: { type: Object, required: false, default: () => ({ members: [] }) },
});
const isEdit = computed(() => !!props.project._id);
const router = useRouter();
const store = useProjectStore();
const { form, errors, validate, clear } = useFormValidation(fullProjectSchema);

const previewProject = ref(null);
const saving = ref(false);
const failed = ref(false);

const modal = reactive({
    get title() { return isEdit.value ? t('project.edit') : t('project.new'); },
    show: false,
});

// Fills the form from the project every time it opens, so a cancelled edit leaves nothing behind
const openModal = () => {
    clear();
    failed.value = false;
    if (isEdit.value) {
        const { _id, name, description, image, members = [] } = props.project;
        Object.assign(form.value, {
            _id, name, description,
            image: typeof image === 'string' && (image.startsWith('data:image/') || image.startsWith('http')) ? image : '',
            members: members.map(m => typeof m === 'object' ? m._id : m),
        });
        previewProject.value = { ...props.project };
    } else {
        previewProject.value = null;
    }
    modal.show = true;
};

const closeModal = () => {
    modal.show = false;
};

const onMembersUpdate = (ids) => {
    form.value.members = ids;
};

const onFileChange = async (event) => {
    const file = event.target.files[0];
    if (!file) return;
    form.value.image = await encodeFileAsBase64URL(file);
    previewProject.value = { ...form.value };
};

const handleSubmit = async () => {
    if (!validate()) return;
    saving.value = true;
    failed.value = false;
    const { owner, ...dto } = form.value;
    if (isEdit.value) {
        const ok = await store.updateProject(dto);
        if (ok) closeModal();
        else failed.value = true;
    } else {
        const created = await store.createProject(dto);
        if (created?._id) {
            closeModal();
            router.push({ name: 'workspace-project', params: { projectId: created._id } });
        } else failed.value = true;
    }
    saving.value = false;
};
</script>
