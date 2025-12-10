<template>
    <div class="w-full min-w-0">
        <div class="mx-auto max-w-4xl px-4 py-8 md:px-8">
            <PageHeader :title="$t('settings.title')" :subtitle="$t('settings.subtitle')" />

            <section v-for="row in rows" :key="row.key" :aria-labelledby="`settings-${row.key}`"
                class="grid gap-4 border-b border-rule py-7 md:grid-cols-[240px_1fr] md:gap-10 dark:border-rule-dark">
                <div>
                    <h2 :id="`settings-${row.key}`" class="text-base font-semibold" :class="{ 'text-alert dark:text-alert-light': row.danger }">
                        {{ $t(`settings.${row.key}.title`) }}
                    </h2>
                    <p class="mt-1 text-sm text-ink-soft dark:text-muted-dark">{{ $t(`settings.${row.key}.text`) }}</p>
                </div>

                <fieldset v-if="row.key === 'language'" class="grid gap-3 sm:grid-cols-2">
                    <legend class="sr-only">{{ $t('settings.language.title') }}</legend>
                    <label v-for="(name, code) in LOCALES" :key="code" :class="option(locale === code)">
                        <input type="radio" name="language" class="sr-only" :value="code" :checked="locale === code" @change="setLocale(code)" />
                        <span class="font-mono text-sm uppercase" :class="locale === code ? 'text-signal dark:text-signal-light' : 'text-muted dark:text-muted-dark'">{{ code }}</span>
                        <span class="font-semibold">{{ name }}</span>
                    </label>
                </fieldset>

                <fieldset v-else-if="row.key === 'theme'" class="grid gap-3 sm:grid-cols-2">
                    <legend class="sr-only">{{ $t('settings.theme.title') }}</legend>
                    <label v-for="mode in themes" :key="mode.value" :class="option(dark === mode.value)">
                        <input type="radio" name="theme" class="sr-only" :checked="dark === mode.value" @change="chooseTheme(mode.value)" />
                        <!-- A tiny sheet of each theme: sidebar band, ruled paper, one card -->
                        <span class="flex h-14 w-20 shrink-0 overflow-hidden rounded-sm border border-ink/30" aria-hidden="true">
                            <span class="w-5" :class="mode.value ? 'bg-signal-deep' : 'bg-signal'"></span>
                            <span class="flex flex-1 items-center justify-center" :class="mode.value ? 'bg-paper-dark' : 'bg-paper'">
                                <span class="h-5 w-9 rounded-[2px] border" :class="mode.value ? 'border-white/60 bg-sheet-dark' : 'border-ink/40 bg-white'"></span>
                            </span>
                        </span>
                        <span class="font-semibold">{{ $t(mode.label) }}</span>
                    </label>
                </fieldset>

                <div v-else-if="row.key === 'session'">
                    <Button mode="secondary" :action="logout">{{ $t('account.logout.title') }}</Button>
                </div>

                <div v-else>
                    <Button mode="destroy" :action="() => (confirmDelete.show = true)">{{ $t('account.deleteAccount.title') }}</Button>
                </div>
            </section>
        </div>

        <Modal :modalProps="confirmDelete" @closeModal="confirmDelete.show = false">
            <template #content>
                <div class="space-y-5">
                    <p>{{ $t('account.deleteAccount.text') }}</p>
                    <Input v-model="typed" :label-value="$t('settings.danger.type', { email: user.email })" type="email" autocomplete="off" />
                    <div class="flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
                        <Button mode="secondary" :action="() => (confirmDelete.show = false)">{{ $t('common.cancel') }}</Button>
                        <Button mode="destroy" :action="deleteAccount" :disabled="typed.trim() !== user.email">{{ $t('account.deleteAccount.title') }}</Button>
                    </div>
                </div>
            </template>
        </Modal>
    </div>
</template>

<script setup>
import { computed, reactive, ref } from 'vue';
import { useRouter } from 'vue-router';
import { useI18n } from 'vue-i18n';
import { t, LOCALES, setLocale } from '@/i18n';
import { isDark, setTheme } from '@/helpers/theme';
import { useUserStore } from '@/stores/userStore';
import { useProjectStore } from '@/stores/projectStore';
import PageHeader from '@/components/common/PageHeader.vue';
import Button from '@/components/common/Buttons/Button.vue';
import Input from '@/components/common/Inputs/Input.vue';
import Modal from '@/components/common/Modal/Modal.vue';

const router = useRouter();
const userStore = useUserStore();
const projectStore = useProjectStore();
const { locale } = useI18n();
const user = computed(() => userStore.getUser);

const rows = [
    { key: 'language' },
    { key: 'theme' },
    { key: 'session' },
    { key: 'danger', danger: true },
];
const themes = [{ value: false, label: 'settings.lightTheme' }, { value: true, label: 'settings.darkTheme' }];

const option = (selected) => [
    'flex cursor-pointer items-center gap-4 rounded border-2 bg-sheet px-4 py-3 dark:bg-sheet-dark',
    'has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-signal',
    selected ? 'border-signal dark:border-white' : 'border-rule hover:border-ink/50 dark:border-rule-dark dark:hover:border-white/60',
];

const dark = ref(isDark());
const chooseTheme = (value) => {
    dark.value = value;
    setTheme(value);
};

const confirmDelete = reactive({ show: false, get title() { return t('account.deleteAccount.title'); } });
const typed = ref('');

const leave = () => {
    projectStore.logout();
    router.push('/login');
};

const logout = async () => {
    if (await userStore.logout() === 200) leave();
};

const deleteAccount = async () => {
    if (await userStore.deleteUser() === 204) {
        confirmDelete.show = false;
        leave();
    }
};
</script>
