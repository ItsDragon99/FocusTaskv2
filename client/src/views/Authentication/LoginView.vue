<template>
    <main class="w-full h-screen flex flex-col items-center justify-center px-4 dark:bg-black">
        <div class="max-w-sm w-full text-gray-600 space-y-5 dark:text-gray-300">
            <div class="text-center grid justify-center justify-items-center pb-8">
                <router-link class="flex items-center justify-between" to="/">
                    <Logo></Logo>
                </router-link>
                <div class="mt-5">
                    <h3 class="text-gray-800 text-2xl font-bold sm:text-3xl dark:text-gray-100">
                        Iniciar sesion en tu cuenta
                    </h3>
                </div>
            </div>
            <form @submit.prevent="submitForm" class="space-y-5">
                <div>
                    <label class="font-medium dark:text-gray-300"> Email </label>
                    <Input v-model="form.email" :errorModelValue="errors.email" type="email" required autofocus />

                </div>
                <div>
                    <label class="font-medium dark:text-gray-300"> Contraseña </label>
                    <Input v-model="form.password" :errorModelValue="errors.password" type="password" required />
                </div>
                <div class="flex items-center justify-between text-sm">
                    <div class="flex items-center gap-x-3">
                        <CheckBox v-model="passwordRemembered" label="remember-me" />
                        <span class="dark:text-gray-300">Recordar mi contraseña</span>

                    </div>
                    <a href="javascript:void(0)"
                        class="text-center text-[#206BDE] dark:text-[#67acfa] transition-colors duration-300 hover:text-[#174a96] dark:hover:text-[#3b82f6] underline underline-offset-2 cursor-pointer ">
                        ¿Olvidaste tu contraseña?
                    </a>
                </div>
                <Button type="submit" mode='primary' title="Iniciar sesion" />
            </form>

            <ButtonGoogle />

            <p class="text-center dark:text-gray-300">
                ¿No tienes una cuenta?
                <router-link :to="{ name: 'signup' }">
                    <span
                        class="font-medium text-[#206BDE] dark:text-[#67acfa] transition-colors duration-300 hover:text-[#174a96] dark:hover:text-[#3b82f6] underline underline-offset-2 cursor-pointer">
                        Registrate
                    </span>
                </router-link>
            </p>
        </div>
    </main>
</template>
<script setup>
import Logo from '@/components/Logo/Logo.vue';
import Input from '@/components/Common/Inputs/Input.vue';
import CheckBox from '@/components/Common/Inputs/CheckBox.vue';
import Button from '@/components/Common/Buttons/Button.vue';
import ButtonGoogle from '@/components/Common/Buttons/ButtonGoogle.vue';

import { userStore } from "@/stores/userStore";
import { getAccount, saveAccount, removeAccount } from "@/helpers/accountLocalStorage";

import { useFormValidation } from '@/composables/useFormComposable';
import { baseUserSchema, schemas } from '@/schemas/userSchema';

const passwordRemembered = false

const { form, errors, validate } = useFormValidation(baseUserSchema);

const submitForm = () => {
    const isValid = validate();


    if (isValid) {
    } else {
        console.log(errors)
    }
};


</script>