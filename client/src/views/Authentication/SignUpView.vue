<template>
    <AuthFrame :title="$t('auth.signupTitle')">
        <template #lead>{{ $t('auth.signupLead') }}</template>
        <form class="space-y-5" @submit.prevent="submitForm">
            <Input type="text" required :label-value="$t('auth.name')" v-model="form.name" :error-model-value="errors.name"
                autofocus autocomplete="name" />
            <Input type="email" required :label-value="$t('auth.email')" v-model="form.email" :error-model-value="errors.email"
                autocomplete="email" />
            <Input type="password" required :label-value="$t('auth.password')" v-model="form.password"
                :error-model-value="errors.password" autocomplete="new-password" />
            <Input type="password" required :label-value="$t('auth.repeatPassword')" v-model="form.confirmPassword"
                :error-model-value="errors.confirmPassword" autocomplete="new-password" />
            <Button mode="primary" type="submit" :title="$t('auth.createAccount')" class="w-full" />
        </form>
        <template #switch>
            {{ $t('auth.haveAccount') }}
            <router-link :to="{ name: 'login' }" class="font-semibold text-signal-deep underline underline-offset-4 hover:text-ink dark:text-white dark:hover:text-signal-light">{{ $t('auth.login') }}</router-link>
        </template>
    </AuthFrame>
</template>
<script setup>
import AuthFrame from './AuthFrame.vue';
import Input from '@/components/common/Inputs/Input.vue';
import Button from '@/components/common/Buttons/Button.vue';

import { useUserStore } from "@/stores/userStore";
import { registerUserSchema } from "@/schemas/userSchema"
import { useFormValidation } from '@/composables/useFormComposable';

const { form, errors, validate, clear } = useFormValidation(registerUserSchema);

import { useRouter } from 'vue-router';
const router = useRouter();

const submitForm = () => {
    const { confirmPassword, ...userDTO } = form.value;
    const isValid = validate();
    if (isValid) {
        const { register } = useUserStore();
        register(userDTO).then((status) => {
            if (String(status).startsWith("20"))
                router.push({ name: 'workspace-home' });
            else
                clear()
        });
    }
};


</script>
