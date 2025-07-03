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
                <div>
                    <label class="font-medium dark:text-gray-300">Name</label>
                    <Input type="text" required v-model="form.name" :errorModelValue="errors.name" />
                </div>
                <div>
                    <label class="font-medium dark:text-gray-300">Email</label>
                    <Input type="email" required v-model="form.email" :errorModelValue="errors.email" />

                </div>
                <div>
                    <label class="font-medium dark:text-gray-300">Password</label>
                    <Input type="password" required v-model="form.password" :errorModelValue="errors.password" />
                </div>

                <div>
                    <label class="font-medium dark:text-gray-300">Confirm password</label>
                    <Input type="password" required v-model="form.confirmPassword"
                        :errorModelValue="errors.confirmPassword" />
                </div>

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

import { userStore } from "@/stores/userStore";
import { registerSchema } from "@/schemas/userSchema"
import { useFormValidation } from '@/composables/useFormComposable';

const { form, errors, validate } = useFormValidation(registerSchema);

const submitForm = () => {
    const isValid = validate();
    if (isValid) {
    } else {
        console.log(errors)
    }
};
</script>
