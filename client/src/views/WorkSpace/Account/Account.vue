<template>
    <div class="w-full min-w-0">
        <div class="mx-auto max-w-4xl px-4 py-8 md:px-8">
            <PageHeader :title="$t('account.profile')" :subtitle="$t('account.subtitle')">
                <Button :mode="editMode ? 'secondary' : 'primary'" :action="toggleEditMode">
                    {{ $t(editMode ? 'common.cancel' : 'account.edit') }}
                </Button>
            </PageHeader>

            <form @submit.prevent="saveChanges" class="grid gap-8 md:grid-cols-[200px_1fr]">
                <div class="flex flex-col items-center gap-3 md:items-start">
                    <div class="h-40 w-40 rounded-full p-1.5 ring-2 ring-ink dark:ring-white" :style="{ background: form.background || undefined }">
                        <Avatar :user="form" class="text-5xl" />
                    </div>
                    <p class="text-xl font-semibold">{{ form.nickname || form.name }}</p>
                    <p class="text-sm text-muted dark:text-muted-dark">{{ form.email }}</p>
                </div>

                <div class="grid grid-cols-1 gap-5 md:grid-cols-2">
                    <Input v-model="form.name" :error-model-value="errors.name" :disabled="!editMode"
                        :label-value="$t('auth.name')" :placeholder="$t('account.namePlaceholder')" required />
                    <Input v-model="form.nickname" :error-model-value="errors.nickname" :disabled="!editMode"
                        :label-value="$t('auth.nickname')" :placeholder="$t('account.nicknamePlaceholder')" />
                    <Input v-model="form.email" :error-model-value="errors.email" type="email" :disabled="!editMode"
                        :label-value="$t('auth.email')" :placeholder="$t('auth.email')" required class="md:col-span-2" />
                    <TextArea v-model="form.biography" :error-model-value="errors.biography" :disabled="!editMode"
                        :label-value="$t('account.biography')" :placeholder="$t('account.biographyPlaceholder')" class="md:col-span-2" />
                    <Input v-model="form.background" :error-model-value="errors.background" :disabled="!editMode"
                        :label-value="$t('account.background')" type="color" />
                    <Input type="file" @change="onFileChange" :error-model-value="errors.photo" :label-value="$t('account.photo')"
                        :disabled="!editMode" />
                    <div v-if="editMode" class="flex justify-end md:col-span-2">
                        <Button mode="primary" type="submit">{{ $t('common.saveChanges') }}</Button>
                    </div>
                </div>
            </form>
        </div>
    </div>
</template>


<script setup>
import { ref, watch, onMounted } from 'vue';

import PageHeader from '@/components/common/PageHeader.vue';
import Avatar from '../components/User/Avatar.vue';
import Button from '@/components/common/Buttons/Button.vue';
import Input from '@/components/common/Inputs/Input.vue';
import TextArea from '@/components/common/Inputs/TextArea.vue';

import { useUserStore } from "@/stores/userStore";
import { encodeFileAsBase64URL } from '@/helpers/imageBase64';


import { useFormValidation } from '@/composables/useFormComposable';
import {
    fullUserSchema
} from '@/schemas/userSchema';

const { form, errors, validate } = useFormValidation(fullUserSchema);


const userStore = useUserStore();
const editMode = ref(false);

onMounted(() => {
    if (userStore.getUser) {
        Object.keys(errors).forEach(key => delete errors[key]);
        Object.assign(form.value, userStore.getUser);
    }
});

// Cancelling puts back what is saved
const toggleEditMode = () => {
    if (editMode.value) Object.assign(form.value, userStore.getUser);
    editMode.value = !editMode.value;
};

const saveChanges = () => {
    const isValid = validate();
    const { password, ...userDTO } = form.value;
    if (isValid) {
        const { updateUser } = useUserStore();
        updateUser(userDTO).then(({ status }) => {
            if (status === 204)
                editMode.value = false;
        });
    }
};
const onFileChange = async (event) => {
    const file = event.target.files[0];
    if (file) form.value.photo = await encodeFileAsBase64URL(file);
};

</script>
