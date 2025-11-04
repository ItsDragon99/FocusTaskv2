<template>
    <div class="w-full min-h-screen max-h-screen overflow-y-auto bg-white dark:bg-slate-950 text-black dark:text-white">
        <div class="max-w-4xl mx-auto py-6 px-4 space-y-8">
            <header>
                <h1 class="text-3xl font-bold">Suscripción</h1>
                <p class="text-sm text-gray-500">Pagos en modo de prueba de Stripe, usa la tarjeta 4242 4242 4242 4242</p>
            </header>

            <p v-if="banner" class="rounded-xl px-4 py-3 text-sm"
                :class="banner.ok ? 'bg-[#246FE0]/10 text-[#174a96] dark:text-[#67acfa]' : 'bg-gray-100 dark:bg-slate-800 text-gray-600 dark:text-gray-300'">
                {{ banner.text }}
            </p>

            <div class="grid gap-6 md:grid-cols-2">
                <article v-for="plan in PLANS" :key="plan.key"
                    class="flex flex-col rounded-2xl border p-6"
                    :class="plan.key === current ? 'border-[#246FE0] ring-2 ring-[#246FE0]/30' : 'border-gray-200 dark:border-slate-700'">
                    <div class="flex items-baseline justify-between">
                        <h2 class="text-xl font-bold">{{ plan.name }}</h2>
                        <span v-if="plan.key === current" class="text-xs font-semibold uppercase tracking-wide text-[#246FE0]">Tu plan</span>
                    </div>
                    <p class="mt-2 text-3xl font-bold">{{ plan.price }}<span class="text-sm font-normal text-gray-500"> {{ plan.period }}</span></p>
                    <ul class="mt-4 flex-1 space-y-2 text-sm text-gray-700 dark:text-gray-300">
                        <li v-for="feature in plan.features" :key="feature">— {{ feature }}</li>
                    </ul>
                    <div class="mt-6">
                        <Button v-if="plan.key === 'pro' && current === 'free'" mode="primary" :action="goToCheckoutService">Mejorar a Pro</Button>
                        <Button v-else-if="plan.key === 'pro' && user.stripeCustomerId" mode="default" :action="goToPortalService">Administrar suscripción</Button>
                    </div>
                </article>
            </div>

            <section v-if="user.subscription?.status" class="rounded-2xl border border-gray-200 dark:border-slate-700 p-6 text-sm space-y-1">
                <h2 class="mb-2 text-sm font-bold uppercase tracking-wide text-gray-600 dark:text-gray-300">Detalle</h2>
                <p>Estado: <strong>{{ STATUS[user.subscription.status] ?? user.subscription.status }}</strong></p>
                <p v-if="user.subscription.currentPeriodEnd && user.subscription.status !== 'canceled'">
                    {{ user.subscription.cancelAtPeriodEnd ? 'Termina el' : 'Se renueva el' }}
                    {{ new Date(user.subscription.currentPeriodEnd).toLocaleDateString('es-MX', { dateStyle: 'long' }) }}
                </p>
            </section>
        </div>
    </div>
</template>

<script setup>
import { computed, onMounted, ref } from 'vue';
import { useRoute } from 'vue-router';
import Button from '@/components/common/Buttons/Button.vue';
import { useUserStore } from '@/stores/userStore';
import { getUserFromCookiesApi } from '@/api/authApi';
import { goToCheckoutService, goToPortalService } from '@/services/paymentService';

const PLANS = [
    { key: 'free', name: 'Free', price: 'MX$0', period: '', features: ['3 proyectos propios', 'Equipos de hasta 5 personas', 'Tablero, recordatorios e inbox', 'Colaboración en tiempo real'] },
    { key: 'pro', name: 'Pro', price: 'MX$99', period: 'al mes', features: ['Proyectos ilimitados', 'Equipos sin límite', 'Todo lo del plan Free', 'Cancela cuando quieras desde el portal'] },
];
const STATUS = { active: 'Activa', trialing: 'En prueba', past_due: 'Pago pendiente', canceled: 'Cancelada', incomplete: 'Incompleta', unpaid: 'Sin pagar' };

const store = useUserStore();
const route = useRoute();
const user = computed(() => store.getUser);
const current = computed(() => user.value.plan ?? 'free');
const banner = ref(null);

const refreshUser = async () => {
    const response = await getUserFromCookiesApi().catch(() => null);
    if (response) store.user = response.data.data.user;
};

// The webhook can land a moment after Stripe redirects back
const waitForPro = async () => {
    banner.value = { ok: true, text: 'Confirmando tu pago...' };
    for (let attempt = 0; attempt < 10 && current.value !== 'pro'; attempt++) {
        await refreshUser();
        if (current.value !== 'pro') await new Promise(resolve => setTimeout(resolve, 2000));
    }
    banner.value = current.value === 'pro'
        ? { ok: true, text: '¡Listo! Ya tienes FocusTask Pro.' }
        : { ok: false, text: 'El pago se está procesando, recarga en unos segundos.' };
};

onMounted(async () => {
    if (route.query.checkout === 'success') return waitForPro();
    if (route.query.checkout === 'cancel') banner.value = { ok: false, text: 'Cancelaste el pago, sigues en el plan Free.' };
    await refreshUser();
});
</script>
