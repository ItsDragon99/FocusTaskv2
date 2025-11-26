<template>
    <section :aria-label="$t('project.team')" class="flex flex-wrap items-center gap-x-6 gap-y-3 text-sm">
        <div class="flex items-center gap-2">
            <div class="h-8 w-8"><Avatar :user="owner" /></div>
            <p class="leading-tight">
                <span class="block font-semibold">{{ owner.name }}</span>
                <span class="text-xs text-muted dark:text-muted-dark">{{ $t('project.owner') }}</span>
            </p>
        </div>

        <ul class="flex flex-wrap items-center gap-2">
            <li v-for="member in members" :key="member._id" :title="member.email"
                class="flex items-center gap-2 rounded-full border border-rule bg-sheet py-0.5 pl-0.5 pr-3 dark:border-rule-dark dark:bg-sheet-dark">
                <div class="h-6 w-6"><Avatar :user="member" /></div>
                <span>{{ member.name }}</span>
            </li>
            <li v-for="invitation in invitations" :key="invitation._id" :title="$t('project.pendingInvite')"
                class="flex items-center gap-2 rounded-full border border-dashed border-ink/40 py-0.5 pl-0.5 pr-2 text-muted dark:border-rule-dark dark:text-muted-dark">
                <div class="h-6 w-6 opacity-70"><Avatar :user="invitation.invitee" /></div>
                <span>{{ invitation.invitee.name }}</span>
                <button v-if="isOwner" @click="cancel(invitation)" :aria-label="$t('project.cancelInvite', { name: invitation.invitee.name })"
                    class="grid h-5 w-5 place-items-center rounded-full leading-none hover:bg-alert hover:text-white">&times;</button>
            </li>
            <li v-if="!members.length && !invitations.length" class="text-muted dark:text-muted-dark">{{ $t('project.alone') }}</li>
        </ul>
    </section>
</template>

<script setup>
import Avatar from "../User/Avatar.vue";
import { onMounted, ref } from "vue";
import { getProjectInvitationsService, cancelInvitationService } from "@/services/invitationService";

const props = defineProps({
    owner: {
        type: Object,
        required: true,
    },
    members: {
        type: Array,
        default: () => [],
    },
    projectId: {
        type: String,
        required: false,
    },
    isOwner: {
        type: Boolean,
        default: false,
    },
});

const invitations = ref([]);

onMounted(async () => {
    if (props.projectId)
        invitations.value = await getProjectInvitationsService(props.projectId) ?? [];
});

const cancel = async (invitation) => {
    if (await cancelInvitationService(invitation._id))
        invitations.value = invitations.value.filter(i => i._id !== invitation._id);
};

</script>
