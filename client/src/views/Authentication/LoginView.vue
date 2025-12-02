<template>
    <AuthFrame :title="$t('auth.loginTitle')">
        <template #lead>{{ $t('auth.loginLead') }}</template>
        <form @submit.prevent="submitForm" class="space-y-5">
            <Input v-model="form.email" :labelValue="$t('auth.email')" :error-model-value="errors.email" type="email" required
                autofocus autocomplete="email" />
            <Input v-model="form.password" :labelValue="$t('auth.password')" :error-model-value="errors.password"
                type="password" required autocomplete="current-password" />
            <div class="flex items-center gap-3 text-sm">
                <CheckBox v-model="passwordRemembered" label="remember-me" />
                <label for="remember-me">{{ $t('auth.rememberEmail') }}</label>
            </div>
            <Button type="submit" mode="primary" :title="$t('auth.login')" class="w-full" />
        </form>
        <template #switch>
            {{ $t('auth.noAccount') }}
            <router-link :to="{ name: 'signup' }" class="font-semibold text-signal-deep underline underline-offset-4 hover:text-ink dark:text-white dark:hover:text-signal-light">{{ $t('auth.signup') }}</router-link>
        </template>
    </AuthFrame>
</template>
<script setup>
import AuthFrame from './AuthFrame.vue';
import Input from '@/components/common/Inputs/Input.vue';
import CheckBox from '@/components/common/Inputs/CheckBox.vue';
import Button from '@/components/common/Buttons/Button.vue';
import { useRouter } from 'vue-router';

import { useUserStore } from "@/stores/userStore";
import { getAccount, saveAccount, removeAccount } from "@/helpers/accountLocalStorage";

import { useFormValidation } from '@/composables/useFormComposable';
import { baseUserSchema } from '@/schemas/userSchema';
import { onMounted, ref } from 'vue';

const passwordRemembered = ref(false);
const router = useRouter();
const { form, errors, validate, clear } = useFormValidation(baseUserSchema);



onMounted(() => {
    const account = getAccount();
    if (account) {
        form.value.email = account.email;
        passwordRemembered.value = true;
    }
});
const submitForm = () => {
    const isValid = validate();
    const userDTO = form.value
    if (isValid) {
        const { login } = useUserStore();
        login(userDTO).then((response) => {
            if (String(response?.status).startsWith("20")) {
                if (passwordRemembered.value) {
                    saveAccount({ email: userDTO.email });
                } else {
                    removeAccount();
                }
                router.push({ name: 'workspace-home' });
            } else {
                clear();
            }
        });
    }
};

</script>