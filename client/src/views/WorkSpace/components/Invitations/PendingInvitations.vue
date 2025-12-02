<template>
    <section class="w-full">
        <h2 class="mb-3 flex items-center gap-2 text-base font-semibold">
            {{ $t('invitations.title') }}
            <span class="balloon">{{ invitations.length }}</span>
        </h2>

        <ul v-if="invitations.length > 0" class="space-y-3">
            <li v-for="invitation in invitations" :key="invitation._id"
                class="flex flex-col gap-4 rounded-[2px] border border-rule bg-sheet p-4 dark:border-rule-dark dark:bg-sheet-dark md:flex-row md:items-center">
                <div class="flex items-center gap-4 flex-1 min-w-0">
                    <div class="flex-shrink-0 h-12 w-12">
                        <Avatar :user="invitation.inviter" />
                    </div>
                    <div class="min-w-0">
                        <p class="text-sm">
                            <span class="font-semibold text-ink dark:text-white">{{ invitation.inviter.name }}</span>
                            {{ $t('invitations.invitedYouTo') }}
                            <span class="font-semibold text-ink dark:text-white">{{ invitation.project.name }}</span>
                        </p>
                        <p class="text-xs text-muted dark:text-muted-dark truncate">{{ invitation.project.description }}</p>
                        <p class="text-xs text-muted dark:text-muted-dark">{{ $t('invitations.expires', { date: new Date(invitation.expiresAt).toLocaleDateString(dateLocale(), { day: "numeric", month: "long" }) }) }}</p>
                    </div>
                </div>
                <div class="flex gap-2">
                    <Button mode="primary" :action="() => respond(invitation, true)">{{ $t('invitations.accept') }}</Button>
                    <Button mode="secondary" :action="() => respond(invitation, false)">{{ $t('invitations.decline') }}</Button>
                </div>
            </li>
        </ul>

        <p v-else class="rounded-[2px] border border-dashed border-ink/30 px-5 py-6 text-ink-soft dark:border-white/30 dark:text-muted-dark">
            {{ $t('invitations.empty') }}
        </p>
    </section>
</template>

<script setup>
import { dateLocale } from "@/i18n";
import { onMounted, ref } from "vue";
import Avatar from "../User/Avatar.vue";
import Button from "@/components/common/Buttons/Button.vue";
import { useProjectStore } from "@/stores/projectStore";
import {
    getMyInvitationsService, acceptInvitationService, declineInvitationService
} from "@/services/invitationService";

const invitations = ref([]);

onMounted(async () => {
    invitations.value = await getMyInvitationsService() ?? [];
});

const respond = async (invitation, accept) => {
    const ok = accept
        ? await acceptInvitationService(invitation._id)
        : await declineInvitationService(invitation._id);
    if (!ok) return;
    invitations.value = invitations.value.filter(i => i._id !== invitation._id);
    if (accept) await useProjectStore().fetchProjects();
};
</script>
