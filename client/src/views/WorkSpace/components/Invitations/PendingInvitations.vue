<template>
    <section class="w-full bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-md border border-gray-300 dark:border-gray-700">
        <h2 class="text-2xl font-bold text-gray-800 dark:text-white flex items-center gap-2 mb-4">
            Invitaciones
            <span class="text-sm font-normal text-gray-500 dark:text-gray-400">({{ invitations.length }})</span>
        </h2>

        <ul v-if="invitations.length > 0" class="space-y-3">
            <li v-for="invitation in invitations" :key="invitation._id"
                class="flex flex-col md:flex-row md:items-center gap-4 p-4 rounded-xl border border-gray-200 dark:border-gray-600">
                <div class="flex items-center gap-4 flex-1 min-w-0">
                    <div class="flex-shrink-0 h-12 w-12">
                        <Avatar :user="invitation.inviter" />
                    </div>
                    <div class="min-w-0">
                        <p class="text-sm text-gray-700 dark:text-gray-300">
                            <span class="font-semibold text-black dark:text-white">{{ invitation.inviter.name }}</span>
                            te invitó a
                            <span class="font-semibold text-black dark:text-white">{{ invitation.project.name }}</span>
                        </p>
                        <p class="text-xs text-gray-500 truncate">{{ invitation.project.description }}</p>
                        <p class="text-xs text-gray-400">Expira el {{ new Date(invitation.expiresAt).toLocaleDateString("es-MX", { day: "numeric", month: "long" }) }}</p>
                    </div>
                </div>
                <div class="flex gap-2">
                    <Button mode="primary" :action="() => respond(invitation, true)">Aceptar</Button>
                    <Button mode="default" :action="() => respond(invitation, false)">Rechazar</Button>
                </div>
            </li>
        </ul>

        <p v-else class="text-gray-500 dark:text-gray-400 italic bg-gray-50 dark:bg-slate-700 py-6 rounded-xl text-center">
            No tienes invitaciones pendientes
        </p>
    </section>
</template>

<script setup>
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
