<template>
    <main class="w-full h-screen flex flex-col items-center justify-center bg-gray-50 dark:bg-black sm:px-4">
        <div class="max-w-sm w-full text-gray-600 space-y-5 dark:text-gray-300">
            <div class="text-center grid justify-items-center">
                <router-link class="flex items-center justify-between" to="/">
                    <Logo></Logo>
                </router-link>
                <div class="mt-5 space-y-2">
                    <h3 class="text-gray-800 dark:text-gray-100 text-2xl font-bold sm:text-3xl">
                        Create an account
                    </h3>
                    <p class="">
                        Already have an account?
                        <router-link to="/login">
                            <a
                                class="text-[#206BDE] dark:text-[#67acfa] transition-colors duration-300 hover:text-[#174a96] dark:hover:text-[#3b82f6] underline underline-offset-2 cursor-pointer">
                                Log in
                            </a>
                        </router-link>
                    </p>
                </div>
            </div>
            <form class="space-y-5" @submit.prevent="submitForm">
                <Input type="text" required label-value="Name" v-model="form.name" :error-model-value="errors.name"
                    autofocus />
                <Input type="email" required label-value="Email" v-model="form.email" :error-model-value="errors.email"
                    autocomplete="email" />
                <Input type="password" required label-value="Contraseña" v-model="form.password"
                    :error-model-value="errors.password" />
                <Input type="password" required label-value="Repite la contraseña" v-model="form.confirmPassword"
                    :error-model-value="errors.confirmPassword" />
                <Button mode="primary" type="submit" title="Crear cuenta" />
            </form>
            <ButtonGoogle />
        </div>
    </main>
</template>
<script setup>
import Logo from '@/components/Logo/Logo.vue';
import Input from '@/components/Common/Inputs/Input.vue';
import ButtonGoogle from '@/components/Common/Buttons/ButtonGoogle.vue';
import Button from '@/components/Common/Buttons/Button.vue';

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
                router.push('/');
            else
                clear()
        });
    }
};


</script>
