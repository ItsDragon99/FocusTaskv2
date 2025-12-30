<template>
    <div class="w-full min-w-0">
        <div class="mx-auto max-w-4xl space-y-8 px-4 py-8 md:px-8">
            <PageHeader :title="$t('nav.subscription')" :subtitle="$t('billing.testMode')" class="!mb-0" />

            <p v-if="banner" role="status" class="rounded-[2px] border px-4 py-3 text-sm font-medium"
                :class="banner.ok ? 'border-signal bg-signal/[0.06] text-signal-deep dark:border-white dark:bg-white/10 dark:text-white' : 'border-rule text-ink-soft dark:border-rule-dark dark:text-muted-dark'">
                {{ $t(banner.text) }}
            </p>

            <div class="grid gap-6 md:grid-cols-2">
                <article v-for="plan in PLANS" :key="plan.key"
                    class="flex flex-col overflow-hidden rounded-[2px] border-2 bg-sheet dark:bg-sheet-dark"
                    :class="plan.key === current ? 'border-signal dark:border-white' : 'border-rule dark:border-rule-dark'">
                    <header class="flex items-baseline justify-between px-6 py-4"
                        :class="plan.key === current ? 'grid-blue text-white' : 'border-b-[1.5px] border-rule dark:border-rule-dark'">
                        <h2 class="text-lg font-semibold">{{ plan.name }}</h2>
                        <span v-if="plan.key === current" class="rounded-sm bg-white px-2 py-0.5 text-xs font-bold text-signal-deep">{{ $t('billing.yourPlan') }}</span>
                    </header>
                    <div class="flex flex-1 flex-col p-6">
                        <p class="font-wide text-4xl font-bold">{{ plan.price }}<span v-if="plan.key === 'pro'" class="ml-1 text-sm font-normal text-muted dark:text-muted-dark">{{ $t('billing.perMonth') }}</span></p>
                        <ul class="mt-5 flex-1 space-y-2.5 text-sm">
                            <li v-for="feature in $tm(`billing.features.${plan.key}`)" :key="feature" class="flex gap-2.5">
                                <span class="mt-[0.45rem] h-1.5 w-1.5 flex-shrink-0 rotate-45 bg-signal dark:bg-white" aria-hidden="true"></span>
                                {{ $rt(feature) }}
                            </li>
                        </ul>
                        <div class="mt-6">
                            <Button v-if="plan.key === 'pro' && current === 'free'" mode="primary" :action="goToCheckoutService">{{ $t('billing.upgrade') }}</Button>
                            <Button v-else-if="plan.key === 'pro' && user.stripeCustomerId" mode="secondary" :action="goToPortalService">{{ $t('billing.manage') }}</Button>
                        </div>
                    </div>
                </article>
            </div>

            <section v-if="user.subscription?.status" class="space-y-1 rounded-[2px] border border-rule bg-sheet p-6 text-sm dark:border-rule-dark dark:bg-sheet-dark">
                <h2 class="mb-2 text-base font-semibold">{{ $t('billing.details') }}</h2>
                <p>{{ $t('billing.status') }}: <strong>{{ $te(`billing.statuses.${user.subscription.status}`) ? $t(`billing.statuses.${user.subscription.status}`) : user.subscription.status }}</strong></p>
                <p v-if="user.subscription.currentPeriodEnd && user.subscription.status !== 'canceled'">
                    {{ $t(user.subscription.cancelAtPeriodEnd ? 'billing.endsOn' : 'billing.renewsOn', { date: new Date(user.subscription.currentPeriodEnd).toLocaleDateString(dateLocale(), { dateStyle: 'long' }) }) }}
                </p>
            </section>
        </div>
    </div>
</template>

<script setup>
import { computed, onMounted, ref } from 'vue';
import { useRoute } from 'vue-router';
import { dateLocale } from '@/i18n';
import Button from '@/components/common/Buttons/Button.vue';
import PageHeader from '@/components/common/PageHeader.vue';
import { useUserStore } from '@/stores/userStore';
import { syncPlan } from '@/api/paymentApi';
import { goToCheckoutService, goToPortalService } from '@/services/paymentService';

const PLANS = [
    { key: 'free', name: 'Free', price: 'MX$0' },
    { key: 'pro', name: 'Pro', price: 'MX$99' },
];

const store = useUserStore();
const route = useRoute();
const user = computed(() => store.getUser);
const current = computed(() => user.value.plan ?? 'free');
const banner = ref(null);

// Asks the server to read the plan straight from Stripe, so it does not depend on the webhook
const refreshUser = async () => {
    const response = await syncPlan().catch(() => null);
    if (response) store.user = { ...store.user, ...response.data.data };
};

const waitForPro = async () => {
    banner.value = { ok: true, text: 'billing.confirming' };
    for (let attempt = 0; attempt < 10 && current.value !== 'pro'; attempt++) {
        await refreshUser();
        if (current.value !== 'pro') await new Promise(resolve => setTimeout(resolve, 2000));
    }
    banner.value = current.value === 'pro'
        ? { ok: true, text: 'billing.done' }
        : { ok: false, text: 'billing.processing' };
};

onMounted(async () => {
    if (route.query.checkout === 'success') return waitForPro();
    if (route.query.checkout === 'cancel') banner.value = { ok: false, text: 'billing.canceled' };
    await refreshUser();
});
</script>
